// 自动英译中词典探索引擎（零配置：内置秒配 -> 本地词典服务(有道) -> 浏览器直连降级(Google+DictionaryAPI)）
window.LexiApp = window.LexiApp || {};

(function (App) {
  let localServerAvailable = null; // null = unknown, true/false

  async function checkLocalServer() {
    if (localServerAvailable !== null) return localServerAvailable;
    if (window.location.protocol === 'file:') {
      localServerAvailable = false;
      return false;
    }
    try {
      const res = await fetch('./api/health', { method: 'GET' });
      localServerAvailable = res.ok;
    } catch (_) {
      localServerAvailable = false;
    }
    return localServerAvailable;
  }

  // Tier 0: 若与内置高频多义词库匹配，直接复用完整释义、音标与影视精学卡片
  function findBuiltinMatch(word) {
    const key = String(word || '').trim().toLowerCase();
    const hit = (App.CORE_WORDS || []).find(w => w.word.toLowerCase() === key);
    if (!hit) return null;
    return {
      word: hit.word,
      phonetic: hit.phonetic || '',
      briefMeaning: hit.briefMeaning || '',
      meanings: hit.meanings || [],
      deep: hit.deep || null,
      source: 'builtin'
    };
  }

  // Tier 1: 本地 server.py 批量有道词典查询（带音标+分条词性中文释义）
  async function lookupBatchViaServer(words) {
    const res = await fetch('./api/lookup-batch', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ words })
    });
    if (!res.ok) throw new Error('Server lookup failed');
    const data = await res.json();
    if (!data || !data.ok || !Array.isArray(data.results)) {
      throw new Error('Invalid server lookup payload');
    }
    return data.results;
  }

  async function fetchWithTimeout(url, timeoutMs) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs || 4000) : null;
    try {
      return await fetch(url, controller ? { signal: controller.signal } : undefined);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  // Tier 2: 浏览器直连降级（纯静态托管 / 双击 file:// 打开时自动查中文与音标，含国内网络兜底）
  async function lookupSingleDirectBrowser(word) {
    const q = encodeURIComponent(word);
    let briefMeaning = '';
    let meanings = [];
    let phonetic = '';

    // 1) 优先尝试 Google 翻译字典模式（含词性分类，CORS *，超时 3.5 秒快速降级）
    try {
      const gRes = await fetchWithTimeout(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=zh-CN&dt=t&dt=bd&q=${q}`,
        3500
      );
      if (gRes.ok) {
        const gData = await gRes.json();
        const primary = Array.isArray(gData) && Array.isArray(gData[0])
          ? gData[0].map(seg => (Array.isArray(seg) && seg[0] ? seg[0] : '')).join('').trim()
          : '';
        const posMap = {
          noun: 'n.',
          verb: 'v.',
          adjective: 'adj.',
          adverb: 'adv.',
          preposition: 'prep.',
          conjunction: 'conj.'
        };
        if (Array.isArray(gData) && Array.isArray(gData[1])) {
          for (const group of gData[1]) {
            if (Array.isArray(group) && group.length >= 2 && Array.isArray(group[1])) {
              const pos = posMap[String(group[0]).toLowerCase()] || String(group[0]);
              const defs = group[1].slice(0, 4).filter(Boolean);
              if (defs.length) {
                meanings.push({ pos, def: defs.join('，') });
              }
            }
          }
        }
        if (meanings.length === 0 && primary) {
          meanings.push({ pos: '', def: primary });
        }
        briefMeaning = primary || meanings.map(m => m.def).slice(0, 3).join('；');
      }
    } catch (_) {}

    // 2) 若上面不可达（例如国内手机无代理网络），自动降级到 MyMemory 免费翻译（CORS *）
    if (!briefMeaning) {
      try {
        const mRes = await fetchWithTimeout(
          `https://api.mymemory.translated.net/get?q=${q}&langpair=en|zh-CN`,
          5000
        );
        if (mRes.ok) {
          const mData = await mRes.json();
          const candidates = [];
          const mainText = mData && mData.responseData && mData.responseData.translatedText;
          if (mainText && /[\u4e00-\u9fff]/.test(mainText)) {
            candidates.push(mainText.trim());
          }
          if (Array.isArray(mData && mData.matches)) {
            for (const item of mData.matches) {
              const t = (item && item.translation || '').trim();
              if (t && /[\u4e00-\u9fff]/.test(t) && t.length <= 24 && !candidates.includes(t)) {
                candidates.push(t);
              }
              if (candidates.length >= 3) break;
            }
          }
          if (candidates.length > 0) {
            briefMeaning = candidates.join('；');
            meanings = [{ pos: '', def: briefMeaning }];
          }
        }
      } catch (_) {}
    }

    // 3) Free Dictionary API 补充音标（CORS *）
    try {
      const dRes = await fetchWithTimeout(`https://api.dictionaryapi.dev/api/v2/entries/en/${q}`, 4000);
      if (dRes.ok) {
        const dData = await dRes.json();
        if (Array.isArray(dData) && dData[0]) {
          phonetic = dData[0].phonetic || '';
          if (!phonetic && Array.isArray(dData[0].phonetics)) {
            const pObj = dData[0].phonetics.find(p => p.text);
            if (pObj) phonetic = pObj.text;
          }
        }
      }
    } catch (_) {}

    return {
      word,
      phonetic,
      briefMeaning,
      meanings,
      source: briefMeaning ? 'browser_direct' : 'none'
    };
  }

  /**
   * 对解析出的单词项自动补全中文释义与音标
   * items: [{ word, phonetic, briefMeaning, needsLookup }]
   * onProgress: (doneCount, totalCount) => void
   */
  async function enrichParsedWords(items, onProgress) {
    const output = items.map(item => ({ ...item }));
    const toLookupIndices = [];

    for (let i = 0; i < output.length; i++) {
      const item = output[i];
      if (!item.needsLookup) continue;

      // 先看是否命中内置精编库
      const builtin = findBuiltinMatch(item.word);
      if (builtin) {
        output[i] = {
          ...item,
          phonetic: item.phonetic || builtin.phonetic,
          briefMeaning: builtin.briefMeaning,
          meanings: builtin.meanings,
          deep: builtin.deep,
          needsLookup: false
        };
      } else {
        toLookupIndices.push(i);
      }
    }

    const totalNeed = toLookupIndices.length;
    if (totalNeed === 0) {
      if (onProgress) onProgress(output.length, output.length);
      return output;
    }

    const hasServer = await checkLocalServer();
    let done = output.length - totalNeed;
    if (onProgress) onProgress(done, output.length);

    if (hasServer) {
      // 分批每 12 个发给本地 server.py，进度条流畅且极快
      const chunkSize = 12;
      for (let start = 0; start < totalNeed; start += chunkSize) {
        const sliceIndices = toLookupIndices.slice(start, start + chunkSize);
        const batchWords = sliceIndices.map(idx => output[idx].word);
        try {
          const results = await lookupBatchViaServer(batchWords);
          sliceIndices.forEach((origIdx, k) => {
            const r = results[k];
            if (r && r.briefMeaning) {
              output[origIdx] = {
                ...output[origIdx],
                phonetic: output[origIdx].phonetic || r.phonetic || '',
                briefMeaning: r.briefMeaning,
                meanings: Array.isArray(r.meanings) && r.meanings.length ? r.meanings : [{ pos: '', def: r.briefMeaning }],
                needsLookup: false
              };
            }
          });
        } catch (err) {
          console.warn('Server batch lookup failed, falling back to browser direct:', err);
          for (const origIdx of sliceIndices) {
            const r = await lookupSingleDirectBrowser(output[origIdx].word);
            if (r && r.briefMeaning) {
              output[origIdx] = {
                ...output[origIdx],
                phonetic: output[origIdx].phonetic || r.phonetic || '',
                briefMeaning: r.briefMeaning,
                meanings: r.meanings,
                needsLookup: false
              };
            }
          }
        }
        done += sliceIndices.length;
        if (onProgress) onProgress(done, output.length);
      }
    } else {
      // 纯浏览器降级：并发 4 个查询
      const concurrency = 4;
      for (let start = 0; start < totalNeed; start += concurrency) {
        const sliceIndices = toLookupIndices.slice(start, start + concurrency);
        await Promise.all(sliceIndices.map(async (origIdx) => {
          const r = await lookupSingleDirectBrowser(output[origIdx].word);
          if (r && r.briefMeaning) {
            output[origIdx] = {
              ...output[origIdx],
              phonetic: output[origIdx].phonetic || r.phonetic || '',
              briefMeaning: r.briefMeaning,
              meanings: r.meanings,
              needsLookup: false
            };
          }
        }));
        done += sliceIndices.length;
        if (onProgress) onProgress(done, output.length);
      }
    }

    return output;
  }

  App.DictLookup = {
    enrichParsedWords,
    checkLocalServer
  };
})(window.LexiApp);

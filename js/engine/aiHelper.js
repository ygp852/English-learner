// 深度精学三合一引擎：内置精编 + 零成本复制提示词解析 + 可选大模型API一键生成
window.LexiApp = window.LexiApp || {};

(function (App) {
  const PROVIDER_PRESETS = {
    deepseek: {
      name: 'DeepSeek（性价比极高，国内直连）',
      baseUrl: 'https://api.deepseek.com/v1/chat/completions',
      model: 'deepseek-chat'
    },
    qwen: {
      name: '通义千问 Qwen（阿里云，国内直连）',
      baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions',
      model: 'qwen-plus'
    },
    kimi: {
      name: 'Kimi / Moonshot（国内直连）',
      baseUrl: 'https://api.moonshot.cn/v1/chat/completions',
      model: 'moonshot-v1-8k'
    },
    openai: {
      name: 'OpenAI (GPT-4o-mini)',
      baseUrl: 'https://api.openai.com/v1/chat/completions',
      model: 'gpt-4o-mini'
    },
    custom: {
      name: '自定义 OpenAI 兼容接口',
      baseUrl: '',
      model: ''
    }
  };

  function buildDeepStudyPrompt(wordObj) {
    const word = typeof wordObj === 'string' ? wordObj : wordObj.word;
    const hint = wordObj && wordObj.briefMeaning ? `（当前简明释义参考：${wordObj.briefMeaning}）` : '';

    return `请帮我为中国英语学习者深度拆解英文单词「${word}」${hint}，特别强调一词多义之间的底层逻辑，以及中国人极其熟悉的经典影视/小说/日常表达语境，让我看一遍就能刻进脑子里。

请严格只返回如下 JSON 格式（不要额外解释文字）：
\`\`\`json
{
  "phonetic": "/音标/",
  "briefMeaning": "最核心的3-5个中文意思，用分号隔开",
  "meanings": [
    { "pos": "词性如 v.", "def": "清晰中文释义" }
  ],
  "coreImage": "用1-2句极具画面感的中文，讲清楚这个词所有意思背后的底层核心意象或词根逻辑",
  "mediaExamples": [
    {
      "source": "🎬 或 📖 中国人熟悉的经典电影/美剧/小说名称",
      "quote": "真实地道或符合该作品风格的英文例句",
      "translation": "自然流畅的中文翻译",
      "note": "一句话点拨该词在这个场景里的精妙用法"
    }
  ],
  "chineseMapping": "这个词对应哪些中国人非常熟悉的中文说法、俗语、成语或日常概念",
  "collocations": [
    { "en": "高频实用搭配", "zh": "中文意思" }
  ],
  "confusables": [
    { "word": "易混词", "diff": "一句话说清怎么区分，绝不再混" }
  ]
}
\`\`\``;
  }

  function parseDeepStudyResponse(rawText) {
    if (!rawText || !rawText.trim()) {
      throw new Error('请先粘贴 AI 返回的内容');
    }

    let cleaned = rawText.trim();
    // 尝试提取 ```json ... ``` 或 ``` ... ``` 代码块
    const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch) {
      cleaned = fenceMatch[1].trim();
    } else {
      // 提取最外层 { ... }
      const firstBrace = cleaned.indexOf('{');
      const lastBrace = cleaned.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace > firstBrace) {
        cleaned = cleaned.slice(firstBrace, lastBrace + 1);
      }
    }

    let parsed;
    try {
      parsed = JSON.parse(cleaned);
    } catch (e) {
      throw new Error('解析失败：没有检测到合法的 JSON 格式，请确保完整复制了 AI 回复的 JSON 代码块。');
    }

    if (!parsed.coreImage && (!Array.isArray(parsed.mediaExamples) || parsed.mediaExamples.length === 0)) {
      throw new Error('内容缺少核心意象或语境例句，请重新生成后再粘贴。');
    }

    const deep = {
      coreImage: String(parsed.coreImage || '').trim(),
      mediaExamples: Array.isArray(parsed.mediaExamples)
        ? parsed.mediaExamples.map(ex => ({
            source: String(ex.source || '🎬 经典语境'),
            quote: String(ex.quote || ''),
            translation: String(ex.translation || ''),
            note: String(ex.note || '')
          })).filter(ex => ex.quote)
        : [],
      chineseMapping: String(parsed.chineseMapping || '').trim(),
      collocations: Array.isArray(parsed.collocations)
        ? parsed.collocations.map(c => ({
            en: String(c.en || ''),
            zh: String(c.zh || '')
          })).filter(c => c.en)
        : [],
      confusables: Array.isArray(parsed.confusables)
        ? parsed.confusables.map(c => ({
            word: String(c.word || ''),
            diff: String(c.diff || '')
          })).filter(c => c.word)
        : []
    };

    const basicPatch = {
      phonetic: parsed.phonetic ? String(parsed.phonetic).trim() : '',
      briefMeaning: parsed.briefMeaning ? String(parsed.briefMeaning).trim() : '',
      meanings: Array.isArray(parsed.meanings)
        ? parsed.meanings.map(m => ({
            pos: String(m.pos || '').trim(),
            def: String(m.def || '').trim()
          })).filter(m => m.def)
        : []
    };

    return { deep, basicPatch };
  }

  async function callChatAPI(messages, settings) {
    const cfg = settings || App.Storage.getSettings();
    if (!cfg.aiApiKey || !cfg.aiApiKey.trim()) {
      throw new Error('尚未配置 API Key。你可以在顶部「⚙️ 设置」中填入 Key，或直接使用下方的“免配置复制提问”零成本方案！');
    }
    const preset = PROVIDER_PRESETS[cfg.aiProvider] || PROVIDER_PRESETS.custom;
    const url = (cfg.aiBaseUrl || preset.baseUrl || '').trim();
    const model = (cfg.aiModel || preset.model || '').trim();

    if (!url || !model) {
      throw new Error('请先在设置中完善 API 接口地址与模型名称。');
    }

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + cfg.aiApiKey.trim()
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7
      })
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`API 请求失败 (${res.status})：${errText.slice(0, 180) || '请检查 Key、余额或网络'}`);
    }

    const data = await res.json();
    const content = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
    if (!content) {
      throw new Error('API 返回内容为空，请重试。');
    }
    return content;
  }

  async function generateDeepStudyViaAPI(wordObj) {
    const prompt = buildDeepStudyPrompt(wordObj);
    const reply = await callChatAPI([
      { role: 'system', content: '你是一位精通中英文化与词源学的顶级英语名师，擅长用中国学习者熟悉的电影、小说和母语思维讲透一词多义。请严格按要求返回合法 JSON。' },
      { role: 'user', content: prompt }
    ]);
    return parseDeepStudyResponse(reply);
  }

  function buildStoryPrompt(wordsList) {
    const wordLines = wordsList.map(w => `- ${w.word}（${w.briefMeaning}）`).join('\n');
    return `我最近在背英语，下面这几个单词老是记不住或容易混淆：
${wordLines}

请你帮我把这些单词全部自然地编进一段【150词左右的精彩英文短故事或美剧式双人对话】里，要求：
1. 情节有趣、有反转或画面感（比如侦探破案、职场谈判、老友聊天）；
2. 每个目标单词在英文里用 **粗体** 标出，尽量用到它最容易考、最有意思的含义；
3. 先给出完整英文故事，再给出自然流畅的中文翻译，最后用列表简短点拨每个词在故事里的意思。`;
  }

  async function generateStoryViaAPI(wordsList) {
    const prompt = buildStoryPrompt(wordsList);
    return await callChatAPI([
      { role: 'system', content: '你是一位擅长编写幽默、有画面感美剧风双语微故事的英语私教。' },
      { role: 'user', content: prompt }
    ]);
  }

  App.AIHelper = {
    PROVIDER_PRESETS,
    buildDeepStudyPrompt,
    parseDeepStudyResponse,
    generateDeepStudyViaAPI,
    buildStoryPrompt,
    generateStoryViaAPI
  };
})(window.LexiApp);

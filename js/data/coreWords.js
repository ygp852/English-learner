// 高频多义核心词库（57个经典多义/顽固核心词，均附完整深度语境精学内容）
window.LexiApp = window.LexiApp || {};

window.LexiApp.CORE_DECK_ID = 'deck_core_polysemy';

window.LexiApp.CORE_DECK_META = {
  id: 'deck_core_polysemy',
  name: '高频多义核心词（精选57词）',
  description: '精选中国人最容易“熟词僻义”或背了又忘的57个高频多义词，每词均配核心意象、经典影视/小说台词与中文对标。',
  isBuiltin: true,
  createdAt: 1700000000000
};

window.LexiApp.CORE_WORDS = [
  {
    id: 'w_run',
    deckId: 'deck_core_polysemy',
    word: 'run',
    phonetic: '/rʌn/',
    briefMeaning: '跑；经营管理；运转；竞选；流淌',
    meanings: [
      { pos: 'v.', def: '跑，奔跑；快速移动' },
      { pos: 'v.', def: '经营，管理（公司、店铺等）' },
      { pos: 'v.', def: '运转，运行（机器、程序）' },
      { pos: 'v.', def: '竞选（公职）' },
      { pos: 'v.', def: '流淌（眼泪、鼻涕、水）；褪色' }
    ],
    deep: {
      coreImage: '底层画面是「持续不断地向前流动、运转」。脚不停迈步是“跑”，流水不停向前是“淌”，机器不停工作是“运转”，带着一家公司持续往前走就是“经营”，一路拉票冲向职位就是“竞选”。',
      mediaExamples: [
        {
          source: '🎬 《阿甘正传》(Forrest Gump)',
          quote: 'Run, Forrest, run!',
          translation: '跑啊，阿甘，快跑！',
          note: '最经典的基础含义“奔跑”，用最直观的画面锚定它的动态感。'
        },
        {
          source: '🎬 《教父》(The Godfather)',
          quote: 'A man who doesn’t spend time with his family can never be a real man — even if he runs a whole empire.',
          translation: '不花时间陪家人的男人算不上真正的男人——哪怕他掌管着整个帝国。',
          note: 'run a business / run an empire 就是“掌舵、经营”，把公司比作不停运转的机器。'
        },
        {
          source: '📺 《纸牌屋》(House of Cards)',
          quote: 'He decided to run for President in the next election.',
          translation: '他决定在下次大选中竞选总统。',
          note: 'run for + 职位 = 竞选，画面就像在政治赛道上起跑冲刺。'
        }
      ],
      chineseMapping: '相当于中文里万金油式的“跑起来/转起来”：让代码“跑起来”(run the code)、把买卖“支棱起来运转”(run a shop)、“流鼻涕”(my nose is running)、甚至“江水奔流”(the river runs)。',
      collocations: [
        { en: 'run out of (time/money)', zh: '用光、耗尽（时间/钱）' },
        { en: 'in the long run', zh: '从长远来看' },
        { en: 'run a risk', zh: '冒风险' },
        { en: 'run into someone', zh: '偶遇某人；撞上难题' }
      ],
      confusables: [
        { word: 'rush', diff: '强调“匆忙、仓促冲刺”；run 更中性，且能引申出经营、运转。' },
        { word: 'operate', diff: '偏正式的“操作/运营/做手术”；日常说“开店/管公司”老外几乎都用 run。' }
      ]
    }
  },
  {
    id: 'w_charge',
    deckId: 'deck_core_polysemy',
    word: 'charge',
    phonetic: '/tʃɑːrdʒ/',
    briefMeaning: '收费；充电；指控；冲锋；负责掌管',
    meanings: [
      { pos: 'v./n.', def: '收费，要价；费用' },
      { pos: 'v./n.', def: '给…充电；电荷，电量' },
      { pos: 'v./n.', def: '指控，控告；罪名' },
      { pos: 'v.', def: '猛冲，冲锋' },
      { pos: 'n.', def: '负责，掌管（in charge of）' }
    ],
    deep: {
      coreImage: '底层画面是「往里面装填东西、压上担子或能量」（源自古法语“装车/装载”）。往电池里装电是“充电”；往你账单上压一笔钱是“收费”；往嫌疑人头上压罪名是“指控”；扛起责任担子就是“负责”；蓄满力量猛撞上去就是“冲锋”。',
      mediaExamples: [
        {
          source: '🎬 《复仇者联盟》(The Avengers)',
          quote: 'Jarvis, how much power do we have left? — Power at 400% capacity, sir. Fully charged.',
          translation: '贾维斯，我们还剩多少能量？——能量达到400%，先生，电量全满。',
          note: '日常最高频的用法之一：charge = 充电、充能。'
        },
        {
          source: '🎬 《肖申克的救赎》(The Shawshank Redemption)',
          quote: 'Andy was charged with a crime he did not commit.',
          translation: '安迪被指控犯下了一桩他根本没做过的罪行。',
          note: 'be charged with + 罪名 = 被指控犯有…罪，美剧律政片每集必出。'
        },
        {
          source: '🎬 《指环王：王者归来》(The Lord of the Rings)',
          quote: 'Ride now! Charge!',
          translation: '策马前进！冲锋！',
          note: '骑兵蓄力向前冲锋，把力量倾泻到敌人身上。'
        }
      ],
      chineseMapping: '记住中文的“压担子/充能”：手机“充电”、商家“收钱”、法院“起诉定罪”、领导“主事负责”(in charge of)，全都是往某个目标身上加压或加料。',
      collocations: [
        { en: 'free of charge', zh: '免费' },
        { en: 'in charge of', zh: '负责、掌管' },
        { en: 'take charge', zh: '接管、扛起大梁' },
        { en: 'be charged with', zh: '被指控犯有…' }
      ],
      confusables: [
        { word: 'change', diff: '只差一个字母 r！change 是“改变/零钱”，charge 带 r 像“冲锋/充电”的劲儿。' },
        { word: 'accuse', diff: 'accuse 偏口头“指责/指控”(accuse sb of)；charge 更偏司法正式“起诉”(charge sb with)。' }
      ]
    }
  },
  {
    id: 'w_address',
    deckId: 'deck_core_polysemy',
    word: 'address',
    phonetic: '/əˈdres/',
    briefMeaning: '地址；解决处理（问题）；发表演说；称呼',
    meanings: [
      { pos: 'n.', def: '地址，住址；电子邮箱地址' },
      { pos: 'v.', def: '处理，着手解决（难题、担忧）' },
      { pos: 'v./n.', def: '向…发表演说；正式演讲' },
      { pos: 'v.', def: '称呼（某人）' }
    ],
    deep: {
      coreImage: '底层画面是「把方向拉直、正面对准目标」（ad- 朝向 + dress 拉直/对准）。把信件对准收件人位置是“地址”；面对听众正面开口是“演说/称呼”；不再逃避、直面一个难题去化解它就是“处理解决”。',
      mediaExamples: [
        {
          source: '🎤 历史经典演讲 · 林肯《葛底斯堡演说》',
          quote: 'The Gettysburg Address is one of the most famous speeches in history.',
          translation: '《葛底斯堡演说》是历史上最著名的演讲之一。',
          note: '作名词时除了“地址”，常指非常正式的“国情咨文/公开演说”。'
        },
        {
          source: '📺 《傲骨贤妻 / 职场美剧常见表达》',
          quote: 'We need to address the elephant in the room right now.',
          translation: '我们现在必须直面这个大家都心知肚明却避而不谈的大问题。',
          note: 'address the problem / issue 是职场和雅思写作最地道的“解决、应对问题”。'
        }
      ],
      chineseMapping: '动词 address 最像中文里的“直面并解决”或“正面回应”。别老只会说 solve the problem，老外开会 80% 说 address the issue。',
      collocations: [
        { en: 'address an issue / concern', zh: '解决一个问题 / 回应担忧' },
        { en: 'deliver an address', zh: '发表正式演说' },
        { en: 'address someone as...', zh: '称呼某人为…' }
      ],
      confusables: [
        { word: 'dress', diff: 'dress 本意也是“整理弄直”，所以引申为穿衣打扮、给沙拉拌酱、给伤口包扎。' },
        { word: 'solve', diff: 'solve 侧重算出最终答案；address 侧重“正视并着手应对”复杂现实问题。' }
      ]
    }
  },
  {
    id: 'w_deliver',
    deckId: 'deck_core_polysemy',
    word: 'deliver',
    phonetic: '/dɪˈlɪvər/',
    briefMeaning: '递送外卖快递；发表演讲；兑现承诺；接生',
    meanings: [
      { pos: 'v.', def: '递送，投递（快递、外卖、货物）' },
      { pos: 'v.', def: '发表（演讲、致辞）' },
      { pos: 'v.', def: '兑现（承诺），交出（成果）' },
      { pos: 'v.', def: '接生，分娩' }
    ],
    deep: {
      coreImage: '底层画面是「把本来在内部或手里的东西，完整交到外界/对方手上」。把包裹交到顾客手里是“送快递”；把心里的话完整送到听众耳边是“发表演讲”；把画过的大饼变成真结果交出来是“兑现承诺”；把胎儿从母体平安交到世界就是“接生”。',
      mediaExamples: [
        {
          source: '📺 《硅谷》(Silicon Valley) / 职场高频',
          quote: 'Don’t just make big promises—you have to actually deliver.',
          translation: '别光画大饼——你得真把结果交出来。',
          note: '职场里夸一个人靠谱最常用的词就是 He always delivers（他从不掉链子，说到做到）。'
        },
        {
          source: '🎬 《国王的演讲》(The King’s Speech)',
          quote: 'He had to deliver a live radio speech to the entire nation.',
          translation: '他必须向全国人民发表一场广播直播演讲。',
          note: '“发表演讲”最地道搭配不是 say a speech，而是 deliver a speech。'
        }
      ],
      chineseMapping: '相当于中文职场里常说的“交付”和“落地”！不管是“送外卖交付”、“交付项目成果”，还是“兑现诺言”，全都能用 deliver。',
      collocations: [
        { en: 'deliver a speech', zh: '发表演讲' },
        { en: 'deliver on a promise', zh: '兑现承诺' },
        { en: 'deliver results', zh: '交出业绩/成果' },
        { en: 'deliver a baby', zh: '接生/生孩子' }
      ],
      confusables: [
        { word: 'send', diff: 'send 只管“寄出去”；deliver 强调“安全送到对方手里并签收落地”。' }
      ]
    }
  },
  {
    id: 'w_figure',
    deckId: 'deck_core_polysemy',
    word: 'figure',
    phonetic: '/ˈfɪɡjər/',
    briefMeaning: '数字；重要人物；身材体型；认为；弄明白',
    meanings: [
      { pos: 'n.', def: '数字，数据；金额' },
      { pos: 'n.', def: '人物，人影；雕像' },
      { pos: 'n.', def: '身材，体形；图形图表' },
      { pos: 'v.', def: '认为，估计；计算' },
      { pos: 'phr.', def: 'figure out 弄明白，想出办法' }
    ],
    deep: {
      coreImage: '底层画面是「被勾勒出来的轮廓与形状」。人的身体轮廓是“身材”；在人群中有清晰轮廓、叫得上号的是“大人物”；纸上的几何轮廓是“图表”；阿拉伯数字最初就是特定形状的符号所以叫“数字”；在脑子里把事情的轮廓拼凑出来就是“估算/想明白(figure out)”。',
      mediaExamples: [
        {
          source: '🎬 《疯狂动物城》(Zootopia)',
          quote: 'We’ll figure it out. We always do.',
          translation: '我们总会想出办法的，我们一向如此。',
          note: 'figure out 是美剧电影里出现频率最高的短语之一，表示“搞明白、解决”。'
        },
        {
          source: '📺 《老友记》(Friends)',
          quote: 'Go figure!',
          translation: '你琢磨琢磨吧！（真是奇了怪了！）',
          note: '极其地道的美式口语，遇到让人哭笑不得、难以理解的事时随口一句 Go figure!'
        },
        {
          source: '📖 职场与财经新闻高频',
          quote: 'She earned a six-figure salary before turning thirty.',
          translation: '她在三十岁之前就拿到了六位数的年薪。',
          note: 'six-figure（六位数）是英语里说高薪的标准说法。'
        }
      ],
      chineseMapping: '一词撑起四个中文高频词：“数据”、“大人物”(key figure)、“好身材”(keep one’s figure)、“琢磨透”(figure out)。',
      collocations: [
        { en: 'figure out', zh: '想明白，弄清楚，解决' },
        { en: 'a public figure', zh: '公众人物' },
        { en: 'a six-figure income', zh: '六位数收入' },
        { en: 'watch one’s figure', zh: '保持身材' }
      ],
      confusables: [
        { word: 'finger', diff: '千万别看混！finger 有 n 是“手指”，figure 是“数字/人物/身材”。' }
      ]
    }
  },
  {
    id: 'w_matter',
    deckId: 'deck_core_polysemy',
    word: 'matter',
    phonetic: '/ˈmætər/',
    briefMeaning: '要紧、有关系；事情、问题；物质',
    meanings: [
      { pos: 'v.', def: '要紧，有重大影响，重要' },
      { pos: 'n.', def: '事情，问题，事态' },
      { pos: 'n.', def: '物质，材料（物理/化学概念）' }
    ],
    deep: {
      coreImage: '底层画面是「实实在在有分量的东西」（源自词根“母亲/木材”，即构筑万物的实料）。物理世界有分量的实料叫“物质”；生活里实打实要处理的叫“事情”；作动词表示“有分量”，也就是“很重要、要紧”。',
      mediaExamples: [
        {
          source: '🎬 《哈利·波特与火焰杯》(Harry Potter)',
          quote: 'It matters not what someone is born, but what they grow to be.',
          translation: '重要的不是一个人出身如何，而是他成长为什么样的人。',
          note: '邓布利多的经典金句！matter 作动词比 be important 有力得多。'
        },
        {
          source: '🎬 《星际穿越》(Interstellar)',
          quote: 'Dark matter makes up most of the universe.',
          translation: '暗物质构成了宇宙的大部分。',
          note: '在科幻和科普语境里，matter 就是“物质”。'
        }
      ],
      chineseMapping: '作动词就是中文的“算数/要紧/在乎”（It doesn’t matter = 没关系/无所谓）；名词就是“事儿”（What’s the matter = 怎么回事）。',
      collocations: [
        { en: 'as a matter of fact', zh: '事实上，说实在的' },
        { en: 'a matter of time', zh: '只是时间问题' },
        { en: 'no matter what', zh: '无论什么' },
        { en: 'a matter of life and death', zh: '生死攸关的大事' }
      ],
      confusables: [
        { word: 'master', diff: '多了一个 s 是“大师/精通”；matter 两个 t 是“要紧/事情/物质”。' }
      ]
    }
  },
  {
    id: 'w_subject',
    deckId: 'deck_core_polysemy',
    word: 'subject',
    phonetic: '/ˈsʌbdʒɪkt/',
    briefMeaning: '主题；学科；实验对象/国民；易受…影响的',
    meanings: [
      { pos: 'n.', def: '主题，话题；主语' },
      { pos: 'n.', def: '学科，科目' },
      { pos: 'n.', def: '实验对象；君主制下的国民/臣民' },
      { pos: 'adj.', def: '受…支配的；易受…影响的（be subject to）' }
    ],
    deep: {
      coreImage: '拆开看词根：sub-（在下面）+ ject（扔、放）=「被放在下面接受审视或支配的对象」。放在课桌下被研究的是“学科/主题”；放在显微镜或实验台下的是“实验对象”；处在国王统治之下的是“臣民”；处在规则或风险之下就是“受…约束/易受…影响”。',
      mediaExamples: [
        {
          source: '📺 《老友记》(Friends)',
          quote: 'Can we please change the subject?',
          translation: '咱们能换个话题吗？',
          note: '日常聊到尴尬处，最常用的救场句就是 change the subject。'
        },
        {
          source: '✈️ 机场/合同/公告牌高频句',
          quote: 'Prices and schedules are subject to change without notice.',
          translation: '价格与时刻表可能会变动，恕不另行通知。',
          note: 'be subject to 是考研、雅思和出国旅行说明书里出现率极高的黄金搭配！'
        }
      ],
      chineseMapping: '核心感就是“处于…之下”：既可以是“被讨论的题目/学科”，也可以是合同里常见的“须服从/可能变动”(subject to)。',
      collocations: [
        { en: 'be subject to', zh: '受…约束；易遭受…；以…为准' },
        { en: 'change the subject', zh: '转移话题' },
        { en: 'test subject', zh: '实验对象（科幻片常客）' }
      ],
      confusables: [
        { word: 'object', diff: 'ob-（对面）+ ject（扔）= 摆在对面的“物体/目标”，作动词是“反对”。' }
      ]
    }
  },
  {
    id: 'w_cover',
    deckId: 'deck_core_polysemy',
    word: 'cover',
    phonetic: '/ˈkʌvər/',
    briefMeaning: '覆盖；新闻报道；够付费用；涵盖；翻唱',
    meanings: [
      { pos: 'v./n.', def: '覆盖，遮盖；封面，盖子' },
      { pos: 'v.', def: '采访，报道（新闻事件）' },
      { pos: 'v.', def: '（钱）足够支付；包含，涵盖' },
      { pos: 'v./n.', def: '掩护（队友）；翻唱（歌曲）' }
    ],
    deep: {
      coreImage: '底层画面是「像一张大毯子一样把某样东西完整罩住」。毯子罩住书本是“封面”；钱能罩住所有开销就是“够付费用”；记者把事件方方面面都罩进稿子里是“报道”；战场火力罩住队友是“掩护”；把别人的歌套上自己的声音就是“翻唱”。',
      mediaExamples: [
        {
          source: '🎬 《拯救大兵瑞恩》/ 警匪动作片经典台词',
          quote: 'Cover me! I’m going in!',
          translation: '掩护我！我要冲进去了！',
          note: '看动作片或打游戏必听的一句：Cover me = 掩护我！'
        },
        {
          source: '📺 《老友记》/ 日常请客高频',
          quote: 'Don’t worry about the bill, I’ve got it covered.',
          translation: '账单别操心，我来买单（我包了）。',
          note: 'I’ve got you covered 超级地道，意思是“包在我身上 / 我替你兜底”。'
        }
      ],
      chineseMapping: '中国人互联网职场已经直接音译借用了这个词——“我来 cover 一下”，意思就是“兜底、顶上、覆盖掉”。',
      collocations: [
        { en: 'cover the cost', zh: '支付/抵消成本' },
        { en: 'cover a story', zh: '报道一则新闻' },
        { en: 'I’ve got you covered', zh: '包在我身上，我给你兜底' },
        { en: 'cover a distance', zh: '走完一段路程' }
      ],
      confusables: [
        { word: 'discover', diff: 'dis-（去掉）+ cover（盖子）= 把盖子掀开 → “发现”！' },
        { word: 'recover', diff: 're-（重新）+ cover = 重新把元气盖回来 → “恢复、康复”。' }
      ]
    }
  },
  {
    id: 'w_strike',
    deckId: 'deck_core_polysemy',
    word: 'strike',
    phonetic: '/straɪk/',
    briefMeaning: '敲击撞击；罢工；突然想到；给人深刻印象',
    meanings: [
      { pos: 'v./n.', def: '击打，撞击；袭击；钟敲响' },
      { pos: 'n./v.', def: '罢工' },
      { pos: 'v.', def: '（灵感、念头）突然闪现，猛然想到' },
      { pos: 'v.', def: '给…留下深刻印象；达成（协议）' }
    ],
    deep: {
      coreImage: '底层画面是「猛地一下撞击过来」。闪电撞下来是“雷击”；工人突然放下工具停摆就像给老板来了一记重击，叫“罢工”；一个绝妙念头啪地撞进脑子叫“突然想到”；某种气质猛地击中你的心叫“留下深刻印象”。',
      mediaExamples: [
        {
          source: '🎬 《星球大战》(Star Wars)',
          quote: 'The Empire Strikes Back.',
          translation: '帝国反击战。',
          note: 'strike back = 反击，画面感极具力量。'
        },
        {
          source: '📖 经典侦探小说《福尔摩斯探案集》风格',
          quote: 'It suddenly struck me that the witness had been lying all along.',
          translation: '我突然灵光一闪，意识到那个证人从头到尾都在撒谎。',
          note: 'It struck me that... 比 I suddenly thought 传神一百倍，就像“一道闪电劈醒了我”。'
        }
      ],
      chineseMapping: '相当于中文里极有冲击力的“击中”：被雷击、被灵感击中（灵光乍现）、被气质击中（印象深刻），以及棒球里的“三振出局”(three strikes)。',
      collocations: [
        { en: 'go on strike', zh: '举行罢工' },
        { en: 'strike a balance', zh: '取得平衡' },
        { en: 'strike a deal', zh: '达成交易/协议' },
        { en: 'It strikes me that...', zh: '我突然觉得/意识到…' }
      ],
      confusables: [
        { word: 'strict', diff: 'strict 是“严格的”，strike 是“打击/罢工/灵光一闪”。' }
      ]
    }
  },
  {
    id: 'w_bear',
    deckId: 'deck_core_polysemy',
    word: 'bear',
    phonetic: '/ber/',
    briefMeaning: '熊；忍受；承担责任；生育/结出果实',
    meanings: [
      { pos: 'n.', def: '熊；（股市）看跌的人/熊市' },
      { pos: 'v.', def: '忍受，容忍（常用于否定/疑问句）' },
      { pos: 'v.', def: '承担（费用、责任），支撑（重量）' },
      { pos: 'v.', def: '生育；结出（果实）；带有（印记）' }
    ],
    deep: {
      coreImage: '作动词时的底层画面是「托举着、扛在身上」（和名词“熊”其实词源不同，但可以联想到大熊壮实能扛重物！）。扛住痛苦是“忍受”；扛起后果是“承担”；母体怀胎十月托举新生命是“生育”（所以出生是 born）；果树枝头托着果子是“结果实”。',
      mediaExamples: [
        {
          source: '🎬 《泰坦尼克号》/ 经典情感台词',
          quote: 'I can’t bear the thought of losing you.',
          translation: '我一想到可能会失去你，就痛苦得无法忍受。',
          note: 'can’t bear (doing/to do) 是表达“受不了”时极其富有情感张力的词。'
        },
        {
          source: '📖 《圣经》与日常励志金句',
          quote: 'Hard work will eventually bear fruit.',
          translation: '辛勤的付出终将结出硕果。',
          note: 'bear fruit = 结出果实、见到成效，写作文和职场复盘都非常高级。'
        }
      ],
      chineseMapping: '记住中文里的“扛得住”和“开花结果”：受不了(can’t bear)、牢记在心(bear in mind)、承担责任(bear the responsibility)。',
      collocations: [
        { en: 'bear in mind', zh: '牢记在心' },
        { en: 'bear with me', zh: '请耐心听我说/请多担待' },
        { en: 'bear fruit', zh: '结出硕果，见成效' },
        { en: 'bear a resemblance to', zh: '与…有几分相似' }
      ],
      confusables: [
        { word: 'bare', diff: '发音相同，拼写不同！bare 是“光秃秃的、裸露的”(bare hands 赤手空拳)。' }
      ]
    }
  },
  {
    id: 'w_engage',
    deckId: 'deck_core_polysemy',
    word: 'engage',
    phonetic: '/ɪnˈɡeɪdʒ/',
    briefMeaning: '吸引注意力；参与投入；订婚；雇佣；交战',
    meanings: [
      { pos: 'v.', def: '吸引住（注意力、兴趣）' },
      { pos: 'v.', def: '参加，从事，投入（engage in）' },
      { pos: 'v.', def: '订婚（be engaged to）' },
      { pos: 'v.', def: '雇佣；与…交战；（齿轮）咬合' }
    ],
    deep: {
      coreImage: '底层画面是「像两个齿轮“咔哒”一声咬合在一起、绑定承诺」（en- 进入 + gage 抵押/契约）。两个齿轮咬合了，人就被牢牢吸进去了——情感上彼此契约咬合是“订婚”；注意力被内容咬住是“引人入胜”；整个人投身进去是“参与”；两支军队咬在一起就是“交火”。',
      mediaExamples: [
        {
          source: '📺 《老友记》(Friends)',
          quote: 'We’re engaged!',
          translation: '我们订婚啦！',
          note: 'be engaged 是最常见用法之一，表示两个人的关系正式“绑定契约”。'
        },
        {
          source: '🎬 《星际迷航》(Star Trek)',
          quote: 'Make it so. Engage!',
          translation: '就这么办，启动引擎！',
          note: '皮卡德舰长的标志性口头禅！这里的 engage 就是让曲速引擎的动力系统“咬合启动”。'
        }
      ],
      chineseMapping: '很像中文互联网说的“高粘性/深度参与/拉满互动”（engaging content = 让人上头停不下来的内容）。',
      collocations: [
        { en: 'engage in', zh: '参与、从事' },
        { en: 'be engaged to sb', zh: '与某人订婚' },
        { en: 'an engaging story', zh: '引人入胜的故事' },
        { en: 'user engagement', zh: '用户参与度/活跃度' }
      ],
      confusables: [
        { word: 'encourage', diff: '长得有点像但意思完全不同：encourage 是“鼓励”，engage 是“咬合/参与/订婚”。' }
      ]
    }
  },
  {
    id: 'w_compromise',
    deckId: 'deck_core_polysemy',
    word: 'compromise',
    phonetic: '/ˈkɑːmprəmaɪz/',
    briefMeaning: '妥协折中；危及、损害、泄露（安全/原则）',
    meanings: [
      { pos: 'n./v.', def: '妥协，折中，让步' },
      { pos: 'v.', def: '危及，损害，使陷入危险（常考熟词僻义！）' },
      { pos: 'v.', def: '（秘密/安全系统）被攻破，泄露' }
    ],
    deep: {
      coreImage: '拆开看：com-（共同）+ promise（承诺）=「双方各退一步达成共同约定」。在谈判桌上各退一步是“妥协”；但如果你在原则、底线、安全防线上也退了一步，那就变成了“失守、危及、被攻破”！',
      mediaExamples: [
        {
          source: '🎬 《碟中谍》(Mission: Impossible)',
          quote: 'Abort the mission! Your cover has been compromised!',
          translation: '中止任务！你的卧底身份暴露了！',
          note: '谍战片和网络安全里最高频的用法！这里绝不是“妥协”，而是“防线失守、身份暴露”。'
        },
        {
          source: '📺 《纸牌屋 / 谈判剧高频》',
          quote: 'A good compromise leaves both sides a little unhappy.',
          translation: '一个好的妥协方案，往往让双方都有点不痛快。',
          note: '这是最经典的“折中、各退一步”的含义。'
        }
      ],
      chineseMapping: '记住一正一反两张脸：跟人协商叫“各退一步（妥协）”，但原则/健康/安全一旦退步，就叫“底线失守（危及/暴露）”。',
      collocations: [
        { en: 'reach a compromise', zh: '达成妥协' },
        { en: 'compromise one’s principles', zh: '违背/放弃原则' },
        { en: 'compromise security / safety', zh: '危及安全' },
        { en: 'a compromised account', zh: '被盗/泄露的账号' }
      ],
      confusables: [
        { word: 'promise', diff: 'promise 是单方承诺；compromise 是双方互相让步的约定（或底线失守）。' }
      ]
    }
  },
  {
    id: 'w_credit',
    deckId: 'deck_core_polysemy',
    word: 'credit',
    phonetic: '/ˈkredɪt/',
    briefMeaning: '信用；功劳、赞扬；学分；存款入账；演职员表',
    meanings: [
      { pos: 'n.', def: '信用，信贷（credit card）' },
      { pos: 'n./v.', def: '功劳，赞扬；把功劳归于（credit A to B）' },
      { pos: 'n.', def: '（大学）学分' },
      { pos: 'n.', def: '电影片尾的演职员名单（credits）' }
    ],
    deep: {
      coreImage: '词根 cred =「相信、信任」（跟 incredible 难以置信同源）。银行相信你会还钱给你“信用额度”；学校认可你学懂了给你“学分”；大家认可事情是你干成的给你“功劳”；电影片尾列出每个值得被认可的人叫“演职员表(credits)”。',
      mediaExamples: [
        {
          source: '🎬 漫威电影影迷日常',
          quote: 'Don’t leave yet! There’s a post-credits scene!',
          translation: '别急着走！片尾字幕后面还有彩蛋！',
          note: 'post-credits scene = 片尾彩蛋，credits 就是电影最后滚动的演职员鸣谢表。'
        },
        {
          source: '📺 职场美剧常见表达',
          quote: 'Give credit where credit is due.',
          translation: '该是谁的功劳，就得算在谁头上（论功行赏）。',
          note: 'take credit for = 揽功/领功，职场极其常用。'
        }
      ],
      chineseMapping: '核心就两个字——“认可”：银行认可你（信用）、老师认可你（学分）、老板认可你（功劳）、剧组认可你（署名）。',
      collocations: [
        { en: 'take credit for', zh: '把…的功劳揽到自己身上' },
        { en: 'give credit to', zh: '把功劳归于；赞扬' },
        { en: 'to one’s credit', zh: '值得赞扬的是' },
        { en: 'post-credits scene', zh: '电影片尾彩蛋' }
      ],
      confusables: [
        { word: 'credible', diff: '同源词！credible = 可信的；incredible = 难以置信的/太棒了。' }
      ]
    }
  },
  {
    id: 'w_account',
    deckId: 'deck_core_polysemy',
    word: 'account',
    phonetic: '/əˈkaʊnt/',
    briefMeaning: '账户；叙述报告；占（比例）；解释说明',
    meanings: [
      { pos: 'n.', def: '银行账户，网站账号；账目' },
      { pos: 'n.', def: '描述，叙述，详细报道' },
      { pos: 'phr.', def: 'account for 占（一定比例）；解释…的原因' },
      { pos: 'phr.', def: 'take... into account 把…考虑在内' }
    ],
    deep: {
      coreImage: '拆开看：ac- + count（数数、算账）=「把每一笔账清清楚楚算明白、交代清楚」。在银行里记清收支叫“账户”；把事情来龙去脉交代清楚叫“叙述/解释(account for)”；算一算某部分在总数里算几成就是“占比例(account for)”。',
      mediaExamples: [
        {
          source: '📖 经典新闻与雅思图表写作',
          quote: 'Online shopping now accounts for over 40% of total retail sales.',
          translation: '网购如今占到了零售总额的40%以上。',
          note: 'account for 表示“占比”是所有图表分析的绝对高频王。'
        },
        {
          source: '🎬 《神探夏洛克》(Sherlock) 破案语境',
          quote: 'How do you account for the missing twenty minutes?',
          translation: '那凭空消失的二十分钟，你怎么解释？',
          note: '警察盘问嫌犯时常说 account for，意思就是“把这笔时间账给我交代清楚”。'
        }
      ],
      chineseMapping: '记住中文的“算账”和“交代”：开个户记账(account)、算进考虑范围(take into account)、交代原因/占比(account for)。',
      collocations: [
        { en: 'account for', zh: '占（比例）；解释…的原因' },
        { en: 'take... into account', zh: '把…考虑进去' },
        { en: 'on account of', zh: '由于，因为' },
        { en: 'on no account', zh: '绝不（放句首常倒装）' }
      ],
      confusables: [
        { word: 'amount', diff: 'amount 是“数量、总额”(amount to 总计达)；account 带 c(count) 强调“账户/解释/占比”。' }
      ]
    }
  },
  {
    id: 'w_fine',
    deckId: 'deck_core_polysemy',
    word: 'fine',
    phonetic: '/faɪn/',
    briefMeaning: '好的；精细的/微小的；罚款',
    meanings: [
      { pos: 'adj.', def: '好的，不错的，身体健康的' },
      { pos: 'adj.', def: '精致的，优质的；细微的，细小的（细雨/细沙）' },
      { pos: 'n./v.', def: '罚款；对…处以罚款' }
    ],
    deep: {
      coreImage: '源自词根 fin（终点、完成，同 finish / final）。把一件作品打磨到尽头、做到极致，就成了“精致优良的、细微的”；而在法律纠纷里，付一笔钱把案子“画上句号、了结掉”，这就是“罚款”！',
      mediaExamples: [
        {
          source: '📺 《老友记》(Friends) Ross 名场面',
          quote: 'I’m fine! Totally fine!',
          translation: '我挺好的！完全没事！（嘴硬版）',
          note: '英文里说 I’m fine 语气微妙，有时真没事，有时像中文说“我没事挺好的”其实是强颜欢笑。'
        },
        {
          source: '🎬 《疯狂动物城》(Zootopia)',
          quote: 'You’re parked illegally. That’s going to be a heavy fine.',
          translation: '你违章停车了，这会是一笔高额罚款。',
          note: '朱迪贴罚单的场景！traffic fine = 交通罚款，parking fine = 违停罚款。'
        }
      ],
      chineseMapping: '除了“好”，重点记住两个熟词僻义：①“精雕细琢/微细”（fine art 美术、fine print 合同小字）；②“花钱了事”（交罚款）。',
      collocations: [
        { en: 'fine art / fine dining', zh: '纯艺术 / 高端精致餐饮' },
        { en: 'the fine print', zh: '合同里藏着坑的细小条款' },
        { en: 'a fine line between A and B', zh: 'A和B之间只有一线之隔' },
        { en: 'pay a heavy fine', zh: '缴纳巨额罚款' }
      ],
      confusables: [
        { word: 'find', diff: 'find 是“找到”；fine 是“好的/精细的/罚款”。' }
      ]
    }
  },
  {
    id: 'w_novel',
    deckId: 'deck_core_polysemy',
    word: 'novel',
    phonetic: '/ˈnɑːvl/',
    briefMeaning: '长篇小说；新奇的、前所未有的',
    meanings: [
      { pos: 'n.', def: '（长篇）小说' },
      { pos: 'adj.', def: '新颖的，新奇的，前所未见的' }
    ],
    deep: {
      coreImage: '词根 nov =「新」（跟 innovate 创新、renovate 翻新同源）。形容词“新奇的”才是它本来的意思！几百年前欧洲出现了一种跟古代史诗完全不同的“新式故事体裁”，大家叫它 novel，久而久之就成了“小说”的专称。',
      mediaExamples: [
        {
          source: '📰 全球新闻与科普高频',
          quote: 'Scientists proposed a novel approach to clean energy storage.',
          translation: '科学家们提出了一种全新的清洁能源储存方案。',
          note: '考研阅读和科技文章里，看到 a novel idea / approach 千万别翻译成“小说想法”，是“新颖的办法”！'
        },
        {
          source: '📖 《傲慢与偏见》(Pride and Prejudice)',
          quote: 'Pride and Prejudice remains one of the most beloved novels in English literature.',
          translation: '《傲慢与偏见》依然是英国文学史上最受喜爱的长篇小说之一。',
          note: '注意：英文里短篇小说叫 short story，novel 特指长篇小说。'
        }
      ],
      chineseMapping: '记住词根 nov = 新！你一定听过“新型冠状病毒”英文叫 novel coronavirus——这里的 novel 就是“新型的、前所未见的”。',
      collocations: [
        { en: 'a novel approach / idea', zh: '新颖的方法/想法' },
        { en: 'science fiction novel', zh: '科幻小说' },
        { en: 'novelty', zh: '新奇感，新鲜事物' }
      ],
      confusables: [
        { word: 'noble', diff: 'noble 是“高贵的、贵族的”；novel 是“小说/新奇的”。' }
      ]
    }
  },
  {
    id: 'w_fair',
    deckId: 'deck_core_polysemy',
    word: 'fair',
    phonetic: '/fer/',
    briefMeaning: '公平的；集市/博览会；相当不错的；白皙/晴朗的',
    meanings: [
      { pos: 'adj.', def: '公平的，公正的，合理的' },
      { pos: 'n.', def: '集市，游园会，商品交易会/博览会' },
      { pos: 'adj.', def: '相当的，还不错的（不是顶好但过得去）' },
      { pos: 'adj.', def: '（皮肤/头发）浅色白皙的；（天气）晴朗的' }
    ],
    deep: {
      coreImage: '最初的意思是「明朗、清澈、赏心悦目」。天气明朗是“晴天”；肤色明亮是“白皙”；处事光明磊落不偏心是“公平”；而名词“集市”(来自拉丁语节日 feria) 则是古代大家趁节日聚在一起赶集交易。',
      mediaExamples: [
        {
          source: '🎬 《白雪公主》(Snow White)',
          quote: 'Mirror, mirror on the wall, who’s the fairest of them all?',
          translation: '魔镜啊魔镜，谁是世上最美的人？',
          note: '经典童话里 fair 就是“美丽动人、肌肤胜雪”的意思！'
        },
        {
          source: '🌍 中国人超熟悉的商业盛会',
          quote: 'The Canton Fair attracts buyers from all over the world.',
          translation: '广交会吸引了来自世界各地的采购商。',
          note: '广交会 = Canton Fair，书展 = book fair，招聘会 = job fair！'
        }
      ],
      chineseMapping: '生活里最常用一句 Fair enough! 相当于中文的“行吧，有道理 / 公平合理 / 说得过去”。',
      collocations: [
        { en: 'Fair enough!', zh: '有道理 / 行吧，说得过去' },
        { en: 'book fair / job fair', zh: '书展 / 招聘会' },
        { en: 'a fair amount of', zh: '相当数量的' },
        { en: 'play fair', zh: '公平竞争，不耍阴招' }
      ],
      confusables: [
        { word: 'fare', diff: '同音不同字！fare 是“车费/船费/机票钱”(taxi fare)。' }
      ]
    }
  },
  {
    id: 'w_mean',
    deckId: 'deck_core_polysemy',
    word: 'mean',
    phonetic: '/miːn/',
    briefMeaning: '意思是/打算；刻薄小气的；平均的；手段方法(means)',
    meanings: [
      { pos: 'v.', def: '意思是，意味着；打算，本意是' },
      { pos: 'adj.', def: '刻薄的，不友善的；吝啬小气的' },
      { pos: 'adj./n.', def: '平均的；平均值' },
      { pos: 'n.', def: 'means（单复数同形）方法，手段，财力' }
    ],
    deep: {
      coreImage: '这里其实住着两层画面：① 动词来自“心中所想”，所以是“意图、意思”；② 形容词来自“居中/普通/低下”，居中就是“平均值”，品格低下就是“刻薄小气”，而在起点和终点“中间”搭桥的东西就是“手段方法(means)”。',
      mediaExamples: [
        {
          source: '🎬 《贱女孩》(Mean Girls)',
          quote: 'Mean Girls is a classic American teen comedy.',
          translation: '《贱女孩》是一部经典的美国青春喜剧。',
          note: '电影片名直接帮你秒记形容词 mean = 刻薄、尖酸、欺负人的！'
        },
        {
          source: '📺 日常美剧道歉高频句',
          quote: 'I didn’t mean to hurt your feelings.',
          translation: '我不是故意要伤你心的。',
          note: 'not mean to do = 不是故意的，几乎每部剧都会出现。'
        }
      ],
      chineseMapping: '中文说一个人“真刻薄/太损了”就是 That’s so mean!；说“不择手段”则是 by any means necessary。',
      collocations: [
        { en: 'by all means', zh: '当然可以，务必' },
        { en: 'by no means', zh: '绝不，一点也不' },
        { en: 'a means to an end', zh: '达到目的的手段' },
        { en: 'mean business', zh: '是动真格的，不是开玩笑' }
      ],
      confusables: [
        { word: 'meaning', diff: 'meaning 是“意义”；means（带 s）是“手段、方式、收入”。' }
      ]
    }
  },
  {
    id: 'w_spring',
    deckId: 'deck_core_polysemy',
    word: 'spring',
    phonetic: '/sprɪŋ/',
    briefMeaning: '春天；弹簧；泉水；突然跳起/涌现',
    meanings: [
      { pos: 'n.', def: '春天，春季' },
      { pos: 'n.', def: '弹簧，发条' },
      { pos: 'n.', def: '泉，温泉（hot spring）' },
      { pos: 'v.', def: '突然跳起，弹起；突然涌现（spring up）' }
    ],
    deep: {
      coreImage: '底层画面是「积蓄力量后“嘣”地一下往上冒出来」！草木从冻土里冒出来是“春天”；地下水从石头缝里冒出来是“泉水”；压扁后能“嘣”地弹起来的是“弹簧”；雨后春笋般冒出来就是 spring up！',
      mediaExamples: [
        {
          source: '🎬 《千与千寻》(Spirited Away) 场景联想',
          quote: 'The bathhouse is famous for its magical hot springs.',
          translation: '汤屋以其神奇的温泉闻名。',
          note: 'hot spring = 温泉，记住水从地下“涌出来”的感觉。'
        },
        {
          source: '📰 商业新闻高频',
          quote: 'Coffee shops have sprung up on almost every street corner.',
          translation: '几乎每个街角都如雨后春笋般冒出了咖啡馆。',
          note: 'spring up 就是中文“如雨后春笋般涌现”的最地道英文对应！'
        }
      ],
      chineseMapping: '一个动作串起四个意思——“往上蹦/往外冒”：万物冒头（春天）、清水冒头（泉水）、铁丝回弹（弹簧）、新事物冒头（spring up）。',
      collocations: [
        { en: 'spring up', zh: '如雨后春笋般涌现' },
        { en: 'spring to mind', zh: '突然浮现在脑海里' },
        { en: 'hot spring', zh: '温泉' },
        { en: 'spring into action', zh: '立刻投入行动' }
      ],
      confusables: [
        { word: 'string', diff: '只差一个字母！string 是“细绳/琴弦/一串”；spring 带 p 像“啪地弹起”。' }
      ]
    }
  },
  {
    id: 'w_board',
    deckId: 'deck_core_polysemy',
    word: 'board',
    phonetic: '/bɔːrd/',
    briefMeaning: '木板；董事会/委员会；登机上船；寄宿膳宿',
    meanings: [
      { pos: 'n.', def: '木板，黑板，公告牌' },
      { pos: 'n.', def: '董事会，委员会（board of directors）' },
      { pos: 'v.', def: '登上（飞机、火车、船）' },
      { pos: 'n./v.', def: '伙食，寄宿（room and board 食宿）' }
    ],
    deep: {
      coreImage: '底层画面就是「一块大木板」！古代大船的甲板是木板，踏上甲板就叫“登船/登机(board)”；以前人们围着一张长木桌开会决定公司大事，这群人就叫“董事会(board)”；老式餐桌也是一块木板，所以“包吃包住”叫 room and board。',
      mediaExamples: [
        {
          source: '🎬 《泰坦尼克号》(Titanic)',
          quote: 'All passengers are now boarding the Titanic!',
          translation: '所有乘客现在正在登上泰坦尼克号！',
          note: '机场广播天天听：Now boarding at Gate 12（12号登机口开始登机），登机牌就是 boarding pass。'
        },
        {
          source: '📺 《继承之战》(Succession) / 商战剧',
          quote: 'The board voted to remove the CEO.',
          translation: '董事会投票罢免了首席执行官。',
          note: 'the board 在商业语境下特指“董事会”。'
        }
      ],
      chineseMapping: '记住“上船/上桌”两大画面：职场新员工入职叫 onboarding（拉你上船），全体一致或全面推行叫 across the board（一刀切/全面）。',
      collocations: [
        { en: 'on board', zh: '在船上/飞机上；赞同加入（团队）' },
        { en: 'boarding pass', zh: '登机牌' },
        { en: 'across the board', zh: '全面地，无一例外地' },
        { en: 'room and board', zh: '食宿' }
      ],
      confusables: [
        { word: 'broad', diff: 'a 和 o 顺序反了！broad 是“宽广的”(abroad 出国)；board 是“木板/登机/董事会”。' }
      ]
    }
  },
  {
    id: 'w_match',
    deckId: 'deck_core_polysemy',
    word: 'match',
    phonetic: '/mætʃ/',
    briefMeaning: '比赛；火柴；相配/匹配；势均力敌的对手',
    meanings: [
      { pos: 'n.', def: '比赛，竞赛（尤指球赛）' },
      { pos: 'n.', def: '火柴' },
      { pos: 'v./n.', def: '相配，匹配；般配的人/物' },
      { pos: 'n.', def: '棋逢对手的人（meet one’s match）' }
    ],
    deep: {
      coreImage: '除了“火柴”（来自古法语“灯芯”）外，其他意思的核心都是「两样东西旗鼓相当、严丝合缝」。两个人般配是“天生一对”；两个实力相当的人打一场是“比赛”；棋逢对手就是 meet one’s match。',
      mediaExamples: [
        {
          source: '🎬 《卖火柴的小女孩》/ 童话经典',
          quote: 'She struck a match to warm her frozen fingers.',
          translation: '她划亮一根火柴，暖一暖冻僵的手指。',
          note: '“划火柴”正好联动前面学过的 strike：strike a match！'
        },
        {
          source: '📺 爱情影视经典赞叹',
          quote: 'They are a match made in heaven.',
          translation: '他们真是天造地设的一对。',
          note: 'a match made in heaven = 中文里的“天生一对 / 天作之合”！'
        }
      ],
      chineseMapping: '对应中文“般配、旗鼓相当”：天生一对(a match made in heaven)、棋逢对手(meet one’s match)、不是对手(be no match for)。',
      collocations: [
        { en: 'a match made in heaven', zh: '天生一对，天作之合' },
        { en: 'be no match for', zh: '完全不是…的对手' },
        { en: 'mix and match', zh: '混搭' },
        { en: 'meet one’s match', zh: '棋逢对手' }
      ],
      confusables: [
        { word: 'fit / suit', diff: 'fit 指尺寸合身；suit 指款式颜色适合气质；match 指两样东西互相搭配协调。' }
      ]
    }
  },
  {
    id: 'w_reserve',
    deckId: 'deck_core_polysemy',
    word: 'reserve',
    phonetic: '/rɪˈzɜːrv/',
    briefMeaning: '预订；保留/储备；自然保护区；矜持克制',
    meanings: [
      { pos: 'v.', def: '预订，预约（座位、房间）' },
      { pos: 'v./n.', def: '保留，留出；储备物资/外汇储备' },
      { pos: 'n.', def: '自然保护区（nature reserve）' },
      { pos: 'n.', def: '（性格）矜持，寡言，克制' }
    ],
    deep: {
      coreImage: '拆词根：re-（往后）+ serve（守住、留着）=「特意往后留着、先不动用」。把餐厅座位先留着不给别人是“预订”；把石油、资金存着不花是“储备”；把一片土地留给野生动物不开发是“保护区”；把真实情绪收着不轻易表露就是“矜持内敛(reserved)”。',
      mediaExamples: [
        {
          source: '📺 餐厅/旅行日常高频',
          quote: 'I’d like to reserve a table for two by the window.',
          translation: '我想预订一张靠窗的双人桌。',
          note: '名词 reservation 更常见：I have a reservation（我有预约）。'
        },
        {
          source: '📖 《傲慢与偏见》人物性格描写',
          quote: 'Mr. Darcy seemed cold and reserved at first, but he had a deeply loyal heart.',
          translation: '达西先生起初显得冷漠而矜持，但他内心极为忠诚。',
          note: '形容中国人常说的“内敛、慢热、有分寸感”，用 reserved 再精准不过！'
        }
      ],
      chineseMapping: '记住“留一手”：留座位(预订)、留资源(储备)、留给自然(保护区)、留情绪不外露(矜持内敛)。',
      collocations: [
        { en: 'reserve the right to', zh: '保留…的权利（常见免责声明）' },
        { en: 'nature reserve', zh: '自然保护区' },
        { en: 'in reserve', zh: '备用，留作储备' },
        { en: 'without reserve', zh: '毫无保留地' }
      ],
      confusables: [
        { word: 'preserve', diff: 'pre-（提前）+ serve = 提前守护防止变质坏掉 → “保存、保护（古迹/食物）”。' },
        { word: 'deserve', diff: 'de- + serve = 干了活该得的 → “值得、应得”。' }
      ]
    }
  },
  {
    id: 'w_conduct',
    deckId: 'deck_core_polysemy',
    word: 'conduct',
    phonetic: '/kənˈdʌkt/ (v.) /ˈkɑːndʌkt/ (n.)',
    briefMeaning: '实施开展；行为举止；指挥乐队；传导（热/电）',
    meanings: [
      { pos: 'v.', def: '组织，实施，进行（研究、调查、采访）' },
      { pos: 'n.', def: '行为，举止，品行（重音在前）' },
      { pos: 'v.', def: '指挥（交响乐团）' },
      { pos: 'v.', def: '传导（热或电）；带领，引导' }
    ],
    deep: {
      coreImage: '拆词根：con-（共同）+ duct（引导，像管道一样导流）=「把人或能量一路引导着往前走」。引导一项实验/调查走完流程是“实施开展”；挥舞指挥棒引导整个乐团是“指挥”；引导电流往前跑是“导电”；引导自己日常言行举止就是“品行(conduct)”。',
      mediaExamples: [
        {
          source: '🎬 《爆裂鼓手》/ 音乐厅场景',
          quote: 'He conducted the orchestra with breathtaking passion.',
          translation: '他以令人屏息的激情指挥了整支交响乐团。',
          note: 'conductor 既指“乐队指挥”，在物理里也是“导体”，在火车上还是“列车长/售票员”！'
        },
        {
          source: '📰 学术与职场高频表达',
          quote: 'The university conducted a ten-year study on sleep and memory.',
          translation: '这所大学开展了一项长达十年的睡眠与记忆研究。',
          note: 'conduct a survey / study / interview 比 do 正式、地道得多。'
        }
      ],
      chineseMapping: '核心是“引导/主导”：公司里的《员工行为准则》就叫 Code of Conduct；科研里“做实验/做调研”几乎都用 conduct。',
      collocations: [
        { en: 'conduct research / a survey', zh: '开展研究 / 进行调查' },
        { en: 'code of conduct', zh: '行为准则' },
        { en: 'conduct electricity', zh: '导电' }
      ],
      confusables: [
        { word: 'product / reduce / educate', diff: '全都是 duct（引导）家族！educate = e-(出) + duc(引) = 把潜能引导出来（教育）。' }
      ]
    }
  },
  {
    id: 'w_present',
    deckId: 'deck_core_polysemy',
    word: 'present',
    phonetic: '/ˈpreznt/ (n./adj.) /prɪˈzent/ (v.)',
    briefMeaning: '礼物；现在；出席在场的；呈现/展示/颁发',
    meanings: [
      { pos: 'n.', def: '礼物，赠品' },
      { pos: 'n./adj.', def: '现在，目前；当前的' },
      { pos: 'adj.', def: '出席的，在场的（反义 absent）' },
      { pos: 'v.', def: '呈现，展示；颁发（奖项）；提出（重音在后）' }
    ],
    deep: {
      coreImage: '拆词根：pre-（在前面）+ sent（存在，同 essence）=「就摆在你面前！」。人就站在你面前是“出席在场”；时间就停在你面前是“现在”；把一样好东西双手捧到你面前就是“赠送/礼物”，把方案摆到大家面前讲解就是“展示汇报(presentation)”。',
      mediaExamples: [
        {
          source: '🎬 《功夫熊猫》(Kung Fu Panda) 乌龟大师经典台词',
          quote: 'Yesterday is history, tomorrow is a mystery, but today is a gift. That is why it is called the present.',
          translation: '昨天已成历史，明天仍是谜团，唯有今天是一份礼物——所以它才被称为“present”（当下/礼物）。',
          note: '全英语世界最绝妙的双关语！一句台词永久记住 present 的两个核心意思！'
        },
        {
          source: '💼 职场汇报高频',
          quote: 'She will present our quarterly plan to the leadership team.',
          translation: '她将向管理层汇报我们的季度方案。',
          note: '作动词重音挪到后面 /prɪˈzent/，名词就是天天见的 presentation（PPT 汇报）。'
        }
      ],
      chineseMapping: '用乌龟大师那句话一箭双雕：“当下(present)就是老天摆在你面前的礼物(present)”。',
      collocations: [
        { en: 'at present', zh: '目前，现在' },
        { en: 'be present at', zh: '出席某场合' },
        { en: 'present a challenge', zh: '带来一个挑战' },
        { en: 'present an award', zh: '颁奖' }
      ],
      confusables: [
        { word: 'represent', diff: 're-（再次）+ present（呈现在前）= 替别人站出来呈现 → “代表”。' }
      ]
    }
  },
  {
    id: 'w_scale',
    deckId: 'deck_core_polysemy',
    word: 'scale',
    phonetic: '/skeɪl/',
    briefMeaning: '规模；刻度/等级；天平秤；鱼鳞；攀登',
    meanings: [
      { pos: 'n.', def: '规模，范围（on a large scale）' },
      { pos: 'n.', def: '刻度，等级标准；比例尺；音阶' },
      { pos: 'n.', def: '秤，天平（bathroom scale 体重秤）' },
      { pos: 'n.', def: '（鱼、蛇的）鳞片' },
      { pos: 'v.', def: '攀登（高峰）；按比例扩大/缩小（scale up）' }
    ],
    deep: {
      coreImage: '核心画面源自拉丁语「梯子/台阶」（一层层往上走）。梯子有一格格刻度，所以引申为“刻度、等级、音阶、规模”，顺着梯子往上爬就是“攀登/扩大规模(scale up)”；另外一层来自日耳曼语“壳/盘”，引申出“天平秤盘”和“鱼鳞”。',
      mediaExamples: [
        {
          source: '📺 医院剧/日常生活高频',
          quote: 'On a scale of one to ten, how bad is the pain?',
          translation: '如果从一到十分打分，你的疼痛有几分？',
          note: 'On a scale of 1 to 10 是美剧里出镜率极高的打分句型！'
        },
        {
          source: '💼 互联网创业高频',
          quote: 'The product works well locally, now we need to scale it up globally.',
          translation: '这个产品在本地跑得很顺，现在我们需要把它规模化推广到全球。',
          note: '硅谷最爱说的 scale up = 扩大规模、起量！'
        }
      ],
      chineseMapping: '重点记住三个高频中文对应：“规模化”(large-scale / scale up)、“打分标准”(on a scale of 1 to 10)、“体重秤”(step on the scale)。',
      collocations: [
        { en: 'on a large scale', zh: '大规模地' },
        { en: 'on a scale of 1 to 10', zh: '按1到10分来衡量' },
        { en: 'scale up / scale back', zh: '扩大规模 / 缩减规模' },
        { en: 'tip the scales', zh: '打破平衡，起到决定性作用' }
      ],
      confusables: [
        { word: 'scar / scare', diff: 'scar 是“伤疤”，scare 是“惊吓”，scale 尾巴是 le 像梯子“规模/刻度”。' }
      ]
    }
  },
  {
    id: 'w_spot',
    deckId: 'deck_core_polysemy',
    word: 'spot',
    phonetic: '/spɑːt/',
    briefMeaning: '地点场所；斑点污渍；一眼发现认出；当场',
    meanings: [
      { pos: 'n.', def: '地点，场所（尤指好去处）' },
      { pos: 'n.', def: '斑点，点；污渍；青春痘' },
      { pos: 'v.', def: '突然看到，一眼发现，认出' },
      { pos: 'phr.', def: 'on the spot 当场，立即；处于尴尬境地' }
    ],
    deep: {
      coreImage: '底层画面是「视野里一个格外显眼的小圆点」。衣服上显眼的一块叫“污点/斑点”；地图上圈出来的一个点叫“地点”；在茫茫人海中眼光精准锁定那个点叫“一眼发现/认出(spot)”；事情就发生在那个点上叫“当场(on the spot)”。',
      mediaExamples: [
        {
          source: '🎬 《神探夏洛克》(Sherlock)',
          quote: 'Good spot, John! Most people would have missed that clue.',
          translation: '好眼力，约翰！大多数人都会漏掉这条线索。',
          note: 'spot 作动词专门指“在不容易发现的地方敏锐地瞅见、认出来”。'
        },
        {
          source: '📺 日常旅游与生活高频',
          quote: 'This café is my favorite weekend spot. Their coffee is spot on!',
          translation: '这家咖啡馆是我周末最爱去的地方，他们的咖啡绝了（恰到好处）！',
          note: 'spot on 是超级地道的夸人表达，意思是“精准无误、正中红心、太对味了”！'
        }
      ],
      chineseMapping: '相当于中文里的“打卡点”(spot)、“一眼揪出来”(spot sb)、“当场拍板”(on the spot)、以及夸赞“精准拿捏”(spot on)。',
      collocations: [
        { en: 'on the spot', zh: '当场，立刻；在现场' },
        { en: 'spot on', zh: '非常准确，恰到好处' },
        { en: 'a blind spot', zh: '盲区，盲点' },
        { en: 'put someone on the spot', zh: '当场让人下不来台/出难题' }
      ],
      confusables: [
        { word: 'sport', diff: '多一个 r 是“运动”，没有 r 的 spot 是“点/地点/一眼发现”。' }
      ]
    }
  },
  {
    id: 'w_grave',
    deckId: 'deck_core_polysemy',
    word: 'grave',
    phonetic: '/ɡreɪv/',
    briefMeaning: '坟墓；极其严重的/严肃庄重的',
    meanings: [
      { pos: 'n.', def: '坟墓，墓穴' },
      { pos: 'adj.', def: '极其严重的，危急的（比 serious 更沉重）' },
      { pos: 'adj.', def: '神情严肃的，庄重凝重的' }
    ],
    deep: {
      coreImage: '名词“坟墓”来自“挖掘出的坑”；形容词“严重的、沉重的”则来自词根 grav =「重」（跟 gravity 重力同源！）。两者合在一起刚好形成绝佳记忆画面：事态像坟墓一样沉重、关乎生死，所以极度“严肃、严重”！',
      mediaExamples: [
        {
          source: '🎬 《哈利·波特》/ 史诗战争片常见台词',
          quote: 'You have made a grave mistake.',
          translation: '你犯了一个极其严重的致命错误。',
          note: 'a grave mistake / in grave danger 是电影里大反派或导师发出严厉警告的标配用词。'
        },
        {
          source: '📖 经典名言',
          quote: 'I will take this secret to my grave.',
          translation: '我会把这个秘密带进棺材里（死也不说）。',
          note: '对应中文里常说的“把秘密带进坟墓里/烂在肚子里”。'
        }
      ],
      chineseMapping: '作形容词时，力度比 serious 重一个量级，接近中文的“严峻、沉重、致命的”（如 grave concern 严重关切）。',
      collocations: [
        { en: 'a grave mistake', zh: '严重的错误' },
        { en: 'in grave danger', zh: '处于极度危险中' },
        { en: 'from the cradle to the grave', zh: '从摇篮到坟墓（一生）' },
        { en: 'dig one’s own grave', zh: '自掘坟墓' }
      ],
      confusables: [
        { word: 'brave', diff: 'brave 是“勇敢的”；grave 是“坟墓/极其严重的”。' }
      ]
    }
  },
  {
    id: 'w_stem',
    deckId: 'deck_core_polysemy',
    word: 'stem',
    phonetic: '/stem/',
    briefMeaning: '植物的茎/干；起源于(stem from)；阻止/遏制',
    meanings: [
      { pos: 'n.', def: '（植物的）茎，梗，干；（高脚杯的）脚' },
      { pos: 'v.', def: '起源于，由…造成（stem from）' },
      { pos: 'v.', def: '阻止，遏制，止住（水流、出血、趋势）' }
    ],
    deep: {
      coreImage: '底层画面是「一棵植物的主干/根茎」。顺着树枝往下找根茎，就是追问“起源于何处(stem from)”；而把一根粗木干横在水沟里筑坝挡水，就引申出了动词“堵住、遏制(stem the tide/bleeding)”！',
      mediaExamples: [
        {
          source: '📰 经济学人与考研阅读高频',
          quote: 'Most of his anxiety stems from a fear of failing others.',
          translation: '他的焦虑大多源于害怕让别人失望。',
          note: 'stem from 是 come from 的高级升级版，写作和阅读理解超高频！'
        },
        {
          source: '🎬 医疗剧/危机大片常见台词',
          quote: 'Press hard on the wound to stem the bleeding!',
          translation: '用力按住伤口止血！',
          note: 'stem the bleeding（止血）或 stem the tide（力挽狂澜/遏制颓势），画面感极强。'
        }
      ],
      chineseMapping: '一顺一逆两个神级表达：①“归根结底源于…”(stem from)；②“堵住漏洞/力挽狂澜”(stem the tide)。',
      collocations: [
        { en: 'stem from', zh: '起源于，由…引起' },
        { en: 'stem the tide (of)', zh: '遏制…的势头，力挽狂澜' },
        { en: 'stem the bleeding', zh: '止血；止损' }
      ],
      confusables: [
        { word: 'step', diff: 'step 是“脚步/步骤”；stem 结尾是 m，像植物根茎扎在土里。' }
      ]
    }
  },
  {
    id: 'w_yield',
    deckId: 'deck_core_polysemy',
    word: 'yield',
    phonetic: '/jiːld/',
    briefMeaning: '产出/收益率；屈服/让步；让行（交通标志）',
    meanings: [
      { pos: 'v./n.', def: '出产，产生（农作物、成果、回报）；产量，收益率' },
      { pos: 'v.', def: '屈服，让步，放弃（yield to）' },
      { pos: 'v.', def: '（开车）礼让，给其他车辆让行' }
    ],
    deep: {
      coreImage: '底层画面是「交出来、让出来」（古英语原意就是“偿还、交付”）。土地把粮食交出来给你叫“产量/收益”；在压力或对手面前把阵地交出来叫“屈服/让步”；在十字路口把路权让给别人叫“礼让通行(YIELD)”。',
      mediaExamples: [
        {
          source: '🚗 北美公路随处可见的倒三角路牌',
          quote: 'YIELD — Give way to oncoming traffic.',
          translation: '让行——礼让来车。',
          note: '只要去过美国或看美剧开车戏，那个红白倒三角牌子上写的大字就是 YIELD！'
        },
        {
          source: '🎬 《复仇者联盟》/ 史诗英雄台词',
          quote: 'We will never yield to fear.',
          translation: '我们绝不会向恐惧屈服。',
          note: 'yield to = 向…屈服、低头，比 give up 更庄重有力量。'
        }
      ],
      chineseMapping: '投资理财里天天见“收益率”(bond yield / dividend yield)，路边天天见“让行”，文章里天天见“不屈服”(never yield)和“产出成果”(yield results)。',
      collocations: [
        { en: 'yield results / profits', zh: '产出成果 / 带来收益' },
        { en: 'yield to pressure / temptation', zh: '向压力/诱惑屈服' },
        { en: 'high-yield investment', zh: '高收益投资' }
      ],
      confusables: [
        { word: 'field / shield', diff: 'field 是田野，shield 是盾牌，yield 是“交出产出 / 让步屈服”。' }
      ]
    }
  },
  {
    id: 'w_subtle',
    deckId: 'deck_core_polysemy',
    word: 'subtle',
    phonetic: '/ˈsʌtl/（注意 b 不发音！）',
    briefMeaning: '微妙的；含蓄不露痕迹的；敏锐细腻的',
    meanings: [
      { pos: 'adj.', def: '微妙的，细微的，难以察觉的' },
      { pos: 'adj.', def: '含蓄的，巧妙的，暗戳戳的' },
      { pos: 'adj.', def: '（头脑/洞察力）敏锐的，精细的' }
    ],
    deep: {
      coreImage: '原意指「织布机下面织出来的极细丝线」（sub- 下面 + tile 织布）。丝线细到肉眼几乎看不见，所以引申为“极其微妙的、润物细无声的、含蓄不露痕迹的”。注意发音：字母 b 完全不发音，读作“萨头”(/ˈsʌtl/)！',
      mediaExamples: [
        {
          source: '🎬 《盗梦空间》(Inception)',
          quote: 'Inception has to be subtle. If the subject notices, the whole plan collapses.',
          translation: '植入想法必须极其隐蔽微妙。一旦目标察觉，整个计划就会崩盘。',
          note: '非常贴切地诠释了 subtle 那种“润物细无声、不露破绽”的高级感。'
        },
        {
          source: '📺 《老友记》/ 吐槽日常',
          quote: 'Wow, that was not subtle at all!',
          translation: '哇，你这也太不委婉（太明目张胆）了吧！',
          note: '朋友疯狂暗示你某件事但演得太刻意时，吐槽一句 Not subtle at all! 超地道。'
        }
      ],
      chineseMapping: '对应中文里最高级的几个词：“微妙”、“只可意会不可言传”、“润物细无声”，在网络语境里也常指“暗戳戳的暗示”(a subtle hint)。',
      collocations: [
        { en: 'a subtle difference', zh: '微妙的差别' },
        { en: 'a subtle hint', zh: '含蓄的暗示' },
        { en: 'subtle humor', zh: '冷幽默 / 含蓄的幽默' }
      ],
      confusables: [
        { word: 'shuttle', diff: 'shuttle 是“穿梭巴士/航天飞机”；subtle 没有 h 且 b 不发音，意思是“微妙的”。' }
      ]
    }
  },
  {
    id: 'w_critical',
    deckId: 'deck_core_polysemy',
    word: 'critical',
    phonetic: '/ˈkrɪtɪkl/',
    briefMeaning: '至关重要的；批评挑剔的；危急的；批判性的',
    meanings: [
      { pos: 'adj.', def: '极其关键的，至关重要的' },
      { pos: 'adj.', def: '批评的，挑剔的（be critical of）' },
      { pos: 'adj.', def: '（伤势/局势）危急的，生死的' },
      { pos: 'adj.', def: '批判性思考的（critical thinking）' }
    ],
    deep: {
      coreImage: '词根 crit =「判断、区分」（跟 crisis 危机同源）。在紧要关头做生死判断的节点叫“关键的/危急的”；带着锐利眼光去审视评判别人叫“批评的、挑剔的”；不盲从、独立审视判断就是“批判性思维(critical thinking)”。',
      mediaExamples: [
        {
          source: '📺 《实习医生格蕾》/ 急诊室美剧高频',
          quote: 'The patient is in critical condition. Prep the OR immediately!',
          translation: '病人情况危急，立刻准备手术室！',
          note: 'in critical condition = 生命垂危、情况危急，美剧医院戏标配。'
        },
        {
          source: '🎮 游戏玩家秒懂用法',
          quote: 'Critical Hit! 200% Damage!',
          translation: '暴击！200% 伤害！',
          note: '游戏里“暴击”之所以叫 Critical Hit，就是因为打中了“要害/关键点”！'
        }
      ],
      chineseMapping: '记住三个中文场景：打游戏打中“要害（关键的）”、医生抢救“病危（危急的）”、影评人“苛刻点评（批评的）”。',
      collocations: [
        { en: 'critical thinking', zh: '批判性思维' },
        { en: 'play a critical role', zh: '起着至关重要的作用' },
        { en: 'be critical of', zh: '对…吹毛求疵/持批评态度' },
        { en: 'in critical condition', zh: '病情危急' }
      ],
      confusables: [
        { word: 'crucial', diff: 'crucial 只表示“至关重要的”；critical 除了至关重要，还有“批评挑剔”和“危急”两层意思。' }
      ]
    }
  },
  {
    id: 'w_appreciate',
    deckId: 'deck_core_polysemy',
    word: 'appreciate',
    phonetic: '/əˈpriːʃieɪt/',
    briefMeaning: '感激；欣赏/懂行；充分理解；增值涨价',
    meanings: [
      { pos: 'v.', def: '感激，非常感谢（后接事，不接人！）' },
      { pos: 'v.', def: '欣赏，赏识（艺术、美食、好意）' },
      { pos: 'v.', def: '充分意识到，体会到（某事的难度/意义）' },
      { pos: 'v.', def: '（房产、货币、资产）增值，升值' }
    ],
    deep: {
      coreImage: '拆词根：ap-（给与）+ preci（价值，同 price 价格 / precious 珍贵）=「看懂并抬高某样东西的价值」。看懂别人的付出并心怀感恩是“感激”；看懂一幅画的价值是“欣赏”；看懂事情的分量是“充分理解”；资产本身价值往上涨就是“升值”！',
      mediaExamples: [
        {
          source: '📺 职场邮件与日常沟通神句',
          quote: 'I really appreciate your help. / Your help is greatly appreciated.',
          translation: '非常感谢你的帮忙。',
          note: '⚠️ 中国人最易犯错：千万别说 I appreciate you for...，要说 I appreciate your help / I would appreciate it if...！'
        },
        {
          source: '📰 财经新闻高频',
          quote: 'The house has appreciated in value by 30% over five years.',
          translation: '这栋房子五年内升值了30%。',
          note: '升值是 appreciate，反义词“贬值/折旧”就是 depreciate！'
        }
      ],
      chineseMapping: '核心就是中文的“识货、懂价值”：懂你的好（感激）、懂艺术（欣赏）、懂局势（体会）、值钱了（升值）。',
      collocations: [
        { en: 'I would appreciate it if...', zh: '如果…我将不胜感激（最礼貌求助句）' },
        { en: 'appreciate the beauty of', zh: '欣赏…之美' },
        { en: 'appreciate in value', zh: '升值，增值' }
      ],
      confusables: [
        { word: 'thank', diff: 'thank 后面接人(thank you)；appreciate 后面接事或物(appreciate your time)。' }
      ]
    }
  },
  {
    id: 'w_observe',
    deckId: 'deck_core_polysemy',
    word: 'observe',
    phonetic: '/əbˈzɜːrv/',
    briefMeaning: '观察；遵守（规则法律）；庆祝（节日）；评论说',
    meanings: [
      { pos: 'v.', def: '观察，仔细看，注意到' },
      { pos: 'v.', def: '遵守，奉行（法律、规则、传统）' },
      { pos: 'v.', def: '庆祝，过（节日、纪念日）' },
      { pos: 'v.', def: '评论道，说（正式书面语）' }
    ],
    deep: {
      coreImage: '拆词根：ob-（朝向）+ serve（看守、盯紧）=「目不转睛地盯着、守着」。盯着自然现象看是“观察”；紧紧守着规矩不越雷池是“遵守”；年复一年守着老传统过日子是“庆祝节日”；观察完发表一句精辟见解就是“评论说”。',
      mediaExamples: [
        {
          source: '📖 《福尔摩斯探案集》(Sherlock Holmes) 经典金句',
          quote: 'You see, but you do not observe. The distinction is clear.',
          translation: '华生，你只是“看见”，而没有“观察”。这两者区别大了。',
          note: '福尔摩斯亲自教你区分 see（随便看到）和 observe（带着脑子仔细观察）！'
        },
        {
          source: '📰 社会新闻与考场高频',
          quote: 'All drivers must observe the speed limit.',
          translation: '所有驾驶员都必须遵守限速规定。',
          note: '考研阅读里看到 observe the law / rules，绝对不是“观察法律”，而是“遵守法律”！'
        }
      ],
      chineseMapping: '记住“盯紧 + 守住”：福尔摩斯的“细察”、公民的“守法”、传统的“守节”（如 observe a minute of silence 默哀一分钟）。',
      collocations: [
        { en: 'observe the rules / law', zh: '遵守规则 / 法律' },
        { en: 'observe a minute of silence', zh: '默哀一分钟' },
        { en: 'observe a holiday', zh: '过节 / 遵循节日传统' }
      ],
      confusables: [
        { word: 'obey', diff: 'obey 偏“服从命令”；observe 更偏“自觉遵守法律、风俗或礼仪”。' }
      ]
    }
  },
  {
    id: 'w_adapt',
    deckId: 'deck_core_polysemy',
    word: 'adapt',
    phonetic: '/əˈdæpt/',
    briefMeaning: '适应（新环境）；改编（小说成电影）',
    meanings: [
      { pos: 'v.', def: '适应，调整以适合（adapt to）' },
      { pos: 'v.', def: '改编（把书、漫画改写成电影或剧本）' }
    ],
    deep: {
      coreImage: '拆词根：ad-（朝向）+ apt（合适的、贴合的）=「调整变形，让自己变得贴合」。人调整自己贴合新环境叫“适应”；把一本厚小说调整形式贴合大银幕叫“改编”。',
      mediaExamples: [
        {
          source: '🎬 《肖申克的救赎》/ 奥斯卡颁奖词',
          quote: 'The film was adapted from a short story by Stephen King.',
          translation: '这部电影改编自斯蒂芬·金的一篇中篇小说。',
          note: '奥斯卡的“最佳改编剧本奖”就是 Best Adapted Screenplay！'
        },
        {
          source: '📖 达尔文进化论名言',
          quote: 'It is not the strongest species that survive, but the ones most responsive to change — those that can adapt.',
          translation: '活下来的不是最强壮的物种，而是最能适应变化的物种。',
          note: '物竞天择，适者生存的核心动词就是 adapt。'
        }
      ],
      chineseMapping: '你家手机的“电源适配器”英文就是 adapter——把 220V 电压调整“适应”手机充电！记住它就再也不会和 adopt 搞混。',
      collocations: [
        { en: 'adapt to a new environment', zh: '适应新环境' },
        { en: 'be adapted from a novel', zh: '改编自小说' },
        { en: 'power adapter', zh: '电源适配器' }
      ],
      confusables: [
        { word: 'adopt', diff: '超级经典易混词！adapt 中间是 a（调成 appropriate 合适 → 适应/改编）；adopt 中间是 o（像张开双臂抱住 → 收养/采纳）。' },
        { word: 'adept', diff: '中间是 e（像 expert 专家）→ 熟练的、内行的。' }
      ]
    }
  },
  {
    id: 'w_assume',
    deckId: 'deck_core_polysemy',
    word: 'assume',
    phonetic: '/əˈsuːm/',
    briefMeaning: '假定/想当然地以为；承担（责任/职位）；呈现',
    meanings: [
      { pos: 'v.', def: '假定，假设，想当然地认为（常没有确凿证据）' },
      { pos: 'v.', def: '承担（责任），就任（职务），接管（控制权）' },
      { pos: 'v.', def: '呈现（某种外貌），装出（某种样子）' }
    ],
    deep: {
      coreImage: '拆词根：as-（朝向）+ sume（拿取，同 consume 消耗）=「先拿过来算在自己头上」。在没证据前就把某个结论先拿过来当真，叫“假定、以为”；把一份重担或官职拿到自己肩上，叫“承担、就任”；把一张假身份拿到自己脸上，叫“假装/呈现”。',
      mediaExamples: [
        {
          source: '🎬 《神探夏洛克》/ 美剧经典台词',
          quote: 'Never assume. Assumptions are the mother of all mistakes.',
          translation: '永远别想当然。想当然是一切错误的根源。',
          note: '日常英语里 assume 经常带有一点“没有查证就瞎猜/先入为主”的味道。'
        },
        {
          source: '📰 政治与商业新闻高频',
          quote: 'She will officially assume the role of CEO next month.',
          translation: '她将于下个月正式出任首席执行官。',
          note: 'assume responsibility（承担责任）/ assume office（就职）是考研高频熟词僻义！'
        }
      ],
      chineseMapping: '记两层意思：① 脑子里“先入为主地以为”；② 肩膀上“正式扛起担子（就职/担责）”。',
      collocations: [
        { en: 'assume responsibility', zh: '承担责任' },
        { en: 'assume control / power', zh: '接管控制权 / 掌权' },
        { en: 'make an assumption', zh: '做出假设/臆断' }
      ],
      confusables: [
        { word: 'resume', diff: 're-（重新）+ sume（拿起来）= 停了以后重新拿起来 → “恢复、继续”；名词是“简历”。' },
        { word: 'consume', diff: 'con-（全部）+ sume（拿走）= 全拿光吃光 → “消耗、消费”。' }
      ]
    }
  },
  {
    id: 'w_commit',
    deckId: 'deck_core_polysemy',
    word: 'commit',
    phonetic: '/kəˈmɪt/',
    briefMeaning: '犯（罪/错）；全心投入/承诺；交付托付',
    meanings: [
      { pos: 'v.', def: '犯（罪、严重错误）；自杀（commit suicide）' },
      { pos: 'v.', def: '全心投入，忠于，承诺（commit to）' },
      { pos: 'v.', def: '把…投入（资金/时间）；把…送交（医院/监狱）' }
    ],
    deep: {
      coreImage: '拆词根：com-（共同、完全）+ mit（送出，同 submit 提交）=「把自己彻底交出去、泼出去收不回来了」。在好事上把自己彻底交出去就是“全力以赴、许下承诺(commitment)”；在坏事上把行动彻底做了出去就是“犯罪、铸成大错”。',
      mediaExamples: [
        {
          source: '📺 《老友记》(Friends) 情感高频词',
          quote: 'Chandler used to be terrified of commitment.',
          translation: '钱德勒以前最害怕许下长久承诺（恐婚）。',
          note: '美剧谈恋爱说到“不想定下来/害怕承诺”，100% 用 afraid to commit / fear of commitment！'
        },
        {
          source: '🎬 《肖申克的救赎》(The Shawshank Redemption)',
          quote: 'Everyone in here is innocent. Nobody actually committed a crime—if you ask them.',
          translation: '这儿每个人都是清白的。要是你去问他们，没一个真犯过罪。',
          note: 'commit a crime / commit a mistake 是最标准的“犯法/犯大错”搭配。'
        }
      ],
      chineseMapping: '用中文的“押上身家 / 动真格”来理解：感情里“定下来”(commit to a relationship)、工作上“全力以赴”(committed)、程序员天天敲的 git commit（正式提交代码落定）。',
      collocations: [
        { en: 'commit a crime / mistake', zh: '犯罪 / 犯错误' },
        { en: 'commit oneself to (doing)', zh: '致力于，全心投入于' },
        { en: 'commit to memory', zh: '牢记在心' }
      ],
      confusables: [
        { word: 'submit', diff: 'sub-（在下面）+ mit（送）= 递交给上面 → “提交；屈服”。' }
      ]
    }
  },
  {
    id: 'w_entertain',
    deckId: 'deck_core_polysemy',
    word: 'entertain',
    phonetic: '/ˌentərˈteɪn/',
    briefMeaning: '使娱乐/款待宾客；心怀（想法）/考虑（可能性）',
    meanings: [
      { pos: 'v.', def: '使快乐，娱乐消遣（entertainment）' },
      { pos: 'v.', def: '招待，款待（客人）' },
      { pos: 'v.', def: '怀有（想法、怀疑）；愿意考虑（建议）' }
    ],
    deep: {
      coreImage: '拆词根：enter-（在…之间）+ tain（抓住、留住，同 contain / maintain）=「把客人留住不让走、陪着聊」。在家里把人留住吃喝玩乐是“款待、娱乐”；在脑子里把一个念头留住细细琢磨，就是“心怀想法、认真考虑”！',
      mediaExamples: [
        {
          source: '🎬 《角斗士》(Gladiator) 影史名台词',
          quote: 'Are you not entertained?!',
          translation: '你们看得还不够过瘾吗？！',
          note: '罗素·克劳在罗马斗兽场怒吼的影史经典，一秒记住“取悦/娱乐”！'
        },
        {
          source: '📖 考研阅读与严肃报道高频熟词僻义',
          quote: 'She refused to even entertain the idea of giving up.',
          translation: '她连放弃的念头都压根不愿去想。',
          note: 'entertain an idea / doubt = 把某个念头留在脑海里考量，考场极爱考！'
        }
      ],
      chineseMapping: '招待客人叫“留客”，招待一个念头叫“在脑子里盘一盘、动过这个心思”。',
      collocations: [
        { en: 'entertain guests', zh: '款待客人' },
        { en: 'entertain the idea / notion', zh: '怀有…的想法，考虑…的可能' },
        { en: 'entertainment industry', zh: '娱乐业' }
      ],
      confusables: [
        { word: 'maintain', diff: '同是 tain（保持）家族：maintain 是“维持/保养/坚持认为”。' }
      ]
    }
  },
  {
    id: 'w_facility',
    deckId: 'deck_core_polysemy',
    word: 'facility',
    phonetic: '/fəˈsɪləti/',
    briefMeaning: '设施、场所；轻而易举的才能、熟练灵巧',
    meanings: [
      { pos: 'n.', def: '（常用复数 facilities）设施，设备；特定功能场所' },
      { pos: 'n.', def: '（做某事的）天赋，熟练，轻而易举的能力' }
    ],
    deep: {
      coreImage: '词根 facil =「容易的、方便的」（跟 facilitate 促进/使便利 同源）。让生活变容易的硬件叫“设施”(sports facilities)；让你做一件事显得毫不费力的本事，就是“灵巧、游刃有余的天赋”！',
      mediaExamples: [
        {
          source: '🎬 《生化危机》/ 科幻片高频',
          quote: 'The secret research facility is locked down underground.',
          translation: '这座秘密研究基地已在地下彻底封锁。',
          note: '单数 a facility 在电影和新闻里经常直接指“一座大型机构/基地/工厂/医院”。'
        },
        {
          source: '📖 人物传记与高阶阅读',
          quote: 'He speaks five languages with remarkable facility.',
          translation: '他讲五门外语都流利得毫不费力。',
          note: 'with facility = 游刃有余地、信手拈来地，超高频熟词僻义！'
        }
      ],
      chineseMapping: '记住“方便”和“顺手”：让人方便的硬件是“设施”，做起事来极其顺手就是“游刃有余的才能”。',
      collocations: [
        { en: 'public facilities', zh: '公共设施' },
        { en: 'research / medical facility', zh: '研究基地 / 医疗机构' },
        { en: 'have a facility for languages', zh: '有学语言的天赋' }
      ],
      confusables: [
        { word: 'faculty', diff: '只差两个字母！faculty 是“大学全体教员/院系/官能（视力听力等）”，facility 是“设施/灵巧”。' }
      ]
    }
  },
  {
    id: 'w_harbor',
    deckId: 'deck_core_polysemy',
    word: 'harbor',
    phonetic: '/ˈhɑːrbər/',
    briefMeaning: '海港/避风港；心怀（怨恨/怀疑/希望）；窝藏庇护',
    meanings: [
      { pos: 'n.', def: '海港，港口；避难所（英式拼作 harbour）' },
      { pos: 'v.', def: '心怀，暗藏（怨恨、怀疑、梦想等长期情绪）' },
      { pos: 'v.', def: '窝藏，庇护（逃犯、罪犯）' }
    ],
    deep: {
      coreImage: '底层画面是「一个可以躲风避雨、把东西悄悄藏进去的港湾」。船只停靠躲风的地方是“港口”；把逃犯藏在家里躲风头是“窝藏”；把一股怨气或一个秘密梦想悄悄藏在心底深处久久不散，就是“心怀(harbor)”！',
      mediaExamples: [
        {
          source: '🎬 《珍珠港》(Pearl Harbor)',
          quote: 'Pearl Harbor was once a peaceful naval harbor.',
          translation: '珍珠港曾是一座宁静的海军港口。',
          note: '电影片名直接锁死名词“港口”！'
        },
        {
          source: '📖 经典小说与心理描写',
          quote: 'He harbored a secret grudge against his former partner for years.',
          translation: '多年来，他心底一直暗暗记恨着前合伙人。',
          note: 'harbor a grudge（心怀怨恨）/ harbor doubts（心存疑虑），写人物内心戏极富文学感。'
        }
      ],
      chineseMapping: '名词是“避风港”，动词极像中文里的“心怀鬼胎/暗藏心底/窝藏包庇”。',
      collocations: [
        { en: 'harbor a grudge / resentment', zh: '心怀怨恨' },
        { en: 'harbor doubts / hopes', zh: '心存疑虑 / 心怀希望' },
        { en: 'harbor a criminal', zh: '窝藏罪犯' }
      ],
      confusables: [
        { word: 'harder / barber', diff: 'harbor 中间有 har-（军营/避难处），记住 Pearl Harbor（珍珠港）。' }
      ]
    }
  },
  {
    id: 'w_season',
    deckId: 'deck_core_polysemy',
    word: 'season',
    phonetic: '/ˈsiːzn/',
    briefMeaning: '季节/美剧一季；给食物调味；使历练老练',
    meanings: [
      { pos: 'n.', def: '季节；旺季；美剧的“季”' },
      { pos: 'v.', def: '给（食物）加调料调味' },
      { pos: 'adj.', def: 'seasoned 经验丰富的，久经沙场的，老道的' }
    ],
    deep: {
      coreImage: '底层画面是「经过时光和火候慢慢催熟、入味」。一年中万物生长成熟的不同阶段是“季节”；做菜撒盐撒胡椒让食材变成熟香入味是“调味”；一个人在江湖里摸爬滚打经历几个寒暑、变得火候老道，就是 seasoned（老练的）！',
      mediaExamples: [
        {
          source: '📺 《地狱厨房》/ 美食节目高频',
          quote: 'Always season your steak generously with salt and pepper.',
          translation: '煎牛排前一定要豪爽地撒上盐和胡椒调味。',
          note: 'seasoning 就是厨房里的“调味料”，连中餐大厨都会说给铁锅“开锅养锅”(season a wok)！'
        },
        {
          source: '📰 职场与体育评论高频',
          quote: 'She is a seasoned negotiator who never loses her cool.',
          translation: '她是一位身经百战的谈判老手，从不自乱阵脚。',
          note: 'a seasoned veteran / traveler = 老江湖、资深老手，比 experienced 地道又有画面感！'
        }
      ],
      chineseMapping: '用中文的“火候”一词贯通：大自然节气到了火候（季节）、做菜加料到了火候（调味）、人历练到了火候（老道 seasoned）。',
      collocations: [
        { en: 'seasoned professional / traveler', zh: '资深老手 / 旅游达人' },
        { en: 'in season / out of season', zh: '应季 / 反季' },
        { en: 'season with salt and pepper', zh: '用盐和胡椒调味' }
      ],
      confusables: [
        { word: 'reason', diff: '只差首字母！reason 是“原因/理智”，season 是“季节/调味/历练”。' }
      ]
    }
  },
  {
    id: 'w_issue',
    deckId: 'deck_core_polysemy',
    word: 'issue',
    phonetic: '/ˈɪʃuː/',
    briefMeaning: '议题/问题；杂志期号；发布/签发（护照/声明）',
    meanings: [
      { pos: 'n.', def: '重要议题，争论焦点；个人困扰/问题' },
      { pos: 'n.', def: '（报刊、杂志的）一期，发行物' },
      { pos: 'v.', def: '官方发布，签发（警告、声明、护照、股票）' }
    ],
    deep: {
      coreImage: '词根源自古法语「走出来、流出来」（跟 exit 出口其实远亲）。印刷厂把新一期杂志“放出来”叫“期号”；政府把公文、签证、警告“发出来”叫“签发/发布”；大家把藏着的矛盾“摆出来”讨论，就是“议题/问题”！',
      mediaExamples: [
        {
          source: '📺 《老友记》/ 美剧心理咨询高频',
          quote: 'We all have our own issues to deal with.',
          translation: '咱们每个人心里都有自己要迈过去的坎儿。',
          note: '美剧里说 someone has issues，常暗指某人“有心理症结/情绪毛病”。'
        },
        {
          source: '📰 国际新闻高频',
          quote: 'The government issued an urgent weather warning last night.',
          translation: '政府昨晚发布了紧急气象预警。',
          note: '官方发布通告、签证、声明，最常用的正式动词就是 issue！'
        }
      ],
      chineseMapping: '记住“放出来/发出来”：杂志新出一期(latest issue)、官方发声明(issue a statement)、矛盾摆上台面(core issue)。',
      collocations: [
        { en: 'at issue', zh: '争论的焦点，处于争议中' },
        { en: 'issue a warning / statement', zh: '发出警告 / 发表声明' },
        { en: 'the latest issue of Time', zh: '最新一期《时代》周刊' }
      ],
      confusables: [
        { word: 'tissue', diff: '前面加个 t 就是“纸巾 / 人体组织”(tissue)。' }
      ]
    }
  },
  {
    id: 'w_draw',
    deckId: 'deck_core_polysemy',
    word: 'draw',
    phonetic: '/drɔː/',
    briefMeaning: '画画；拉/拔出；吸引；得出结论；平局；取钱',
    meanings: [
      { pos: 'v.', def: '画，素描' },
      { pos: 'v.', def: '拉（窗帘、抽屉）；拔出（枪、剑）；从银行取钱' },
      { pos: 'v.', def: '吸引（观众、注意力）；得出（结论）' },
      { pos: 'n./v.', def: '（比赛）平局，打平；抽签' }
    ],
    deep: {
      coreImage: '底层画面是「轻轻往自己这边拖拽、牵引」。笔尖在纸上拖出一道线是“画画”；伸手把窗帘拉开是“拉”；把别人的目光拽过来是“吸引”；把线索拽在一起总结出来是“得出结论”；把钱从账户里拽出来是“取钱(withdraw)”；双方互相拉扯谁也没赢就是“平局”！',
      mediaExamples: [
        {
          source: '🎬 《泰坦尼克号》(Titanic) 影史名台词',
          quote: 'Jack, I want you to draw me like one of your French girls.',
          translation: '杰克，我想让你像画那些法国女孩一样画我。',
          note: 'draw 侧重用铅笔/炭笔“拉出线条画素描”，paint 才是刷颜料画油画。'
        },
        {
          source: '⚽ 足球解说与生活高频',
          quote: 'The match ended in a 1–1 draw, and we shouldn’t draw conclusions too early.',
          translation: '比赛以1比1平局收场，我们不该过早下结论。',
          note: '一句同时记两个高频义：平局(a draw) + 得出结论(draw conclusions)。'
        }
      ],
      chineseMapping: '用“拉/抽”字全盘打通：拉窗帘、抽签(lucky draw)、抽血(draw blood)、吸睛(draw attention)、下结论(draw a conclusion)、抽身撤退(withdraw)。',
      collocations: [
        { en: 'draw a conclusion', zh: '得出结论' },
        { en: 'draw attention to', zh: '引起对…的注意' },
        { en: 'draw the line (at)', zh: '划清界限，设定底线' },
        { en: 'end in a draw', zh: '以平局告终' }
      ],
      confusables: [
        { word: 'withdraw', diff: 'with-(往回) + draw(拉) = 往回拉 → “撤退 / 取款 / 退出”。' }
      ]
    }
  },
  {
    id: 'w_stand',
    deckId: 'deck_core_polysemy',
    word: 'stand',
    phonetic: '/stænd/',
    briefMeaning: '站立；忍受；立场观点；货摊/看台；代表(stand for)',
    meanings: [
      { pos: 'v.', def: '站立；处于某种状态/高度' },
      { pos: 'v.', def: '忍受，经得起（I can’t stand...）' },
      { pos: 'n.', def: '立场，态度（take a stand）；摊位，看台' },
      { pos: 'phr.', def: 'stand for 代表；容忍；stand out 脱颖而出' }
    ],
    deep: {
      coreImage: '底层画面是「双脚扎稳、屹立不倒」。扎稳在某个观点上不退缩叫“立场”；被风雨捶打依然站得住叫“忍受/经受住(stand the test of time)”；路边支起来立在那儿卖东西的小棚叫“摊位(newsstand)”；站在人群里高出一头叫“脱颖而出(stand out)”。',
      mediaExamples: [
        {
          source: '🎬 《死亡诗社》/ 经典励志表达',
          quote: 'If you don’t stand for something, you’ll fall for anything.',
          translation: '如果你没有自己坚守的立场，就会轻易被任何东西牵着鼻子走。',
          note: 'stand for 在这里指“坚守某种信念/代表某种价值”，与 fall 形成绝妙对比。'
        },
        {
          source: '📺 日常口语高频',
          quote: 'I can’t stand waiting in long lines!',
          translation: '我最受不了排长队了！',
          note: '表达“我简直受不了…”，口语里 I can’t stand... 比 tolerate 自然十倍。'
        }
      ],
      chineseMapping: '相当于中文的“站得住脚”：表明立场(take a stand)、经得起时间考验(stand the test of time)、挺身而出(stand up for)、忍无可忍(can’t stand)。',
      collocations: [
        { en: 'stand out', zh: '脱颖而出，引人注目' },
        { en: 'stand for', zh: '代表（缩写）；支持；容忍' },
        { en: 'stand the test of time', zh: '经受住时间的考验' },
        { en: 'stand by', zh: '袖手旁观；待命；支持某人' }
      ],
      confusables: [
        { word: 'standard', diff: '立在那里给所有人对齐的标杆 → “标准”。' }
      ]
    }
  },
  {
    id: 'w_sound',
    deckId: 'deck_core_polysemy',
    word: 'sound',
    phonetic: '/saʊnd/',
    briefMeaning: '声音/听起来；完好合理的/健康的；酣睡的(sound asleep)',
    meanings: [
      { pos: 'n./v.', def: '声音；听起来像' },
      { pos: 'adj.', def: '合理的，可靠的，稳健的（sound advice）' },
      { pos: 'adj.', def: '健康的，完好无损的（safe and sound）' },
      { pos: 'adv./adj.', def: '（睡得）沉、香甜的（sound asleep）' }
    ],
    deep: {
      coreImage: '注意它其实是两个不同词源撞了脸：①“声音”大家都熟；② 形容词“健康、稳固、靠谱”源自古英语 sund（健康完好）。记法超简单：敲一敲瓷器，**声音(sound)**清脆没有裂纹，就说明它**完好可靠(sound)**！',
      mediaExamples: [
        {
          source: '🎬 冒险电影平安归来必说台词',
          quote: 'Thank goodness! You made it back safe and sound!',
          translation: '谢天谢地！你安然无恙地回来了！',
          note: 'safe and sound = 安然无恙、平平安安，超级地道的固定成语！'
        },
        {
          source: '💼 职场与投资高频',
          quote: 'That’s a financially sound strategy.',
          translation: '那是一个在财务上非常稳健靠谱的策略。',
          note: 'sound advice（中肯靠谱的建议）、sound logic（严密的逻辑），学术和职场都极爱用。'
        }
      ],
      chineseMapping: '记住“敲瓷器听声辨好坏”：声音清亮没裂纹 = 完好无损(safe and sound)、建议中肯靠谱(sound advice)、睡得死沉(sound asleep)。',
      collocations: [
        { en: 'safe and sound', zh: '安然无恙' },
        { en: 'sound advice / judgment', zh: '中肯的建议 / 稳健的判断' },
        { en: 'sound asleep', zh: '熟睡，酣睡' },
        { en: 'of sound mind', zh: '神志清醒的' }
      ],
      confusables: [
        { word: 'solid', diff: 'solid 强调“坚固扎实”；sound 强调“没有毛病、合情合理、健康可靠”。' }
      ]
    }
  },
  {
    id: 'w_feature',
    deckId: 'deck_core_polysemy',
    word: 'feature',
    phonetic: '/ˈfiːtʃər/',
    briefMeaning: '特征特点；五官容貌；电影正片/专题；以…为特色/由…主演',
    meanings: [
      { pos: 'n.', def: '特征，特色，产品功能点' },
      { pos: 'n.', def: '（常用复数 features）五官，面容特征' },
      { pos: 'v.', def: '以…为特色，由…主演，专题报道' },
      { pos: 'n.', def: '故事长片（feature film）；专题特稿' }
    ],
    deep: {
      coreImage: '原意指「被造出来最显眼的轮廓和模样」（跟 fact / factory 制造同源）。人脸上最显眼的轮廓是“五官”；一款手机最拿得出手的亮点是“核心功能(feature)”；把大牌明星或亮点放到聚光灯下重点推出，就是动词 feature（主打、特邀）！',
      mediaExamples: [
        {
          source: '🎵 流行音乐歌名每天都见',
          quote: 'See You Again — Wiz Khalifa feat. Charlie Puth',
          translation: '《再见》——维兹·卡利法（特邀查理·普斯献唱）',
          note: '歌单里天天见的 feat. 就是 featuring 的缩写，意思是“特别邀请/联手出演”！'
        },
        {
          source: '💻 科技发布会（苹果/数码评测）',
          quote: 'It’s not a bug, it’s a feature!',
          translation: '这不是漏洞，这是特色功能！（程序员经典自嘲梗）',
          note: '互联网世界无人不知的梗，一秒锁死 feature = 产品特性/功能。'
        }
      ],
      chineseMapping: '记住三大场景：歌单里的 feat.（特邀）、手机发布会的“新功能/卖点”、夸人长得好看时的“五官精致”(delicate features)。',
      collocations: [
        { en: 'key feature', zh: '核心特点 / 主打功能' },
        { en: 'facial features', zh: '五官，面部特征' },
        { en: 'feature film', zh: '剧情长片（相对于短片）' }
      ],
      confusables: [
        { word: 'future', diff: '别拼错！future 是“未来”，feature 多了个 ea 是“特点/五官/特邀”。' }
      ]
    }
  },
  {
    id: 'w_claim',
    deckId: 'deck_core_polysemy',
    word: 'claim',
    phonetic: '/kleɪm/',
    briefMeaning: '声称主张；索赔/认领；夺去（生命）',
    meanings: [
      { pos: 'v./n.', def: '声称，宣称（常暗指尚未完全证实）' },
      { pos: 'v./n.', def: '认领（行李），要求获得（权利），申请理赔' },
      { pos: 'v.', def: '（灾难、事故）夺去…的生命' }
    ],
    deep: {
      coreImage: '词根 clam =「大声喊叫」（跟 exclaim 惊呼同源）。大声喊出“这是真的！”叫“声称”；在机场大声说“这箱子是我的！”叫“认领(baggage claim)”；找保险公司说“这钱该赔给我！”叫“索赔”；而死神或灾难大声宣告“这条命归我了”，就是“夺去生命”！',
      mediaExamples: [
        {
          source: '✈️ 机场必见指示牌',
          quote: 'Baggage Claim →',
          translation: '行李提取（认领）处 →',
          note: '出国下飞机第一眼就能看到的词！claim 在这里就是“把属于你的东西领走”。'
        },
        {
          source: '📰 国际灾难新闻高频',
          quote: 'The earthquake claimed more than two hundred lives.',
          translation: '这场地震夺去了两百多人的生命。',
          note: 'claim lives（夺去生命）是新闻英文里最标准的“熟词僻义”！'
        }
      ],
      chineseMapping: '核心都是“宣称归属权”：宣称观点(声称)、认领行李(认领)、申请保险赔偿(理赔)、灾难索命(claim lives)。',
      collocations: [
        { en: 'baggage claim', zh: '行李认领处' },
        { en: 'insurance claim', zh: '保险理赔' },
        { en: 'claim lives', zh: '夺去生命' },
        { en: 'claim responsibility for', zh: '宣称对…负责' }
      ],
      confusables: [
        { word: 'calm', diff: 'calm 是“冷静的”，claim 多了个 i 是“声称/认领/索赔”。' }
      ]
    }
  },
  {
    id: 'w_course',
    deckId: 'deck_core_polysemy',
    word: 'course',
    phonetic: '/kɔːrs/',
    briefMeaning: '课程；进程/路线；一道菜；高尔夫球场；当然(of course)',
    meanings: [
      { pos: 'n.', def: '课程，教程' },
      { pos: 'n.', def: '过程，进程；航线，路线，河道' },
      { pos: 'n.', def: '（西餐的）一道菜（main course 主菜）' },
      { pos: 'n.', def: '高尔夫球场，跑道' }
    ],
    deep: {
      coreImage: '词根 curs =「跑」（跟 current 流动、cursor 光标同源）=「一条按顺序跑完的轨迹」。从头学到尾的轨迹叫“课程”；飞机/轮船跑的轨迹叫“航线”；事情随时间推进的轨迹叫“进程”；西餐从前菜到主菜再到甜点一道道顺着上，每道叫一道 course；高尔夫球按 18 洞顺着打的场地也叫 course！',
      mediaExamples: [
        {
          source: '🎬 《泰坦尼克号》/ 航海与人生哲理',
          quote: 'Stay the course, no matter how rough the sea gets.',
          translation: '无论风浪多大，都要坚持既定航向（坚持到底）。',
          note: 'stay the course 是非常励志的地道表达，意思是“稳住方向、坚持到底”。'
        },
        {
          source: '🍽️ 西餐厅点餐高频',
          quote: 'What would you like for your main course?',
          translation: '您的主菜想点些什么？',
          note: 'three-course meal = 三道式西餐（前菜 + 主菜 + 甜点）。'
        }
      ],
      chineseMapping: '用中文的“一道道走完”串联：一门课、一道菜、一段进程(in the course of)、顺理成章(of course = 沿着自然轨迹理应如此)。',
      collocations: [
        { en: 'main course', zh: '主菜' },
        { en: 'in the course of', zh: '在…的过程中' },
        { en: 'change the course of history', zh: '改变历史的进程' },
        { en: 'a matter of course', zh: '理所当然的事' }
      ],
      confusables: [
        { word: 'cause', diff: 'cause 是“原因/引起/事业”；course 是“课程/进程/一道菜”。' },
        { word: 'coarse', diff: '同音词！coarse 是“粗糙的、粗鲁的”。' }
      ]
    }
  },
  {
    id: 'w_edge',
    deckId: 'deck_core_polysemy',
    word: 'edge',
    phonetic: '/edʒ/',
    briefMeaning: '边缘；刀刃；竞争优势；紧张焦虑(on edge)',
    meanings: [
      { pos: 'n.', def: '边缘，边沿；刀刃，锋芒' },
      { pos: 'n.', def: '优势，略微领先的筹码（competitive edge）' },
      { pos: 'phr.', def: 'on edge 紧张不安，如坐针毡' },
      { pos: 'v.', def: '缓慢移动，以微弱优势险胜（edge out）' }
    ],
    deep: {
      coreImage: '底层画面是「锋利的刀刃 / 悬崖的边缘」。站在悬崖边上提心吊胆就是“如坐针毡(on edge)”；拥有比别人更锋利的刀刃就是“竞争优势(edge)”；站在最前沿领跑时代就是“尖端前沿(cutting edge)”。',
      mediaExamples: [
        {
          source: '🎬 《明日边缘》(Edge of Tomorrow)',
          quote: 'Live. Die. Repeat. On the edge of tomorrow.',
          translation: '活，死，循环。就在明日的边缘。',
          note: '既指物理边界，也指生死一线的时间边缘。'
        },
        {
          source: '💼 商业与科技高频',
          quote: 'This cutting-edge technology gives the company a decisive edge.',
          translation: '这项尖端技术赋予了公司决定性的竞争优势。',
          note: '一句记住两个黄金词组：cutting-edge（尖端的）+ give sb an edge（带来优势）。'
        }
      ],
      chineseMapping: '记住三个极有画面感的中文词：“刀锋”（优势/前沿）、“悬崖边”（紧张焦虑 on edge）、“双刃剑”(a double-edged sword)。',
      collocations: [
        { en: 'competitive edge', zh: '竞争优势' },
        { en: 'cutting-edge', zh: '最前沿的，尖端的' },
        { en: 'on edge', zh: '紧张不安，如坐针毡' },
        { en: 'a double-edged sword', zh: '双刃剑' }
      ],
      confusables: [
        { word: 'hedge', diff: '加个 h 是“树篱 / 金融对冲”(hedge fund 对冲基金)。' }
      ]
    }
  },
  {
    id: 'w_frame',
    deckId: 'deck_core_polysemy',
    word: 'frame',
    phonetic: '/freɪm/',
    briefMeaning: '框架/相框；电影一帧；体格；栽赃陷害；措辞表达',
    meanings: [
      { pos: 'n.', def: '框子（相框、眼镜框）；结构框架；体格' },
      { pos: 'n.', def: '（电影/视频的）一帧画面' },
      { pos: 'v.', def: '栽赃陷害，诬陷（警匪片超高频！）' },
      { pos: 'v.', def: '精心措辞表达，框定（问题视角）' }
    ],
    deep: {
      coreImage: '底层画面是「一个四方框子」。把照片装进框里是“装裱”；把视频切成一个个小方框画面是“帧(60 frames per second)”；把一个人硬塞进一个伪造的犯罪框框里让他跳进黄河洗不清，就是“栽赃陷害”！把一件事换个框子来讲述，就是“措辞/定调”。',
      mediaExamples: [
        {
          source: '🎬 《肖申克的救赎》/ 悬疑罪案片经典台词',
          quote: 'I didn’t kill him! I was framed!',
          translation: '不是我杀的他！我是被栽赃陷害的！',
          note: '看美剧罪案片 100% 听过这句 I was framed!（我被做局陷害了！）'
        },
        {
          source: '📺 心理学与沟通高频',
          quote: 'He’s not in the right frame of mind to make a big decision today.',
          translation: '他今天的心态不对，不适合做重大决定。',
          note: 'frame of mind = 心境、心态；time frame = 时间范围。'
        }
      ],
      chineseMapping: '用中文的“框/做局”记牢：相框、电影帧率、思维框架、以及警匪片里的“被人框进局里（栽赃陷害）”。',
      collocations: [
        { en: 'frame of mind', zh: '心境，心态' },
        { en: 'time frame', zh: '时间框架，期限' },
        { en: 'be framed for a crime', zh: '被栽赃陷害' }
      ],
      confusables: [
        { word: 'flame / fame', diff: 'flame 是“火焰”，fame 是“名声”，frame 带 r 像“框架/陷害”。' }
      ]
    }
  },
  {
    id: 'w_ground',
    deckId: 'deck_core_polysemy',
    word: 'ground',
    phonetic: '/ɡraʊnd/',
    briefMeaning: '地面；充分理由/依据(grounds)；禁飞/禁足；磨碎的(咖啡粉)',
    meanings: [
      { pos: 'n.', def: '地面，土地；场地（playground）' },
      { pos: 'n.', def: '（常用复数 grounds）理由，根据，立场' },
      { pos: 'v.', def: '罚（孩子）禁足；使（飞机）停飞；（船）搁浅' },
      { pos: 'adj.', def: 'grind 的过去分词：磨碎的（ground coffee 咖啡粉）' }
    ],
    deep: {
      coreImage: '底层画面是「坚实的地面/地基」。观点要有地基站得住脚，所以 grounds 是“理由、依据”；让爱乱跑的孩子或飞机强制留在地面不许出门/起飞，就是“禁足、停飞”；另外 ground 还是 grind（研磨）的过去式，所以牛肉馅叫 ground beef，咖啡粉叫 ground coffee！',
      mediaExamples: [
        {
          source: '📺 《摩登家庭》/ 美国家庭剧标配台词',
          quote: 'You’re grounded for a week! No phone, no going out!',
          translation: '你被禁足一周！没收手机，不许出门！',
          note: '美剧里老爸老妈惩罚熊孩子最常吼的一句：You’re grounded!（给你按在地上不许乱跑！）'
        },
        {
          source: '💼 谈判与辩论高频',
          quote: 'Despite our differences, we managed to find common ground.',
          translation: '尽管存在分歧，我们还是设法找到了共同点（求同存异）。',
          note: 'common ground = 共同立场、求同存异的根基。'
        }
      ],
      chineseMapping: '“脚踏实地”是 down-to-earth / grounded；“无缘无故”是 on no grounds；“从零白手起家”是 from the ground up。',
      collocations: [
        { en: 'common ground', zh: '共同点，共识' },
        { en: 'on the grounds of / that', zh: '以…为理由，根据…' },
        { en: 'break new ground', zh: '开辟新天地，取得突破' },
        { en: 'from the ground up', zh: '从零开始，彻底地' }
      ],
      confusables: [
        { word: 'grind', diff: 'grind（磨碎）的过去式/过去分词是 ground，所以 ground coffee 是“磨好的咖啡粉”，不是“地上的咖啡”！' }
      ]
    }
  },
  {
    id: 'w_maintain',
    deckId: 'deck_core_polysemy',
    word: 'maintain',
    phonetic: '/meɪnˈteɪn/',
    briefMeaning: '维持保持；维修保养；坚持认为/断言；赡养',
    meanings: [
      { pos: 'v.', def: '维持，保持（关系、速度、平衡）' },
      { pos: 'v.', def: '维修，保养（机器、道路、建筑）' },
      { pos: 'v.', def: '坚持认为，断言（哪怕别人怀疑）' },
      { pos: 'v.', def: '供养，赡养（家庭）' }
    ],
    deep: {
      coreImage: '拆词根：main（手，来自拉丁语 manus）+ tain（抓住）=「一直用手牢牢托住不让它掉下去」。用手托住好状态是“维持”；用手经常修补机器不让它坏是“保养”；一直咬定自己的观点不松口就是“坚持认为、断言”！',
      mediaExamples: [
        {
          source: '🎬 律政悬疑剧高频台词',
          quote: 'Even after twenty years in prison, he still maintained his innocence.',
          translation: '哪怕在监狱里待了二十年，他依然坚称自己是清白的。',
          note: 'maintain one’s innocence / maintain that... 是阅读理解里最常考的“坚称、主张”义！'
        },
        {
          source: '🚗 日常生活高频',
          quote: 'A classic car is expensive to maintain.',
          translation: '老爷车保养起来可不便宜。',
          note: '名词 maintenance 就是大家熟悉的“系统维护 / 维修保养”。'
        }
      ],
      chineseMapping: '三个“维”字一网打尽：维持关系、维护保养、以及咬定立场不松口的“坚持主张”。',
      collocations: [
        { en: 'maintain one’s innocence', zh: '坚称自己无罪' },
        { en: 'maintain a balance', zh: '保持平衡' },
        { en: 'under maintenance', zh: '正在维护中' }
      ],
      confusables: [
        { word: 'remain', diff: 'remain 是不及物动词“仍然是/剩下”；maintain 是及物动词“主动维持/保养/坚称”。' }
      ]
    }
  },
  {
    id: 'w_minor',
    deckId: 'deck_core_polysemy',
    word: 'minor',
    phonetic: '/ˈmaɪnər/',
    briefMeaning: '次要的/轻微的；未成年人；大学辅修专业；小调',
    meanings: [
      { pos: 'adj.', def: '较小的，次要的，不严重的（反义 major）' },
      { pos: 'n.', def: '未成年人（通常指18岁以下）' },
      { pos: 'n./v.', def: '（大学）辅修专业；辅修' },
      { pos: 'adj./n.', def: '（音乐）小调的（如 C minor C小调）' }
    ],
    deep: {
      coreImage: '词根 min =「小」（同 mini 迷你、minus 减号、minute 微小）。事情分量小是“次要的/轻微的”；年纪还没长到成年是“未成年人”；大学里除主修(major)外学分较小的专业是“辅修”。',
      mediaExamples: [
        {
          source: '📺 美剧警匪/校园高频',
          quote: 'It’s illegal to sell alcohol to minors.',
          translation: '向未成年人售酒是违法的。',
          note: '法律和新闻语境里，minor 直接指“未成年人”！'
        },
        {
          source: '🎓 留学与大学日常',
          quote: 'I majored in Computer Science and minored in Psychology.',
          translation: '我主修计算机科学，辅修心理学。',
          note: 'major in（主修）+ minor in（辅修），一对黄金搭档。'
        }
      ],
      chineseMapping: '记住一对反义词：major（主/大）vs minor（次/小），连带记住“主修 vs 辅修”、“成年 vs 未成年”。',
      collocations: [
        { en: 'minor injury / detail', zh: '轻伤 / 小细节' },
        { en: 'minor in (a subject)', zh: '辅修某专业' },
        { en: 'a minor setback', zh: '小小的挫折' }
      ],
      confusables: [
        { word: 'miner', diff: '发音完全一样！miner（结尾 -er）是“矿工”(mine 矿井)；minor（结尾 -or）是“次要的/未成年人”。' }
      ]
    }
  },
  {
    id: 'w_narrow',
    deckId: 'deck_core_polysemy',
    word: 'narrow',
    phonetic: '/ˈnæroʊ/',
    briefMeaning: '狭窄的；险胜/勉强的；心胸狭隘的；缩小范围',
    meanings: [
      { pos: 'adj.', def: '狭窄的，狭长的' },
      { pos: 'adj.', def: '勉强的，险些失手的（narrow escape 九死一生）' },
      { pos: 'adj.', def: '狭隘的，局限的（narrow-minded）' },
      { pos: 'v.', def: '（使）变窄，缩小（范围/差距）' }
    ],
    deep: {
      coreImage: '底层画面是「缝隙极小、只差一丁点儿」。路缝隙小是“狭窄”；眼界缝隙小是“心胸狭隘”；赢球或逃生时缝隙小到只差毫厘，就是“险胜 / 死里逃生”；把一大堆选项剪成极小的缝隙，就是“缩小范围(narrow down)”。',
      mediaExamples: [
        {
          source: '🎬 动作冒险片高频解说',
          quote: 'That was a narrow escape! One second later and we would’ve been toast.',
          translation: '真是九死一生！晚一秒咱俩就完蛋了。',
          note: 'a narrow escape = 死里逃生、险些出事，极地道！'
        },
        {
          source: '💼 职场决策高频',
          quote: 'Let’s narrow it down to the top three candidates.',
          translation: '咱们把范围缩小到排名前三的候选人吧。',
          note: 'narrow down（缩小范围/筛选）是开会和挑东西时必用的短语。'
        }
      ],
      chineseMapping: '对应中文极传神：“九死一生”(narrow escape)、“微弱优势险胜”(narrow victory)、“缩小包围圈”(narrow down)、“鼠目寸光/心胸狭隘”(narrow-minded)。',
      collocations: [
        { en: 'a narrow escape', zh: '死里逃生，幸免于难' },
        { en: 'narrow down', zh: '缩小（范围、选择）' },
        { en: 'narrow the gap', zh: '缩小差距' },
        { en: 'narrow-minded', zh: '心胸狭隘的' }
      ],
      confusables: [
        { word: 'arrow', diff: '去掉 n 就是“箭”(arrow)，箭身也是细长狭窄的！' }
      ]
    }
  },
  {
    id: 'w_pitch',
    deckId: 'deck_core_polysemy',
    word: 'pitch',
    phonetic: '/pɪtʃ/',
    briefMeaning: '推销提案；投球；音高音调；足球场；搭帐篷',
    meanings: [
      { pos: 'v./n.', def: '向投资人/客户推销方案、路演提案' },
      { pos: 'v./n.', def: '（棒球）投球；猛扔' },
      { pos: 'n.', def: '（声音的）音高，音调；程度' },
      { pos: 'n.', def: '（英式）足球场/运动场地；v. 搭（帐篷）' }
    ],
    deep: {
      coreImage: '底层画面是「瞄准目标精准投掷出去、稳稳扎进去」。棒球手把球精准扔给击球手叫“投球”；创业者把商业计划精准“抛”给投资人争取打动对方叫“路演提案(pitch)”；把帐篷木桩扎进土里叫“搭帐篷(pitch a tent)”；声音瞄准的高低刻度叫“音高”。',
      mediaExamples: [
        {
          source: '📺 《硅谷》(Silicon Valley) / 《创智赢家》(Shark Tank)',
          quote: 'You have 60 seconds to give me your elevator pitch.',
          translation: '你有60秒时间给我做一次“电梯演讲”（极简路演）。',
          note: 'elevator pitch（电梯路演）是商业世界最著名概念之一——假设和投资人同乘一部电梯，在30-60秒内把项目讲清楚！'
        },
        {
          source: '🎬 《完美音调》(Pitch Perfect)',
          quote: 'Pitch Perfect is a hit musical comedy about an a cappella group.',
          translation: '《完美音调》是一部讲述阿卡贝拉合唱团的热门音乐喜剧。',
          note: '片名直接帮你记住音乐里的 pitch = 音高、音准（跑调叫 off-pitch）。'
        }
      ],
      chineseMapping: '互联网和广告圈已经直接把中文说成“去给客户 pitch 一下”（比稿/提案/路演）；另外 pitch-black 意思是“伸手不见五指、漆黑如沥青”。',
      collocations: [
        { en: 'elevator pitch', zh: '电梯路演（简短有力的自我/项目推介）' },
        { en: 'pitch an idea', zh: '推销一个创意/方案' },
        { en: 'pitch a tent', zh: '搭帐篷' },
        { en: 'pitch-black / pitch-dark', zh: '漆黑一片' }
      ],
      confusables: [
        { word: 'pinch', diff: '多一个 n 是“捏、掐”(pinch me 掐我一下看是不是在做梦)。' }
      ]
    }
  },
  {
    id: 'w_prompt',
    deckId: 'deck_core_polysemy',
    word: 'prompt',
    phonetic: '/prɑːmpt/',
    briefMeaning: '迅速即时的；促使引发；提示词(AI prompt)',
    meanings: [
      { pos: 'adj.', def: '迅速的，及时的，毫不迟疑的' },
      { pos: 'v.', def: '促使，引发，激起；给（演员）提词' },
      { pos: 'n.', def: '提示，提词；（AI/电脑的）提示词' }
    ],
    deep: {
      coreImage: '拆词根：pro-（向前）+ empt（拿出来）=「立刻拿出来摆在台前、往前推一把」。行动毫不拖泥带水立刻端出来是“迅速及时的”；在背后轻轻推你一把引发某个行动是“促使”；给忘词的演员或给 AI 往前推一句引导就是“提示词(prompt)”！',
      mediaExamples: [
        {
          source: '🤖 AI 时代天天都在用',
          quote: 'A clear prompt helps the AI give you a much better answer.',
          translation: '一条清晰的提示词能帮 AI 给你好得多的回答。',
          note: '如今全网都在说的“写 Prompt”，就是这个词！'
        },
        {
          source: '📰 商业与新闻高频',
          quote: 'The sudden drop in sales prompted the company to rethink its strategy.',
          translation: '销量的骤降促使这家公司重新思考其战略。',
          note: 'prompt sb to do sth（促使某人做某事）是非常高级的因果动词！'
        }
      ],
      chineseMapping: '一词连三义：写邮件夸对方回复神速(prompt reply)、新闻里写“促使改变”(prompt)、以及现在最火的 AI 提示词(prompt)。',
      collocations: [
        { en: 'prompt reply / action', zh: '及时回复 / 迅速行动' },
        { en: 'prompt sb to do sth', zh: '促使某人做某事' },
        { en: 'AI prompt', zh: 'AI 提示词' }
      ],
      confusables: [
        { word: 'promote', diff: 'promote 是“升职 / 促销推广”；prompt 是“迅速的 / 促使 / 提示词”。' }
      ]
    }
  },
  {
    id: 'w_reflect',
    deckId: 'deck_core_polysemy',
    word: 'reflect',
    phonetic: '/rɪˈflekt/',
    briefMeaning: '反射/映出；反映体现；深思反省(reflect on)',
    meanings: [
      { pos: 'v.', def: '反射（光线、声音），（镜子/水面）映出' },
      { pos: 'v.', def: '反映，表明，体现（某种现实或态度）' },
      { pos: 'v.', def: '认真思考，反省，沉思（reflect on）' }
    ],
    deep: {
      coreImage: '拆词根：re-（折回）+ flect（弯曲，同 flexible 灵活的）=「照过去又折回来」。光线撞到镜子折回来是“反射”；社会现实像镜子一样折回在艺术里是“反映”；把思绪折回到自己身上照镜子复盘，就是“反思、自省(reflect on)”！',
      mediaExamples: [
        {
          source: '🎬 《花木兰》(Mulan) 经典主题曲《Reflection》',
          quote: 'When will my reflection show who I am inside?',
          translation: '镜中倒影何时才能映出我真实的自我？',
          note: '迪士尼《花木兰》神曲 Reflection（倒影），听过就一辈子忘不掉！'
        },
        {
          source: '📖 个人成长与复盘高频',
          quote: 'Take some time to reflect on what went well and what didn’t.',
          translation: '花点时间复盘反思一下，哪些做得好、哪些没做好。',
          note: '中文互联网天天说的“复盘/反思”，最地道的英文就是 reflect on！'
        }
      ],
      chineseMapping: '用“照镜子”全贯通：物理照镜子（反射倒影）、艺术像镜子（反映现实）、人照镜子复盘自己（反思自省）。',
      collocations: [
        { en: 'reflect on / upon', zh: '反思，认真思考' },
        { en: 'self-reflection', zh: '自我反省，复盘' },
        { en: 'reflect well/badly on', zh: '给…带来好/坏印象' }
      ],
      confusables: [
        { word: 'reject', diff: 'reject 是“拒绝”；reflect 中间有 fl（弯曲折回）是“反射/反映/反思”。' }
      ]
    }
  },
  {
    id: 'w_secure',
    deckId: 'deck_core_polysemy',
    word: 'secure',
    phonetic: '/sɪˈkjʊr/',
    briefMeaning: '安全的/稳固的；设法获得/拿到；系牢固定',
    meanings: [
      { pos: 'adj.', def: '安全的，安心的，有保障的（反义 insecure）' },
      { pos: 'v.', def: '设法获得，稳稳拿下（合同、资金、职位、胜利）' },
      { pos: 'v.', def: '拴牢，固定好（安全带、门窗）' }
    ],
    deep: {
      coreImage: '拆词根：se-（分开、没有）+ cure（担忧、照料）=「毫无后顾之忧」。心里没担忧是“有安全感的”；把东西绑死不怕掉是“固定牢”；把一份合同或名额死死握在手里确保不飞掉，就是动词“稳稳拿下、争取到”！',
      mediaExamples: [
        {
          source: '✈️ 飞机起飞前空乘广播',
          quote: 'Please make sure your seatbelt is securely fastened.',
          translation: '请确认您的安全带已经系牢。',
          note: '动词 secure your seatbelt 就是“系紧安全带”。'
        },
        {
          source: '💼 职场与创业新闻高频',
          quote: 'The startup just secured $10 million in funding.',
          translation: '这家初创公司刚刚拿下了1000万美元的融资。',
          note: '职场和新闻里说“拿到大单/拿到offer/拿到融资”，用 secure 比 get 高级又有把握感！'
        }
      ],
      chineseMapping: '记住动词绝招——“稳稳拿下”！拿到融资(secure funding)、锁定胜局(secure a victory)、锁定席位(secure a spot)。',
      collocations: [
        { en: 'secure funding / a deal', zh: '获得融资 / 敲定交易' },
        { en: 'job security', zh: '工作稳定性，铁饭碗感' },
        { en: 'feel insecure', zh: '缺乏安全感，自卑焦虑' }
      ],
      confusables: [
        { word: 'rescue', diff: '字母很像别看花！rescue 是“营救”，secure 是“安全的/系牢/稳稳拿下”。' }
      ]
    }
  }
];

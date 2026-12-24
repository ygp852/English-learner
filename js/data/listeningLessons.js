// 混合主题精选听力与连读拆解语料库（6篇混合主题 · 36句拟真男女声配音）
window.LexiApp = window.LexiApp || {};

window.LexiApp.LISTENING_LESSONS = [
  {
    id: 'lesson_coffee',
    title: '咖啡馆偶遇吐槽',
    enTitle: 'Coffee Shop Catch-Up',
    category: '🎬 美剧日常',
    accent: '🇺🇸 美音双人',
    level: 'L1 入门连读',
    durationHint: '约 35 秒',
    summary: '老友下班偶遇闲聊，集中轰炸美剧最高频的 wanna / kinda / gonna / alotta 连读吞音。',
    lines: [
      {
        id: 'coffee_1',
        speaker: 'Maya',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/coffee_1.mp3',
        en: 'Hey! Fancy running into you here. Do you want to grab a coffee?',
        zh: '嘿！真巧在这儿撞见你。要不要一起买杯咖啡？',
        linking: [
          { raw: 'running into you', sound: 'runnin-into-ya', tip: 'running 的 g 弱化，into 和 you 连成一路' },
          { raw: 'want to grab a', sound: 'wanna grab-a', tip: '美式口语最高频缩读：want to → wanna，grab a 连读成 graba' }
        ],
        cloze: {
          word: 'grab',
          options: ['grab', 'grade', 'glad', 'grant']
        },
        keyWords: ['run']
      },
      {
        id: 'coffee_2',
        speaker: 'Liam',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/coffee_2.mp3',
        en: 'Totally. I kind of need a break after this crazy morning.',
        zh: '必须的。忙完这个疯狂的上午，我真有点需要喘口气。',
        linking: [
          { raw: 'kind of', sound: 'kinda', tip: 'kind of 在日常口语几乎 100% 弱读成 kinda' },
          { raw: 'need a break', sound: 'nee-da break', tip: 'need 尾音 d 轻轻闪音连到 a 上，听起来像 needa' }
        ],
        cloze: {
          word: 'break',
          options: ['break', 'brake', 'brick', 'bread']
        },
        keyWords: ['matter']
      },
      {
        id: 'coffee_3',
        speaker: 'Maya',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/coffee_3.mp3',
        en: 'No worries, I have got you covered. This spot makes the best latte in town.',
        zh: '别客气，这杯我请了。这家店做的拿铁是全城最绝的。',
        linking: [
          { raw: 'got you', sound: 'gotcha', tip: 't 遇到 y 发生同化音变，听起来很像 gotcha' },
          { raw: 'best latte', sound: 'bes(t) latte', tip: 'best 的尾音 t 失去爆破（只做口型不发响）' }
        ],
        cloze: {
          word: 'covered',
          options: ['covered', 'colored', 'cornered', 'crowded']
        },
        keyWords: ['cover', 'spot']
      },
      {
        id: 'coffee_4',
        speaker: 'Liam',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/coffee_4.mp3',
        en: 'Thanks! We have a lot of stuff to figure out before Friday.',
        zh: '谢啦！周五之前我们还有一大堆事儿得弄明白。',
        linking: [
          { raw: 'a lot of', sound: 'a-lod-of / alotta', tip: 't 夹在两个元音间浊化成轻 d，快速连成 alotta' },
          { raw: 'figure out', sound: 'fig-yer-out', tip: 'figure 尾音 r 顺滑连到 out 上' }
        ],
        cloze: {
          word: 'figure',
          options: ['figure', 'finger', 'fever', 'filter']
        },
        keyWords: ['figure']
      },
      {
        id: 'coffee_5',
        speaker: 'Maya',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/coffee_5.mp3',
        en: 'Do not stress about it. Take a deep breath and it is going to be fine.',
        zh: '别为这事儿焦虑啦。深呼吸一口气，一切都会好起来的。',
        linking: [
          { raw: 'stress about it', sound: 'stress-abou-dit', tip: '三个词一口气连成一个节奏组，about 的 t 轻化' },
          { raw: 'going to', sound: 'gonna', tip: '口语高频缩读：going to → gonna' }
        ],
        cloze: {
          word: 'fine',
          options: ['fine', 'find', 'five', 'line']
        },
        keyWords: ['fine']
      },
      {
        id: 'coffee_6',
        speaker: 'Liam',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/coffee_6.mp3',
        en: 'Fair enough! Talking with you always puts me in a better frame of mind.',
        zh: '说得有道理！跟你聊聊天，我心态立马就好多了。',
        linking: [
          { raw: 'Fair enough', sound: 'fai-re-nough', tip: 'fair 的 r 音直接滑到 enough 上，固定口语短句' },
          { raw: 'frame of mind', sound: 'frame-ə-mind', tip: 'of 在句中极度弱读成轻声 ə' }
        ],
        cloze: {
          word: 'frame',
          options: ['frame', 'flame', 'fame', 'blame']
        },
        keyWords: ['fair', 'frame']
      }
    ]
  },
  {
    id: 'lesson_workplace',
    title: '职场救火：项目赶工沟通',
    enTitle: 'Fixing a Tight Deadline',
    category: '💼 职场沟通',
    accent: '🇺🇸 美音双人',
    level: 'L2 实战常速',
    durationHint: '约 40 秒',
    summary: '和外国同事开会同步风险，高频出现 address / deliver / compromise / edge 等职场核心表达。',
    lines: [
      {
        id: 'work_1',
        speaker: 'Sarah',
        voice: 'en-US-JennyNeural',
        audio: './audio/work_1.mp3',
        en: 'Hey team, we need to address a critical issue with the launch schedule.',
        zh: '各位，我们需要立刻处理一个上线排期上的关键问题。',
        linking: [
          { raw: 'need to', sound: 'nee(d)-to', tip: 'd 和 t 发音位置相同，前面的 d 吞掉不爆破' },
          { raw: 'address a', sound: 'addres-sa', tip: 's 尾音和不定冠词 a 自然拼在一起' }
        ],
        cloze: {
          word: 'address',
          options: ['address', 'dress', 'express', 'impress']
        },
        keyWords: ['address', 'critical']
      },
      {
        id: 'work_2',
        speaker: 'David',
        voice: 'en-US-GuyNeural',
        audio: './audio/work_2.mp3',
        en: 'I saw the latest figures. Are we still able to deliver on time?',
        zh: '我看到最新数据了。我们还能按时交付吗？',
        linking: [
          { raw: 'able to', sound: 'able-ta', tip: 'to 弱读成极轻的 ta' },
          { raw: 'deliver on', sound: 'delive-ron', tip: 'deliver 尾音 r 与 on 连读' }
        ],
        cloze: {
          word: 'deliver',
          options: ['deliver', 'develop', 'declare', 'delay']
        },
        keyWords: ['figure', 'deliver']
      },
      {
        id: 'work_3',
        speaker: 'Sarah',
        voice: 'en-US-JennyNeural',
        audio: './audio/work_3.mp3',
        en: 'Honestly, we can ship on Monday, but we cannot compromise on quality.',
        zh: '说实话，周一发版是可以的，但我们绝不能在质量上妥协。',
        linking: [
          { raw: 'ship on', sound: 'shi-pon', tip: '辅音 p 与元音 o 自然连读' },
          { raw: 'compromise on', sound: 'compromi-zon', tip: 's 发 /z/ 与 on 连成 zon' }
        ],
        cloze: {
          word: 'compromise',
          options: ['compromise', 'promise', 'comprise', 'company']
        },
        keyWords: ['compromise']
      },
      {
        id: 'work_4',
        speaker: 'David',
        voice: 'en-US-GuyNeural',
        audio: './audio/work_4.mp3',
        en: 'That makes total sense. Let us narrow it down to the top three features first.',
        zh: '完全在理。咱们先把范围缩小到最核心的三个功能上吧。',
        linking: [
          { raw: 'narrow it down', sound: 'narrow-it-down', tip: 'it 的 t 遇到 down 的 d 吞音停顿' },
          { raw: 'Let us', sound: "Let's", tip: '职场开会高频建议起手式' }
        ],
        cloze: {
          word: 'narrow',
          options: ['narrow', 'arrow', 'borrow', 'follow']
        },
        keyWords: ['narrow', 'feature']
      },
      {
        id: 'work_5',
        speaker: 'Sarah',
        voice: 'en-US-JennyNeural',
        audio: './audio/work_5.mp3',
        en: 'Sounds like a solid plan. Who is in charge of testing the payment flow?',
        zh: '听起来是个靠谱方案。支付流程测试这块目前是谁在负责？',
        linking: [
          { raw: 'Sounds like a', sound: 'Soun(d)z-li-ka', tip: 'd 不发音，like a 连读成 lika' },
          { raw: 'in charge of', sound: 'in char-jəv', tip: 'charge 尾音 /dʒ/ 连着弱读的 of' }
        ],
        cloze: {
          word: 'charge',
          options: ['charge', 'change', 'chance', 'chart']
        },
        keyWords: ['sound', 'charge']
      },
      {
        id: 'work_6',
        speaker: 'David',
        voice: 'en-US-GuyNeural',
        audio: './audio/work_6.mp3',
        en: 'I will take charge of that myself, and I really appreciate everyone stepping up.',
        zh: '这块我亲自来扛，真的非常感谢大家关键时刻顶上来。',
        linking: [
          { raw: 'take charge of', sound: 'take char-jəv', tip: '短语整体节奏快，重音落在 charge 上' },
          { raw: 'stepping up', sound: 'steppin-up', tip: 'step up 表示挺身而出、主动扛事' }
        ],
        cloze: {
          word: 'appreciate',
          options: ['appreciate', 'approach', 'approve', 'apply']
        },
        keyWords: ['charge', 'appreciate']
      }
    ]
  },
  {
    id: 'lesson_travel',
    title: '出国实战：机场改签与酒店入住',
    enTitle: 'Flight Delay & Hotel Check-In',
    category: '✈️ 出国实用',
    accent: '🇬🇧 英音 + 🇺🇸 美音',
    level: 'L1 混合口音',
    durationHint: '约 38 秒',
    summary: '专门混搭英音柜台与美音旅客，练熟出国旅游最容易听慌的航班广播与前台沟通。',
    lines: [
      {
        id: 'travel_1',
        speaker: 'Agent (UK)',
        voice: 'en-GB-SoniaNeural',
        audio: './audio/travel_1.mp3',
        en: 'Good evening. Please keep in mind that boarding times are subject to change.',
        zh: '晚上好。请留意，登机时间可能会有变动。',
        linking: [
          { raw: 'keep in mind', sound: 'kee-pin-min(d)', tip: 'keep in 连读，mind 尾音 d 轻吞' },
          { raw: 'subject to', sound: 'subjec(t)-to', tip: '两个 t 相邻只发一个音，出国机场必听高频词组' }
        ],
        cloze: {
          word: 'subject',
          options: ['subject', 'object', 'project', 'suggest']
        },
        keyWords: ['board', 'subject']
      },
      {
        id: 'travel_2',
        speaker: 'Alex (US)',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/travel_2.mp3',
        en: 'Excuse me, my flight was delayed. Will they charge me extra to switch seats?',
        zh: '打扰一下，我的航班延误了。换座位会额外收费吗？',
        linking: [
          { raw: 'flight was', sound: 'fligh(t) was', tip: 'flight 尾音 t 遇 w 失去爆破' },
          { raw: 'charge me', sound: 'charge-me', tip: 'charge 在旅行里高频意为“收费”' }
        ],
        cloze: {
          word: 'extra',
          options: ['extra', 'exact', 'exit', 'enter']
        },
        keyWords: ['charge']
      },
      {
        id: 'travel_3',
        speaker: 'Agent (UK)',
        voice: 'en-GB-SoniaNeural',
        audio: './audio/travel_3.mp3',
        en: 'Not at all, sir. Since it was our fault, the rebooking is completely free of charge.',
        zh: '完全不会，先生。既然是我们的原因，改签完全免费。',
        linking: [
          { raw: 'Not at all', sound: 'no-ta-tall', tip: '英音连读极清脆，三个词粘成一口气' },
          { raw: 'free of charge', sound: 'free-əv-charge', tip: 'free of charge = 免费，比 free 更正式高频' }
        ],
        cloze: {
          word: 'fault',
          options: ['fault', 'false', 'salt', 'vault']
        },
        keyWords: ['charge']
      },
      {
        id: 'travel_4',
        speaker: 'Alex (US)',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/travel_4.mp3',
        en: 'What a relief! Also, I reserved a room downtown—could you call them for me?',
        zh: '太让人松口气了！另外我在市中心订了房——能帮我给他们打个电话吗？',
        linking: [
          { raw: 'What a relief', sound: 'wha-da-relief', tip: '美音 what a 极速闪音成 whada' },
          { raw: 'reserved a', sound: 'reserve-da', tip: 'd 尾音与 a 自然连读' }
        ],
        cloze: {
          word: 'reserved',
          options: ['reserved', 'preserved', 'deserved', 'observed']
        },
        keyWords: ['reserve']
      },
      {
        id: 'travel_5',
        speaker: 'Agent (UK)',
        voice: 'en-GB-SoniaNeural',
        audio: './audio/travel_5.mp3',
        en: 'Of course. Just head straight to baggage claim once you land.',
        zh: '当然没问题。您落地后直接去行李提取处就行。',
        linking: [
          { raw: 'Of course', sound: 'əv-course', tip: 'of 弱读，重音在 course 上' },
          { raw: 'baggage claim', sound: 'baggage-claim', tip: '机场指示牌必见词：行李认领处' }
        ],
        cloze: {
          word: 'claim',
          options: ['claim', 'calm', 'clean', 'climb']
        },
        keyWords: ['course', 'claim']
      },
      {
        id: 'travel_6',
        speaker: 'Alex (US)',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/travel_6.mp3',
        en: 'Thank you so much. Hope the rest of my trip goes safe and sound!',
        zh: '太感谢你了。希望我接下来的旅程平平安安！',
        linking: [
          { raw: 'rest of my', sound: 'res-təv-my', tip: 'rest 的 t 连到弱读 of 上' },
          { raw: 'safe and sound', sound: 'safe-n-sound', tip: 'and 极度弱读成鼻音 n，地道表达“安然无恙”' }
        ],
        cloze: {
          word: 'sound',
          options: ['sound', 'found', 'round', 'bound']
        },
        keyWords: ['sound']
      }
    ]
  },
  {
    id: 'lesson_podcast',
    title: '播客短片：为什么死背词表总忘？',
    enTitle: 'Why Your Brain Loves Context',
    category: '🎙️ 播客科普',
    accent: '🇺🇸 美音播客',
    level: 'L2 独白精听',
    durationHint: '约 45 秒',
    summary: '一段 60 秒认知科学播客，聊清楚为什么“乱序 + 语境”比死背顺序词表有效十倍！',
    lines: [
      {
        id: 'pod_1',
        speaker: 'Host',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/pod_1.mp3',
        en: 'Have you ever noticed that you remember the order of a word list, not the words themselves?',
        zh: '你有没有发现，背词表背到最后，你记住的是单词的排列顺序，而不是单词本身？',
        linking: [
          { raw: 'Have you ever', sound: 'hav-ya-ever', tip: 'you 弱读成 ya，播客开场常见提问腔调' },
          { raw: 'order of a', sound: 'order-əv-a', tip: '介词 of 和冠词 a 快速带过，重音留在 order 和 word list' }
        ],
        cloze: {
          word: 'order',
          options: ['order', 'border', 'older', 'author']
        },
        keyWords: ['matter']
      },
      {
        id: 'pod_2',
        speaker: 'Host',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/pod_2.mp3',
        en: 'Scientists say this problem stems from passive recognition rather than active recall.',
        zh: '科学家指出，这个问题源于被动的“眼熟认出”，而非主动的“大脑提取”。',
        linking: [
          { raw: 'stems from', sound: 'stemz-frəm', tip: 'stem from = 起源于，from 弱读成 frəm' },
          { raw: 'rather than', sound: 'rather-ðən', tip: 'than 极轻弱读，整体作对比转折' }
        ],
        cloze: {
          word: 'stems',
          options: ['stems', 'steps', 'stamps', 'streams']
        },
        keyWords: ['stem']
      },
      {
        id: 'pod_3',
        speaker: 'Host',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/pod_3.mp3',
        en: 'When you shuffle the order every time, your brain has to actually work to retrieve the meaning.',
        zh: '当你每次都把顺序彻底打乱，大脑就不得不真正动起来去提取词义。',
        linking: [
          { raw: 'shuffle the', sound: 'shuffle-the', tip: 'shuffle（洗牌、打乱）是整句核心重音词' },
          { raw: 'has to', sound: 'has-ta', tip: 'has to 口语清化成 hasta' }
        ],
        cloze: {
          word: 'shuffle',
          options: ['shuffle', 'shuttle', 'subtle', 'struggle']
        },
        keyWords: ['mean']
      },
      {
        id: 'pod_4',
        speaker: 'Host',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/pod_4.mp3',
        en: 'That subtle effort might feel harder at first, yet it builds much stronger memory.',
        zh: '那种微妙的费力感一开始可能更难受，但它却能筑起牢固得多的记忆。',
        linking: [
          { raw: 'subtle effort', sound: 'sut-tl effort', tip: '注意 subtle 中的 b 完全不发音，读作 /ˈsʌtl/' },
          { raw: 'at first', sound: 'a(t)-first', tip: 'at 的 t 吞音，重心落在 first' }
        ],
        cloze: {
          word: 'subtle',
          options: ['subtle', 'sudden', 'shuttle', 'simple']
        },
        keyWords: ['subtle']
      },
      {
        id: 'pod_5',
        speaker: 'Host',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/pod_5.mp3',
        en: 'Pairing tough words with movie scenes also gives your memory a vivid anchor.',
        zh: '把难词和经典电影场景绑在一起，还能给记忆提供一个生动的锚点。',
        linking: [
          { raw: 'tough words', sound: 'tuf words', tip: 'tough 读 /tʌf/，表示“难啃的、顽固的”' },
          { raw: 'gives your', sound: 'giv-zher', tip: 's(/z/) 和 your 连读变顺滑' }
        ],
        cloze: {
          word: 'anchor',
          options: ['anchor', 'angle', 'anger', 'ankle']
        },
        keyWords: ['engage']
      },
      {
        id: 'pod_6',
        speaker: 'Host',
        voice: 'en-US-AvaMultilingualNeural',
        audio: './audio/pod_6.mp3',
        en: 'So take five minutes tonight to reflect on what you heard—small daily habits always bear fruit.',
        zh: '所以今晚花五分钟复盘一下听到的内容——小小的每日习惯终会结出硕果。',
        linking: [
          { raw: 'reflect on', sound: 'reflec-ton', tip: 't 与 on 连读，reflect on = 复盘反思' },
          { raw: 'bear fruit', sound: 'bear-fruit', tip: '成语“开花结果、见成效”' }
        ],
        cloze: {
          word: 'reflect',
          options: ['reflect', 'reject', 'respect', 'collect']
        },
        keyWords: ['reflect', 'bear']
      }
    ]
  },
  {
    id: 'lesson_detective',
    title: '英剧悬疑：消失的二十分钟',
    enTitle: 'The Missing Twenty Minutes',
    category: '🎬 电影悬疑',
    accent: '🇬🇧 纯正英音',
    level: 'L3 进阶挑耳',
    durationHint: '约 40 秒',
    summary: '福尔摩斯风格英音对手戏，在紧凑的审讯反转里练熟英式语调与高阶多义词。',
    lines: [
      {
        id: 'det_1',
        speaker: 'Detective',
        voice: 'en-GB-RyanNeural',
        audio: './audio/det_1.mp3',
        en: 'Look closely, Watson. You see the room, but you do not truly observe it.',
        zh: '仔细看，华生。你只是看见了这个房间，却没有真正观察它。',
        linking: [
          { raw: 'Look closely', sound: 'loo(k) closely', tip: '两个 /k/ 音相连合并成一个停顿' },
          { raw: 'observe it', sound: 'obser-vit', tip: '尾音 v 与 it 顺滑连读' }
        ],
        cloze: {
          word: 'observe',
          options: ['observe', 'reserve', 'deserve', 'serve']
        },
        keyWords: ['observe']
      },
      {
        id: 'det_2',
        speaker: 'Suspect',
        voice: 'en-GB-SoniaNeural',
        audio: './audio/det_2.mp3',
        en: 'I told you already—I am completely innocent. Somebody framed me!',
        zh: '我已经跟你说过了——我是完全清白的。是有人栽赃陷害我！',
        linking: [
          { raw: 'told you', sound: 'tol-jou', tip: 'd 遇 y 同化成类似 j 的音' },
          { raw: 'framed me', sound: 'frame(d) me', tip: 'd 吞音，frame 在罪案片里核心意思就是“栽赃陷害”' }
        ],
        cloze: {
          word: 'framed',
          options: ['framed', 'flamed', 'blamed', 'claimed']
        },
        keyWords: ['frame']
      },
      {
        id: 'det_3',
        speaker: 'Detective',
        voice: 'en-GB-RyanNeural',
        audio: './audio/det_3.mp3',
        en: 'Then how do you account for the missing twenty minutes on the security tape?',
        zh: '那监控录像里凭空消失的那二十分钟，你怎么解释？',
        linking: [
          { raw: 'how do you', sound: 'how-dya', tip: '英美口语均常把 do you 压缩成 dya' },
          { raw: 'account for', sound: 'accoun(t)-fə', tip: 'account for = 解释、交代清楚' }
        ],
        cloze: {
          word: 'account',
          options: ['account', 'amount', 'count', 'around']
        },
        keyWords: ['account']
      },
      {
        id: 'det_4',
        speaker: 'Suspect',
        voice: 'en-GB-SoniaNeural',
        audio: './audio/det_4.mp3',
        en: 'It suddenly struck me—my key card was stolen at lunch! I maintain my innocence.',
        zh: '我突然想起来了——我的门禁卡午饭时被偷了！我坚称自己无罪。',
        linking: [
          { raw: 'struck me', sound: 'struc(k) me', tip: 'It struck me = 我猛然灵光一闪想到' },
          { raw: 'maintain my', sound: 'maintain-my', tip: 'maintain 在律政剧高频意为“坚称、主张”' }
        ],
        cloze: {
          word: 'struck',
          options: ['struck', 'stuck', 'strict', 'stroke']
        },
        keyWords: ['strike', 'maintain']
      },
      {
        id: 'det_5',
        speaker: 'Detective',
        voice: 'en-GB-RyanNeural',
        audio: './audio/det_5.mp3',
        en: 'Hold on. That is a grave accusation, unless you have solid grounds for it.',
        zh: '慢着。这可是个极其严重的指控，除非你有确凿的依据。',
        linking: [
          { raw: 'Hold on', sound: 'hol-don', tip: 'd 连到 on 上，口语高频“等一下”' },
          { raw: 'grounds for it', sound: 'groundz-fə-rit', tip: 'grounds（复数）= 充分的理由依据' }
        ],
        cloze: {
          word: 'grave',
          options: ['grave', 'brave', 'grade', 'great']
        },
        keyWords: ['grave', 'ground']
      },
      {
        id: 'det_6',
        speaker: 'Suspect',
        voice: 'en-GB-SoniaNeural',
        audio: './audio/det_6.mp3',
        en: 'Check the hallway camera—you will spot the real thief on the spot.',
        zh: '查查走廊监控吧——你当场就能一眼揪出真正的小偷。',
        linking: [
          { raw: 'you will spot', sound: "you'll spot", tip: 'spot 作动词 = 一眼发现、认出' },
          { raw: 'on the spot', sound: 'on-the-spot', tip: '固定短语：当场、立刻' }
        ],
        cloze: {
          word: 'spot',
          options: ['spot', 'sport', 'stop', 'shot']
        },
        keyWords: ['spot']
      }
    ]
  },
  {
    id: 'lesson_pitch',
    title: '趣味故事：电梯里的 60 秒路演',
    enTitle: 'The 60-Second Elevator Pitch',
    category: '🎙️ 商业故事',
    accent: '🇺🇸 美音故事',
    level: 'L2 故事精听',
    durationHint: '约 42 秒',
    summary: '一个扣人心弦的硅谷小故事，串联 pitch / secure / scale up / strike a deal / prompt。',
    lines: [
      {
        id: 'pitch_1',
        speaker: 'Narrator',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/pitch_1.mp3',
        en: 'Daniel stepped into the elevator and spotted the exact investor he had been trying to reach.',
        zh: '丹尼尔走进电梯，一眼认出了那位他一直想约见的投资人。',
        linking: [
          { raw: 'stepped into', sound: 'step-tinto', tip: 'stepped 尾音发 /t/ 直接连到 into 上' },
          { raw: 'trying to', sound: 'tryin-ta', tip: 'trying to 常弱读成 tryinta' }
        ],
        cloze: {
          word: 'spotted',
          options: ['spotted', 'stopped', 'started', 'supported']
        },
        keyWords: ['spot']
      },
      {
        id: 'pitch_2',
        speaker: 'Narrator',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/pitch_2.mp3',
        en: 'His heart was racing, yet he knew he had sixty seconds to deliver a novel pitch.',
        zh: '他心跳如鼓，但他清楚自己只有六十秒来抛出一个耳目一新的路演提案。',
        linking: [
          { raw: 'had sixty', sound: 'ha(d) sixty', tip: 'd 轻吞，重音落在 sixty seconds 和 novel pitch' },
          { raw: 'novel pitch', sound: 'novel-pitch', tip: 'novel 在这里不是“小说”，而是形容词“新颖独特的”！' }
        ],
        cloze: {
          word: 'novel',
          options: ['novel', 'noble', 'normal', 'nervous']
        },
        keyWords: ['deliver', 'novel', 'pitch']
      },
      {
        id: 'pitch_3',
        speaker: 'Narrator',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/pitch_3.mp3',
        en: 'Instead of listing dry stats, he told a quick story that engaged her right away.',
        zh: '他没有干巴巴地罗列数据，而是讲了个简短的故事，立刻抓住了对方的注意力。',
        linking: [
          { raw: 'Instead of', sound: 'instea-dəv', tip: 'd 连到弱读 of 上，听起来像 insteadəv' },
          { raw: 'right away', sound: 'righ-tə-way', tip: 't 轻化连读，意为“立刻、马上”' }
        ],
        cloze: {
          word: 'engaged',
          options: ['engaged', 'encouraged', 'enlarged', 'entered']
        },
        keyWords: ['engage']
      },
      {
        id: 'pitch_4',
        speaker: 'Narrator',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/pitch_4.mp3',
        en: 'He explained how their product gave small shops a clear competitive edge and could scale up fast.',
        zh: '他讲清楚了自家产品如何赋予小店明显的竞争优势，并且能够迅速规模化推广。',
        linking: [
          { raw: 'competitive edge', sound: 'competitive-edge', tip: '职场高频金词：竞争优势' },
          { raw: 'scale up', sound: 'sca-lup', tip: 'l 音滑入 up，意为“扩大规模”' }
        ],
        cloze: {
          word: 'scale',
          options: ['scale', 'scar', 'scare', 'skill']
        },
        keyWords: ['edge', 'scale']
      },
      {
        id: 'pitch_5',
        speaker: 'Narrator',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/pitch_5.mp3',
        en: 'Her prompt reaction surprised him—before the doors even opened, she asked for his card.',
        zh: '她迅速的反应让他大吃一惊——电梯门还没开，她就主动要了他的名片。',
        linking: [
          { raw: 'prompt reaction', sound: 'promp(t) reaction', tip: 'prompt 的 t 遇 r 轻吞，意为“迅速及时的”' },
          { raw: 'asked for', sound: 'ask(t) for', tip: 'asked 尾音 t 在辅音前常弱化省略' }
        ],
        cloze: {
          word: 'prompt',
          options: ['prompt', 'promote', 'proper', 'proud']
        },
        keyWords: ['prompt']
      },
      {
        id: 'pitch_6',
        speaker: 'Narrator',
        voice: 'en-US-AndrewMultilingualNeural',
        audio: './audio/pitch_6.mp3',
        en: 'Two weeks later, they struck a deal and Daniel finally secured the funding to launch.',
        zh: '两周后，双方敲定了合作，丹尼尔终于稳稳拿下了启动资金。',
        linking: [
          { raw: 'struck a deal', sound: 'struc-ka-deal', tip: 'strike a deal 过去式：达成交易' },
          { raw: 'secured the', sound: 'secure(d)-the', tip: 'secure 作动词 = 稳稳拿下、争取到' }
        ],
        cloze: {
          word: 'secured',
          options: ['secured', 'rescued', 'selected', 'searched']
        },
        keyWords: ['strike', 'secure']
      }
    ]
  }
];

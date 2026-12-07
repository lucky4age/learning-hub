/* ============================================================
   学习小站 · 题库数据（可整体替换）
   ------------------------------------------------------------
   替换方式：把下面 window.LEARNING_LESSONS 数组换成你要学的
   真实内容即可，页面逻辑（index.html）不用改。
   字段说明见 README.md。
   ------------------------------------------------------------
   当前内容：小学一年级（试做）——语文、数学、英语各一课。
   题型覆盖：单选(choice)、多选(multi)、填空(fill)、简答(short)。
   ============================================================ */
window.LEARNING_LESSONS = [
  {
    id: "cn-g1",
    title: "语文 · 一年级（试做）",
    summary: "一年级语文小测：拼音声母、声调，汉字反义词，量词用法，以及组词造句。先看下面的学习内容，再做题。",
    knowledge: [
      {
        heading: "1. 声母与声调",
        points: [
          "汉语拼音有声母和韵母：例如 b、p、m、f 是声母，a、o、e、i、u、ü 是韵母。",
          "一个音节由声母和韵母拼成，例如 b + à = bà（爸）。",
          "普通话有四声：一声（mā 妈）、二声（má 麻）、三声（mǎ 马）、四声（mà 骂）。"
        ]
      },
      {
        heading: "2. 反义词与量词",
        points: [
          "常见反义词：大—小、多—少、上—下、来—去、高—矮。",
          "量词要和名词搭配：一头牛、一只鸟、一朵花、一本书、一条鱼。"
        ]
      }
    ],
    questions: [
      {
        id: "c1",
        type: "choice",
        prompt: "「大」的反义词是哪一个字？",
        options: ["小", "多", "高", "长"],
        answer: 0,
        explanation: "「大」的反义词是「小」。「多」的反义词是「少」，「高」的反义词是「矮」或「低」。"
      },
      {
        id: "c2",
        type: "choice",
        prompt: "「妈」的读音是下面哪一个？",
        options: ["mā", "má", "mǎ", "mà"],
        answer: 0,
        explanation: "「妈」读第一声 mā；má 是「麻」，mǎ 是「马」，mà 是「骂」。"
      },
      {
        id: "c3",
        type: "multi",
        prompt: "下面哪些是声母？（多选）",
        options: ["b", "a", "m", "p", "o"],
        answer: [0, 2, 3],
        explanation: "b、m、p 是声母；a 和 o 是韵母，不是声母。"
      },
      {
        id: "c4",
        type: "fill",
        prompt: "填上合适的量词：一（　）牛。（只填一个字）",
        answer: "头",
        accept: ["头", "一头"],
        explanation: "牛常用量词「头」：一头牛。鸟用「只」（一只鸟），花用「朵」（一朵花）。"
      },
      {
        id: "c5",
        type: "short",
        prompt: "用「天」这个字组一个词，再用这个词写一句话。（开放题，由助手批改）",
        rubric: "应能做到：用「天」组成一个词（如天空、今天、白天、天气）；并用该词写出一个通顺、意思完整的句子，标点正确。",
        explanation: "参考：组词「天空」；句子「天空又高又蓝。」也可以组「今天」，写成「今天我很开心。」注意句子要写完整，句末加标点。"
      }
    ]
  },
  {
    id: "math-g1",
    title: "数学 · 一年级（试做）",
    summary: "一年级数学小测：20 以内的加减法、比大小、单双数和图形认识。先看学习内容，再做题。",
    knowledge: [
      {
        heading: "1. 20 以内的加减法",
        points: [
          "加法就是把两部分合起来，例如 8 + 7：先凑成 10（8 + 2 = 10），再加剩下的 5，得 15。",
          "减法就是从总数里去掉一部分，例如 15 - 6：可以先减 5 得 10，再减 1 得 9。"
        ]
      },
      {
        heading: "2. 数的大小与单双数",
        points: [
          "比较大小用 >、<、=。数轴上越往右的数越大，所以比 9 大 1 的数是 10。",
          "单数（奇数）：1、3、5、7、9……；双数（偶数）：2、4、6、8、10……。",
          "常见图形：长方形、正方形、三角形、圆。"
        ]
      }
    ],
    questions: [
      {
        id: "m1",
        type: "choice",
        prompt: "8 + 7 = ？",
        options: ["13", "14", "15", "16"],
        answer: 2,
        explanation: "把 7 分成 2 和 5，8 + 2 = 10，10 + 5 = 15。所以 8 + 7 = 15。"
      },
      {
        id: "m2",
        type: "choice",
        prompt: "比 9 大 1 的数是几？",
        options: ["8", "9", "10", "11"],
        answer: 2,
        explanation: "比 9 多 1 就是 9 + 1 = 10。"
      },
      {
        id: "m3",
        type: "multi",
        prompt: "下面哪些是单数（奇数）？（多选）",
        options: ["1", "3", "4", "5"],
        answer: [0, 1, 3],
        explanation: "1、3、5 是单数；4 是双数（偶数）。单数就是不能两两配对的数。"
      },
      {
        id: "m4",
        type: "fill",
        prompt: "算一算：15 - 6 = ______ 。（只填数字）",
        answer: "9",
        accept: ["9", "9个"],
        explanation: "15 - 5 = 10，再减 1 得 9；所以 15 - 6 = 9。"
      },
      {
        id: "m5",
        type: "short",
        prompt: "小明有 5 个苹果，妈妈又给了他 3 个。现在小明一共有几个苹果？说说你是怎么算的。（开放题，由助手批改）",
        rubric: "应能：列式 5 + 3 = 8；答出一共 8 个苹果；能简单说明「把两部分合起来用加法」的思路。",
        explanation: "「又给了一些」就是把两部分合起来，用加法：5 + 3 = 8。所以现在一共有 8 个苹果。"
      }
    ]
  },
  {
    id: "en-g1",
    title: "英语 · 一年级（试做）",
    summary: "一年级英语小测：字母表、颜色单词、数字单词和简单问候。先看学习内容，再做题。",
    knowledge: [
      {
        heading: "1. 字母表 Alphabet",
        points: [
          "英语有 26 个字母，按顺序是 A B C D … Z。",
          "字母 A 后面紧挨着的是 B，再后面是 C。",
          "每个字母都有大写（A）和小写（a）两种写法。"
        ]
      },
      {
        heading: "2. 颜色、数字与问候",
        points: [
          "常见颜色：red（红）、blue（蓝）、green（绿）、yellow（黄）。",
          "数字单词：one 1、two 2、three 3、four 4、five 5。",
          "问候语：Good morning!（早上好）Good afternoon!（下午好）Hello!（你好）"
        ]
      }
    ],
    questions: [
      {
        id: "e1",
        type: "choice",
        prompt: "字母 A 后面紧挨着的字母是哪一个？",
        options: ["B", "C", "D", "Z"],
        answer: 0,
        explanation: "字母表按顺序是 A、B、C、D……，所以 A 后面紧挨着的是 B。"
      },
      {
        id: "e2",
        type: "choice",
        prompt: "「红色」用英语怎么说？",
        options: ["red", "blue", "green", "yellow"],
        answer: 0,
        explanation: "红色是 red；blue 是蓝色，green 是绿色，yellow 是黄色。"
      },
      {
        id: "e3",
        type: "multi",
        prompt: "下面哪些是英语的颜色单词？（多选）",
        options: ["red", "blue", "apple", "green"],
        answer: [0, 1, 3],
        explanation: "red（红）、blue（蓝）、green（绿）都是颜色；apple 是「苹果」，不是颜色。"
      },
      {
        id: "e4",
        type: "fill",
        prompt: "数字 3 的英语单词是 ______ 。（用英语写）",
        answer: "three",
        accept: ["three", "3"],
        explanation: "3 的英语单词是 three；1 是 one，2 是 two，4 是 four，5 是 five。"
      },
      {
        id: "e5",
        type: "short",
        prompt: "用英语写一句问候语（例如早上好），并写出它的中文意思。（开放题，由助手批改）",
        rubric: "应能：写出一个正确的英语问候语（如 Good morning! / Good afternoon! / Hello! / How are you?）；并给出与之一致的中文意思。",
        explanation: "参考：Good morning! 早上好！或者 Hello! 你好！注意句首字母大写，句末加感叹号。"
      }
    ]
  }
];

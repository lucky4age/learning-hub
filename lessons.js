/* ============================================================
   学习小站 · 题库数据（可整体替换）
   ------------------------------------------------------------
   替换方式：把下面 window.LEARNING_LESSONS 数组换成你要学的
   真实内容即可，页面逻辑（index.html）不用改。
   字段说明见 README.md。
   ============================================================ */
window.LEARNING_LESSONS = [
  {
    id: "js-basic",
    title: "示例课 A：JavaScript 基础",
    summary: "这是一套示例题，用来演示四种题型（单选、多选、填空、简答）以及本地即时判分。之后可整段替换成你要学的真实内容。",
    knowledge: [
      {
        heading: "1. 变量声明",
        points: [
          "var：函数作用域，可重复声明，存在变量提升。",
          "let：块级作用域，可重新赋值，不可重复声明。",
          "const：块级作用域，声明时必须赋值，之后不可重新赋值（但对象内部属性仍可改）。",
          "现代代码优先用 const，需要重新赋值时用 let，尽量不用 var。"
        ]
      },
      {
        heading: "2. 类型与 typeof",
        points: [
          "原始类型（primitive）：string、number、boolean、null、undefined、symbol、bigint。",
          "引用类型：object（含数组、函数）。",
          "typeof [] 的结果是 \"object\"，判断数组要用 Array.isArray()。",
          "typeof null 的结果是 \"object\"，这是历史遗留问题。"
        ]
      },
      {
        heading: "3. 相等比较与类型转换",
        points: [
          "== 会先做类型转换再比较；=== 严格比较，类型不同直接为 false。",
          "+ 号只要有一边是字符串，就做字符串拼接：1 + '1' 得到 '11'。",
          "-、*、/ 会先把两边转成数字：'3' - 1 得到 2。"
        ]
      }
    ],
    questions: [
      {
        id: "q1",
        type: "choice",
        prompt: "在 JavaScript 中，typeof [] 的结果是什么？",
        options: ["\"array\"", "\"object\"", "\"list\"", "\"undefined\""],
        answer: 1,
        explanation: "数组本质是对象，所以 typeof 返回 \"object\"。要区分数组和普通对象，用 Array.isArray([])（返回 true）。"
      },
      {
        id: "q2",
        type: "choice",
        prompt: "下列哪个关键字用于声明“不可重新赋值”的变量？",
        options: ["var", "let", "const", "static"],
        answer: 2,
        explanation: "const 声明的绑定不能重新赋值（必须在声明时初始化）。注意：const 对象的内容仍然可以修改，例如 const a = {}; a.x = 1 是合法的。"
      },
      {
        id: "q3",
        type: "multi",
        prompt: "下列哪些属于 JavaScript 的原始类型（primitive type）？（多选）",
        options: ["string", "number", "boolean", "object", "symbol"],
        answer: [0, 1, 2, 4],
        explanation: "原始类型有 string、number、boolean、null、undefined、symbol、bigint。object 是引用类型，所以不选。"
      },
      {
        id: "q4",
        type: "fill",
        prompt: "补全表达式的结果：1 + '1' 的结果是 ______ 。（直接填结果值，不要加引号）",
        answer: "11",
        accept: ["11", "'11'", "\"11\""],
        explanation: "+ 号遇到字符串会做字符串拼接，数字 1 被转成字符串 \"1\"，所以结果是字符串 \"11\"。"
      },
      {
        id: "q5",
        type: "short",
        prompt: "用自己的话说明 == 与 === 的区别，并举一个例子。（开放题，由助手批改）",
        rubric: "应提到：== 做类型转换后比较；=== 不做转换，类型不同即为 false；最好能举例子，如 1 == '1' 为 true，而 1 === '1' 为 false。",
        explanation: "== 是“松散相等”，会按规则把两边转成同一类型再比较，所以 1 == '1'、0 == false 都为 true。=== 是“严格相等”，不做类型转换，类型不同直接为 false（1 === '1' 为 false）。实际开发建议一律用 ===。"
      }
    ]
  },
  {
    id: "cn-geo",
    title: "示例课 B：中国地理常识",
    summary: "第二套示例题，演示多节课的切换与状态保存。题目内容同样是占位示例。",
    knowledge: [
      {
        heading: "1. 省级行政区",
        points: [
          "中国面积最大的省级行政区是新疆维吾尔自治区（约 166 万平方公里）。",
          "中国有 4 个直辖市：北京、上海、天津、重庆。",
          "长江在上海市附近（崇明岛一带）注入东海。"
        ]
      },
      {
        heading: "2. 地形与分界线",
        points: [
          "珠穆朗玛峰位于中国与尼泊尔边界线上。",
          "秦岭—淮河一线是中国重要的地理分界线：以北为暖温带、半湿润区，以南为亚热带、湿润区；也是水田与旱地、一月 0℃ 等温线的大致界线。"
        ]
      }
    ],
    questions: [
      {
        id: "g1",
        type: "choice",
        prompt: "中国面积最大的省级行政区是？",
        options: ["新疆维吾尔自治区", "西藏自治区", "内蒙古自治区", "青海省"],
        answer: 0,
        explanation: "新疆维吾尔自治区面积约 166 万平方公里，是中国面积最大的省级行政区；西藏约 120 万平方公里，排第二。"
      },
      {
        id: "g2",
        type: "choice",
        prompt: "长江注入东海，它流经的最后一个省级行政区是？",
        options: ["上海市", "江苏省", "安徽省", "浙江省"],
        answer: 0,
        explanation: "长江自西向东流经 11 个省级行政区，最后经上海市（崇明岛附近）注入东海。"
      },
      {
        id: "g3",
        type: "multi",
        prompt: "下列哪些是中国的直辖市？（多选）",
        options: ["北京", "上海", "广州", "天津", "重庆"],
        answer: [0, 1, 3, 4],
        explanation: "中国有 4 个直辖市：北京、上海、天津、重庆。广州是广东省省会，不是直辖市。"
      },
      {
        id: "g4",
        type: "fill",
        prompt: "珠穆朗玛峰位于中国与 ______ 的边界线上。",
        answer: "尼泊尔",
        accept: ["尼泊尔", "Nepal"],
        explanation: "珠穆朗玛峰（尼泊尔称萨加玛塔峰）位于中国与尼泊尔的边界线上。"
      },
      {
        id: "g5",
        type: "short",
        prompt: "简述秦岭—淮河一线在中国地理上的主要意义。（开放题，由助手批改）",
        rubric: "应提到：南北气候分界（暖温带/亚热带、半湿润/湿润）、一月 0℃ 等温线、800 毫米年等降水量线、水田与旱地分界等其中至少两项。",
        explanation: "秦岭—淮河一线是我国重要的南北分界线：气候上大致是一月 0℃ 等温线与 800 毫米年等降水量线，北侧为暖温带半湿润区、南侧为亚热带湿润区；农业上是旱地与水田的分界；也对应植被类型、河流水文特征等的明显差异。"
      }
    ]
  }
];

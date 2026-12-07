# 学习小站（learning-hub）

一个长期可访问的静态学习页：先看预先备好的固定知识 → 做题 → 页面**本地即时判分**并给出解析 → 一键提交答卷到后端数据库（Supabase），由助手批改简答题。

- 前端：GitHub Pages（本仓库，纯静态，无构建步骤）
- 后端/答卷存储：Supabase（Postgres + 自动 REST API）
- 访问地址：https://lucky4age.github.io/learning-hub/

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面本体（界面 + 判分/提交逻辑 + 后端配置） |
| `lessons.js` | **题库数据**，替换内容只需改这一个文件 |
| `README.md` | 说明文档 |

## 怎么替换成自己真正要学的内容

编辑 `lessons.js`，把 `window.LEARNING_LESSONS` 数组换成你的课程。一节课的结构：

```js
{
  id: "唯一-id",                  // 换课时改掉，用来区分答卷
  title: "课程标题",
  summary: "一句话说明",
  knowledge: [                    // 学习内容（先看这里，再做题）
    { heading: "小节标题", points: ["要点一", "要点二"] }
  ],
  questions: [
    {
      id: "q1",
      type: "choice",             // 单选
      prompt: "题干",
      options: ["选项A", "选项B"],
      answer: 1,                  // 正确选项下标，从 0 开始
      explanation: "解析（判分后显示）"
    },
    {
      id: "q2",
      type: "multi",              // 多选，全对才得分
      prompt: "题干（多选）",
      options: ["A", "B", "C"],
      answer: [0, 2],             // 正确选项下标数组
      explanation: "解析"
    },
    {
      id: "q3",
      type: "fill",               // 填空，本地判分（忽略大小写/首尾引号/全角半角）
      prompt: "…… ____ ……",
      answer: "标准答案",
      accept: ["可接受的等价写法"], // 可选
      explanation: "解析"
    },
    {
      id: "q4",
      type: "short",              // 简答/开放题，不本地判分，标记为待批改
      prompt: "题干",
      rubric: "参考要点（给助手批改用）",
      explanation: "参考解析"
    }
  ]
}
```

保存并提交（`git commit` + `git push`）后，GitHub Pages 会自动重新发布，几十秒后刷新页面即可看到新内容。

## 答卷去了哪里

页面点“提交答卷给助手”后，会向 Supabase 的 `submissions` 表插入一行，字段包括：

`created_at`、`lesson_id`、`lesson_title`、`learner`、`answers`(jsonb，含每题作答与是否正确)、`auto_score`、`auto_total`、`needs_review`、`status`(默认 `new`)、`feedback`/`feedback_at`(助手批改后回填)、`duration_seconds`、`client_meta`。

- 表已开启行级安全（RLS）：匿名访问只允许**插入**，不允许读取，所以答卷互相看不到。
- 助手通过服务端读取新答卷（`status = 'new'`），批改简答题后写回 `feedback` 并把 `status` 改为 `done`。
- 页面内置的是 Supabase 的 **anon 公开密钥**（仅能按上面的策略插入），不含任何机密密钥。

## 本地预览

```bash
python3 -m http.server 8000    # 然后打开 http://localhost:8000
```

## 备注

- 页面不使用 Cookie；答题草稿仅保存在本机浏览器 localStorage。
- 若提交失败（例如网络问题），草稿仍在本地保留，可重试提交。

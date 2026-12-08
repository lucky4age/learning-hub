# 学习小站（learning-hub）

一个长期可访问的静态学习页：先看预先备好的固定知识 → 做题 → 页面**本地即时判分**并给出解析 → 一键提交答卷到后端数据库（Supabase），由助手批改简答题；**批改结果可以在页面上自己看到**。

- 前端：GitHub Pages（本仓库，纯静态，无构建步骤）
- 后端/答卷存储：Supabase（Postgres + 自动 REST API）
- 访问地址：https://lucky4age.github.io/learning-hub/

## 文件

| 文件 | 作用 |
| --- | --- |
| `index.html` | 页面本体（界面 + 判分/提交/取回批改结果 + 后端配置） |
| `lessons.js` | **题库数据**，替换内容只需改这一个文件 |
| `README.md` | 说明文档 |

## 怎么替换成自己真正要学的内容

编辑 `lessons.js`，把 `window.LEARNING_LESSONS` 数组换成你的课程。一节课的结构：

```js
{
  id: "唯一-id",                  // 换课时改掉，用来区分答卷
  title: "课程标题",
  summary: "一句话说明",
  knowledge: [
    { heading: "小节标题", points: ["要点一", "要点二"] }
  ],
  questions: [
    { id: "q1", type: "choice", prompt: "题干", options: ["选项A", "选项B"], answer: 1, explanation: "解析" },
    { id: "q2", type: "multi",  prompt: "题干", options: ["A","B","C"], answer: [0, 2], explanation: "解析" },
    { id: "q3", type: "fill",   prompt: "…… ____ ……", answer: "标准答案", accept: ["等价写法"], explanation: "解析" },
    { id: "q4", type: "short",  prompt: "题干", rubric: "参考要点", explanation: "参考解析" }
  ]
}
```

- `choice` 单选、`multi` 多选（全对才得分）、`fill` 填空（忽略大小写/首尾引号/全角半角）、`short` 开放题（不本地判分，标记为待批改）。

保存并提交后，GitHub Pages 会自动重新发布，几十秒后刷新即可看到新内容。

## 答卷与批改结果回显（2026-12-08 新增）

提交答卷时，页面会在本机生成一个随机令牌（`read_token`，48 位十六进制），随答卷写入数据库，同时**只保存在本机浏览器**。

打开或刷新页面时，页面用这个令牌调用数据库函数 `get_my_submission(p_token)`，只取回**自己这一条**的 `status` 与 `feedback`：

- 批改前（`status = new`）：显示「待批改」；
- 批改后（`status = done`）：显示「已批改」并展示助手写回的批语，简答题的「待批改」标记同步更新。

也可以点卡片上的「刷新批改结果」手动同步。

### 安全模型

- `submissions` 表对匿名角色只开放 `INSERT`；匿名角色的**表级 `SELECT` 已回收**，直接读表返回 `permission denied`，所以匿名读不到任何人的答卷。
- `get_my_submission` 是 `SECURITY DEFINER` 函数，仅当传入令牌与该行 `read_token` 完全一致时返回该行，且只返回状态/批语等安全字段（**不返回 `read_token` 本身**）。
- 令牌不匹配、缺失或长度不足时一律返回空。

### 已知限制

- 页面只跟踪每课**最近一次**提交；同一课再提交一次，就会以新那条记录为准。
- 本功能上线前提交的旧答卷没有令牌，无法在页面上回显。

## 答卷字段

`created_at`、`lesson_id`、`lesson_title`、`learner`、`answers`(jsonb)、`read_token`、`auto_score`、`auto_total`、`needs_review`、`status`(默认 `new`)、`feedback`/`feedback_at`、`duration_seconds`、`client_meta`。

助手按 `status = 'new'` 取新答卷，批改后写回 `feedback` 并把 `status` 改为 `done`（页面随即可见）。

页面内置的是 Supabase 的 **anon 公开密钥**（按上述策略只能插入和凭令牌取回自己那条），不含任何机密密钥。

## 本地预览

```bash
python3 -m http.server 8000    # 然后打开 http://localhost:8000
```

## 备注

- 页面不使用 Cookie；答题草稿与令牌仅保存在本机浏览器 localStorage。
- 若提交失败（例如网络问题），草稿仍在本地保留，可重试提交。

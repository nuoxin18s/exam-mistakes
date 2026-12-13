---
AIGC:
    Label: "1"
    ContentProducer: 001191440300708461136T1XGW3
    ProduceID: 7f3613cb38b616ce152c2fb9f8bb34ce_6c39177af62811f191f5525400f8a581
    ReservedCode1: 7JZ1Q6c7jHYGc4fTYtlsbZ5wyw5m+dZU5IfGrRBj6hGjSIHrLCOBReqriMq/zFWRCh7bnIJTe+1hWYSmrcy1fDUb71ZFe98gOLefCnHrVyF0udJV1JVDzSRANjKlasPQfOrjiv0d/1gun/f9HOEXGgK2k3ca8Q9EScpD8D0BMaXT/RV1bpuqT9De8vk=
    ContentPropagator: 001191440300708461136T1XGW3
    PropagateID: 7f3613cb38b616ce152c2fb9f8bb34ce_6c39177af62811f191f5525400f8a581
    ReservedCode2: 7JZ1Q6c7jHYGc4fTYtlsbZ5wyw5m+dZU5IfGrRBj6hGjSIHrLCOBReqriMq/zFWRCh7bnIJTe+1hWYSmrcy1fDUb71ZFe98gOLefCnHrVyF0udJV1JVDzSRANjKlasPQfOrjiv0d/1gun/f9HOEXGgK2k3ca8Q9EScpD8D0BMaXT/RV1bpuqT9De8vk=
---

# 初三直升考试 · 错题与知识点档案（静态站）

纯静态站点，零依赖、零构建。读取 `data.json`（或等价的 `data.js`），在浏览器内渲染三个页面。

## 一、文件清单

| 文件 | 作用 |
| --- | --- |
| `index.html` | 首页：按学科折叠分组的作业／试卷列表 + 知识点库入口；搜索与筛选 |
| `paper.html` | 作业／试卷详情页：大题 → 题型分组 → 小题逐题展开 |
| `knowledge.html` | 学科知识点库：按章节去重展示，附关联题目、错因统计、掌握度 |
| `styles.css` | 全站样式（纸张台账风、状态色、掌握度条、响应式、打印样式） |
| `app.js` | 数据加载、索引、渲染、搜索筛选、URL 参数解析 |
| `data.json` | 数据源（人类可读、可人工编辑、可被程序写入） |
| `data.js` | `data.json` 的内联副本（`window.EXAM_DATA`），用于 `file://` 直接双击打开 |
| `README.md` | 本说明 |

## 二、怎么打开

**方式 A：直接双击 `index.html`（推荐日常查看）**
站点优先读取 `data.js`，因此 `file://` 协议下也能正常显示，不会触发浏览器对本地 `fetch` 的拦截。

**方式 B：本地起服务（推荐调试 / 修改数据时）**

```bash
cd exam-site
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```

**方式 C：部署到 GitHub Pages**
把整个 `exam-site` 目录内容推到仓库根目录（或 `docs/`），仓库 Settings → Pages → Source 选对应分支与目录，几分钟后可访问。纯前端无后端，无需任何配置。

## 三、改数据的正确流程（重要）

站点只认两处：`data.js` 优先，`data.json` 兜底。**改完 `data.json` 必须同步重生成 `data.js`**，否则页面看到的还是旧数据：

```bash
python3 - <<'PY'
import json, io
d = json.load(io.open("data.json", encoding="utf-8"))
io.open("data.js", "w", encoding="utf-8").write(
    "window.EXAM_DATA = " + json.dumps(d, ensure_ascii=False, indent=2) + ";\n")
print("data.js 已重建")
PY
```

只想快速改一两处，也可以直接编辑 `data.js` 末尾的 JSON（两种方式等效）。

## 四、数据结构

三级容器：`subjects[]` → `papers[]` → `sections[]` → `groups[]` → `questionIds[]` → `questions[]`；
知识点挂在学科下：`subjects[].knowledgePoints[]`，**全学科范围内唯一定义**，题目只通过 `knowledgePointIds` 引用，页面不会重复展示同一个知识点。

### subject
`subjectId` / `name` / `shortName` / `order` / `papers[]` / `knowledgePoints[]`

### paper
`paperId` / `subjectId` / `type`（`homework`｜`exam`｜`quiz`）/ `typeLabel` / `name` / `date` / `seq` /
`source` / `totalScore` / `myScore` / `status` / `sections[]` / `questions[]` / `summary`

### section（大题）
`sectionId` / `label`（如“一、选择题”）/ `order` / `groups[]`

### group（题型子组 / 小题子子组）
`groupId` / `label`（如“1–4 题 · 基础判别”）/ `order` / `questionIds[]`

### question（小题）
| 字段 | 含义 |
| --- | --- |
| `questionId` | 唯一 ID，如 `math-2026-12-12-homework01-q03` |
| `paperId` / `sectionId` / `groupId` | 归属 |
| `no` | 卷面题号，如 `3` |
| `type` / `typeLabel` | 题型代码与中文名 |
| `stem` / `options[]` | 题干与选项 |
| `myAnswer` | 学生原答（未做为 `""`）|
| `myCorrection` | 学生改错 |
| `standardAnswer` | 标准答案 |
| `steps[]` | 解析步骤 |
| `pitfalls[]` | 易错点 |
| `knowledgePointIds[]` | 关联知识点 ID（可多个）|
| `status` | 判定状态，见下表 |
| `errorCause` | 错因标签 |
| `mastery` | 掌握度 0—5 |
| `reviewAdvice` | 复习建议 |
| `score` | `{got, full}` |
| `needsConfirm` / `confirmNote` | 待确认标记与说明 |

### knowledgePoint
`kpId` / `subjectId` / `chapter`（章节或模块）/ `name` / `summary` / `keyPoints[]` /
`difficultyPoints[]` / `level` / `mastery`（当前掌握度）/ `appearances[]`（每次出现：`paperId` `date` `questionIds` `status` `mastery`）

### paper.summary（试卷总结）
`overall` / `wrongQuestionIds[]` / `kpFrequency[]` / `weakPoints[]` / `priority[]` / `nextTraining[]` / `kpPerformance[]`

## 五、口径约定

**判定状态（7 种，仅此七种）**
未做 · 原始正确 · 原始错误 · 改错正确 · 改错仍错 · 部分正确 · 待确认

**错因标签**
概念不清 · 公式记错 · 计算失误 · 审题不清 · 方法不会 · 单位/符号错误 · 表达不规范 · 时间不足 · 粗心 · 未做 · 改错错误 · 其他

**掌握度 0—5**：0 完全不会 → 5 稳定掌握。筛选按三档聚合：`0—1` 危险、`2—3` 不稳、`4—5` 已掌握。

**ID 规则**
学科 `math`；试卷 `math-2026-12-12-homework01`；大题 `{paperId}-sec01`；小题 `{paperId}-q03`；
知识点 `kp-math-quadratic-formula`。同题重复出现只更新原记录，同知识点重复出现只合并到原条目。

## 六、URL 与交互

| 入口 | 行为 |
| --- | --- |
| `index.html` | 学科折叠面板；每个学科含「作业/试卷」「知识点库」两个标签 |
| `index.html#subject-math` | 直达并展开某学科 |
| `paper.html?id=paperId` | 新标签页打开整份材料 |
| `paper.html?id=paperId&questionId=paperId-q03#paperId-q03` | 新标签页打开并高亮定位单题 |
| `knowledge.html?subject=math` | 学科知识点库 |
| `knowledge.html?subject=math#kp-math-quadratic-formula` | 定位到某个知识点 |

- 列表中试卷按 `date` **倒序**；学科内展示为 大题 → 题型分组 → 小题 chips。
- 全部跳转均为 `target="_blank"` 新标签页，原页面筛选状态不丢。
- 搜索框匹配：题号、题干、选项、原答、改错、标准答案、试卷名、知识点名称与摘要。
- 筛选：判定状态 / 错因标签 / 掌握度三档，可叠加；`/` 聚焦搜索框，`Esc` 清空。
- 命中筛选时首页切换为「结果视图」，同时列出命中的小题与命中的知识点。
- 移动端：≤860px 单列，≤620px 紧凑化；支持 `prefers-reduced-motion` 与打印排版。

## 七、数据说明（真实材料）

`meta.demo = false`。演示数据（数学 2 份、物理 1 份、化学 1 份示例）**已全部删除**，
当前数据全部来自用户提供的 9 页真实作业照片（`IMG_2470`–`IMG_2478`，均为九年级物理·第十八章 电功率）。

| # | 材料 | 题数 | 满分 | 来源页 |
|---|------|------|------|--------|
| 1 | 班级强化作业(2)｜第18章 电路故障与动态电路 | 14 | 29 | IMG_2470–2471 |
| 2 | 第18章 小专题(二)(三)｜I-U图像与电功率计算 | 11 | 50 | IMG_2472–2473 |
| 3 | 第18章 小专题(四)｜安全范围问题 | 5 | 50 | IMG_2474 |
| 4 | 第18章 小专题(六)｜家用电器的相关计算 | 5 | 40 | IMG_2475–2476 |
| 5 | 章末复习八（第十八章）｜电功率综合 | 10 | 50 | IMG_2477–2478 |

合计 **5 份材料、45 道小题、13 个知识点**。

录入原则（重要）：

- 凡 OCR 多次识别不一致的校名、姓名、班级、红笔批改符号，一律不臆造：题目保留 `status: "待确认"` 与 `needsConfirm: true`，并在 `markNote` 里写明待核对的具体内容。
- 选项为电路图/图像、文字无法读取的题目，`standardAnswer` 只写推导结论并标注"选项原文未识别"。
- 学生答案按照片手写内容如实录入；发现学生答案与物理计算不符时，以计算为准并在 `markNote` 说明。
- 号码引用：`markNote` 字段为真实批改痕迹备注，前端未渲染时不影响页面。
*（内容由AI生成，仅供参考）*

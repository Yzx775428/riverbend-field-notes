# 输入素材 / Input packet

| 输入 | 位置 | 说明 |
| --- | --- | --- |
| 原创文字、替代文字与图注 | [dispatches.json](dispatches.json) | 8 篇详稿，字段 `id/category/date/title/dek/alt/caption/reading/body`；均为虚构 |
| 发布与图版编目 | [dispatches.csv](dispatches.csv) | 日期 ISO 8601；无相同日或重复 ID。默认新到旧 |
| 桌面布局稿 | [layout-desktop.svg](layout-desktop.svg) | 1440×900 概念版，主图并列、三卡索引；底部继续滚动 |
| 移动布局稿 | [layout-mobile.svg](layout-mobile.svg) | 390×844 概念版，版面纵置、单列，工具栏换行 |
| 短刊标记与 8 张图版源文件 | [assets](../assets/) | 图稿是可编辑原绘 SVG；文件名与报道 ID 一对一，引用一次，无副本 |

## 版式交接

- 报刊大标题用系统衬线，控件用系统无衬线；不分发字体、不请求远端 CSS。
- 背景纸色 `#f5f1e5`，深墨 `#18352f`，正文灰绿 `#486058`，栏目点缀 `#80401f`；分隔线 `#b5bca4`。
- 桌面：刊头 → 标题与导语 → 主稿图文并列 → 栏目/搜索/排序 → 三列卡片。中宽索引两列。
- 手机：刊头 → 标题与导语 → 主稿图在前、文字在后 → 栏目及搜索两行 → 单列索引。
- 图版文字只做示意注记；报道标题、日期、正文全由可读 DOM 输出。输入布局稿是题面设计草图，不是成品截图。
- 交互规则由 `01-brief/brief.md` 约束，最终视觉与浏览器状态见 `04-rubric/evidence`。


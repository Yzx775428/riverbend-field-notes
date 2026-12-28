# 参考成品｜运行与构建说明

运行入口：[根目录 index.html](../index.html)。解压并保留目录结构，双击打开。无需安装、构建、注册、API 密钥或联网。

- 网页结构：根目录 `index.html`
- 视觉与响应式：`style.css`
- 新闻数据：`dispatches.js`；题面原稿位于 `02-input/dispatches.json`
- 交互：`app.js`；原绘：`assets/`
- 标准静态托管请直接使用此包根目录，不需要编译命令。网页相对路径同时兼容磁盘与项目子路径。
- 浏览器应支持原生 dialog、CSS Grid、ES2020 等现代能力。测试使用隔离 Edge 的桌面及移动触屏模拟，没有声明真机结果。
- 复验按 [验收表](../04-rubric/rubric.md)；公开目录的网页、数据和 SVG 与截图测试的文件字节相同。

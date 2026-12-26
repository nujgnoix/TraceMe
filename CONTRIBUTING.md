# Contributing / 参与贡献

Thanks for your interest in TraceMe! Contributions of all kinds are welcome — bug reports, stroke-order corrections, translations, and code improvements.

欢迎参与 TraceMe！无论是问题反馈、笔顺纠错、翻译还是代码改进，都非常感谢。

## 反馈问题 / Report an issue

Please use one of the issue templates:

- **笔顺 / 字形纠错**：说明字符、当前笔顺问题及参考规范（如人教版书写规范），最好附一张示意图。
- **家长使用反馈**：描述设备型号、浏览器版本、遇到的问题与复现步骤。
- **其他建议**：直接新建 Issue 即可。

## 提交代码 / Submit a pull request

1. Fork this repository and create a branch from `main`.
2. Keep the project dependency-free and static: no framework, no build step, no external CDN required.
3. Stroke data lives in `CHARS` inside `index.html`. Every stroke must be a **single continuous SVG subpath** (no multiple `M` commands), otherwise the `pathLength` + `stroke-dasharray` demo animation will reset mid-stroke.
4. Test on both desktop and a touch device (iOS / Android), and check that `audio/` relative paths still resolve.
5. If you change cached assets, bump `VERSION` in `sw.js`.
6. Keep the Chinese and English READMEs in sync when documenting behavior.

## 设计与致谢 / Design & credits

The visual style references [Animal Island UI](https://github.com/guokaigdg/animal-island-ui). Please preserve the credit in `README.md` and the comment in `index.html`.

本项目采用 MIT License，提交贡献即表示同意以相同协议发布你的改动。

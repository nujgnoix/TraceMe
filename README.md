# TraceMe · 英文字母数字描红练习本

[English](README.en.md) | [简体中文](README.md)

**已上线预览：** [https://kuaileguo.com/traceme/](https://kuaileguo.com/traceme/) ｜ **GitHub Pages：** [https://nujgnoix.github.io/TraceMe/](https://nujgnoix.github.io/TraceMe/)

面向 3–7 岁儿童的离线可用描红练习本：涵盖 **26 个大写字母、26 个小写字母、0–9 数字**共 62 个字符。四线三格、标准笔顺示范、英语发音与完成鼓励，打开网页即可使用，无需安装或登录。

| 字符列表 | 描摹练习 |
| :---: | :---: |
| ![字符列表](docs/preview.png) | ![描摹练习](docs/practice.png) |

## 功能特性

- **62 个字符，按笔顺描摹**：每个字符由一条或多条连续 SVG 笔画路径定义，按规范书写顺序排列。
- **动态笔迹示范**：进入练习页自动播放示范动画，小手指沿笔画引导运笔，随后淡出供孩子自己书写。
- **实时描摹与完成判定**：按笔画采样覆盖率判定完成度（每笔覆盖 ≥ 75%、平均 ≥ 83%），完成后触发彩纸/星光动画和三档英文鼓励（Good! / Great! / Perfect!）。
- **标准英语发音**：39 个预生成离线音频（26 字母名 + 10 数字英文 + 3 档鼓励语），支持 Web Speech API 回退；音效由 Web Audio API 实时合成。
- **学习进度本地保存**：记录每个字符的完成状态、最佳覆盖率、练习次数，列表页提供分组进度条与总完成环，支持一键清空。
- **PWA 与离线可用**：可添加到手机桌面以独立窗口运行；Service Worker 预缓存页面、图标和全部 39 个音频，首次联网打开后断网也能练习和听发音。
- **零依赖、纯静态**：单个 HTML 文件承载全部界面与逻辑，无构建步骤、无框架、无后端。

## 目录结构

```text
.
├── index.html                 # 完整应用（界面 + 笔顺数据 + 交互逻辑）
├── audio/                     # 39 个离线 MP3（字母、数字、鼓励语）
├── manifest.webmanifest       # PWA 应用清单
├── sw.js                      # Service Worker 离线缓存
├── _headers                   # Cloudflare Pages 缓存响应头
├── *.png                      # PWA 桌面图标
├── docs/                      # README 预览截图
├── .github/ISSUE_TEMPLATE/    # 反馈与纠错模板
├── CONTRIBUTING.md            # 参与贡献说明
├── scripts/gen_audio.py       # 音频生成脚本
├── LICENSE                    # MIT 开源协议
└── README.md / README.en.md   # 项目文档（中文 / 英文）
```

## 快速开始

直接双击 `index.html` 即可在浏览器中练习（本地 `file://` 下音频与描摹可用，Service Worker 不注册）。

如需完整体验 PWA 与离线缓存，用任意静态服务器打开：

```bash
python3 -m http.server 8000
# 浏览器访问 http://localhost:8000
```

在支持 PWA 的手机浏览器（如 Android Chrome）中打开部署后的 HTTPS 站点，选择「添加到主屏幕 / 安装应用」即可。

## 实现说明

- **画布与笔顺**：SVG 画布 `286 × 440`，四线三格线位为 y = 51 / 172.5 / 294 / 415.5。所有笔画均为单条连续子路径（不含多个 `M`），以保证 `pathLength` + `stroke-dasharray` 示范动画逐笔推进而不重置。
- **描摹判定**：将用户指针轨迹按 `STEP = 4` 采样，与标准笔画采样点做距离命中检测（`HIT_R = 19.5`），按笔画统计覆盖率。
- **音频加载**：页面空闲后以 4 并发、每批间隔 400ms 的策略错峰预热全部 39 个音频（合计约 362 KB）；当前字符的音频优先加载，点击即播。
- **进度存储**：`localStorage` 键名 `miaomiao.progress.v1`，仅保存在本机浏览器，不上传任何数据。
- **老设备兼容**：针对 iOS 10–12 老 iPad 做了 Touch/Mouse 事件回退、flex gap 检测、无 `flatMap`、`xlink:href` 双写等处理；不支持 Service Worker 的浏览器自动跳过注册。

## 重新生成音频

音频使用 [edge-tts](https://github.com/rany2/edge-tts) 的 `en-US-AnaNeural` 童声生成。若需重新生成：

```bash
python3 -m pip install edge-tts
python3 scripts/gen_audio.py
```

脚本会跳过已存在的音频文件，仅补齐缺失项；生成结果写入 `audio/`。

## 部署

项目根目录即静态站点根目录，可直接托管到 GitHub Pages、Cloudflare Pages、Nginx 等任意静态服务：

```bash
# Cloudflare Pages 构建命令留空，直接发布根目录即可
# 若使用 wrangler：
npx wrangler pages deploy . --project-name traceme
```

更新页面或静态资源后，如希望客户端刷新离线缓存，请递增 `sw.js` 中的 `VERSION` 常量。`_headers` 中的响应头面向 Cloudflare Pages，其他平台可按需配置等价缓存策略。

## 参与贡献

欢迎提交笔顺纠错、家长使用反馈或代码改进，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 致谢

- 界面视觉风格与配色方案参考了 [Animal Island UI](https://github.com/guokaigdg/animal-island-ui)（MIT License），感谢作者 guokaigdg 分享这套温暖可爱的岛屿风格设计。
- 离线音频由 [edge-tts](https://github.com/rany2/edge-tts) 生成。

## 开源协议

采用 [MIT License](LICENSE)，详见许可证文件。`audio/` 中的 MP3 由 Edge-TTS 合成，相关使用请以语音服务条款为准。

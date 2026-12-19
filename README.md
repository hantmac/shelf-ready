# shelf-ready

An agent skill that takes an iOS app from "build uploaded" to a finished App Store product page.

It covers every surface people see before they download: the **product page header**, the **search results** asset, **In-App Event** media, **screenshots** for every required device (including iPhone Duo and Apple Watch), app previews, localized copy, and the pre-submission checks that catch rejections and broken first releases.

![Continuous screenshot set](examples/continuous-screenshots.jpg)

![Looping product page header](examples/header-loop.gif)

## What it does

1. **Facts** – the app's promise, features, tone and devices, taken from the app itself.
2. **Story** – one visual idea across all assets, such as a continuous screenshot set where a line runs across every seam.
3. **Real screens** – simulator captures with believable demo data and a clean status bar.
4. **Assets** – HTML rendered at exact pixel size, sliced into screenshots; seamless looping videos for header and search.
5. **Copy** – promo text, description, keywords and review notes in every listing locale.
6. **Upload** – right slot, right size, right locale (the locale menu is a common silent trap).
7. **Pre-flight** – device family, entitlements, privacy answers, live URLs, CloudKit schema deployed to production.

## Install

Copy the folder into your agent's skills directory, for example:

```bash
git clone https://github.com/hantmac/shelf-ready ~/.claude/skills/shelf-ready
```

Then ask: "Make the App Store listing for this app" or "做一下上架素材".

## Files

| Path | Purpose |
|---|---|
| `SKILL.md` | The workflow |
| `references/specs.md` | Current sizes, safe areas, video and text limits, with sources |
| `references/motion.md` | How to make header/search videos loop with no jump |
| `references/preflight.md` | Checklist before Submit for Review |
| `scripts/capture.sh` | Simulator captures with a clean status bar |
| `scripts/slice.sh` | Render a long HTML canvas and cut it into screenshots |
| `scripts/render-frames.mjs` | Frame-by-frame renderer for looping videos (Node 22+, Chrome) |
| `templates/loop-scene.html` | Example seamless loop for header and search results |

Requires macOS with Xcode, Google Chrome, Node 22+ and ffmpeg.

## 中文说明

`shelf-ready` 是一个给 AI 编程助手用的技能：构建上传之后，把 App Store 产品页面上用户能看到的东西一次做齐。

- **产品页面顶部横幅**和**搜索结果**素材，支持无缝循环视频；
- **App 内活动**的卡片和详情图；
- 各设备的**截屏**（包括 iPhone Duo 和 Apple Watch），可以做成一张长卷切开的连续拼图；
- 多语言的推广文本、描述和审核备注；
- 提交审核前的检查：设备类型、权限、隐私问卷、网页可访问、CloudKit 结构已部署到生产环境。

灵感来自 [@ZaynHao](https://x.com/ZaynHao/status/2133774581035102590) 的分享：上架后为产品页面顶部横幅、搜索结果、App 内活动和截屏专门花精力设计。示例素材来自独立 App「来过 · 足迹地球」。

## License

MIT

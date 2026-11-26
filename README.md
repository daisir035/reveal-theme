# reveal-theme

个人 reveal.js 主题与设计规范。第一套使用参考 Onshape 的色系，代码块贴近 VS Code 原生外观。

- 设计规范：[docs/design-spec.md](docs/design-spec.md)
- 主题文件：`theme/onshape.css` + `theme/statusbar.js`（字体在 `theme/fonts/`，按字符分片，离线可用）
- 演示：`demo/index.html`，15 页，覆盖全部 12 种版式

## 快速开始

```bash
git clone https://github.com/daisir035/reveal-theme
cd reveal-theme
python3 -m http.server 8000
# 打开 http://localhost:8000/demo/
```

浏览器直接打开 `file://` 时，部分浏览器会拦截本地字体和 iframe，建议用本地服务器。

## 目录

```
docs/design-spec.md   设计规范
theme/onshape.css     主题样式（变量、版式、组件、VS Code 代码配色）
theme/statusbar.js    页码插件 + 流程控制关键字着色
theme/fonts/          Inter、思源黑体（Noto Sans SC）、Azeret Mono
reveal/               reveal.js 6.0.2（MIT）
demo/                 演示 deck 与示例素材
```

## 授权

- reveal.js：MIT，见 `reveal/LICENSE`。
- 字体：SIL Open Font License 1.1，见 `theme/fonts/licenses/`。
- 演示中的照片、看板截图和压测数字都是生成的示例素材。

# reveal.js 主题设计规范 · 第一套（Onshape 色系）

这份规范定义一套固定的版式和组件规则：图片放在哪、代码块怎么排、互动内容怎么嵌。以后的几套主题沿用同一副骨架，只换色板和字体。

- **用在哪**：技术分享为主，页面里常有代码、图片与视频、HTML 互动内容。
- **怎么写**：官方 reveal.js 6，手写 HTML；主题是一份 CSS（`theme/onshape.css`）加一个小插件（`theme/statusbar.js`）。
- **画布**：16:9，逻辑尺寸 1920×1080。

## 1. 画布与网格

所有页面都排在同一张 1920×1080 的画布和 12 栏网格上，全部左对齐，共用 x=120 这条左边线。

- 左右边距各 120px；12 栏，栏宽 96px，栏距 48px（120×2 + 96×12 + 48×11 = 1920）。
- 顶部 72px 是状态栏边带，正文只排在边带以下。
- 宽度一律按“占几栏”规定，不写像素。
- 间距只用 8 / 16 / 24 / 32 / 48 / 64 / 96 这几档。

## 2. 字体与字号

| 用途 | 字体 |
| --- | --- |
| 正文、标题（英文） | Inter |
| 正文、标题（中文） | 思源黑体（Noto Sans SC） |
| 页码、章节号、序号 | Inter，等宽数字（`tabular-nums`） |
| 代码 | Azeret Mono，中文注释回退到思源黑体 |

数字的 0 必须是干净的椭圆，中间不带点、不带斜线。所以代码字体选了 Azeret Mono，而不是 Cascadia Mono 或 JetBrains Mono。

字体随主题本地打包，中文按字符分片加载（unicode-range），离线可放。所有字体都是 SIL OFL 1.1 授权。

| 用途 | 字号（1920 画布） | 约合 PPT 磅值 |
| --- | --- | --- |
| 封面标题 | 120px | 60pt |
| 页标题 | 72px | 36pt |
| 小标题 | 48px | 24pt |
| 正文 | 40px | 20pt |
| 图例、数据标签 | 32px | 16pt |
| 代码 | 32px | 16pt |
| 页码 | 24px | 12pt |

## 3. 文字规则

- 除了页码，不出现小于 32px 的字。
- 全文禁止描述性小字，适用于封面、主线页、细节页和嵌入的互动界面。图源与补充说明写进讲者备注（`<aside class="notes">`）。图例、单位、控件名称和实时结果按阅读需要保留。
- 右上角只显示页码，左上角留空。`is-detail` 供作者标记细节页，放映画面省略“细节”角标。互动需要单独打开时，可将标题设为链接，省去“放大打开”等操作提示。
- 页标题写结论，不写话题（写“加缓存后延迟降了 60%”，而不是“缓存”）。
- 每页最多 5 条要点，每条不超过 2 行；正文行宽不超过 8 栏（约 27 个汉字）。
- 中英文之间加空格，中文用全角标点。

## 4. 全局色系（参考 Onshape）

全局只有一个主题色：Onshape 蓝 #1B5FAA。另有一个“选中黄”#FFC107，每页最多用一处。其余都是中性色和语义色。代码面板内部使用 VS Code 配色，不受这套色系约束。

**品牌色**

| 变量 | 色值 | 用在哪 | 白底对比度 |
| --- | --- | --- | --- |
| `--c-primary` | #1B5FAA | 标题短线、章节号、链接、强调卡片描边 | 6.4:1 |
| `--c-primary-strong` | #094174 | 浅蓝底上的文字 | 10.4:1 |
| `--c-primary-soft` | #90CEF1 | 进度线、图形辅助、大面积装饰 | 不用于文字 |
| `--c-primary-tint` | #DEF1FB | 信息块底色、表格高亮行 | — |
| `--c-highlight` | #FFC107 | “看这里”的标注、框选；其上用 #333333 文字 | 不用于文字 |

**中性色**

| 变量 | 色值 | 用在哪 | 白底对比度 |
| --- | --- | --- | --- |
| `--c-text` | #333333 | 标题、正文 | 12.6:1 |
| `--c-text-2` | #5C6670 | 数据标签、页码 | 5.9:1 |
| `--c-muted` | #949BA0 | 非活动元素、弱化的线条 | 不用于文字 |
| `--c-line` | #E3E6E9 | 描边、分隔线 | — |
| `--c-surface` | #F4F6F8 | 浅底色块、窗口框顶栏、行内代码底色 | — |
| `--c-bg` | #FFFFFF | 页面底色 | — |

**语义色**（描边 / 底色 / 文字）

| 语义 | 描边 | 底色 | 文字 |
| --- | --- | --- | --- |
| 信息 | #B2DDF6 | #DEF1FB | #094174 |
| 成功 | #A2DB7D | #DDF6CC | #028502 |
| 警告 | #FCDA7F | #FFF8E6 | #8A5A00 |
| 错误 | #DD979B | #F9EBEC | #BD3039 |

**数据色**

- 类别（最多 4 种，按顺序取）：#1B5FAA → #FFC107 → #21918C → #90CEF1。
- 连续：Viridis，#440154 → #21918C → #FDE725。

**用色规则**

- 主题蓝占整页面积不超过 10%。
- 选中黄每页最多一处，只用来指出“看这里”。
- 语义色只在内容真的是成功、警告、错误时使用。
- 不使用纯黑 #000000。

来源：品牌蓝、浅蓝取自 [Onshape 品牌色整理](https://www.designpieces.com/palette/onshape-color-palette-hex-and-rgb/)；选中黄、提示框配色、错误红、Viridis 取自 [Onshape 官方帮助：Colors](https://cad.onshape.com/help/Content/colors.htm)。#5C6670、#F4F6F8、#8A5A00 是为满足文字对比度补充的值，不是 Onshape 原有的颜色。

## 5. 版式

每一页必须用下面 12 种版式之一（写在 `<section class="l-…">` 上），不允许自由排版；结尾页沿用封面。

| # | 版式 | class | 用途 | 页码 |
| --- | --- | --- | --- | --- |
| 1 | 封面 | `l-cover` | 标题页、结尾页 | 隐藏 |
| 2 | 章节页 | `l-section` | 章节号 + 章节名（`data-num="01"`）+ 右半屏图片或视频 | 隐藏 |
| 3 | 标题 + 要点 | `l-content` | 一个结论 + 最多 5 条要点 | 显示 |
| 4 | 双栏对比 | `l-two-col` | 两组文字并列对比（两个 `.col`） | 显示 |
| 5 | 半屏贴边图文 | `l-split-image` | 照片、氛围图 + 文字 | 只在文字半边 |
| 6 | 全屏图 | `l-full-image` | 照片、视频铺满整页 | 隐藏 |
| 7 | 内嵌图/截图 | `l-figure` | 截图、界面图、图表 | 显示 |
| 8 | 代码页 | `l-code` | 全宽代码面板 | 显示 |
| 9 | 说明 + 代码 | `l-code-split` | 左说明（5 栏）、右代码（7 栏） | 显示 |
| 10 | 说明 + 互动 | `l-live` | 左说明（5 栏）、右互动区（7 栏） | 显示 |
| 11 | 卡片/步骤 | `l-cards` | 2–4 个并列块或编号步骤 | 显示 |
| 12 | 金句/大数字 | `l-statement` | 一句话或一个数字 | 隐藏 |

**主线页与细节页**：讲师按受众决定讲不讲的页是细节页，其余是主线页。细节页同样必须使用上面的 12 种版式之一。有两种组织方式，一份 deck 只用一种：

- **分章**（课程类 deck，推荐）：每章一个垂直堆叠，第一页是章节页（`l-section`），下面依次排主线页和细节页，细节页加 `class="is-detail"`；建议每章最后放一张 `l-statement` 一句话总结。水平方向只剩封面、开场、各章和结尾，按 → 直接跳到下一章；讲课时用空格或 PageDown 顺序往下走。主线页与细节页共用章内编号，例如“02 · 3 / 8”。章节页不计入总数。

  ```html
  <section>                                          <!-- 一章 -->
    <section class="l-section" data-num="02">…</section>
    <section class="l-content">…</section>           <!-- 主线页：02 · 1 / 8 -->
    <section class="l-figure is-detail">…</section>  <!-- 细节页：02 · 2 / 8 -->
  </section>
  ```

- **不分章**（短分享）：水平方向是主线页，每个垂直堆叠的第一页也是主线页，下面的页是细节页。页码只数主线页，显示为“07 / 16”，细节页不显示页码。

  ```html
  <section>                                  <!-- 垂直堆叠 -->
    <section class="l-content">…</section>   <!-- 主线页：显示“07 / 16” -->
    <section class="l-figure">…</section>    <!-- 细节页：不显示页码 -->
  </section>
  ```

`statusbar.js` 自动判断用哪种：只要有一个垂直堆叠以 `l-section` 开头，就按分章编号。

**装饰底图**只用在封面、章节页和结尾页：封面右侧一条浅蓝色块，章节页右下角一个超大浅灰章节号。内容页保持干净。

首页采用横屏视频时，将 `<video class="cover-animation" src="…" poster="…" data-preview-video data-autoplay muted loop playsinline></video>` 直接放在 `l-cover` 内。标题居左，右侧视频铺满页高。可在视频上设置 `--cover-video-height: 110%` 来等量裁去上下边缘，使用 `object-position` 调整水平取景。需要在封面标注来源时，在视频元素之后添加同级的 `<a class="credit">`，用场次或片名链接到原片。链接叠在视频画面的左下角。

**每个章节封面只呈现一个与本章直接相关的画面。** 照片或视频使用 `class="media"` 贴右半屏。需要当场操作时，使用 `chapter-stage` 嵌入 HTML 动画或实验。封面控件直接改变画面，完整参数与其他实验放在章内细节页。画面采用课件主题色，保留数据的语义颜色。图源写进讲者备注。视频使用 `data-autoplay muted loop playsinline` 和 `data-preview-video`。

```html
<section class="l-section" data-num="03">
  <div class="chapter-stage">
    <img src="assets/速度曲线.jpg" alt="">
    <iframe data-src="live/速度规划.html" title="调整速度规划"></iframe>
  </div>
  <div class="num">03</div>
  <h2>沿路径规划速度</h2>
</section>
```

```html
<section class="l-section" data-num="02">
  <video class="media" data-preview-video src="assets/a.mp4" poster="assets/a.jpg" data-autoplay muted loop playsinline></video>
  <div class="num">02</div>
  <h2>运动学</h2>
  <aside class="notes">视频源自 Spectrum 3847 build blog</aside>
</section>
```

## 6. 图片

- 照片、氛围图：用 5 或 6，图片铺到画布边缘，不加边框和圆角。
- 截图、界面图：用 7，放在网格内，加 1px 描边和 8px 圆角。
- 两张图对照（如同一场地的两种视角）：用 7，加 `figure.pair`，两图各占一半，测量值可分别标在对应的图上。
- 图表：用 7，加 `figure.chart`，不加框。
- 半屏贴边：图片占画布一半（960px），默认在右；连续两页时左右交替（加 `media-left`）。
- 图片上不压文字；只有 6 全屏图例外，文字放左下角，下面垫渐变遮罩：
  - 遮罩从底边往上压暗（底部约 90% 不透明的深蓝 #091628，到画面高度约 65% 处淡出），再叠一层从左往右的轻压暗，保证浅色画面（地面、白墙）上的白字也够对比；文字另加柔和深色投影。
  - 文字最多占 10 栏，标题一行，正文最多两行。图源放入讲者备注。
  - 换素材后在投影仪或截图上确认一遍标题能看清；画面特别亮时宁可换一帧海报图，也不要改小字号。
- 视频完全按图片规则放。
- 视频都加 `data-preview-video`，点一下用 reveal.js 自带灯箱全屏播放（带控制条、自动播放，Esc 关闭）。页内视频加在 `<video>` 上，值留空即取它的 `src`；6 全屏视频页的视频是 `data-background-video`，点不到，就把 `data-preview-video="视频地址"` 加在 `<section>` 上，整页可点。
  ```html
  <video class="media" data-preview-video src="a.mp4" poster="a.jpg" data-autoplay muted loop playsinline></video>
  <section class="l-full-image" data-preview-video="a.mp4" data-background-video="a.mp4" data-background-video-loop data-background-video-muted>…</section>
  ```

## 7. 代码块

- 外观照搬 VS Code 默认深色主题（Dark Modern + Dark+）：编辑区 #1F1F1F，标签栏 #181818，当前标签顶部 2px 主题蓝线，行号 #6E7681。
- 语法色：关键字 #569CD6，流程控制 #C586C0，字符串 #CE9178，函数 #DCDCAA，变量 #9CDCFE，类型 #4EC9B0，数字 #B5CEA8，注释 #6A9955，常量 #4FC1FF。
- 默认显示行号；分段聚焦用 reveal 自带的 `data-line-numbers="1-3|5|7-9"`，未聚焦的行压暗。
- 每页最多 12 行；全宽面板每行最多 80 个字符，`l-code-split` 里每行最多 45 个字符。超过就拆页。
- 终端输出用 `.vscode.terminal`：`$` 提示符用常量蓝，输出文字淡一级。
- 行内代码：浅灰底 #F4F6F8，等宽字，0.9 倍字号。

```html
<div class="vscode">
  <div class="tabs"><span class="tab active"><span class="lang">TS</span>order-service.ts</span></div>
  <pre><code class="language-typescript" data-trim data-line-numbers="2-4|6-7">
  ...
  </code></pre>
</div>
```

## 8. 组件

- **卡片**：1px #E3E6E9 描边，8px 圆角，32px 内边距，无阴影；一行 2–4 张（`style="--n:3"`）。小标题和正文都用正文色 #333333（灰色在投影上太淡）。卡片内文字不超过 3 行。
- **步骤**：`.cards.steps`，每张卡片自动编号 01 / 02 / 03，序号用主题蓝。
- **强调**：给一张卡片加 `.is-key`，描边换成 2px 主题蓝。
- **提示块**：`.note`（信息）、`.note.success`、`.note.warn`、`.note.error`。
- **互动区**：`.window` 浏览器窗口框，里面放 `<iframe>` 和一张 `.fallback` 截图；导出 PDF 时自动显示截图。
- **逐步出现**：fragment 只用在 `.cards.steps` 里，让步骤卡片逐张出现，统一用 `fade-in`（给每张卡片加 `class="fragment fade-in"`）；其他页面整页一次显示。
- **页码**：`statusbar.js` 在右上角插入页码，规则见第 5 节“主线页与细节页”（分章示例“02 · 3 / 8”，不分章示例“07 / 15”）；封面、章节页、全屏图、金句页不显示。底边一条 2px 进度线。

## 9. 使用方法

引用主题时，在 `onshape.css?v=` 后填写当前样式的提交号。更新课件里的主题副本时一并更新该值，浏览器就会请求新版布局。

```html
<link rel="stylesheet" href="reveal/reset.css">
<link rel="stylesheet" href="reveal/reveal.css">
<link rel="stylesheet" href="theme/onshape.css?v=0ad496b">
...
<script src="reveal/reveal.js"></script>
<script src="reveal/plugin/highlight.js"></script>
<script src="theme/statusbar.js"></script>
<script>
Reveal.initialize({
  width: 1920, height: 1080, margin: 0, center: false,
  controls: false, progress: true, transition: 'fade', transitionSpeed: 'fast',
  plugins: [ RevealHighlight, OnshapeTheme ]
});
</script>
```

完整示例见 `demo/index.html`。

## 10. 待定

- 动效：转场统一用快速淡入；fragment 目前只用于步骤卡片（见第 8 节），其他场景的规则还没定。
- 后续几套主题的字体与装饰。

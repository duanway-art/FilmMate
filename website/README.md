# FilmMate 官网

静态站点，无需构建。在站点目录运行 `python3 -m http.server 8080`，用浏览器打开 http://localhost:8080/ 。开发时请使用 HTTP 服务，以便隐私政策和使用条款能读取对应语言的正文。

- 首页、下载按钮和技术支持分别由 `index.html`、`main.js`、`support.html` 提供。App Store 产品编号为 `6794249397`。语言切换不改变下载地区。
- `i18n.js` 支持英语、简体中文、繁体中文、日语和韩语，浏览器语言无法匹配时默认显示英语。手动选择保存在本机。
- `images` 中的 iPhone 和 Apple Watch 画面来自 FilmMate 2.0.0 的模拟器示例。更新时请同步五种语言。
- `legal` 下按语言存放隐私政策与使用条款。保留 `/privacy`、`/terms` 和 `/support.html` 的访问路径。

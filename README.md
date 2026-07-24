# FilmMate 官网

静态官网，位于本目录，可直接部署到 GitHub Pages / Cloudflare Pages / 任意静态托管。

## 本地预览

```bash
cd website
python3 -m http.server 8080
```

浏览器打开 http://localhost:8080

## 多语言

支持：`en`（默认）/ `zh-Hans` / `zh-Hant` / `ja` / `ko`。

按浏览器 `navigator.languages` 自动匹配；无对应语言时回退 **English**。  
右上角可手动切换，选择会写入 `localStorage`。

法律文案位于 `legal/{locale}/`。

## 上架后

在 `index.html` / `main.js` 中把 App Store 链接换成真实地址，例如：

```text
https://apps.apple.com/app/idXXXXXXXX
```

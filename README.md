# 商队信鸽6

一个使用原生 HTML、CSS、JavaScript 和 Canvas 制作的动态数学教学网页。

## 本地预览

在本目录运行：

```powershell
python -m http.server 8766 --bind 127.0.0.1
```

然后打开 <http://127.0.0.1:8766/>。

## 测试

```powershell
node --test tests/site.test.mjs
```

## 发布

仓库根目录的 `index.html` 是网站入口。GitHub Pages 使用 `main` 分支根目录发布即可。

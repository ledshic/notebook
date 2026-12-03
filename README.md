# ledshic · 笔记博客

[简体中文](https://ledshic.github.io/notebook/) · [English](https://ledshic.github.io/notebook/en/)

独立的 Astro 静态博客，通过 GitHub Pages 发布；主站「空间」链接到这里。

使用 Node.js 24，运行 `npm ci`、`npm run dev`。构建用 `npm run build`。

## 写笔记

中文 Markdown 放在 `src/content/notes/`，英文放在 `src/content/notes-en/`。同名文件会自动关联。文件名是文章地址的一部分。

```md
---
title: "文章标题"
topic: "显示在列表里的简短主题"
description: "首页预览的一句话。"
category: development
order: 100
---

正文。
```

`category` 选 `development`（开发）、`reading`（阅读）、`thinking`（思考）或 `life`（生活）。分类页由 Astro 自动生成。向 `main` 提交后，GitHub Actions 自动发布。

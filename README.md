# ledshic · 笔记博客

[简体中文](https://ledshic.github.io/notebook/) · [English](https://ledshic.github.io/notebook/en/)

独立的 Astro 静态博客，通过 GitHub Pages 发布；主站「空间」链接到这里。

使用 Node.js 24，运行 `npm ci`、`npm run dev`。构建用 `npm run build`。

## 写文章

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

`category` 选 `development`（开发）、`reading`（阅读）、`thinking`（思考）或 `life`（生活）。分类归在「文章」下，由 Astro 自动生成。现有文章网址继续使用 `/notes/<slug>/`。向 `main` 提交后，GitHub Actions 自动发布。

## 维护常青文档

中文放在 `src/content/living/`，英文放在 `src/content/living-en/`。同名文件关联语言版本。修改时更新原文件和 `updated` 日期，文件名保持不变，文档地址就不会变化。列表按最近更新排序。

```md
---
title: "文档标题"
description: "这份文档用来做什么。"
updated: "2026-12-03"
---

正文。
```

## 写随记

随记不属于四个笔记分类，也不用写标题。每条一个 Markdown 文件：中文放在 `src/content/jottings/`，英文放在 `src/content/jottings-en/`，两种语言可以各自更新。页面按日期从新到旧展示，同一天按文件名排序。

```md
---
date: "2026-12-03"
---

没想完的问题，也可以先写一两句。
```

点条目日期可以取得该条的链接。若后来扩写成正式笔记，可以在文章里链回随记；已发布的文件名不要改，以免旧链接失效。这个仓库和站点都是公开的，私人草稿请留在本地，不要提交。

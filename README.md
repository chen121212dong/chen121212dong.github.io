# 光屿

我的个人博客，在深色光影之间记录服务器、编程、小工具与数字生活的折腾过程。

基于 Jekyll + GitHub Pages，线上地址：https://chen121212dong.github.io/

采用 Apple VisionOS / Liquid Glass 视觉风格，支持 `⌘K / Ctrl+K` 全局搜索弹窗、首页按分类筛选、文章自动目录与阅读进度条，也可通过归档页和 RSS / Atom 订阅浏览。

## 结构

```
├── _config.yml        # 站点配置
├── _layouts/          # 页面模板（default / post）
├── _posts/            # 文章，Markdown 格式
├── assets/css/        # 样式，支持深色模式
├── assets/js/         # 首页搜索和分类筛选
├── archive.md         # 文章归档
├── feed.xml           # Atom/RSS 阅读器订阅源
├── index.md           # 首页
└── about.md           # 关于页
```

## 写新文章

在 `_posts` 文件夹里新建文件，文件名格式 `YYYY-MM-DD-标题.md`，内容开头写：

```markdown
---
layout: post
title: 文章标题
date: 2026-12-16
categories: [分类]
tags: [标签]
---

正文用 Markdown 写。
```

提交后几分钟，GitHub Pages 会自动构建，网站随之更新。

## 待办

- [ ] 评论功能
- [ ] 绑定自己的域名

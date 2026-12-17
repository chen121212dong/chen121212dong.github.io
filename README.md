# 光屿

我的个人博客，在深色光影之间记录服务器、编程、小工具与数字生活的折腾过程。

基于 Jekyll + GitHub Pages，线上地址：https://chen121212dong.github.io/

采用 Apple VisionOS / Liquid Glass 视觉风格，支持深色 / 浅色主题切换、`⌘K / Ctrl+K` 全文搜索弹窗、首页按分类筛选、标签页、相关文章、文章自动目录、阅读进度条、字号调节、友链页、评论区与 RSS / Atom 订阅。

## 结构

```
├── _config.yml        # 站点配置
├── _layouts/          # 页面模板（default / post）
├── _posts/            # 文章，Markdown 格式
├── assets/css/        # 样式，支持深色模式
├── assets/js/         # 首页搜索和分类筛选
├── _includes/         # 共享模板片段（阅读时长等）
├── _data/             # 站点数据（友链）
├── archive.md         # 文章归档
├── tags.md            # 标签聚合页
├── friends.md         # 友链页
├── 404.html           # 404 页面
├── search.json        # 全文搜索索引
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

## 评论与待办

- 评论使用 utterances（基于 GitHub Issues），需要在仓库安装 utterances App 并确认 Issues 已开启。
- [ ] 绑定自己的域名

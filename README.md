# 折腾记录

我的个人博客，记录服务器、编程和各种小工具的折腾过程。

基于 Jekyll + GitHub Pages，线上地址：https://chen121212dong.github.io/

## 结构

```
├── _config.yml        # 站点配置
├── _layouts/          # 页面模板（default / post）
├── _posts/            # 文章，Markdown 格式
├── assets/css/        # 样式，支持深色模式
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
---

正文用 Markdown 写。
```

提交后几分钟，GitHub Pages 会自动构建，网站随之更新。

## 待办

- [ ] 文章分类和标签
- [ ] 评论功能
- [ ] 绑定自己的域名

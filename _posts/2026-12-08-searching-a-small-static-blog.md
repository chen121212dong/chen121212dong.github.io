---
layout: post
title: 给静态博客加搜索，不一定需要一台服务器
date: 2026-12-08
categories: [技术]
tags: [Jekyll, JavaScript, 静态网站]
---

静态博客没有数据库，也没有常驻的后端进程，但这不代表文章只能靠翻页查找。文章列表规模还不大时，可以在页面生成阶段把标题和摘要放进 HTML，再用一小段浏览器端脚本即时筛选。

## 让内容留在 HTML 里

搜索框和结果列表都由 Jekyll 输出。浏览器脚本读取已经显示在页面里的文字，因此不需要另建接口，也不必把正文打包进额外的大型索引文件。

```html
<label for="search">搜索文章</label>
<input id="search" type="search" placeholder="输入关键词">
<article data-search="远程开发 SSH 连接">
  <a href="/posts/remote-work/">给远程开发准备一条更稳的连接路径</a>
</article>
```

## 用最少的状态完成筛选

把输入统一转换成小写，再检查每张卡片的搜索文本是否包含它。分类筛选则是第二个条件，两者同时成立时显示卡片。没有结果时，应明确告诉读者可以换个词，而不是让页面看起来像加载失败。

```js
const query = input.value.trim().toLocaleLowerCase();
for (const card of cards) {
  const matches = card.dataset.search
    .toLocaleLowerCase()
    .includes(query);
  card.hidden = !matches;
}
```

上面的写法适合轻量索引。若文章增长到数百篇，或需要全文检索、拼写容错和多条件排序，再考虑构建 JSON 索引或引入专门的客户端搜索库。

> 先测量读者真正要找的东西，再决定搜索系统需要多复杂。

## 让搜索可以被键盘使用

给输入框配上可见标签，支持清空内容，并用 aria-live 告知结果数量。搜索结果最好是普通链接，这样读者可以用键盘打开，也可以复制链接或在新标签页阅读。

静态网站的优势是简单、易部署。把搜索限制在它擅长的范围里，就能用很少的代码解决很实际的问题。

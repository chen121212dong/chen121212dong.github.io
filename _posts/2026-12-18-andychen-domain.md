---
layout: post
title: 给博客绑了个自己的域名 andychen.us.ci
date: 2026-12-18
categories: [技术]
tags: [域名, Cloudflare, DNSHE, 博客]
---

博客一直挂在 `chen121212dong.github.io` 下面，能用是能用，但总觉得差点意思。今天申请一台免费 VPS 的时候对方要求必须有自己的域名，正好趁这个机会给博客绑一个：`andychen.us.ci`，已经能访问了，会自动跳到这个博客。

## 域名哪来的

是在 DNSHE 免费注册的二级域名。选后缀的时候有个讲究：不是所有免费后缀都能托管到 Cloudflare，只有上了公共后缀列表（Public Suffix List）的才行，比如 `us.ci`、`cc.cd`、`ccwu.cc` 这些，注册下来的名字会被当成一个独立域名对待；像 `new.tg`、`pc.ci` 不在列表里，就只能当普通子域名用，加不进 Cloudflare。

我选了 `us.ci`，短，好记。注册完把 NS 改成 Cloudflare 给的两个地址，等生效之后域名就归 Cloudflare 管了。

## 跳转怎么做的

博客本体还在 GitHub Pages 上，暂时不搬，所以域名这边只做跳转。在 Cloudflare 里两步：

第一步，加占位 DNS 记录。根域名和 `www` 各加一条 A 记录指向 `192.0.2.1`（一个保留地址，不对应任何真实服务器），并且开启代理（橙色云朵）。没有这条记录，跳转规则不会生效。

第二步，加重定向规则。条件是主机名等于 `andychen.us.ci` 或 `www.andychen.us.ci`，动作是动态跳转：

```
concat("https://chen121212dong.github.io", http.request.uri.path)
```

状态码选 301，勾上保留查询字符串。这样访问 `andychen.us.ci/about/` 会直接跳到博客的 about 页，文章链接换个域名也能对上。

## 小结

配完测了一下，根域名和带路径的地址都正常跳转。现在博客有两个入口：原来的 GitHub Pages 地址，和新的 `andychen.us.ci`。

后面如果那台免费 VPS 申请通过，就把博客搬过去用这个域名正式对外，跳转规则到时候撤掉就行。域名先占上，路先铺好。

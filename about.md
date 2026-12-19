---
layout: default
title: 关于
permalink: /about/
---

<section class="sub-hero shell">
  <span class="label mono"><i class="label__stroke" aria-hidden="true"></i>关于 · ABOUT</span>
  <h1 class="sub-hero__title">关于光屿</h1>
  <p class="sub-hero__lead">你好，我是 {{ site.author | escape }}。这里是我留在互联网上的一方安静工作台。</p>
</section>

<section class="about-page shell">
  <div class="rule is-in"></div>
  <div class="about-page__grid">
    <div class="about-page__side mono">
      <p>光屿 · EST. 2026</p>
      <p>Jekyll + GitHub Pages</p>
      <p>纯文本 · 持续记录</p>
    </div>
    <article class="article-body">
      <p>「光屿」主要用来记录我折腾各种东西的过程：免费服务器、远程开发环境、个人博客，还有平时学写代码与打磨数字生活时踩过的坑。</p>
      <p>很多东西我也是边学边做。写下来，一方面是给未来的自己留个清晰的路标；另一方面，如果有人正好遇到同样的问题，希望能帮你少走一点弯路。</p>

      <h2>目前在折腾的</h2>
      <ul>
        <li>在免费服务器上搭远程开发环境，用手机连上去写代码</li>
        <li>用 Jekyll + GitHub Pages 维护这个安静轻巧的个人博客</li>
        <li>收集和试用各种称手的免费开发工具与 API</li>
      </ul>

      <h2>在这里找到我</h2>
      <p>你可以在 <a href="https://github.com/chen121212dong" target="_blank" rel="me noopener noreferrer">GitHub</a> 上看到我的代码仓库，或者通过 <a href="{{ '/feed.xml' | relative_url }}">RSS / Atom</a> 在阅读器里订阅这里的更新。</p>
    </article>
  </div>
</section>

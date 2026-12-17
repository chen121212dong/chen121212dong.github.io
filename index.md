---
layout: default
---

{% assign featured_posts = site.posts | where: "featured", true %}
{% assign featured_post = featured_posts.first | default: site.posts.first %}
{% assign post_count = site.posts.size %}
<section class="home-intro" aria-label="博客介绍">
  <div class="section-kicker"><span class="kicker-line"></span> A LITTLE ISLAND OF LIGHT ON THE WEB</div>
  <h1>你好，欢迎来到<br><span>{{ site.title | escape }}的数字工作台。</span></h1>
  <p>这里记录服务器、编程和各种小工具的折腾过程。把问题弄明白，再把过程写下来。</p>
</section>

<section class="hero-grid" aria-label="个人介绍与精选文章">
  <article class="glass-card glass-l2 profile-card" data-spotlight>
    <div class="profile-topline"><span class="eyebrow">INDEPENDENT NOTES · EST. 2026</span><span class="status-pill"><i></i> 持续记录中</span></div>
    <div class="profile-identity">
      <div class="avatar-halo" aria-hidden="true"><div class="avatar-core">屿</div></div>
      <div><p class="eyebrow">你好，我是</p><h2>{{ site.author | escape }}</h2></div>
    </div>
    <p class="profile-statement">保持好奇，亲手试一试。<br>再把踩过的坑，写成下一次的路标。</p>
    <div class="profile-divider"></div>
    <div class="profile-bottom"><span>服务器 <b>·</b> 编程 <b>·</b> 数字生活</span><a href="{{ '/about/' | relative_url }}">更多关于我 <span aria-hidden="true">↗</span></a></div>
  </article>

  {% if featured_post %}
  <a class="glass-card glass-l2 featured-card" data-spotlight href="{{ featured_post.url | relative_url }}">
    <div class="featured-visual">
      <span class="feature-orbit orbit-one"></span>
      <span class="feature-orbit orbit-two"></span>
      <span class="feature-gridlines"></span>
      <span class="featured-badge">✦ 精选文章</span>
      <span class="feature-symbol" aria-hidden="true">⌘</span>
      <span class="feature-caption">FIELD NOTE&nbsp; / &nbsp;{{ featured_post.date | date: '%Y' }}</span>
    </div>
    <div class="featured-copy">
      <span class="eyebrow">编辑推荐 · {{ featured_post.categories | first | default: '随笔' | escape }}</span>
      <h2>{{ featured_post.title | escape }}</h2>
      <p>{{ featured_post.excerpt | strip_html | normalize_whitespace | truncate: 76 }}</p>
      <span class="read-link">阅读文章 <span aria-hidden="true">↗</span></span>
    </div>
  </a>
  {% endif %}

  <div class="glass-card glass-l2 stat-card" data-spotlight>
    <span class="eyebrow">THE ARCHIVE</span>
    <div class="stat-number">{% if post_count < 10 %}0{% endif %}{{ post_count }}</div>
    <p>篇记录，持续生长</p>
    <a href="{{ '/archive/' | relative_url }}">浏览全部归档 <span aria-hidden="true">↗</span></a>
  </div>

  <div class="glass-card glass-l2 links-card" data-spotlight>
    <div><span class="eyebrow">FIND ME ELSEWHERE</span><h2>也可以在这里找到我</h2></div>
    <div class="social-links">
      <a class="social-link" href="https://github.com/chen121212dong" target="_blank" rel="me noopener noreferrer" aria-label="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.5-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15 1 1.77 2.61 1.26 3.25.96.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.5 0-1.22.43-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.27-2.61 5.21-5.1 5.49.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/></svg>
        <span>GitHub</span>
        <span class="social-arrow">↗</span>
      </a>
      <a class="social-link" href="{{ '/feed.xml' | relative_url }}" aria-label="RSS Atom 订阅">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="19" r="2"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/></svg>
        <span>RSS / Atom</span>
        <span class="social-arrow">↗</span>
      </a>
    </div>
  </div>
</section>

<section class="article-section" id="articles" aria-labelledby="articles-title">
  <div class="section-heading">
    <div>
      <p class="section-kicker"><span class="kicker-line"></span> NOTES &amp; EXPERIMENTS</p>
      <h2 id="articles-title">最近的记录<span class="heading-dot">.</span></h2>
      <p>一些正在发生的想法、实践与小小发现。</p>
    </div>
    <a class="all-articles-link" href="{{ '/archive/' | relative_url }}">全部文章 <span aria-hidden="true">↗</span></a>
  </div>
  {% assign preferred_categories = "技术,设计,随笔" | split: "," %}
  {% assign category_names = site.categories | map: "first" %}
  <div class="category-filters" role="group" aria-label="按文章分类筛选">
    <button class="filter-button is-active" type="button" data-category="all" aria-pressed="true">全部 <span>{{ post_count }}</span></button>
    {% for name in preferred_categories %}
    {% assign group = site.categories[name] %}
    {% if group %}
    <button class="filter-button" type="button" data-category="{{ name | escape }}" aria-pressed="false">{{ name | escape }} <span>{{ group | size }}</span></button>
    {% endif %}
    {% endfor %}
    {% for pair in site.categories %}
    {% assign name = pair[0] %}
    {% unless preferred_categories contains name %}
    <button class="filter-button" type="button" data-category="{{ name | escape }}" aria-pressed="false">{{ name | escape }} <span>{{ pair[1] | size }}</span></button>
    {% endunless %}
    {% endfor %}
  </div>
  <p class="search-status" id="search-status" aria-live="polite">显示 {{ post_count }} 篇文章</p>
  <div class="article-grid" id="post-list">
    {% for post in site.posts %}
    {% include reading-time.html content=post.content %}
    <article class="glass-card glass-l2 article-card" data-spotlight data-categories="{{ post.categories | join: '|' | escape }}">
      <a class="article-card-link" href="{{ post.url | relative_url }}" aria-label="阅读：{{ post.title | escape }}">
        <div class="article-card-top">
          <span class="category-label">{{ post.categories | first | default: '随笔' | escape }}</span>
          <span class="card-arrow" aria-hidden="true">↗</span>
        </div>
        <h3>{{ post.title | escape }}</h3>
        <p class="article-excerpt">{{ post.excerpt | strip_html | normalize_whitespace | truncate: 116 }}</p>
        <div class="article-card-meta">
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%Y.%m.%d' }}</time>
          <span class="meta-dot"></span>
          <span>{{ reading_minutes }} 分钟阅读</span>
        </div>
      </a>
    </article>
    {% endfor %}
  </div>
  <p class="no-results" id="no-results" hidden>这个分类暂时还没有文章。</p>
</section>

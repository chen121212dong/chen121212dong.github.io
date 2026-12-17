---
layout: default
title: 文章归档
permalink: /archive/
---

<section class="page-hero">
  <p class="section-kicker"><span class="kicker-line"></span> COMPLETE ARCHIVE</p>
  <h1>文章归档</h1>
  <p class="page-intro">按发布时间浏览「{{ site.title | escape }}」的全部 {{ site.posts.size }} 篇记录。</p>
</section>

<div class="archive-timeline">
  {% assign posts_by_year = site.posts | group_by_exp: "post", "post.date | date: '%Y'" %}
  {% for year in posts_by_year %}
  <section class="archive-year glass-card glass-l2" data-spotlight>
    <div class="archive-year-header">
      <h2>{{ year.name }}</h2>
      <span class="archive-year-count">{{ year.items.size }} 篇</span>
    </div>
    <ul class="archive-list">
      {% for post in year.items %}
      <li>
        <a class="archive-item" href="{{ post.url | relative_url }}">
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%m.%d' }}</time>
          <span class="archive-item-title">{{ post.title | escape }}</span>
          <span class="category-label">{{ post.categories | first | default: '随笔' | escape }}</span>
        </a>
      </li>
      {% endfor %}
    </ul>
  </section>
  {% endfor %}
</div>

---
layout: default
title: 文章归档
permalink: /archive/
---

<section class="sub-hero shell">
  <span class="label mono"><i class="label__stroke" aria-hidden="true"></i>归档 · ARCHIVE</span>
  <h1 class="sub-hero__title">文章归档</h1>
  <p class="sub-hero__lead">按发布时间翻阅「{{ site.title | escape }}」的全部 {{ site.posts.size }} 篇手记。</p>
</section>

<div class="archive-wrap shell">
  {% assign posts_by_year = site.posts | group_by_exp: "post", "post.date | date: '%Y'" %}
  {% for year in posts_by_year %}
  <section class="archive-year" data-chapter="{{ year.name }}">
    <div class="rule is-in"></div>
    <div class="archive-year__grid">
      <div class="archive-year__label">
        <h2>{{ year.name }}</h2>
        <span class="mono">{{ year.items.size }} 篇记录</span>
      </div>
      <ul class="rows rows--archive">
        {% for post in year.items %}
        <li class="rule is-in">
          <a class="archive-row" href="{{ post.url | relative_url }}">
            <time class="mono" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%m.%d' }}</time>
            <span class="archive-row__title">{{ post.title | escape }}</span>
            <span class="archive-row__cat mono">{{ post.categories | first | default: '随笔' | escape }} <i>↗</i></span>
          </a>
        </li>
        {% endfor %}
      </ul>
    </div>
  </section>
  {% endfor %}
</div>

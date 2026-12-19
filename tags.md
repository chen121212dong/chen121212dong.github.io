---
layout: default
title: 标签
permalink: /tags/
---

<section class="sub-hero shell">
  <span class="label mono"><i class="label__stroke" aria-hidden="true"></i>标签 · TOPICS</span>
  <h1 class="sub-hero__title">按主题翻阅</h1>
  <p class="sub-hero__lead">全部记录按关键词归类，目前共 {{ site.tags.size }} 个标签。</p>
</section>

<div class="tags-wrap shell">
  <div class="rule is-in"></div>
  <nav class="tag-cloud mono" aria-label="标签快速跳转">
    {% for pair in site.tags %}
    {% assign tag_id = pair[0] | replace: ' ', '-' | downcase %}
    <a class="tag-chip" href="#tag-{{ tag_id }}"># {{ pair[0] | escape }} <em>{{ pair[1] | size }}</em></a>
    {% endfor %}
  </nav>

  {% for pair in site.tags %}
  {% assign tag_id = pair[0] | replace: ' ', '-' | downcase %}
  <section class="archive-year" id="tag-{{ tag_id }}">
    <div class="rule is-in"></div>
    <div class="archive-year__grid">
      <div class="archive-year__label">
        <h2>{{ pair[0] | escape }}</h2>
        <span class="mono">{{ pair[1] | size }} 篇记录</span>
      </div>
      <ul class="rows rows--archive">
        {% for post in pair[1] %}
        <li class="rule is-in">
          <a class="archive-row" href="{{ post.url | relative_url }}">
            <time class="mono" datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%Y.%m.%d' }}</time>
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

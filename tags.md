---
layout: default
title: 标签
permalink: /tags/
---

<section class="page-hero">
  <p class="section-kicker"><span class="kicker-line"></span> TAGS &amp; TOPICS</p>
  <h1>标签</h1>
  <p class="page-intro">按主题浏览全部记录，共 {{ site.tags.size }} 个标签。</p>
</section>

<div class="tag-cloud" role="navigation" aria-label="标签快速跳转">
  {% for pair in site.tags %}
  {% assign tag_id = pair[0] | replace: ' ', '-' | downcase %}
  <a href="#tag-{{ tag_id }}">{{ pair[0] | escape }} <span class="tag-count">{{ pair[1] | size }}</span></a>
  {% endfor %}
</div>

{% for pair in site.tags %}
{% assign tag_id = pair[0] | replace: ' ', '-' | downcase %}
<section class="glass-card glass-l2 tag-section" id="tag-{{ tag_id }}" data-spotlight>
  <h2>{{ pair[0] | escape }}<span>{{ pair[1] | size }} 篇</span></h2>
  <ul class="tag-post-list">
    {% for post in pair[1] %}
    <li>
      <a href="{{ post.url | relative_url }}">
        <span>{{ post.title | escape }}</span>
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%Y.%m.%d' }}</time>
      </a>
    </li>
    {% endfor %}
  </ul>
</section>
{% endfor %}

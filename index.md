---
layout: default
---

<p class="intro">记录服务器、编程和各种小工具的折腾过程，踩过的坑都写下来。</p>

<ul class="post-list">
{% for post in site.posts %}
<li>
  <span class="date">{{ post.date | date: '%Y-%m-%d' }}</span>
  <a href="{{ post.url | relative_url }}">{{ post.title }}</a>
  <p class="excerpt">{{ post.excerpt | strip_html | strip_newlines | truncate: 90 }}</p>
</li>
{% endfor %}
</ul>

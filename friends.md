---
layout: default
title: 友链
permalink: /friends/
---

<section class="page-hero">
  <p class="section-kicker"><span class="kicker-line"></span> FRIENDS &amp; LINKS</p>
  <h1>友链</h1>
  <p class="page-intro">一些常去的地方，和愿意互相链接的朋友。</p>
</section>

<div class="friend-grid">
  {% for friend in site.data.friends %}
  <a class="glass-card glass-l2 friend-card" data-spotlight href="{{ friend.url }}"{% if friend.url contains '://' %} target="_blank" rel="noopener noreferrer"{% endif %}>
    <span class="friend-avatar" aria-hidden="true">{{ friend.avatar | default: friend.name | slice: 0 | escape }}</span>
    <span>
      <p class="friend-name">{{ friend.name | escape }}</p>
      <p class="friend-desc">{{ friend.desc | escape }}</p>
    </span>
  </a>
  {% endfor %}
</div>

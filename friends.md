---
layout: default
title: 友链
permalink: /friends/
---

<section class="sub-hero shell">
  <span class="label mono"><i class="label__stroke" aria-hidden="true"></i>友链 · FRIENDS</span>
  <h1 class="sub-hero__title">常去的地方</h1>
  <p class="sub-hero__lead">一些常逛的小站，和愿意互相链接的朋友。</p>
</section>

<section class="friends-wrap shell">
  <ul class="rows rows--links">
    {% for friend in site.data.friends %}
    <li class="rule is-in">
      <a href="{{ friend.url }}"{% if friend.url contains '://' %} target="_blank" rel="noopener noreferrer"{% endif %}>
        <span class="rows__k">{{ friend.name | escape }}</span>
        <span class="rows__v mono">{{ friend.desc | escape }}</span>
        <i>↗</i>
      </a>
    </li>
    {% endfor %}
  </ul>
</section>

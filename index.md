---
layout: default
---

{% assign featured_posts = site.posts | where: "featured", true %}
{% assign featured_post = featured_posts.first | default: site.posts.first %}
{% assign post_count = site.posts.size %}

<!-- 01 序言 -->
<section class="hero shell" id="hero" data-chapter="序言">
  <h1 class="hero__title">
    <span class="line" data-reveal><span>在奔跑的技术日常里，</span></span>
    <span class="line" data-reveal style="--i:1"><span>留一座安静的光屿。</span></span>
  </h1>

  <div class="hero__aside" data-reveal style="--i:2">
    <p class="hero__bio">我是 {{ site.author | escape }}。把服务器、代码与小工具的折腾过程慢慢写下来，留作下一次的路标。</p>
    <ul class="hero__links mono">
      <li>
        <a class="link" href="https://github.com/chen121212dong" target="_blank" rel="me noopener noreferrer">
          <svg class="ic" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"/></svg>GitHub<i>↗</i>
        </a>
      </li>
      <li>
        <a class="link" href="{{ '/feed.xml' | relative_url }}">
          <svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="5" cy="19" r="1.8" fill="currentColor" stroke="none"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/></svg>RSS / Atom<i>↗</i>
        </a>
      </li>
      <li>
        <a class="link" href="#articles">开始阅读<i>↓</i></a>
      </li>
    </ul>
  </div>

  <figure class="scene" data-reveal style="--i:3">
    <div class="scene__frame">
      <svg class="scene__svg" viewBox="0 0 1200 460" preserveAspectRatio="xMidYMid slice" role="img" aria-label="暮色水墨山海与孤岛灯火">
        <defs>
          <linearGradient id="sky-wash" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e5e1d7"/>
            <stop offset="56%" stop-color="#ece9e1"/>
            <stop offset="100%" stop-color="#dfdad0"/>
          </linearGradient>
          <linearGradient id="hill-far" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#171614" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#171614" stop-opacity="0.02"/>
          </linearGradient>
          <linearGradient id="hill-mid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#171614" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#171614" stop-opacity="0.06"/>
          </linearGradient>
          <linearGradient id="hill-near" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#171614" stop-opacity="0.68"/>
            <stop offset="100%" stop-color="#171614" stop-opacity="0.22"/>
          </linearGradient>
          <radialGradient id="lantern-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#d99b43" stop-opacity="0.72"/>
            <stop offset="45%" stop-color="#d99b43" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#d99b43" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="1200" height="460" fill="url(#sky-wash)"/>
        <!-- 淡淡的残月 -->
        <circle cx="242" cy="116" r="24" fill="#f7f5f0" opacity="0.88"/>
        <circle cx="250" cy="112" r="22" fill="#e6e2d8"/>
        <!-- 远山层叠 -->
        <path d="M-20 315 C 140 245, 290 255, 440 288 C 600 322, 740 212, 920 250 C 1050 278, 1140 255, 1230 280 L 1230 460 L -20 460 Z" fill="url(#hill-far)"/>
        <path d="M-20 342 C 170 296, 330 335, 515 292 C 685 252, 835 304, 1020 264 C 1110 245, 1175 270, 1230 290 L 1230 460 L -20 460 Z" fill="url(#hill-mid)"/>
        <!-- 孤岛与小亭/灯屋 -->
        <path d="M 676 340 C 722 304, 782 288, 845 292 C 912 296, 976 320, 1034 342 Z" fill="url(#hill-near)"/>
        <!-- 一棵安静的松 -->
        <g stroke="#171614" stroke-linecap="round" fill="none" opacity="0.75">
          <path d="M 756 303 C 755 286, 757 272, 754 256" stroke-width="1.6"/>
          <path d="M 740 268 Q 754 261, 769 267" stroke-width="1.2"/>
          <path d="M 744 258 Q 754 252, 765 257" stroke-width="1.1"/>
          <path d="M 736 279 Q 754 273, 773 280" stroke-width="1.1"/>
        </g>
        <!-- 小灯屋与微光 -->
        <circle cx="852" cy="272" r="46" fill="url(#lantern-glow)" class="scene__glow"/>
        <g stroke="#171614" stroke-width="1.25" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.82">
          <path d="M 838 292 L 838 273 L 866 273 L 866 292"/>
          <path d="M 832 274 L 852 260 L 872 274"/>
          <rect x="849" y="279" width="6" height="8" rx="0.8" fill="#d99b43" stroke="none" opacity="0.92"/>
        </g>
        <!-- 水面波纹与倒影 -->
        <g stroke="#171614" stroke-linecap="round" opacity="0.22">
          <line x1="0" y1="342" x2="1200" y2="342" stroke-width="0.9"/>
          <line x1="120" y1="364" x2="310" y2="364" stroke-width="0.8" class="scene__wave"/>
          <line x1="420" y1="382" x2="615" y2="382" stroke-width="0.7" class="scene__wave"/>
          <line x1="760" y1="362" x2="940" y2="362" stroke-width="0.85" class="scene__wave"/>
          <line x1="828" y1="376" x2="876" y2="376" stroke-width="1.1" stroke="#c58732" opacity="0.7"/>
          <line x1="836" y1="392" x2="868" y2="392" stroke-width="0.9" stroke="#c58732" opacity="0.5"/>
          <line x1="843" y1="408" x2="861" y2="408" stroke-width="0.7" stroke="#c58732" opacity="0.35"/>
          <line x1="210" y1="412" x2="460" y2="412" stroke-width="0.65"/>
          <line x1="910" y1="402" x2="1105" y2="402" stroke-width="0.7"/>
        </g>
        <!-- 飞鸟两三只 -->
        <g stroke="#171614" stroke-width="1.1" fill="none" stroke-linecap="round" opacity="0.52" class="scene__birds">
          <path d="M 480 156 Q 486 150, 492 156 Q 498 150, 504 156"/>
          <path d="M 520 142 Q 524 138, 529 142 Q 534 138, 538 142"/>
          <path d="M 454 170 Q 458 166, 463 170 Q 467 166, 471 170"/>
        </g>
      </svg>
    </div>
    <figcaption class="mono">
      <span>光屿 · 远山与孤灯</span>
      <span>EST. 2026 · {{ site.author | upcase }}</span>
    </figcaption>
  </figure>
</section>

<!-- 02 关于 -->
<section class="about shell" id="about-brief" data-chapter="关于">
  <span class="label mono"><i class="label__stroke" aria-hidden="true"></i>关于</span>
  <p class="about__text" data-reveal>
    工具总在迭代，踩过的坑却值得留痕。写下来，是用克制与耐心，给未来的自己留一盏小灯。
  </p>
  <dl class="about__facts">
    <div class="rule" data-reveal>
      <dd class="about__head mono" aria-hidden="true"><span>01</span><span class="about__live"><i></i>持续更新</span></dd>
      <dt>{% if post_count < 10 %}0{% endif %}{{ post_count }}</dt>
      <dd class="mono"><a class="link" href="{{ '/archive/' | relative_url }}">篇手记与折腾记录<i>↗</i></a></dd>
      <dd class="about__meta mono">纯文本 Markdown · 按时间生长</dd>
    </div>
    <div class="rule" data-reveal style="--i:1">
      <dd class="about__head mono" aria-hidden="true"><span>02</span><span>主题</span></dd>
      <dt>03</dt>
      <dd class="mono"><a class="link" href="#articles">技术 · 设计 · 随笔<i>↓</i></a></dd>
      <dd class="about__meta mono">服务器、静态网站与数字生活</dd>
    </div>
    <div class="rule" data-reveal style="--i:2">
      <dd class="about__head mono" aria-hidden="true"><span>03</span><span>驻留</span></dd>
      <dt>2026</dt>
      <dd class="mono"><a class="link" href="{{ '/about/' | relative_url }}">始于 GitHub Pages<i>→</i></a></dd>
      <dd class="about__meta mono">安静、轻巧、随时可访问</dd>
    </div>
  </dl>
</section>

<!-- 03 精选 -->
{% if featured_post %}
{% assign f_chars = featured_post.content | strip_html | strip_newlines | size %}
{% assign f_mins = f_chars | divided_by: 350 %}
{% if f_mins < 1 %}{% assign f_mins = 1 %}{% endif %}
<section class="featured shell" id="featured" data-chapter="精选">
  <div class="rule featured__rule" data-reveal></div>
  <div class="featured__grid">
    <div class="featured__copy" data-reveal>
      <span class="label mono"><i class="label__stroke" aria-hidden="true"></i>置顶精选 · {{ featured_post.categories | first | default: '随笔' | escape }}</span>
      <h2 class="featured__title">
        <a href="{{ featured_post.url | relative_url }}">{{ featured_post.title | escape }}</a>
      </h2>
      <p class="featured__excerpt">{{ featured_post.excerpt | strip_html | normalize_whitespace | truncate: 112 }}</p>
      <div class="featured__actions">
        <a class="btn" href="{{ featured_post.url | relative_url }}" data-btn-fill>
          <span>阅读全文</span><i>↗</i>
        </a>
        <span class="featured__meta mono">{{ featured_post.date | date: '%Y.%m.%d' }} · {{ f_mins }} 分钟阅读</span>
      </div>
    </div>

    <a class="specimen" href="{{ featured_post.url | relative_url }}" data-reveal style="--i:1" aria-label="阅读精选文章：{{ featured_post.title | escape }}">
      <div class="specimen__top mono">
        <span>FIELD NOTE</span>
        <span>NO. 01 / FEATURED</span>
      </div>
      <div class="specimen__body">
        <p class="specimen__quote">“{{ featured_post.excerpt | strip_html | normalize_whitespace | truncate: 88 }}”</p>
        <ul class="specimen__tags mono">
          {% for tag in featured_post.tags %}
          <li># {{ tag | escape }}</li>
          {% endfor %}
        </ul>
      </div>
      <div class="specimen__foot mono">
        <span>{{ featured_post.url }}</span>
        <span>OPEN ↗</span>
      </div>
    </a>
  </div>
</section>
{% endif %}

<!-- 04 文章列表 -->
<section class="articles shell" id="articles" data-chapter="文章">
  <div class="rule" data-reveal></div>
  <header class="articles__head">
    <div class="articles__head-l">
      <span class="label mono"><i class="label__stroke" aria-hidden="true"></i>文章 · NOTES</span>
      <h2 class="articles__title">最近写下的</h2>
    </div>
    <div class="articles__head-r">
      <div class="filters mono" role="group" aria-label="按分类筛选文章">
        <button class="filter-button is-active" type="button" data-category="all" aria-pressed="true">全部 <em>{{ post_count }}</em></button>
        <button class="filter-button" type="button" data-category="技术" aria-pressed="false">技术</button>
        <button class="filter-button" type="button" data-category="设计" aria-pressed="false">设计</button>
        <button class="filter-button" type="button" data-category="随笔" aria-pressed="false">随笔</button>
      </div>
      <p class="search-status mono" id="search-status" aria-live="polite">共 {{ post_count }} 篇</p>
    </div>
  </header>

  <ul class="rows rows--posts" id="post-list">
    {% for post in site.posts %}
    {% assign reading_text = post.content | strip_html | strip_newlines %}
    {% assign reading_chars = reading_text | size %}
    {% assign reading_minutes = reading_chars | divided_by: 350 %}
    {% if reading_minutes < 1 %}{% assign reading_minutes = 1 %}{% endif %}
    <li class="article-card rule" data-reveal data-categories="{{ post.categories | join: '|' | escape }}">
      <a class="post-row" href="{{ post.url | relative_url }}">
        <span class="post-row__index mono">
          <b>{% if forloop.index < 10 %}0{% endif %}{{ forloop.index }}</b>
          <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: '%Y.%m.%d' }}</time>
        </span>
        <span class="post-row__main">
          <span class="post-row__title">{{ post.title | escape }}</span>
          <span class="post-row__excerpt">{{ post.excerpt | strip_html | normalize_whitespace | truncate: 96 }}</span>
        </span>
        <span class="post-row__meta mono">
          <span class="post-row__cat">{{ post.categories | first | default: '随笔' | escape }}</span>
          <span class="post-row__time">{{ reading_minutes }} MIN</span>
          <i>↗</i>
        </span>
      </a>
    </li>
    {% endfor %}
  </ul>
  <p class="no-results mono" id="no-results" hidden>这个分类暂时还没有文章。</p>

  <div class="articles__foot">
    <a class="btn btn--ghost" href="{{ '/archive/' | relative_url }}" data-btn-fill>
      <span>浏览完整年份归档</span><i>→</i>
    </a>
  </div>
</section>

<!-- 05 去处 -->
<section class="contact shell" id="contact" data-chapter="去处">
  <div class="rule" data-reveal></div>
  <div class="contact__head">
    <div class="contact__head-text">
      <span class="label mono"><i class="label__stroke" aria-hidden="true"></i>去处 · ELSEWHERE</span>
      <h2 class="contact__title" data-reveal>也可以在这里<br>找到我。</h2>
    </div>
    <svg class="contact__art" viewBox="0 0 360 280" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <g class="house__smoke" stroke-width="1">
        <path d="M224 120 C 222 96, 238 84, 234 58 C 231 38, 242 24, 246 12"/>
        <path d="M232 122 C 236 102, 248 92, 245 70 C 243 52, 254 40, 256 26"/>
      </g>
      <g stroke-width="1.15" opacity="0.82">
        <path d="M62 232 Q 180 218, 304 234"/>
        <path d="M126 226 L126 164 L244 164 L244 226"/>
        <path d="M112 168 L185 118 L258 168"/>
        <path d="M214 138 L214 122 L232 122 L232 150"/>
        <rect x="168" y="182" width="24" height="24" rx="1.5"/>
        <line x1="180" y1="182" x2="180" y2="206" stroke-width="0.8"/>
        <line x1="168" y1="194" x2="192" y2="194" stroke-width="0.8"/>
        <rect x="170" y="184" width="20" height="20" fill="#d99b43" stroke="none" class="house__glow"/>
      </g>
      <g stroke-width="0.9" opacity="0.45">
        <path d="M84 230 L88 220 M92 230 L94 223 M276 232 L281 222 M285 232 L288 225"/>
        <path d="M96 76 A 14 14 0 1 0 110 96 A 11 11 0 1 1 96 76"/>
      </g>
    </svg>
  </div>

  <ul class="rows rows--links">
    <li class="rule" data-reveal>
      <a href="https://github.com/chen121212dong" target="_blank" rel="me noopener noreferrer">
        <span class="rows__k">GitHub</span>
        <span class="rows__v mono">@chen121212dong · 代码仓库与折腾记录</span>
        <i>↗</i>
      </a>
    </li>
    <li class="rule" data-reveal style="--i:1">
      <a href="{{ '/feed.xml' | relative_url }}">
        <span class="rows__k">RSS / Atom</span>
        <span class="rows__v mono">chen121212dong.github.io/feed.xml · 订阅更新</span>
        <i>↗</i>
      </a>
    </li>
    <li class="rule" data-reveal style="--i:2">
      <a href="{{ '/archive/' | relative_url }}">
        <span class="rows__k">文章归档</span>
        <span class="rows__v mono">按发布年份浏览全部 {{ post_count }} 篇记录</span>
        <i>→</i>
      </a>
    </li>
    <li class="rule" data-reveal style="--i:3">
      <a href="{{ '/about/' | relative_url }}">
        <span class="rows__k">关于光屿</span>
        <span class="rows__v mono">小站的来处与最近在折腾的事</span>
        <i>→</i>
      </a>
    </li>
  </ul>
</section>

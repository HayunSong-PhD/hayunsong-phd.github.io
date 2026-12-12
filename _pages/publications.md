---
layout: archive
title: "Research"
permalink: /publications/
author_profile: true
---

<p class="research-intro">My research spans international macroeconomics, econometric theory, and data-driven methods for learning economic dependence.</p>

{% if author.googlescholar %}
  <p>You can also find my articles on <a href="{{ author.googlescholar }}">Google Scholar</a>.</p>
{% endif %}

<nav class="research-tabs" aria-label="Research categories" data-research-tabs>
  <a class="research-tabs__tab" href="#academic" data-tab-target="academic">Academic Papers</a>
  <a class="research-tabs__tab" href="#kiep-publications" data-tab-target="kiep-publications">KIEP Reports</a>
  <a class="research-tabs__tab" href="#presentations" data-tab-target="presentations">Presentations</a>
</nav>

<div class="research-panel" id="academic">
<section class="research-section" aria-labelledby="selected-research">
<h2 id="selected-research">Selected Research</h2>
{% for post in site.publications reversed %}
  {% if post.category == 'jmp' %}
    {% include archive-single.html compact_abstract=true %}
  {% endif %}
{% endfor %}
</section>

<section class="research-section" aria-labelledby="working-papers">
<h2 id="working-papers">Working Papers</h2>
{% for post in site.publications reversed %}
  {% if post.category == 'working_paper' %}
    {% include archive-single.html compact_abstract=true %}
  {% endif %}
{% endfor %}
</section>
</div>

<section class="research-section research-panel" id="kiep-publications" aria-labelledby="kiep-publications-title">
<h2 id="kiep-publications-title" class="research-panel__title">KIEP Reports</h2>
<p class="research-panel__note">Titles link to the institute's official publication pages.</p>
{% for post in site.publications reversed %}
  {% if post.category == 'kiep_publication' %}
    {% include archive-single.html compact_abstract=true %}
  {% endif %}
{% endfor %}
</section>

<section class="research-section research-panel" id="presentations" aria-labelledby="presentations-title">
<h2 id="presentations-title" class="research-panel__title">Presentations &amp; Seminars</h2>
{% assign presentations = site.data.presentations | sort: "date" | reverse %}
{% assign presentation_years = presentations | group_by_exp: "item", "item.date | date: '%Y'" %}
{% for year in presentation_years %}
<div class="presentation-year">
  <h3 class="presentation-year__heading">{{ year.name }}</h3>
  <ol class="presentation-list">
    {% for presentation in year.items %}
    <li>
      <article class="presentation" id="{{ presentation.id }}">
        <time class="presentation__date" datetime="{{ presentation.date }}">{{ presentation.date | date: "%B %-d" }}</time>
        <div class="presentation__content">
          <h4 class="presentation__title">{{ presentation.title }}</h4>
          <p class="presentation__event">{{ presentation.event }}{% if presentation.theme and presentation.theme != "" %}: <em>{{ presentation.theme }}</em>{% endif %} · {{ presentation.location }}</p>
          {% capture presentation_details %}{% if presentation.role %}{{ presentation.role }}{% if presentation.session %} · {% endif %}{% endif %}{{ presentation.session }}{% endcapture %}
          {% assign presentation_details = presentation_details | strip %}
          {% if presentation_details != "" or presentation.venue %}
          <p class="presentation__details">{{ presentation_details }}{% if presentation_details != "" and presentation.venue %}<br>{% endif %}{{ presentation.venue }}</p>
          {% endif %}
          {% if presentation.program_url and presentation.program_url != "" %}
          <a class="presentation__program" href="{{ presentation.program_url }}">{{ presentation.program_label | default: "Conference program" }} <span aria-hidden="true">&nearr;</span><span class="sr-only"> — {{ presentation.event }}</span></a>
          {% endif %}
          {% if presentation.video_url and presentation.video_url != "" %}
          <a class="presentation__program" href="{{ presentation.video_url }}">Video recording <span aria-hidden="true">&nearr;</span><span class="sr-only"> — {{ presentation.title }}</span></a>
          {% endif %}
          {% if presentation.original_title and presentation.original_title != "" %}
          <p class="presentation__note">Original Korean title: <span lang="ko">{{ presentation.original_title }}</span></p>
          {% endif %}
          {% if presentation.program_title %}
          <p class="presentation__note">The program lists the earlier title <em>{{ presentation.program_title }}</em>.</p>
          {% endif %}
        </div>
      </article>
    </li>
    {% endfor %}
  </ol>
</div>
{% endfor %}
</section>

<script src="/assets/js/research-tabs.js" defer></script>

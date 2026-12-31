---
layout: page
permalink: /cv/
title: CV
nav: true
nav_order: 5
description: Education, appointments, research, and teaching.
---

{% assign cv = site.data.cv.cv %}

<style>
/* Private, CV-only candidate styling. Uses the live site's palette and fonts. */
@layer components {
  body:has(.cv-compact) > [role="main"].mt-5 { margin-top: 1.4rem !important; }
}
body:has(.cv-compact) .post { padding-top: clamp(.8rem, 2vw, 1.25rem); }
body:has(.cv-compact) .post > header { margin-bottom: .8rem; }
body:has(.cv-compact) .post > header h1 { font-size: clamp(2rem, 4vw, 2.65rem); margin-bottom: .25rem; }
body:has(.cv-compact) .post > header p { font-size: .93rem; line-height: 1.5; margin-bottom: 0; }
body:has(.cv-compact) .post > article { margin-top: 0; }
body:has(.cv-compact) .cv-page { margin-top: 0; font-size: .96rem; }

body:has(.cv-compact) .cv-downloads {
  background: var(--jz-paper-deep);
  border: 1px solid var(--jz-rule);
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .65rem 1.5rem;
  margin: 0 0 .85rem;
  padding: .85rem 1rem;
}
body:has(.cv-compact) .cv-downloads .section-kicker { grid-column: 1 / -1; margin: 0; }
body:has(.cv-compact) .cv-downloads .button {
  display: inline-flex; align-items: center; min-height: 44px;
  padding: .45rem .75rem; line-height: 1.25; font-size: .88rem;
}
body:has(.cv-compact) .cv-downloads .button--primary { background: var(--jz-rust); border-color: var(--jz-rust); color: var(--jz-white); }
body:has(.cv-compact) .cv-downloads .button--primary:hover { background: var(--jz-rust-dark); border-color: var(--jz-rust-dark); }
body:has(.cv-compact) .cv-downloads .button:focus-visible { outline: 2px solid var(--jz-ink); outline-offset: 3px; }
body:has(.cv-compact) .cv-downloads__option p { font-size: .83rem; line-height: 1.35; margin: .35rem 0 0; }
body:has(.cv-compact) .cv-hero {
  grid-template-columns: minmax(0, 1.2fr) minmax(260px, .8fr);
  gap: 1.25rem;
  margin-bottom: 1rem;
  padding: clamp(1rem, 2.4vw, 1.65rem);
}
body:has(.cv-compact) .cv-hero .eyebrow { margin-bottom: .25rem; }
body:has(.cv-compact) .cv-hero h2 { font-size: clamp(1.7rem, 3vw, 2.4rem); line-height: 1.1; margin-bottom: .25rem; }
body:has(.cv-compact) .cv-hero__role { font-size: 1.05rem; line-height: 1.35; margin-bottom: .5rem; }
body:has(.cv-compact) .cv-hero__summary { font-size: .92rem; line-height: 1.5; }
body:has(.cv-compact) .cv-hero__aside { align-self: center; min-width: 0; padding-left: 1rem; }
body:has(.cv-compact) .cv-contact { margin: 0; }
body:has(.cv-compact) .cv-contact div { grid-template-columns: 4.2rem minmax(0, 1fr); gap: .5rem; padding: .28rem 0; }
body:has(.cv-compact) .cv-contact div:last-child { border-bottom: 0; }
body:has(.cv-compact) .cv-contact dd { font-size: .9rem; }
body:has(.cv-compact) .cv-index { margin-bottom: 1.3rem; padding: .65rem 0; }
body:has(.cv-compact) .cv-index .section-kicker { margin-bottom: .4rem; }
body:has(.cv-compact) .cv-index__links { gap: .35rem .45rem; }
body:has(.cv-compact) .cv-index__links a {
  display: inline-flex; align-items: center; min-height: 31px;
  font-size: .78rem; letter-spacing: 0; text-transform: none; padding: .2rem .55rem;
}

body:has(.cv-compact) .cv-section { scroll-margin-top: 5rem; }
body:has(.cv-compact) .cv-section + .cv-section { margin-top: clamp(1.5rem, 3vw, 2.3rem); }
body:has(.cv-compact) .cv-section__header {
  grid-template-columns: 1.8rem minmax(0, 1fr);
  align-items: baseline; gap: .55rem; padding-bottom: .42rem; margin-bottom: .25rem;
}
body:has(.cv-compact) .cv-section__header > div { display: flex; column-gap: .85rem; row-gap: .14rem; align-items: baseline; flex-wrap: wrap; }
body:has(.cv-compact) .cv-section__number { font-size: 1rem; }
body:has(.cv-compact) .cv-section__header h2 { font-size: clamp(1.34rem, 2.35vw, 1.9rem); }
body:has(.cv-compact) .cv-section__header div > p { margin: 0; font-size: .7rem; }
body:has(.cv-compact) .cv-entry {
  grid-template-columns: minmax(7.4rem, .22fr) minmax(0, 1fr);
  gap: .13rem 1.1rem; padding: .72rem 0;
}
body:has(.cv-compact) .cv-entry__meta { gap: .16rem; min-width: 0; overflow-wrap: anywhere; }
body:has(.cv-compact) .cv-entry__meta:empty { display: none; }
body:has(.cv-compact) .cv-entry__meta span { margin: 0; font-size: .75rem; letter-spacing: .015em; line-height: 1.35; }
body:has(.cv-compact) .cv-entry__meta span:first-child { white-space: normal; }
body:has(.cv-compact) .cv-entry h3 { font-size: clamp(1.03rem, 1.65vw, 1.23rem); line-height: 1.26; }
body:has(.cv-compact) .cv-entry__place { font-size: .97rem; }
body:has(.cv-compact) .cv-entry__authors { margin: .08rem 0 0; }
body:has(.cv-compact) .cv-entry__summary p,
body:has(.cv-compact) .cv-entry__standalone p,
body:has(.cv-compact) .cv-entry__score { margin-top: .18rem; }
body:has(.cv-compact) .cv-entry__highlights { margin-top: .25rem; }
body:has(.cv-compact) .cv-entry__highlights li { margin-bottom: .12rem; }
body:has(.cv-compact) :is(.cv-hero__summary, .cv-entry__summary p, .cv-entry__standalone p, .cv-entry__highlights li, .cv-compact-card p:last-child) {
  text-align: justify; hyphens: auto; overflow-wrap: break-word;
}
body:has(.cv-compact) .cv-compact-grid { gap: .55rem; margin-top: .65rem; }
body:has(.cv-compact) .cv-compact-card { padding: .75rem .85rem; }
body:has(.cv-compact) .cv-compact-card h3 { margin: .15rem 0 .35rem; font-size: 1.13rem; }
body:has(.cv-compact) .cv-language-list div { padding: .5rem 0; gap: .5rem; }
body:has(.cv-compact) .cv-language-list span { font-size: 1.08rem; }
body:has(.cv-compact) .cv-download-note {
  align-items: center; gap: .55rem 1rem; margin-top: 1.5rem; padding: .85rem 1rem;
}
body:has(.cv-compact) .cv-download-note h2 { font-size: 1.14rem; margin: 0; }
body:has(.cv-compact) .cv-download-note .button { padding: .4rem .75rem; }

@media (max-width: 767px) {
  body:has(.cv-compact) .cv-hero { grid-template-columns: minmax(0, 1fr); gap: .75rem; }
  body:has(.cv-compact) .cv-hero__aside { border-left: 0; border-top: 1px solid rgba(255,253,248,.25); padding: .42rem 0 0; }
  body:has(.cv-compact) .cv-entry { grid-template-columns: minmax(0, 1fr); gap: .16rem; }
  body:has(.cv-compact) .cv-entry > * { grid-column: 1; }
  body:has(.cv-compact) .cv-entry__meta { grid-row: auto; flex-direction: row; flex-wrap: wrap; gap: .15rem .6rem; padding: 0; }
  body:has(.cv-compact) .cv-download-note { grid-template-columns: minmax(0,1fr); justify-items: start; }
}
@media (max-width: 500px) {
  body:has(.cv-compact) .cv-downloads { grid-template-columns: minmax(0, 1fr); gap: .5rem; padding: .75rem; }
  body:has(.cv-compact) .cv-downloads__option { display: flex; align-items: center; flex-wrap: wrap; gap: .3rem .55rem; }
  body:has(.cv-compact) .cv-downloads__option p { margin: 0; }
}
</style>

<div class="cv-page cv-compact">
  <section class="cv-downloads" id="cv-downloads" aria-labelledby="cv-downloads-title">
    <h2 id="cv-downloads-title" class="section-kicker">Download a CV</h2>
    <div class="cv-downloads__option">
      <a
        class="button button--primary"
        href="{{ '/assets/pdf/Jorge_Zavala_Academic_CV.pdf' | relative_url | bust_file_cache }}"
        aria-label="Download Academic CV (PDF)"
        download
      >Academic CV (PDF)</a>
      <p>Research, publications, and teaching.</p>
    </div>
    <div class="cv-downloads__option">
      <a
        class="button button--ghost"
        href="{{ '/assets/pdf/Jorge_Zavala_CV.pdf' | relative_url | bust_file_cache }}"
        aria-label="Download Professional CV (PDF)"
        download
      >Professional CV (PDF)</a>
      <p>Applied research, policy, and professional experience.</p>
    </div>
  </section>
  <section class="cv-hero" aria-labelledby="cv-profile-title">
    <div class="cv-hero__copy">
      <p class="eyebrow">Academic profile</p>
      <h2 id="cv-profile-title">{{ cv.name }}</h2>
      <p class="cv-hero__role">{{ cv.label }}</p>
      <p class="cv-hero__summary">{{ cv.summary }}</p>
    </div>
    <div class="cv-hero__aside">
      <dl class="cv-contact">
        <div>
          <dt>Based in</dt>
          <dd>{{ cv.location }}</dd>
        </div>
        <div>
          <dt>Primary</dt>
          <dd><a href="mailto:{{ cv.email }}">{{ cv.email }}</a></dd>
        </div>
        <div>
          <dt>HU student</dt>
          <dd><a href="mailto:{{ cv.doctoral_email }}">{{ cv.doctoral_email }}</a></dd>
        </div>
      </dl>
    </div>
  </section>

  <nav class="cv-index" aria-label="CV sections">
    <p class="section-kicker">On this page</p>
    <div class="cv-index__links">
      {% for section_pair in cv.sections %}
        <a href="#{{ section_pair[0] | slugify }}">{{ section_pair[0] }}</a>
      {% endfor %}
    </div>
  </nav>

  <div class="cv-sections">
    {% for section_pair in cv.sections %}
      {% assign section_title = section_pair[0] %}
      {% assign entries = section_pair[1] %}
      {% assign section_slug = section_title | slugify %}

      <section class="cv-section cv-section--{{ section_slug }}" id="{{ section_slug }}">
        <header class="cv-section__header">
          <p class="cv-section__number">{{ forloop.index | prepend: '0' | slice: -2, 2 }}</p>
          <div>
            <h2>{{ section_title }}</h2>
            <p>{{ entries.size }} {% if entries.size == 1 %}entry{% else %}entries{% endif %}</p>
          </div>
        </header>

        {% if section_title == 'Skills' %}
          <div class="cv-compact-grid">
            {% for entry in entries %}
              <article class="cv-compact-card">
                <p class="cv-entry__eyebrow">{{ entry.level }}</p>
                <h3>{{ entry.name }}</h3>
                <p>{{ entry.keywords }}</p>
              </article>
            {% endfor %}
          </div>
        {% elsif section_title == 'Languages' %}
          <div class="cv-language-list">
            {% for entry in entries %}
              <div>
                <span>{{ entry.name }}</span>
                <strong>{{ entry.summary }}</strong>
              </div>
            {% endfor %}
          </div>
        {% else %}
          <div class="cv-entry-list">
            {% for entry in entries %}
              {% assign start_year = entry.start_date | append: '' | split: '-' | first %}
              {% assign end_year = entry.end_date | append: '' | split: '-' | first %}

              <article class="cv-entry">
                <div class="cv-entry__meta">
                  {% if entry.date %}
                    <span>{{ entry.date }}</span>
                  {% elsif entry.releaseDate %}
                    <span>{{ entry.releaseDate }}</span>
                  {% elsif start_year != '' %}
                    <span>
                      {{ start_year }}
                      {% if end_year != '' and end_year != start_year %}
                        –{% if end_year == 'present' %}Present{% else %}{{ end_year }}{% endif %}
                      {% endif %}
                    </span>
                  {% endif %}
                  {% if entry.location %}<span>{{ entry.location }}</span>{% endif %}
                  {% if entry.publisher %}<span>{{ entry.publisher }}</span>{% endif %}
                  {% if entry.awarder %}<span>{{ entry.awarder }}</span>{% endif %}
                </div>

                {% if entry.institution %}
                  <h3>{{ entry.studyType | default: entry.degree }} in {{ entry.area }}</h3>
                  <p class="cv-entry__place">{{ entry.institution }}</p>
                {% elsif entry.company %}
                  <h3>{{ entry.position }}</h3>
                  <p class="cv-entry__place">{{ entry.company }}</p>
                {% elsif entry.title %}
                  <h3>{{ entry.title }}</h3>
                {% elsif entry.name %}
                  <h3>{{ entry.name }}</h3>
                {% elsif entry.bullet %}
                  <div class="cv-entry__standalone">{{ entry.bullet | markdownify }}</div>
                {% endif %}

                {% if entry.authors %}
                  <p class="cv-entry__authors">{{ entry.authors | join: ', ' }}</p>
                {% endif %}

                {% if entry.summary %}
                  <div class="cv-entry__summary">{{ entry.summary | markdownify }}</div>
                {% endif %}

                {% if entry.score %}
                  <p class="cv-entry__score">{{ entry.score }}</p>
                {% endif %}

                {% if entry.highlights %}
                  <ul class="cv-entry__highlights">
                    {% for highlight in entry.highlights limit: 2 %}
                      <li>{{ highlight | markdownify | remove: '<p>' | remove: '</p>' }}</li>
                    {% endfor %}
                  </ul>
                {% endif %}
              </article>
            {% endfor %}
          </div>
        {% endif %}
      </section>
    {% endfor %}

  </div>

  <section class="cv-download-note" aria-labelledby="cv-back-title">
    <h2 id="cv-back-title">Looking for a PDF?</h2>
    <a class="button button--ghost" href="#cv-downloads">Back to CV downloads</a>
  </section>
</div>

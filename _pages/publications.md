---
layout: page
permalink: /publications/
title: Publications
description: Academic publications, working papers, and research reports by Jorge E. Zavala.
nav: true
nav_order: 2
---

<style>
  @layer components {
    body:has(.publications-compact) > .container[role="main"] { margin-top: 0 !important; }
  }
  body:has(.publications-compact) > .container[role="main"] {
    max-width: 984px;
    margin-inline: auto;
    padding: 38px 28px 32px;
  }
  body:has(.publications-compact) .post { padding: 0; font: 1rem/1.54 var(--jz-sans); }
  body:has(.publications-compact) .post-header { margin-bottom: 14px; padding-bottom: 9px; }
  body:has(.publications-compact) .post-title { margin-bottom: 0; font-size: clamp(2.45rem,4.3vw,3.4rem); line-height: 1.1; }
  body:has(.publications-compact) .post-header .post-description { margin: 5px 0 0; font-size: .95rem; line-height: 1.5; }
  body:has(.publications-compact) .page-intro { margin-bottom: 20px; padding-bottom: 14px; }
  body:has(.publications-compact) .page-intro .eyebrow { margin-bottom: 4px; font-size: .8rem; }
  body:has(.publications-compact) .page-intro p.page-intro__lede {
    max-width: 78ch;
    font: 1.06rem/1.6 var(--jz-sans);
  }
  body:has(.publications-compact) :is(.page-intro__lede, .compact-projects article > p:not([class]), .publications .abstract p) {
    text-align: justify;
    -webkit-hyphens: auto;
    hyphens: auto;
  }
  body:has(.publications-compact) .research-section { padding: 12px 0 17px; border-top: 0; }
  body:has(.publications-compact) #work-in-progress-title { margin: 0 0 9px; font-size: 1.65rem; line-height: 1.23; }
  body:has(.publications-compact) .compact-projects article { padding: 14px 16px; }
  body:has(.publications-compact) .compact-projects h3 { margin: 0 0 7px; font-size: 1.22rem; line-height: 1.24; }
  body:has(.publications-compact) .compact-projects p { margin: 0 0 7px; }
  body:has(.publications-compact) .compact-projects .work-card__subtitle { font-size: .91rem; }
  body:has(.publications-compact) .compact-projects .project-facts {
    margin: 9px 0 5px;
    padding-top: 7px;
    font-size: .9rem;
    font-weight: 620;
  }
  body:has(.publications-compact) .compact-projects .text-link { font-size: .92rem; }
  body:has(.publications-compact) #bibsearch { margin-bottom: 0; }
  body:has(.publications-compact) .publications { margin: 12px 0 0; }
  body:has(.publications-compact) .publications h2.bibliography {
    margin: 15px 0 9px;
    padding: 6px 0;
    font-size: 1.24rem;
    line-height: 1.2;
  }
  body:has(.publications-compact) .publications li { margin-bottom: 12px; }
  body:has(.publications-compact) .publications .title { font-size: 1.08rem; line-height: 1.27; }
  body:has(.publications-compact) .publications .author { font-size: .94rem; }
  body:has(.publications-compact) .publications .periodical { font-size: .89rem; }
  body:has(.publications-compact) .publications .periodical + .periodical { font-weight: 620; }
  body:has(.publications-compact) .publications .abstract.hidden p { font-size: 1rem; line-height: 1.49; }
  body:has(.publications-compact) .publications .links a.btn { margin-top: 3px; }
  @media (max-width: 680px) {
    body:has(.publications-compact) > .container[role="main"] { padding: 24px 20px 22px; }
    body:has(.publications-compact) .post-title { font-size: clamp(2.12rem,9.4vw,2.65rem); }
    body:has(.publications-compact) #work-in-progress-title { font-size: 1.46rem; }
    body:has(.publications-compact) .compact-projects article { padding: 12px 13px; }
  }
</style>

<div class="page-intro publications-compact">
  <p class="eyebrow">Writing &amp; evidence</p>
  <p class="page-intro__lede">
    Academic articles, working papers, book chapters, and research reports. Work intended for
    public and policy audiences is collected separately under
    <a href="{{ '/policy/' | relative_url }}">Policy &amp; Public Work</a>.
  </p>
</div>

<section class="research-section" aria-labelledby="work-in-progress-title">
  <h2 id="work-in-progress-title">Work in progress</h2>
  <div class="compact-projects">
    <article>
      <h3>Zavala, Jorge (2026). Political Economy of Collective Reparations in Peru</h3>
      <p>
        An ongoing study of electoral competition, intergovernmental political alignment,
        and the allocation and implementation of collective reparations in Peru, supported
        by the reconstruction of historical administrative, financial, and municipal electoral records.
      </p>
      <p class="project-facts">Work in progress · Potential dissertation book chapter</p>
      <a class="text-link" href="{{ '/research/#political-economy-reparations' | relative_url }}">Project overview <span aria-hidden="true">→</span></a>
    </article>
    <article>
      <h3>Evaluating Coercive Governments Abroad: Threat, Performance, and Electoral Democracy</h3>
      <p class="work-card__subtitle">Working title · With Daniel Kuhlen and Giovanna Lapresa</p>
      <p>
        A German survey experiment on how threat descriptions, performance information,
        and electoral institutions shape preferences for foreign police-learning partners.
      </p>
      <p class="project-facts">Work in progress</p>
      <a class="text-link" href="{{ '/research/#coercive-governments' | relative_url }}">Project overview <span aria-hidden="true">→</span></a>
    </article>
  </div>
</section>

{% include bib_search.liquid %}

<div class="publications">
{% bibliography %}
</div>

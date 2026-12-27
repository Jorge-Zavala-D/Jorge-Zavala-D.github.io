---
layout: default
title: home
permalink: /
seo_title: Jorge E. Zavala | Political Economy & Development
description: Jorge E. Zavala is a doctoral researcher at Humboldt-Universität zu Berlin and a WZB Berlin Social Science Center research fellow studying conflict, transitional justice, and development.
---

{% assign cv = site.data.cv.cv %}

<style>
  body > .container[role="main"]:has(> .hybrid-home) {
    max-width: none;
    margin-top: 0 !important;
    padding-inline: 0;
  }
  .hybrid-home {
    max-width: 984px;
    margin: 0 auto;
    padding: 41px 28px 35px;
    font: 1.06rem/1.6 var(--jz-sans);
    color: var(--jz-ink);
  }
  .hybrid-home h1, .hybrid-home h2, .hybrid-home h3 { color: var(--jz-ink); }
  .hybrid-home h1 { margin: 0; font-size: clamp(2.45rem, 4.3vw, 3.4rem); line-height: 1.1; }
  .hybrid-home h2 { margin: 0 0 8px; font-size: 1.65rem; line-height: 1.23; }
  .hybrid-home h3 { margin: 0 0 5px; font-size: 1.16rem; line-height: 1.25; }
  .hybrid-home p { margin: 0; }
  .hybrid-home a { text-decoration: underline; text-underline-offset: .2em; }
  .hybrid-home .hybrid-label {
    margin-bottom: 4px;
    color: var(--jz-rust-dark);
    font-size: .78rem;
    font-weight: 650;
    letter-spacing: .075em;
    text-transform: uppercase;
  }
  .hybrid-intro {
    display: grid;
    grid-template-columns: minmax(0,1fr) 176px;
    grid-template-areas: "name photo" "affiliation photo" "links photo" "bio photo";
    align-items: start;
    column-gap: 42px;
    row-gap: 10px;
    margin-bottom: 27px;
  }
  .hybrid-name { grid-area: name; }
  .hybrid-affiliation { grid-area: affiliation; color: var(--jz-ink-soft); }
  .hybrid-affiliation span { display: block; }
  .hybrid-bio { grid-area: bio; }
  .hybrid-bio p + p { margin-top: 9px; }
  .hybrid-photo { grid-area: photo; margin: 5px 0 0; border-left: 4px solid var(--jz-rust); padding-left: 6px; }
  .hybrid-home .hybrid-photo::before { content: none; }
  .hybrid-home .hybrid-photo img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 4.5;
    object-fit: cover;
    object-position: 57% 31%;
    filter: saturate(.83) contrast(.98);
  }
  .hybrid-links {
    grid-area: links;
    display: flex;
    gap: 4px 16px;
    flex-wrap: wrap;
    align-items: baseline;
    font-size: .95rem;
  }
  .hybrid-dissertation { border-top: 1px solid var(--jz-rule); padding-top: 19px; }
  .hybrid-dissertation .hybrid-subtitle { margin: -3px 0 9px; color: var(--jz-ink-soft); font-size: .98rem; }
  .hybrid-dissertation > p:not(.hybrid-label, .hybrid-subtitle) { max-width: 79ch; }
  .hybrid-themes {
    display: grid;
    grid-template-columns: repeat(3, minmax(0,1fr));
    gap: 8px;
    margin: 17px 0 24px;
  }
  .hybrid-theme { background: var(--jz-ink); padding: 16px 17px; }
  .hybrid-theme:nth-child(2) { background: var(--jz-moss); }
  .hybrid-theme:nth-child(3) { background: var(--jz-slate); }
  .hybrid-theme h3, .hybrid-theme p { color: var(--jz-white); }
  .hybrid-theme p { font-size: .94rem; line-height: 1.48; }
  .hybrid-lower {
    display: grid;
    grid-template-columns: minmax(0,1fr) minmax(225px, .49fr);
    gap: 27px;
    padding-top: 20px;
    border-top: 1px solid var(--jz-rule);
  }
  .hybrid-papers { list-style: none; padding: 0; margin: 3px 0 12px; }
  .hybrid-papers li { margin: 0 0 12px; }
  .hybrid-papers li:last-child { margin-bottom: 0; }
  .hybrid-papers li strong { display: block; font-weight: 650; line-height: 1.38; }
  .hybrid-home .work-list { border: 0; }
  .hybrid-home .work-card {
    display: block;
    padding: 0;
    border: 0;
    margin: 0 0 12px;
  }
  .hybrid-home .work-card h3,
  .hybrid-home .hybrid-developing article h3 {
    font-family: var(--jz-sans);
    font-size: 1rem;
    font-weight: 650;
    line-height: 1.4;
    margin: 0 0 3px;
  }
  .hybrid-home .work-card .work-card__meta {
    display: block;
    margin: 0 0 2px;
    color: var(--jz-ink-soft);
    font-size: .82rem;
    line-height: 1.35;
  }
  .hybrid-papers article > p,
  .hybrid-home .work-card > p:last-child { color: var(--jz-ink-soft); font-size: .96rem; }
  .hybrid-home .hybrid-developing article { margin-top: 10px; }
  .hybrid-papers li p { color: var(--jz-ink-soft); margin-top: 2px; font-size: .96rem; }
  .hybrid-developing { margin-top: 19px; padding-top: 14px; border-top: 1px solid var(--jz-rule); }
  .hybrid-appointments {
    align-self: start;
    padding: 17px 18px 18px;
    background: var(--jz-paper-deep);
    border-top: 3px solid var(--jz-moss);
    font-size: .95rem;
  }
  .hybrid-appointments h2 { font-size: 1.35rem; }
  .hybrid-appointments dl { margin: 11px 0 12px; padding: 0; }
  .hybrid-appointments dt { font-weight: 650; }
  .hybrid-appointments dd { margin: 0 0 9px; color: var(--jz-ink-soft); }
  .hybrid-appointments h3 { margin-top: 13px; }
  @media (max-width: 680px) {
    .hybrid-home { padding: 24px 20px 22px; }
    .hybrid-home h1 { font-size: clamp(2.12rem,9.4vw,2.65rem); }
    .hybrid-home h2 { font-size: 1.46rem; }
    .hybrid-intro {
      grid-template-columns: minmax(0,1fr) 102px;
      grid-template-areas: "name name" "affiliation photo" "links links" "bio bio";
      column-gap: 12px;
      margin-bottom: 19px;
    }
    .hybrid-photo { margin-top: 1px; padding-left: 4px; }
    .hybrid-dissertation { padding-top: 15px; }
    .hybrid-themes { grid-template-columns: 1fr; gap: 6px; margin: 14px 0 18px; }
    .hybrid-theme { padding: 11px 13px 12px; }
    .hybrid-theme h3 { margin-bottom: 4px; }
    .hybrid-lower { grid-template-columns: minmax(0,1fr); gap: 18px; padding-top: 15px; }
    .hybrid-appointments { padding: 14px 15px; }
  }
</style>
<main class="hybrid-home" id="main-content">
  <section class="hybrid-intro" aria-labelledby="hybrid-name">
    <h1 class="hybrid-name" id="hybrid-name">Jorge E. Zavala</h1>
    <p class="hybrid-affiliation">
      <span>Doctoral researcher in political science, Humboldt-Universität zu Berlin</span>
      <span>Research fellow, WZB Berlin Social Science Center</span>
    </p>
    <figure class="hybrid-photo hero__portrait">
      <picture>
        <source
          type="image/webp"
          srcset="{{ '/assets/img/jorge-zavala-profile-480.webp' | relative_url }} 480w, {{ '/assets/img/jorge-zavala-profile-800.webp' | relative_url }} 800w, {{ '/assets/img/jorge-zavala-profile-1400.webp' | relative_url }} 1400w"
          sizes="(max-width: 680px) 102px, 176px"
        >
      <img
        src="{{ '/assets/img/jorge-zavala-profile.jpg' | relative_url }}"
        alt="Portrait of Jorge E. Zavala"
        width="1071"
        height="1013"
        fetchpriority="high"
      >
      </picture>
    </figure>
    <nav class="hybrid-links" aria-label="Academic and contact links">
      <a href="{{ '/research/' | relative_url }}">Research</a>
      <a href="{{ '/cv/' | relative_url }}">CV</a>
      <a href="mailto:{{ cv.email }}">WZB email (primary)</a>
      <a href="mailto:{{ cv.doctoral_email }}">HU student email</a>
      <a href="https://www.wzb.eu/en/persons/jorge-zavala">WZB profile</a>
      <a href="https://www.linkedin.com/in/jorge-zavala-delgado/">LinkedIn</a>
    </nav>
    <div class="hybrid-bio">
      <p>I study political violence, transitional justice, and development, with a focus on Peru. At WZB, I work in the Institutions and Political Inequality research department, where I help design and analyze field experiments in Peru and Nigeria.</p>
      <p>I earned a BSc in Economics at Universidad del Pacífico in Lima and a Master of Public Policy with Honors at the University of Chicago. I also hold a graduate diploma in impact evaluation from Pontificia Universidad Católica de Chile.</p>
      <p>At the World Bank’s Development Impact Evaluation group (DIME), I worked on research about water service delivery and maintenance in Tanzania. At Fundación Capital, I served as Head of Data &amp; Research and designed field studies and impact evaluations on financial inclusion, migration, and economic opportunity in Latin America.</p>
    </div>
  </section>
  <section class="hybrid-dissertation" aria-labelledby="hybrid-dissertation">
    <p class="hybrid-label">Dissertation</p>
    <h2 id="hybrid-dissertation">Breaking Cycles of Violence</h2>
    <p class="hybrid-subtitle">Intergenerational Legacies of Conflict and Violence, and the Determinants of Effective Policy Pathways for Sustainable Peace and Development</p>
    <p>My dissertation asks how political violence continues to shape everyday life after a conflict ends, and what public policy can do about it. In Peru, I link historical records of wartime violence to survey data on victimization and socialization in households and schools. I use the victimization cutoff that prioritized communities for collective reparations to study migration and relations with the state, and a randomized field pilot in Ayacucho and San Martín to examine what people learn about transitional justice and how they view public institutions. Two developing projects extend that agenda by tracing how local politics shape the delivery of reparations and by building a historical record of social conflict and state responses.</p>
    <div class="hybrid-themes" aria-label="Dissertation research themes">
      <article class="hybrid-theme"><h3>Conflict legacies</h3><p>How exposure to wartime violence shapes victimization, coercive norms, and socialization across generations.</p></article>
      <article class="hybrid-theme"><h3>Transitional justice</h3><p>When reparations and information about transitional justice help people feel recognized and change how they view institutions.</p></article>
      <article class="hybrid-theme"><h3>Development &amp; the state</h3><p>How public programs affect mobility, livelihoods, and contact with the state in places marked by conflict.</p></article>
    </div>
  </section>
  <div class="hybrid-lower">
    <div>
      <section aria-labelledby="hybrid-work">
        <h2 id="hybrid-work">Dissertation papers</h2>
        <div class="work-list hybrid-papers">
          <article class="work-card work-card--featured">
            <p class="work-card__meta">Dissertation chapter · Quasi-experimental</p>
            <h3>Are Collective Reparations Transitional or Transformational?</h3>
            <p>With Matthew D. Bird and Ana María Dumez. Examines how collective reparations affect migration and relations with the state.</p>
          </article>
          <article class="work-card">
            <p class="work-card__meta">Dissertation chapter · Field experiment</p>
            <h3>Recognition-through-Information?</h3>
            <p>A randomized field pilot in Ayacucho and San Martín on what people learn about transitional justice and how they view public institutions.</p>
          </article>
          <article class="work-card">
            <p class="work-card__meta">Dissertation chapter · Observational</p>
            <h3>Historical Conflict Exposure and the Intergenerational Transmission of Violence</h3>
            <p>Links historical conflict exposure to survey evidence on violence and coercive norms in households and schools.</p>
          </article>
        </div>
        <a href="{{ '/research/' | relative_url }}">Read the full research descriptions</a>
      </section>

      <section class="hybrid-developing" id="potential-dissertation-chapters" aria-labelledby="potential-chapters-title">
        <h2 id="potential-chapters-title">Potential book chapters</h2>
        <p>These two projects in development are core parts of my PhD dissertation agenda.</p>
        <article>
          <h3>Zavala, Jorge (2026). Political Economy of Collective Reparations in Peru</h3>
          <p>Reconstructs the histories of reparations projects to study how elections and political alignment shape allocation and implementation.</p>
          <a href="{{ '/research/#political-economy-reparations' | relative_url }}" aria-label="Project overview: Political Economy of Collective Reparations in Peru">Project overview</a>
        </article>
        <article>
          <h3>Zavala, Jorge (2026). Social Conflict and State Response in Peru: A Relational Database</h3>
          <p>Builds a longitudinal database from Defensoría del Pueblo reports to track social conflicts, mediation, and state responses.</p>
          <a href="{{ '/research/#peru-social-conflict-database' | relative_url }}" aria-label="Project overview: Social Conflict and State Response in Peru">Project overview</a>
        </article>
      </section>

      <section class="hybrid-developing" aria-labelledby="hybrid-collaboration">
        <h2 id="hybrid-collaboration">Other current research</h2>
        <article>
          <p class="hybrid-label">Work in progress</p>
          <h3>Evaluating Coercive Governments Abroad: Threat, Performance, and Electoral Democracy</h3>
          <p>Working title · With Daniel Kuhlen and Giovanna Lapresa. A German survey experiment on how threat, performance, and electoral institutions shape preferences for foreign police-learning partners.</p>
        </article>
      </section>
    </div>

    <aside class="hybrid-appointments appointments" aria-labelledby="hybrid-appointments">
      <h2 id="hybrid-appointments">Current appointments</h2>
      <dl>
        <dt>Doctoral Researcher</dt><dd>Humboldt-Universität zu Berlin</dd>
        <dt>Research Fellow</dt><dd>WZB Berlin Social Science Center</dd>
        <dt>Graduate Teaching Assistant</dt><dd>Hertie School, Statistics I &amp; II (Statistics II also Spring 2027)</dd>
      </dl>
      <h3>Recent teaching</h3>
      <p>University of Chicago, Harris School of Public Policy, Custom Programs, October–November 2026.</p>
      <h3>Public scholarship</h3>
      <p><a href="{{ '/policy/' | relative_url }}">Applied &amp; Public Work</a> on financial inclusion, migration, and development.</p>
    </aside>

  </div>
</main>

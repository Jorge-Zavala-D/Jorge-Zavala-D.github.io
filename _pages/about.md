---
layout: default
title: home
permalink: /
seo_title: Jorge E. Zavala | Political Economy & Development
description: Jorge E. Zavala is a doctoral researcher at Humboldt-Universität zu Berlin and a WZB Berlin Social Science Center research fellow studying conflict, transitional justice, and development.
---

{% assign cv = site.data.cv.cv %}

<main class="home-shell">
  <section class="hero">
    <div class="hero__copy">
      <p class="eyebrow">Political economy · conflict · development</p>
      <h1>Jorge E. Zavala</h1>
      <p class="hero__lede">
        I study how violence endures across generations—and when public policy can credibly
        interrupt those cycles.
      </p>
      <p class="hero__body">
        I am a doctoral researcher in Political Science at Humboldt-Universität zu Berlin and a
        research fellow at the WZB Berlin Social Science Center. My work combines field
        experiments, quasi-experimental designs, and administrative and survey data to study
        conflict legacies, transitional justice, state–society relations, and development in
        Latin America and beyond.
      </p>
      <div class="button-row">
        <a class="button button--primary" href="{{ '/research/' | relative_url }}">Explore my research</a>
        <a class="button button--ghost" href="{{ '/cv/' | relative_url }}">View CV</a>
      </div>
      <div class="hero__links" aria-label="Professional links">
        <a href="mailto:{{ cv.email }}">WZB email (primary)</a>
        <a href="mailto:{{ cv.doctoral_email }}">HU student email</a>
        <a href="https://www.wzb.eu/en/persons/jorge-zavala">WZB profile</a>
        <a href="https://www.linkedin.com/in/jorge-zavala-delgado/">LinkedIn</a>
        <a href="https://github.com/Jorge-Zavala-D">GitHub</a>
      </div>
    </div>
    <figure class="hero__portrait">
      <picture>
        <source
          type="image/webp"
          srcset="{{ '/assets/img/jorge-zavala-profile-480.webp' | relative_url }} 480w, {{ '/assets/img/jorge-zavala-profile-800.webp' | relative_url }} 800w, {{ '/assets/img/jorge-zavala-profile-1400.webp' | relative_url }} 1400w"
          sizes="(max-width: 760px) 100vw, 420px"
        >
      <img
        src="{{ '/assets/img/jorge-zavala-profile.jpg' | relative_url }}"
        alt="Portrait of Jorge E. Zavala"
        width="1071"
        height="1013"
        fetchpriority="high"
      >
      </picture>
      <figcaption>Berlin · Lima · fieldwork across the Global South</figcaption>
    </figure>
  </section>

  <section class="home-section home-section--intro">
    <div>
      <p class="section-kicker">Research agenda</p>
      <h2>Breaking cycles of violence</h2>
    </div>
    <div class="measure">
      <p>
        My dissertation asks how political violence travels from institutions and communities
        into households, beliefs, and life trajectories—and how material and informational forms
        of transitional justice can change those pathways.
      </p>
      <p>
        The agenda connects political economy, development economics, and comparative politics.
        It is organized around post-conflict Peru and speaks to wider questions about recognition,
        legitimacy, migration, and the reach of the state.
      </p>
    </div>
  </section>

  <section class="pillar-grid" aria-label="Research themes">
    <article class="pillar">
      <span class="pillar__number">01</span>
      <h3>Conflict legacies</h3>
      <p>How historical violence shapes present-day victimization, coercive norms, and intergenerational socialization.</p>
    </article>
    <article class="pillar">
      <span class="pillar__number">02</span>
      <h3>Transitional justice</h3>
      <p>When reparations and public information generate recognition, institutional legitimacy, and durable repair.</p>
    </article>
    <article class="pillar">
      <span class="pillar__number">03</span>
      <h3>Development &amp; the state</h3>
      <p>How policy changes access, mobility, livelihoods, and citizen–state relations in places marked by conflict.</p>
    </article>
  </section>

  <section class="home-section home-section--stacked">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Selected work</p>
        <h2>Research in progress</h2>
      </div>
      <a class="text-link" href="{{ '/research/' | relative_url }}">All research <span aria-hidden="true">→</span></a>
    </div>

    <div class="work-list">
      <article class="work-card work-card--featured">
        <div class="work-card__meta">
          <span>Dissertation chapter</span>
          <span>Quasi-experimental</span>
        </div>
        <h3>Are Collective Reparations Transitional or Transformational?</h3>
        <p class="work-card__subtitle">Migration and Policy Feedback in Post-Conflict Peru</p>
        <p>
          With Matthew Bird and Ana María Dumez. A fuzzy regression discontinuity design evaluates
          whether collective reparations repair state–society relations while transforming
          community trajectories through migration and expanded state access.
        </p>
      </article>

      <article class="work-card">
        <div class="work-card__meta">
          <span>Dissertation chapter</span>
          <span>Field experiment</span>
        </div>
        <h3>Recognition-through-Information?</h3>
        <p class="work-card__subtitle">Transitional Justice Knowledge, Legitimacy, and Rule-of-Law Orientations in Post-Conflict Peru</p>
        <p>
          Evidence from a cluster-randomized saturation pilot in conflict-affected communities
          in Ayacucho and San Martín.
        </p>
      </article>

      <article class="work-card">
        <div class="work-card__meta">
          <span>Dissertation chapter</span>
          <span>Observational</span>
        </div>
        <h3>Historical Conflict Exposure and the Intergenerational Transmission of Violence</h3>
        <p class="work-card__subtitle">Evidence from ENARES 2024 and Peru's Internal Armed Conflict</p>
        <p>
          Connecting historical conflict exposure to contemporary victimization, tolerance of
          violence, and violent socialization within households and schools.
        </p>
      </article>
      <article class="work-card">
        <div class="work-card__meta">
          <span>Work in progress</span>
          <span>Survey experiment</span>
        </div>
        <h3>Evaluating Coercive Governments Abroad: Threat, Performance, and Electoral Democracy</h3>
        <p class="work-card__subtitle">Working title · With Daniel Kuhlen and Giovanna Lapresa</p>
        <p>
          A German survey experiment on how threat descriptions, performance information,
          and electoral institutions shape preferences for foreign police-learning partners.
        </p>
      </article>
    </div>

  </section>

  <section class="home-section home-section--stacked" id="potential-dissertation-chapters" aria-labelledby="potential-chapters-title">
    <div class="section-heading">
      <div>
        <p class="section-kicker">Developing dissertation agenda</p>
        <h2 id="potential-chapters-title">Potential book chapters</h2>
      </div>
    </div>
    <p>These projects are core parts of my PhD dissertation agenda and are being developed as potential book chapters.</p>
    <div class="compact-projects">
      <article>
        <p class="work-card__meta"><span>Political economy</span><span>Work in progress</span></p>
        <h3>Zavala, Jorge (2026). Political Economy of Collective Reparations in Peru</h3>
        <p>Studying electoral competition, political alignment, and the allocation and implementation of collective reparations in Peru through historical administrative, financial, and municipal electoral records.</p>
        <a class="text-link" href="{{ '/research/#political-economy-reparations' | relative_url }}">Project overview <span aria-hidden="true">→</span></a>
      </article>
      <article>
        <p class="work-card__meta"><span>Database in development</span><span>2026–present</span></p>
        <h3>Zavala, Jorge (2026). Social Conflict and State Response in Peru: A Relational Database</h3>
        <p>Developing a longitudinal relational database from Peru's Defensoría del Pueblo reports to study social-conflict trajectories, mediation, and state–society relations. Construction and validation are ongoing.</p>
        <a class="text-link" href="{{ '/research/#peru-social-conflict-database' | relative_url }}">Project overview <span aria-hidden="true">→</span></a>
      </article>
    </div>
  </section>

  <section class="home-section home-section--split">
    <div>
      <p class="section-kicker">Now</p>
      <h2>Current appointments</h2>
      <ul class="clean-list appointments">
        <li><strong>Doctoral Researcher</strong><span>Humboldt-Universität zu Berlin</span></li>
        <li><strong>Research Fellow</strong><span>WZB Berlin Social Science Center</span></li>
        <li><strong>Teaching Assistant</strong><span>Hertie School · Statistics I &amp; II</span></li>
        <li>
          <strong>Teaching Assistant · Oct–Nov 2026</strong>
          <span>University of Chicago, Harris School of Public Policy · Custom Programs (remote)</span>
        </li>
      </ul>
    </div>
    <aside class="field-note">
      <p class="section-kicker">Public scholarship</p>
      <h2>From evidence to public debate</h2>
      <p>
        Alongside academic research, I write and speak about financial inclusion, development,
        migration, productive policy, and the practical design of evidence-informed programs.
      </p>
      <a class="text-link" href="{{ '/policy/' | relative_url }}">Applied &amp; public work <span aria-hidden="true">→</span></a>
    </aside>
  </section>
</main>

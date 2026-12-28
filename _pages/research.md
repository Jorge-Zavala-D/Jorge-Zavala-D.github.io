---
layout: page
permalink: /research/
title: Research
description: Research on conflict legacies, transitional justice, political economy, and development.
nav: true
nav_order: 1
---

<style>
  @layer components {
    body > .container[role="main"]:has(.research-compact) { margin-top: 0 !important; }
  }
  body > .container[role="main"]:has(.research-compact) {
    max-width: 984px;
    padding: 38px 28px 38px;
    margin-inline: auto;
  }
  .post:has(.research-compact) {
    color: var(--jz-ink);
    font: 1.06rem/1.6 var(--jz-sans);
    padding: 0;
  }
  .post:has(.research-compact) .post-header { margin: 0 0 13px; padding: 0; }
  .post:has(.research-compact) .post-header .post-description { display: none; }
  .post:has(.research-compact) .post-title { margin: 0; font-size: clamp(2.45rem,4.3vw,3.4rem); line-height: 1.1; }
  .research-compact h2 { margin: 0 0 7px; font-size: 1.65rem; line-height: 1.23; }
  .research-compact h3 { margin: 0 0 5px; line-height: 1.25; max-width: none; }
  .research-compact :is(p:not(.eyebrow,.section-kicker,.dissertation-panel__subtitle,.quiet,.work-card__meta,.work-card__subtitle,.byline,.project-facts)) {
    text-align: justify;
    -webkit-hyphens: auto;
    hyphens: auto;
  }
  .research-compact p { margin: 0; }
  .research-compact .eyebrow,
  .research-compact .section-kicker {
    margin: 0 0 4px;
    color: var(--jz-rust-dark);
    font-family: var(--jz-sans);
    font-size: .79rem;
    font-weight: 670;
    letter-spacing: .074em;
    line-height: 1.45;
  }
  .research-compact .page-intro { border: 0; margin: 0 0 19px; padding: 0; max-width: 78ch; }
  .research-compact .page-intro p.page-intro__lede {
    color: var(--jz-ink);
    font: inherit;
    max-width: none;
    margin-top: 4px;
  }
  .research-compact .dissertation-panel {
    background: var(--jz-paper-deep);
    border-top: 3px solid var(--jz-moss);
    color: var(--jz-ink);
    margin: 0 0 23px;
    padding: 15px 18px 16px;
  }
  .research-compact .dissertation-panel :is(h2,p) { color: var(--jz-ink); }
  .research-compact .dissertation-panel p.dissertation-panel__subtitle {
    max-width: none;
    color: var(--jz-ink-soft);
    font: .96rem/1.48 var(--jz-sans);
    margin: -1px 0 8px;
  }
  .research-compact .dissertation-panel p.quiet { color: var(--jz-ink-soft); font-size: .9rem; margin-top: 7px; }
  .research-compact .research-section { margin: 0 0 23px; padding: 0; border: 0; }
  .research-compact .section-heading { margin: 0 0 8px; }
  .research-compact .section-heading h2 { margin: 0; }
  .research-compact .research-paper {
    --paper-accent: var(--jz-moss);
    display: grid;
    grid-template-columns: 31px minmax(0,1fr);
    gap: 10px;
    padding: 14px 0 15px;
    margin: 0;
  }
  .research-compact .research-paper:nth-of-type(2) { --paper-accent: var(--jz-rust-dark); }
  .research-compact .research-paper:nth-of-type(3) { --paper-accent: var(--jz-slate); }
  .research-compact .research-paper__index {
    border-left: 3px solid var(--paper-accent);
    align-self: start;
    padding-left: 7px;
    color: var(--paper-accent);
    font: 650 .91rem/1.39 var(--jz-serif);
  }
  .research-compact .research-paper h3 { font-size: clamp(1.25rem,2.2vw,1.7rem); }
  .research-compact .work-card__meta {
    display: flex;
    flex-wrap: wrap;
    gap: 0 6px;
    color: var(--jz-ink-soft);
    font: 650 .77rem/1.46 var(--jz-sans);
    letter-spacing: .035em;
    margin: 0 0 4px;
  }
  .research-compact .work-card__meta span { padding: 0; border: 0; background: none; color: inherit; }
  .research-compact .work-card__meta span + span::before { content: "·"; margin-right: 6px; }
  .research-compact :is(.work-card__subtitle,.byline) {
    color: var(--jz-ink-soft);
    font: .96rem/1.47 var(--jz-sans);
    margin-bottom: 5px;
  }
  .research-compact .byline { font-weight: 600; }
  .research-compact .research-paper > div:last-child > p:not(.work-card__subtitle,.byline) { max-width: none; }
  .research-compact .method-line {
    display: flex;
    flex-wrap: wrap;
    gap: 4px 17px;
    margin: 9px 0 0;
  }
  .research-compact .method-line div { display: flex; flex-wrap: wrap; gap: 2px 5px; border: 0; padding: 0; }
  .research-compact .method-line dt,
  .research-compact .method-line dd { font-size: .84rem; letter-spacing: normal; text-transform: none; margin: 0; }
  .research-compact .method-line dt::after { content: ":"; }
  .research-compact .chapter-note { max-width: 78ch; padding: 3px 0 8px; color: var(--jz-ink-soft); }
  .research-compact .compact-projects { display: block; }
  .research-compact .compact-projects article {
    margin: 0;
    padding: 12px 0 13px;
    border: 0;
    border-top: 1px solid var(--jz-rule);
    background: transparent;
    scroll-margin-top: 70px;
  }
  .research-compact .compact-projects h3 { font: 670 1.08rem/1.35 var(--jz-sans); }
  .research-compact .compact-projects .project-facts { color: var(--jz-ink-soft); font-size: .87rem; margin-top: 6px; }
  .research-compact .compact-projects a,
  .research-compact .research-footer-note a { text-decoration: underline; text-underline-offset: .2em; }
  .research-compact .research-footer-note {
    display: block;
    padding: 13px 0 0;
    margin: 0;
    border: 0;
    border-top: 1px solid var(--jz-rule);
  }
  .research-compact .research-footer-note p + a { display: inline-block; margin-top: 5px; }
  .research-compact .research-footer-note a { padding: 0; border: 0; background: none; color: var(--jz-rust-dark); font: inherit; }
  .research-compact section[id] { scroll-margin-top: 76px; }
  @media (max-width: 680px) {
    body > .container[role="main"]:has(.research-compact) { padding: 24px 20px 23px; }
    .post:has(.research-compact) .post-title { font-size: clamp(2.12rem,9.4vw,2.65rem); }
    .research-compact h2 { font-size: 1.46rem; }
    .research-compact .dissertation-panel { padding: 12px 13px 13px; margin-bottom: 19px; }
    .research-compact .research-paper { grid-template-columns: 1fr; gap: 4px; padding-top: 11px; }
    .research-compact .research-paper__index { padding-left: 6px; }
    .research-compact .method-line { display: grid; gap: 1px; }
    .research-compact .research-section { margin-bottom: 19px; }
  }
  .research-compact .page-intro p.page-intro__lede + p,
  .research-compact .dissertation-panel .dissertation-prose + .dissertation-prose { margin-top: 8px; }
</style>
<div class="research-compact">
<div class="page-intro page-intro--research">
  <p class="eyebrow">Political economy · conflict · development</p>
  <p class="page-intro__lede">
    I study how political violence and inequality shape people’s lives, what they expect from public institutions, and whose needs those institutions serve.
    My doctoral research focuses on Peru, where I study the long-term consequences of armed conflict and how communities experience policies intended to address past harm.
    Beyond Peru, my collaborative work examines psychosocial recovery in conflict-affected Nigerian communities and how people in Germany weigh security performance and democratic institutions when choosing foreign policing partners.
  </p>
  <p class="page-intro__lede">
    My applied development research asks what helps people use financial and labor-market services, including digital finance for migrant women in Colombia and support for informal workers in Mozambique.
    Across these projects, I combine field experiments and quasi-experimental designs with surveys, administrative records, and qualitative evidence to study how policies are implemented and whom they reach.
  </p>
</div>

<section class="dissertation-panel" aria-labelledby="dissertation-title">
  <p class="section-kicker">Dissertation</p>
  <h2 id="dissertation-title">Breaking Cycles of Violence</h2>
  <p class="dissertation-panel__subtitle">
    Intergenerational Legacies of Conflict and Violence, and the Determinants of Effective
    Policy Pathways for Sustainable Peace and Development
  </p>
  <p class="dissertation-prose">
    My dissertation asks how wartime violence continues to shape life in Peru, and when a public response is understood as redress.
    The first paper examines whether places with greater wartime exposure show different patterns of victimization and tolerance of coercion in households and schools today, without treating those associations as proof of transmission.
    The second uses the cutoff that prioritized communities for collective reparations to study how the program affected migration and relations with the state.
  </p>
  <p class="dissertation-prose">
    A randomized information pilot in Ayacucho and San Martín examines a different question: whether learning about transitional justice changes what people know and how they view public institutions.
    Together, the papers distinguish the legacies of violence, the effects of allocating material support, and the role of information in whether people feel recognized.
  </p>
  <p class="quiet">
    Supervisors: Macartan Humphreys, Anselm Hager, and Alexandra Scacco.
  </p>
</section>

<section class="research-section" id="dissertation-papers" aria-labelledby="dissertation-papers-title">
  <div class="section-heading">
    <div>
      <h2 id="dissertation-papers-title">Dissertation papers</h2>
    </div>
  </div>

  <article class="research-paper">
    <div class="research-paper__index" aria-hidden="true">I</div>
    <div>
      <div class="work-card__meta"><span>Conflict legacies</span><span>ENARES 2024</span></div>
      <h3>Historical Conflict Exposure and the Intergenerational Transmission of Violence</h3>
      <p class="work-card__subtitle">Evidence from ENARES 2024 and Peru's Internal Armed Conflict</p>
      <p>
        Did Peru's internal armed conflict leave traces in present-day victimization, tolerance
        of coercion, and violent socialization? The paper links historical conflict-intensity
        measures with nationally relevant survey data on violence against women, children, and
        adolescents. Its contribution is to connect long-run conflict research with the household
        and school environments through which violence may be reproduced—or rejected—across
        generations.
      </p>
      <dl class="method-line">
        <div><dt>Design</dt><dd>Historical exposure and survey-data analysis</dd></div>
        <div><dt>Setting</dt><dd>Peru</dd></div>
        <div><dt>Status</dt><dd>Research design and data construction</dd></div>
      </dl>
    </div>
  </article>

  <article class="research-paper">
    <div class="research-paper__index" aria-hidden="true">II</div>
    <div>
      <div class="work-card__meta"><span>Reparations</span><span>Fuzzy RD</span></div>
      <h3>Are Collective Reparations Transitional or Transformational?</h3>
      <p class="work-card__subtitle">Migration and Policy Feedback in Post-Conflict Peru</p>
      <p class="byline">With Matthew Bird and Ana María Dumez</p>
      <p>
        Peru's Collective Reparations Program was designed to recognize collective harm and
        support local recovery. Because reparations often arrive as infrastructure or livelihood
        projects, however, they can also expand state presence, market access, and information
        flows. Using the victimization-index cutoff that prioritized communities, the paper
        estimates whether reparations strengthened state–society relations while also reshaping
        community trajectories through out-migration.
      </p>
      <dl class="method-line">
        <div><dt>Design</dt><dd>Fuzzy regression discontinuity</dd></div>
        <div><dt>Setting</dt><dd>Post-conflict Peru</dd></div>
        <div><dt>Status</dt><dd>Unpublished research paper</dd></div>
      </dl>
    </div>
  </article>

  <article class="research-paper">
    <div class="research-paper__index" aria-hidden="true">III</div>
    <div>
      <div class="work-card__meta"><span>Recognition</span><span>Cluster RCT</span></div>
      <h3>Recognition-through-Information?</h3>
      <p class="work-card__subtitle">
        Transitional Justice Knowledge, Legitimacy, and Rule-of-Law Orientations in Post-Conflict Peru
      </p>
      <p>
        Can politically neutral information about transitional justice increase knowledge,
        perceived recognition, institutional legitimacy, rule-of-law orientations, and civic
        efficacy? A cluster-randomized saturation pilot in rural Ayacucho and San Martín evaluates
        direct and spillover effects while examining credibility, baseline knowledge, local
        victimization histories, and social diffusion.
      </p>
      <dl class="method-line">
        <div><dt>Design</dt><dd>Cluster-randomized saturation pilot</dd></div>
        <div><dt>Setting</dt><dd>Ayacucho and San Martín, Peru</dd></div>
        <div><dt>Status</dt><dd>Pilot implemented; manuscript in progress</dd></div>
      </dl>
    </div>
  </article>
</section>

<section class="research-section" id="potential-book-chapters" aria-labelledby="potential-book-chapters-title">
  <div class="section-heading">
    <div>
      <p class="section-kicker">Developing dissertation agenda</p>
      <h2 id="potential-book-chapters-title">Potential book chapters</h2>
    </div>
  </div>

  <p class="chapter-note">
    Two projects on the political economy of reparations and social-conflict
    data infrastructure are also core parts of my developing PhD dissertation agenda and
    potential book chapters.
  </p>
  <div class="compact-projects">
    <article id="political-economy-reparations">
      <p class="work-card__meta"><span>Political economy</span><span>Collective reparations</span><span>Municipal elections</span></p>
      <h3>Zavala, Jorge (2026). Political Economy of Collective Reparations in Peru</h3>
      <p class="work-card__subtitle">Electoral competition, political alignment, and the allocation of post-conflict reparations</p>
      <p>
        This project studies whether and how electoral competition and relations between local
        and national governments shape the allocation and implementation of collective reparations
        in post-conflict Peru. It reconstructs the administrative and financial histories of Peru's
        Collective Reparations Program and links them to municipal electoral records and historical
        geography. The data construction distinguishes legal authorizations, budget appropriations,
        reported transfers, expenditure, and project implementation. The project examines which
        communities are selected for reparations, when interventions advance, and how implementation
        unfolds. It also develops historical data infrastructure for further research on transitional
        justice, distributive politics, and state capacity.
      </p>
      <p class="project-facts">Work in progress · Potential dissertation book chapter · Historical data construction and research-design development</p>
    </article>

    <article id="peru-social-conflict-database">
      <p class="work-card__meta"><span>Contentious politics</span><span>State–society relations</span><span>Research data infrastructure</span></p>
      <h3>Zavala, Jorge (2026). Social Conflict and State Response in Peru: A Relational Database</h3>
      <p class="work-card__subtitle">Database in development · 2026–present</p>
      <p>
        I am developing a longitudinal relational database of social conflicts documented in the
        monthly reports of Peru's Defensoría del Pueblo (Ombudsman's Office). The project is designed
        to connect reported conflict cases over time with information on actors, demands, protest
        and violence, dialogue and mediation, agreements, and state responses. Its construction
        emphasizes documentary provenance, original source wording, and explicit treatment of
        uncertainty. The database is intended to support research on contentious politics, conflict
        trajectories, and state–society relations in Peru. Data construction and validation are
        ongoing; a first public release is planned.
      </p>
      <p class="project-facts">Potential dissertation book chapter</p>
      <a class="text-link" href="https://github.com/Jorge-Zavala-D/peru-conflict-data">Development repository <span aria-hidden="true">→</span></a>
    </article>

  </div>
</section>

<section class="research-section" id="other-projects" aria-labelledby="other-projects-title">
  <div class="section-heading">
    <div>
      <p class="section-kicker">Collaborative work</p>
      <h2 id="other-projects-title">Other projects</h2>
    </div>
  </div>

  <div class="compact-projects">
    <article id="coercive-governments">
      <p class="work-card__meta"><span>Political behavior</span><span>Germany</span></p>
      <h3>Evaluating Coercive Governments Abroad: Threat, Performance, and Electoral Democracy</h3>
      <p class="work-card__subtitle">Working title · With Daniel Kuhlen and Giovanna Lapresa</p>
      <p>
        This project studies how people in Germany evaluate coercive governments abroad.
        A paired-profile survey experiment varies threat descriptions, security-performance
        information, and electoral institutions to examine the choice of a foreign
        police-learning partner. The analysis distinguishes relative partner preferences
        from approval of coercion and tests a pre-analysis-plan account of threat and
        perceived effectiveness.
      </p>
      <p class="project-facts">Paired-profile survey experiment · Work in progress</p>
    </article>
    <article>
      <p class="work-card__meta"><span>Mental health &amp; peacebuilding</span><span>Nigeria</span></p>
      <h3>Evaluating CBT Group Interventions in Conflict-Affected Nigerian Communities</h3>
      <p>
        With Nora Chirikure, Macartan Humphreys, Madalena Kresimon, and Alexandra Scacco.
        A two-wave randomized evaluation across 24 communities in Kaduna, Plateau, and Taraba
        studies whether group-based cognitive behavioral therapy improves psychological recovery,
        daily functioning, social connection, and verified community participation.
      </p>
      <p class="project-facts">1,152 priority participants · matched-block randomization · WZB / GIZ / IOM</p>
    </article>
    <article>
      <p class="work-card__meta"><span>Digital public infrastructure</span><span>Colombia</span></p>
      <h3>Digital Bridges for Financial Inclusion</h3>
      <p>
        With Angélica Cardozo. A mixed-methods study of how Venezuelan migrant women navigate
        identity, payments, remittances, fraud, and recourse in Colombia's evolving digital public
        infrastructure. Survey evidence, latent class analysis, interviews, focus groups, and a
        regional benchmark identify four distinct user profiles and the institutional constraints
        that keep digital inclusion partial.
      </p>
      <p class="project-facts">Mixed methods · latent class analysis · supported by the Center for Financial Inclusion</p>
    </article>
    <article>
      <p class="work-card__meta"><span>AI &amp; informal labor</span><span>Mozambique</span></p>
      <h3>Coaching the Match</h3>
      <p>
        With Carla Srebot. A three-arm randomized controlled trial with Biscate tests whether
        ComHector—a WhatsApp-delivered capability-building program—and an AI-augmented version
        improve job volume, completion, earnings proxies, professionalization, and worker
        resilience among informal service providers.
      </p>
      <p class="project-facts">Planned N = 1,200 · content-only and AI-tool arms · gender heterogeneity pre-specified</p>
    </article>
    <article>
      <p class="work-card__meta"><span>Firm dynamics</span><span>Germany</span></p>
      <h3>Reallocation, Firm Dynamics, and the Advanced-Economy Trap</h3>
      <p>Evidence from German establishment data. With Johar Arrieta.</p>
    </article>
  </div>
</section>

<section class="research-footer-note">
  <p class="section-kicker">Methods &amp; collaboration</p>
  <p>
    My work draws on randomized evaluations, regression discontinuity, causal machine learning,
    administrative records, geospatial analysis, and original surveys. I am especially interested
    in collaborations that bridge rigorous identification with policy design and field
    implementation.
  </p>
  <a class="button button--ghost" href="mailto:jorge.zavala@wzb.eu">Start a conversation</a>
</section>
</div>

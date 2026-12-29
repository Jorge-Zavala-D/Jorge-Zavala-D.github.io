---
layout: page
permalink: /teaching/
title: Teaching
description: Teaching in causal inference, economics, statistics, machine learning, and program evaluation.
nav: true
nav_order: 4
---

<style>
  @layer components {
    body:has(.teaching-compact) > .container[role="main"] { margin-top: 0 !important; }
  }
  body:has(.teaching-compact) > .container[role="main"] { max-width: 984px; margin-inline: auto; padding: 38px 28px 36px; }
  body:has(.teaching-compact) .post { padding: 0; font: 1.02rem/1.55 var(--jz-sans); }
  body:has(.teaching-compact) .post-header { margin-bottom: 14px; padding-bottom: 9px; }
  body:has(.teaching-compact) .post-title { margin: 0; font-size: clamp(2.45rem,4.3vw,3.4rem); line-height: 1.1; }
  body:has(.teaching-compact) .post-header .post-description { margin: 5px 0 0; font-size: .96rem; line-height: 1.5; }
  body:has(.teaching-compact) .page-intro { margin-bottom: 17px; padding-bottom: 12px; }

  body:has(.teaching-compact) .page-intro p.page-intro__lede { max-width: 78ch; margin: 0; font: 1.06rem/1.55 var(--jz-sans); }
  body:has(.teaching-compact) :is(.page-intro__lede, .teaching-feature > p, .course-groups article > p:not(.quiet), .workshop-list p) {
    text-align: justify;
    -webkit-hyphens: auto;
    hyphens: auto;
  }
  body:has(.teaching-compact) .section-kicker { margin: 0 0 5px; font-size: .875rem; line-height: 1.35; }
  body:has(.teaching-compact) .teaching-feature {
    gap: 8px 20px;
    margin-bottom: 15px;
    padding: 16px 19px 17px;
  }
  body:has(.teaching-compact) .teaching-feature h2 { margin: 0 0 5px; font-size: clamp(1.35rem,2.4vw,1.85rem); line-height: 1.22; }
  body:has(.teaching-compact) .teaching-feature__place { margin: 0; font-size: .95rem; line-height: 1.4; }
  body:has(.teaching-compact) .teaching-feature > p { margin: 0; }
  body:has(.teaching-compact) .teaching-section { padding: 23px 0 15px; }
  body:has(.teaching-compact) .teaching-section h2 { margin: 0 0 11px; font-size: 1.65rem; line-height: 1.22; }
  body:has(.teaching-compact) .course-groups { gap: 9px; }
  body:has(.teaching-compact) .course-groups article { padding: 13px 15px 14px; min-width: 0; }
  body:has(.teaching-compact) .course-groups__heading { flex-wrap: wrap; gap: 3px 12px; }
  body:has(.teaching-compact) .course-groups__heading h3,
  body:has(.teaching-compact) .workshop-list h3 { margin: 0; font-size: 1.2rem; line-height: 1.25; }
  body:has(.teaching-compact) .course-groups__heading span { font-size: .92rem; }
  body:has(.teaching-compact) .course-groups p { margin: 5px 0 0; }
  body:has(.teaching-compact) .course-groups p.quiet { font-size: .92rem; line-height: 1.42; }
  body:has(.teaching-compact) .course-list {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
    gap: 4px 16px;
    margin: 8px 0 0;
  }
  body:has(.teaching-compact) .course-list li { margin: 0; }
  body:has(.teaching-compact) .workshop-list article { gap: 4px 17px; padding: 9px 0 10px; }
  body:has(.teaching-compact) .workshop-list > article > span { font-size: 1rem; }
  body:has(.teaching-compact) .workshop-list p { margin: 3px 0 0; }



  @media (max-width: 680px) {
    body:has(.teaching-compact) > .container[role="main"] { padding: 24px 20px 24px; }
    body:has(.teaching-compact) .post-title { font-size: clamp(2.12rem,9.4vw,2.65rem); }
    body:has(.teaching-compact) .teaching-feature { gap: 8px; padding: 12px 13px 13px; }
    body:has(.teaching-compact) .teaching-section { padding: 18px 0 13px; }
    body:has(.teaching-compact) .teaching-section h2 { font-size: 1.46rem; }
    body:has(.teaching-compact) .course-groups article { padding: 12px 13px; }

  }
</style>

<div class="page-intro teaching-compact">
  <p class="page-intro__lede">
    I teach quantitative methods as a way of thinking: how to turn substantive questions into
    credible designs, make assumptions visible, and communicate evidence with precision.
  </p>
</div>

<section class="teaching-feature">
  <div>
    <p class="section-kicker">Current</p>
    <h2>Statistics I &amp; II</h2>
    <p class="teaching-feature__place">Hertie School · Teaching Assistant · 2026–present</p>
  </div>
  <p>
    <strong>GRAD-C6-2001: Statistics II: Statistical Modeling and Causal Inference</strong> (also Spring 2027) and
    <strong>GRAD-C5: Statistics I: Inference and Regression</strong>. Graduate instruction spanning
    statistical inference, regression, potential outcomes, experiments, matching,
    difference-in-differences, instrumental variables, and regression discontinuity.
  </p>
</section>

<section class="teaching-section">
  <p class="section-kicker">University teaching</p>
  <h2>Courses</h2>
  <div class="course-groups">
    <article id="uchicago-gdp7">
      <div class="course-groups__heading">
        <h3>University of Chicago · Harris School of Public Policy</h3>
        <span>October–November 2026</span>
      </div>
      <p class="quiet">Teaching Assistant (Custom Programs) · DSC GDP7 · Remote</p>
      <p>
        Teaching support for non-degree professional training for policy professionals in Saudi Arabia.
        Instructor for all three courses: <strong>Sheng-Hao Lo</strong>.
      </p>
      <ul class="course-list">
        <li>Advanced Policy Evaluation</li>
        <li>Policy Analysis</li>
        <li>Economic Modeling and Forecasting</li>
      </ul>
    </article>
    <article id="uchicago-gdp6">
      <div class="course-groups__heading">
        <h3>University of Chicago · Harris School of Public Policy</h3>
        <span>November 2025</span>
      </div>
      <p class="quiet">Teaching Assistant (Custom Programs) · DSC GDP6</p>
      <ul class="course-list">
        <li>Mastering Public Policy Practices</li>
      </ul>
    </article>
    <article>
      <div class="course-groups__heading">
        <h3>University of Chicago</h3>
        <span>2022–24</span>
      </div>
      <p class="quiet">Graduate Teaching Assistant, Harris School of Public Policy and Center for the Economics of Human Development</p>
      <ul class="course-list">
        <li>Program Evaluation</li>
        <li>Advanced Statistics II</li>
        <li>Data Analytics II</li>
        <li>Modern Survey Research</li>
        <li>Advanced Microeconomics for Public Policy</li>
        <li>Economics for Public Policy</li>
        <li>Math and Coding Camp</li>
      </ul>
    </article>
    <article>
      <div class="course-groups__heading">
        <h3>Universidad del Pacífico</h3>
        <span>2016–17</span>
      </div>
      <p class="quiet">Undergraduate Teaching Assistant</p>
      <ul class="course-list">
        <li>Econometrics I</li>
      </ul>
    </article>
  </div>
</section>

<section class="teaching-section">
  <p class="section-kicker">Professional instruction</p>
  <h2>Applied methods</h2>
  <div class="workshop-list">
    <article>
      <span>2024–25</span>
      <div>
        <h3>Impact Evaluation Diploma · ProImpacto</h3>
        <p>Randomized controlled trials, causal machine learning, impact evaluation, and causal mediation.</p>
      </div>
    </article>
    <article>
      <span>2024</span>
      <div>
        <h3>Data Science Diploma · Equilibrium Social Development Consulting</h3>
        <p>Unsupervised machine learning, clustering, dimensionality reduction, and applied interpretation.</p>
      </div>
    </article>
  </div>
</section>

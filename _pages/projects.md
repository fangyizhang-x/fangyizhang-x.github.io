---
layout: page
title: ERA Lab
permalink: /era_lab/
description: Research in the ERA Lab.
nav: true
nav_order: 3
# display_categories: [Robotics and AI, AI, Beyond]
display_categories: [Active Research Themes, Recent Projects, Earlier Projects]
horizontal: false
---

<div class="d-flex flex-column flex-md-row align-items-start align-items-md-center mb-4 pb-3" style="border-bottom: 1px solid var(--global-divider-color);">
  <div class="mr-md-4 mb-3 mb-md-0 flex-shrink-0" style="background-color: #ffffff; padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(0, 0, 0, 0.08);">
    <img src="/assets/img/era_lab_logo.png" alt="ERA Lab — Embodied Robotics &amp; AI Lab Logo" style="width: 175px; max-width: 100%; height: auto; display: block;">
  </div>
  <div>
    <h1 class="mb-2" style="font-size: 1.9rem;">ERA Lab – Embodied Robotics &amp; AI Lab</h1>
    <p class="mb-0">The <strong>Embodied Robotics &amp; AI Lab (ERA Lab)</strong> at <a href="https://www.curtin.edu.au/" target="_blank" rel="noopener">Curtin University</a>, led by <a href="https://staffportal.curtin.edu.au/staff/profile/view/fangyi-zhang-a9c650e7/" target="_blank" rel="noopener">Dr. Fangyi Zhang</a>, advances research across robotics, embodied/physical AI, machine learning, and autonomous systems to enable robots to interact safely and intelligently with the physical world—with applications spanning industrial automation, agriculture, healthcare, planetary exploration, and other emerging domains.</p>
  </div>
</div>

Our current research directions include:
- **Embodied AI & Gentle Robotic Manipulation:** tactile and force sensing, low-cost tactile sensors, dexterous and anthropomorphic hands, and gentle manipulation of 3D deformable and fragile objects.
- **Robot Learning & Sim-to-Real Transfer:** deep reinforcement learning, visuo-motor policies, imitation learning from human demonstrations, sim-to-real transfer, and contact-rich control.
- **Embedded, Edge & Agentic AI:** real-time on-device perception and control, intelligent industrial automation systems, and multimodal agentic AI tutors.

Meet our team on the [People](/people/) page, browse our [Publications](/publications/) and [Teaching](/teaching/) showcases, or see [Join Us](/join-us/) if you are interested in HDR, Honours, or visiting opportunities. For research and industry collaborations, please contact [Dr. Fangyi Zhang](mailto:fangyi.zhang@curtin.edu.au).

<!-- pages/projects.md -->
<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category | slugify }}" href=".#{{ category | slugify }}">
    <h2 class="category">{{ category }}</h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1 row-cols-md-2">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>

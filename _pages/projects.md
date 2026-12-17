---
layout: page
title: ERA Lab
permalink: /era_lab/
description: Research in the ERA Lab.
nav: true
nav_order: 3
# display_categories: [Robotics and AI, AI, Beyond]
display_categories: [Recent Research, Earlier Projects]
horizontal: false
---

# ERA Lab – Embodied Robotics & AI Lab

The **Embodied Robotics & AI Lab (ERA Lab)** at [Curtin University](https://www.curtin.edu.au/), led by [Dr. Fangyi Zhang](https://staffportal.curtin.edu.au/staff/profile/view/fangyi-zhang-a9c650e7/), advances research across robotics, machine learning, and autonomous systems to enable robots to interact safely and intelligently with the physical world.

Our current research directions include:
- **Embodied AI & Gentle Robotic Manipulation:** tactile and force sensing, low-cost tactile sensors, dexterous and anthropomorphic hands, and gentle manipulation of deformable and fragile objects.
- **Robot Learning & Sim-to-Real Transfer:** visuo-motor policies, imitation learning from human demonstrations, deep reinforcement learning, and contact-rich control.
- **Embedded, Edge & Agentic AI:** real-time on-device perception and control, industrial automation, multimodal AI tutors, and applications spanning industrial automation, healthcare, and planetary exploration.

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

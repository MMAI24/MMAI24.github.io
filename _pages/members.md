---
layout: page
title: members
permalink: /members/
nav: true
nav_order: 7
dropdown: true
children:
  - title: PI
    permalink: /members/#pi
  - title: Graduate Students
    permalink: /members/#graduate-students
  - title: Undergraduate Interns
    permalink: /members/#undergraduate-interns
  - title: Alumni
    permalink: /members/#alumni
display_categories: [PI, Graduate Students, Undergraduate Interns, Alumni]
---

<!-- pages/members.md -->
<div class="projects">
{% for category in page.display_categories %}
  {% assign members = site.members | where: "category", category | sort: "importance" %}
  <a href="#{{ category | slugify }}">
    <h2 class="category" id="{{ category | slugify }}" style="scroll-margin-top: 4rem">{{ category }}</h2>
  </a>
  {% if members.size == 0 %}
  <p>We have no {{ category | downcase }} at the moment. See our <a href="{{ '/contact/' | relative_url }}">contact page</a> if you would like to join us.</p>
  {% elsif category == 'Alumni' %}
  <ul>
    {% for member in members %}
    <li><a href="{{ member.url | relative_url }}">{{ member.title }}</a>, {{ member.description }}{% if member.alumni_info %}: {{ member.alumni_info }}{% endif %}</li>
    {% endfor %}
  </ul>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for member in members %}
      {% include members.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endfor %}
</div>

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
horizontal: false
---

<!-- pages/members.md -->
<div class="members">
  <!-- Category Tabs -->
  <nav class="member-tabs" role="tablist" aria-label="Member categories">
    {% for category in page.display_categories %}
      {% assign slug = category | slugify %}
      {% assign cat_members = site.members | where: "category", category %}
      <button
        type="button"
        class="member-tab-btn{% if forloop.first %} active{% endif %}"
        role="tab"
        id="tab-{{ slug }}"
        data-target="{{ slug }}"
        aria-controls="panel-{{ slug }}"
        aria-selected="{% if forloop.first %}true{% else %}false{% endif %}"
      >
        <span>{{ category }}</span>
        {% if category != 'PI' and cat_members.size > 0 %}
          <span class="member-tab-count">{{ cat_members.size }}</span>
        {% endif %}
      </button>
    {% endfor %}
  </nav>

  <!-- Category Panels -->
  {% for category in page.display_categories %}
    {% assign slug = category | slugify %}
    {% assign categorized_projects = site.members | where: "category", category %}
    {% assign sorted_projects = categorized_projects | sort: "importance" %}
    <section
      id="panel-{{ slug }}"
      class="member-tab-panel{% if forloop.first %} active{% endif %}"
      role="tabpanel"
      aria-labelledby="tab-{{ slug }}"
      data-category="{{ slug }}"
    >
      {% if category == 'PI' %}
        {% for project in sorted_projects %}
          <div class="pi-card">
            <div class="pi-photo-col">
              {% if project.img %}
                <div class="pi-photo-wrap">
                  {%
                    include figure.liquid
                    loading="eager"
                    path=project.img
                    sizes="(min-width: 768px) 260px, 70vw"
                    alt=project.title
                    class="pi-photo"
                    cache_bust=true
                  %}
                </div>
              {% endif %}
              {% if project.profile.more_info %}
                <div class="pi-meta">{{ project.profile.more_info }}</div>
              {% endif %}
            </div>
            <div class="pi-info-col">
              <div class="pi-header">
                <h2 class="pi-name">{{ project.title }}</h2>
                <span class="degree-badge degree-pi">{{ project.description }}</span>
              </div>
              <div class="pi-bio">
                {{ project.content }}
              </div>
            </div>
          </div>
        {% endfor %}

      {% elsif category == 'Alumni' %}
        {% if sorted_projects.size > 0 %}
          <ul class="alumni-list">
            {% for project in sorted_projects %}
              <li class="alumni-item">
                <a class="alumni-name" href="{% if project.redirect %}{{ project.redirect }}{% else %}{{ project.url | relative_url }}{% endif %}">
                  {{ project.title }}
                </a>
                {% if project.description %}
                  <span class="alumni-degree">{{ project.description }}</span>
                {% endif %}
                {% if project.alumni_info %}
                  <span class="alumni-info">{{ project.alumni_info }}</span>
                {% endif %}
              </li>
            {% endfor %}
          </ul>
        {% else %}
          <div class="members-empty">
            <p>No alumni listed yet.</p>
          </div>
        {% endif %}

      {% else %}
        {% if sorted_projects.size > 0 %}
          <div class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 member-grid">
            {% for project in sorted_projects %}
              {% include members.liquid %}
            {% endfor %}
          </div>
        {% else %}
          <div class="members-empty">
            <p class="members-empty-title">Currently there are no {{ category | downcase }}.</p>
            <p class="members-empty-sub">
              Interested in joining MMAI Lab? Please visit our <a href="{{ '/contact/' | relative_url }}">Contact</a> page.
            </p>
          </div>
        {% endif %}
      {% endif %}
    </section>
  {% endfor %}
</div>

<script>
  (function () {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.member-tab-btn'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('.member-tab-panel'));
    var validSlugs = panels.map(function (p) { return p.getAttribute('data-category'); });

    function activateTab(slug, updateHash) {
      var target = validSlugs.indexOf(slug) !== -1 ? slug : validSlugs[0];
      buttons.forEach(function (btn) {
        var isMatch = btn.getAttribute('data-target') === target;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
      });
      panels.forEach(function (panel) {
        panel.classList.toggle('active', panel.getAttribute('data-category') === target);
      });
      if (updateHash && window.history && window.history.replaceState) {
        window.history.replaceState(null, '', '#' + target);
      }
    }

    function syncFromHash() {
      var hash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
      activateTab(hash || validSlugs[0], false);
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activateTab(btn.getAttribute('data-target'), true);
      });
    });

    window.addEventListener('hashchange', syncFromHash);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', syncFromHash);
    } else {
      syncFromHash();
    }
  })();
</script>

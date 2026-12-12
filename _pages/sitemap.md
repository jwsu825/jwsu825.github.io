---
layout: archive
title: "Sitemap"
permalink: /sitemap/
author_profile: true
---

<ul>
  {% for link in site.data.navigation.main %}
    <li><a href="{{ link.url | relative_url }}">{{ link.title }}</a></li>
  {% endfor %}
</ul>

<div>
{% assign sections = site.data.navigation.main | map: 'url' %}
{% for collection in site.collections %}
  {% assign index_url = collection.label | prepend: '/' | append: '/' %}
  {% if collection.output and collection.docs.size > 0 and sections contains index_url %}
    <h2>{{ collection.label | capitalize }}</h2>
    <ul>
      {% for item in collection.docs %}
        {% unless item.url == index_url or item.sitemap == false %}
          <li><a href="{{ item.url | relative_url }}">{{ item.title }}</a></li>
        {% endunless %}
      {% endfor %}
    </ul>
  {% endif %}
{% endfor %}
</div>

[XML sitemap]({{ '/sitemap.xml' | relative_url }})

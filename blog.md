---
layout: default
title: Blog
permalink: /blog/
---

# Blog

## Interactive Archives

- **[Interactive Family Tree & Archival Wildcards — Kondratovich, Vengrovski, Kuznetsov & Bukantas]({{ '/genealogy/' | relative_url }})** — Interactive pan-and-zoom archival genealogy explorer mapping confirmed family lines alongside disconnected 19th- and 20th-century archival wildcards, primary document scans, and source citations.

## Posts

{% if site.posts.size == 0 %}
No posts yet.
{% endif %}
{% for post in site.posts %}
- [{{ post.title }}]({{ post.url | relative_url }}) - *{{ post.date | date_to_string }}*
{% endfor %}

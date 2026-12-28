---
layout: compress
permalink: '/:path/swconf.js'
# Note that this file will be fetched by the ServiceWorker, so it will not be cached.
---

const swconf = {
  {% if site.pwa.cache.enabled %}
    cacheName: 'chirpy-{{ "now" | date: "%s" }}',

    {%- comment -%} Resources added to the cache during PWA installation. {%- endcomment -%}
    resources: [
      '{{ "/assets/css/:THEME.css" | replace: ':THEME', site.theme | relative_url }}',
      '{{ "/" | relative_url }}',
      {% for tab in site.tabs %}
        '{{- tab.url | relative_url -}}',
      {% endfor %}

      {% assign cache_list = site.static_files | where: 'swcache', true %}
      {% for file in cache_list %}
        '{{ file.path | relative_url }}'{%- unless forloop.last -%},{%- endunless -%}
      {% endfor %}
    ],

    interceptor: {
      {%- comment -%} URLs containing the following paths will not be cached. {%- endcomment -%}
      paths: [
        {% for path in site.pwa.cache.deny_paths %}
          {% unless path == empty %}
            '{{ path | relative_url }}'{%- unless forloop.last -%},{%- endunless -%}
          {% endunless  %}
        {% endfor %}
      ],

      {%- comment -%} URLs containing the following prefixes will not be cached. {%- endcomment -%}
      urlPrefixes: [
        {% if site.analytics.goatcounter.id != nil and site.pageviews.provider == 'goatcounter' %}
          'https://{{ site.analytics.goatcounter.id }}.goatcounter.com/counter/'
        {% endif %}
      ]
    },

    purge: false
  {% else %}
    purge: true
  {% endif %}
};

{%- comment -%}
  테마(Chirpy 7.6.0)의 swconf.js에 아래 부분을 추가한 파일입니다.
  sw.min.js가 이 파일을 먼저 불러오므로, 아래 리스너가 테마의 리스너보다 먼저 실행됩니다.
  줄바꿈이 제거되므로 한 줄 주석(//)은 쓰지 않습니다.

  - install: 서비스 워커를 껐을 때(purge) 대기 없이 교체되어 기존 방문자의 캐시와 서비스 워커를 정리합니다.
  - fetch: 껐을 때는 모든 요청을, 켰을 때는 광고/통계 요청을 브라우저가 직접 처리하게 합니다.
{%- endcomment -%}
const bypassHosts = [
  'googlesyndication.com',
  'googletagmanager.com',
  'google-analytics.com',
  'analytics.google.com',
  'doubleclick.net',
  'googleadservices.com',
  'adtrafficquality.google',
  'fundingchoicesmessages.google.com'
];

self.addEventListener('install', () => {
  if (swconf.purge) {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const host = new URL(event.request.url).hostname;

  if (swconf.purge || bypassHosts.some((h) => host === h || host.endsWith('.' + h))) {
    event.stopImmediatePropagation();
  }
});

# taedonn

개발하면서 정리한 내용, 에러 해결 과정, 코드 리뷰를 기록하는 기술 블로그입니다.

**<https://blog.taedonn.com>**

## 기술 스택

- [Jekyll](https://jekyllrb.com/) 4
- [Chirpy](https://github.com/cotes2020/jekyll-theme-chirpy) 7.6
- Ruby 3.4
- GitHub Pages, GitHub Actions

## 로컬 실행

Ruby 3.4가 필요합니다. Windows에서는 [RubyInstaller](https://rubyinstaller.org/downloads/)의 **Ruby+Devkit 3.4.x (x64)** 를 설치합니다.

```shell
bundle install
bundle exec jekyll serve --livereload
```

<http://127.0.0.1:4000>에서 확인할 수 있습니다. `_config.yml`을 수정했을 때는 서버를 다시 시작해야 합니다.

## 포스트 작성

`_posts/YYYY-MM-DD-번호.md` 파일을 만듭니다. 파일명의 번호가 주소가 됩니다. 예를 들어 `2023-12-04-37.md`의 주소는 `/posts/37/`입니다.

```yaml
---
title: "[Next.js] 포스트 제목"
description: "검색 결과와 목록에 표시할 한두 문장 요약"
date: 2023-12-04 10:23:00 +0900
categories: [Framework, Next.js]
tags: [next.js, seo]
image:
    path: /assets/img/2023-12-04-37/2023-12-04-37-1.png
    alt: 이미지 설명 또는 출처
---
```

이미지는 포스트 파일명과 같은 이름의 폴더(`assets/img/YYYY-MM-DD-번호/`)에 넣습니다.

## 배포

`main` 브랜치에 푸시하면 GitHub Actions가 빌드와 링크 검사를 거쳐 GitHub Pages에 배포합니다. `README.md`, `LICENSE`, `.gitignore`만 수정한 경우에는 배포하지 않습니다.

## 라이선스

[MIT](LICENSE) 라이선스인 [Chirpy Starter](https://github.com/cotes2020/chirpy-starter)를 바탕으로 만들었습니다.

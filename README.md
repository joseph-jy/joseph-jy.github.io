# joseph-jy.github.io

https://joseph-jy.github.io 블로그 소스입니다. [Astro](https://astro.build)로 만들고 GitHub Actions로 GitHub Pages에 배포합니다.

## 로컬 실행

[mise](https://mise.jdx.dev)로 Node와 pnpm 버전을 맞춥니다.

```sh
mise install
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # 타입 체크 + 빌드 + 검색 인덱스 생성 (dist/)
pnpm preview    # 빌드 결과 확인 (검색은 여기서 동작)
```

## 글 쓰기

`src/content/posts/<slug>/index.md`를 만들면 `/posts/<slug>/`에 게시됩니다. 이미지는 같은 폴더에 두고 `./image.png`로 참조합니다.

```md
---
title: '제목'
description: '목록과 검색 결과, 공유 미리보기에 쓰이는 요약'   # 선택
pubDate: 2026-12-07
updatedDate: 2026-12-08   # 선택
tags: ['astro', '회고']   # 선택
draft: true              # 선택: true면 개발 서버에서만 보임
---
```

- 수식: `$인라인$`, `$$블록$$` (KaTeX)
- 컴포넌트가 필요하면 `.mdx`로 작성

## 구조

```
src/
  content/posts/   글
  layouts/         Base(공통), Post(글), Page(about 등)
  pages/           라우트: /, /posts/*, /tags/*, /search/, /about/, /rss.xml
  styles/global.css
  consts.ts        사이트 제목, 메뉴, 링크
```

# AHOEJUNG 온라인 초대장

청담 아회정 모바일 초대장 1장짜리 웹페이지. GitHub Pages로 무료 호스팅.

## 사진 교체·추가 방법 (코드 수정 불필요)

1. 실제 사진 파일을 `img/` 폴더에 올린다 (예: `space-1.jpg`).
2. `gallery.json`의 목록에서 `src` 값만 그 파일명으로 바꾸거나, 줄을 추가한다.
3. 대표 이미지(히어로)는 `img/hero.svg`를 실제 사진 파일(`img/hero.jpg`)로 바꾸고,
   `index.html`의 `<img src="img/hero.svg">` 와 `<meta property="og:image" ...>` 두 곳의 경로만
   `img/hero.jpg`로 바꾼다. (카카오톡 미리보기는 캐시돼 있어 재공유 시 반영이 늦을 수 있음 —
   필요하면 카카오 디버거로 캐시를 지운다: https://developers.kakao.com/tool/clear/og)

## 배포

`main` 브랜치에 push하면 GitHub Pages가 자동 반영된다 (몇 분 소요).

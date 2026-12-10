# AHOEJUNG 온라인 초대장

청담 아회정 모바일 초대장 1장짜리 웹페이지. GitHub Pages로 무료 호스팅.

## 사진 교체·추가 방법 (코드 수정 불필요)

1. 실제 사진 파일을 `img/` 폴더에 올린다 (예: `space-4.jpg`).
2. `gallery.json`의 목록에서 `src` 값만 그 파일명으로 바꾸거나, 줄을 추가·삭제한다.
   페이지에서는 좌우로 넘기는 슬라이드로 보인다(확대 기능 없음). 현재 실사 2장(입구·룸, 12/09).
3. 대표 이미지(히어로)는 `img/photo-1.jpg`, 카톡 미리보기·공유 카드 이미지는 `img/og-1209.jpg`(1200×630)다.
   미리보기 이미지를 바꿀 때는 새 파일명으로 올리고 index.html 의 og:image·imageUrl 두 곳을 바꾸면 캐시 문제가 적다.
   카카오톡 미리보기는 캐시돼 있어 재공유 시 반영이 늦을 수 있음 —
   필요하면 카카오 디버거로 캐시를 지운다: https://developers.kakao.com/tool/clear/og

## 셰프 소개 · 요리 사진 (내용이 들어가면 자동 표시)

- `chef.json`: `name`을 채우면 'Chef' 섹션이 나타난다. `role`(직함), `photo`(예: img/chef.jpg), `bio`(문단 배열)는 있는 것만 표시.
- `dishes.json`: `gallery.json`과 같은 형식 `[{"src":"img/dish-1.jpg","alt":"..."}]`. 비어 있으면 'Cuisine' 섹션은 숨김.

## 서체

소개 글만 전남교육바른체(fonts/, 원본 woff2 그대로, 라이선스 fonts/LICENSE.txt). 서브셋하지 않으므로 문안이 바뀌어도 다시 만들 필요 없음.
나머지는 Pretendard, 영문 워드마크·슬로건은 Cinzel.

## 배포

`main` 브랜치에 push하면 GitHub Pages가 자동 반영된다 (몇 분 소요).

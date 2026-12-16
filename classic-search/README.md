# 클래식 통합 검색 · DCH + STAGE+

**▶ https://gustavmahler900.github.io/classic-concert-hall/classic-search/**

베를린 필하모닉 **디지털 콘서트홀(DCH)**과 **STAGE+**의 공연 영상·음반을 한 화면에서 검색하는 정적 웹앱입니다. `index.html` 파일 하나로 동작하며, 서버 없이 브라우저가 두 Algolia 검색 API를 직접 병렬 호출합니다.

## 기능

- 한글 검색어(작곡가·지휘자·연주자·악곡 형식)를 영문으로 바꿔 STAGE+에도 함께 검색 (예: `말러` → `Mahler`, `아바도` → `Abbado`)
- DCH(한국어 인덱스)와 STAGE+ 결과를 번갈아 섞어 표시
- 요약 타일 3개(전체 결과 / 디지털 콘서트홀 / STAGE+)로 소스별 필터
- 모두 · 공연 영상 · 음반 · ★ 즐겨찾기 필터 (즐겨찾기·최근 검색어는 브라우저 `localStorage`에 저장)
- 카드의 `열기 ↗` 링크: DCH는 `digitalconcerthall.com/ko/concert/{id}`, STAGE+는 음반 `stage-plus.com/audio/{id}` · 영상 `stage-plus.com/video/{id}` (새 탭에서 열림)
- 라이트/다크 모드 자동 대응, iPhone Safari 공유 → **홈 화면에 추가**로 앱처럼 사용 가능 (`apple-mobile-web-app-capable`)

## 참고

- Algolia 검색 키는 공개 클라이언트용 search-only 키입니다.
- 같은 워크스페이스의 미니앱(`classic-search/app.py` Flask 백엔드 버전)과 같은 UI·검색 로직을 정적 단일 파일로 옮긴 것입니다.

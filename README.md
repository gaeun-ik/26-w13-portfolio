# 나의 웹콘텐츠 포트폴리오 (`26-w13-portfolio`)

> 한국폴리텍대학 강서캠퍼스 사이버보안과 1학년 「웹콘텐츠 제작」 13주차 최종 포트폴리오입니다.

## 소개

4주차 계산기부터 12주차 비밀번호 보안 도구까지, 한 학기 동안 제작한 11개의 웹 결과물을 한곳에 모은 포트폴리오 사이트입니다. 상단 소개 영역과 함께 3열 반응형 카드 갤러리, 주차별 필터(전체 / 초기 웹 / 게임·앱 / API·React·보안), 카드별 상세 회고 모달, 시스템 테마와 연동되는 다크 모드 전환 기능을 일반 CSS로 구현했습니다.

## 배포 링크

- GitHub Pages 배포 URL: https://gaeun-ik.github.io/26-w13-portfolio/

## Modern Web Guidance 활용

1. **참고한 가이드 이름(id)**
   - `css-layout`, `card`, `size-aware-styling`, `responsive-design`
   - `dialog`, `light-dismiss-a-dialog`
   - `dark-mode`, `dark-mode-toggle`
   - `optimize-image-priority`
   - `accessibility`, `motion`
2. **가이드 적용으로 달라진 점 (스킬 없이 만들었을 때와의 비교)**
   - **모달 구현 (`dialog`, `light-dismiss-a-dialog`)**: 스킬 없이 만들었다면 `<div>` 오버레이에 `position: fixed`와 `z-index`, 수동 `Escape` 키 리스너, `body { overflow: hidden }` 같은 스크롤 잠금 코드를 직접 작성했을 것입니다. 가이드에 따라 네이티브 `<dialog>`와 `showModal()`, `closedby="any"`, `overscroll-behavior: contain`을 사용해 브라우저가 포커스 가두기·배경 비활성화(`inert`)·`Esc` 닫기·포커스 복귀를 기본으로 처리하게 되었습니다.
   - **반응형 카드 & 다크 모드 (`css-layout`, `card`, `dark-mode`, `dark-mode-toggle`)**: 기존처럼 `@media` 브레이크포인트와 `.dark` 클래스 분기만으로 짜는 대신 `grid-template-rows: subgrid`, `@container (inline-size > 580px)` 컨테이너 쿼리, `<meta name="color-scheme">` + `light-dark()` + `:has()` 조합을 사용해 카드 줄 높이와 OS 테마 연동이 훨씬 깔끔하고 표준적으로 동작하게 되었습니다.
   - **이미지 로딩 & 접근성 (`optimize-image-priority`, `accessibility`)**: 10개의 스크린샷을 한꺼번에 불러오지 않고 첫 번째 카드 이미지만 `fetchPriority="high"`, 하단 카드는 `loading="lazy"`로 분리했고, 반복되는 카드 버튼("배포 사이트", "저장소", "자세히 보기")마다 프로젝트 제목을 포함한 접근 가능한 이름을 부여했습니다.

## 결과물 점검 결과

- **정상 동작 및 배포 확인 (10개)**:
  - `26-w04-calculator`, `26-w05-web-inline`, `26-w05-web-plan`, `26-w06-apple`, `26-w06-minesweeper`, `26-w08-todo`, `26-w09-diary`, `26-w10-weather`, `26-w11-mobile-otp`, `26-w12-password` 총 10개 프로젝트의 GitHub Pages 배포 주소(`https://gaeun-ik.github.io/<저장소>/`)가 정상 접속(HTTP 200)되고 화면이 렌더링됨을 확인했습니다.
  - 각 실행 화면을 직접 캡처해 `public/screenshots/`에 저장하고 상대 경로(`./screenshots/...`)로 연결했습니다.
- **미배포 항목 (1개)**:
  - `26-w04-profilecard`는 로컬 저장소에만 `gh-pages` 브랜치가 존재하고 원격 저장소에 배포되지 않아 `404`가 발생했습니다. 안내에 따라 `src/data/projects.js`의 `url`을 비워 두고 화면에서 **"준비 중"** 상태로 표시해 두었으며, 이후 원격 `gh-pages` 브랜치를 push해 보완할 예정입니다.

## 한 학기 회고

1. **가장 기억에 남는 결과물은 무엇이고, 왜 그런가요?**
   - **11주차 모바일 OTP(`26-w11-mobile-otp`)**와 **12주차 비밀번호 보안 도구(`26-w12-password`)**가 가장 기억에 남습니다. 단순 화면 제작을 넘어 `crypto.getRandomValues()`(CSPRNG)와 Web Crypto API를 사용해 서버 전송 없이 브라우저 안에서만 동작하는 **Zero-Transmission(무전송)** TOTP와 SHA-1 해시 앞 5글자만 전송하는 **k-익명성(최소 전송)** 원리를 직접 구현하고, 스마트폰 Google Authenticator와 실제로 일치하는 순간을 확인하며 전공인 사이버보안 지식이 웹 기술과 연결됨을 체감할 수 있었기 때문입니다.
2. **AI 도구는 Gemini 복사·붙여넣기 → Copilot 인라인 → Plan/Agent 모드 → Antigravity 순으로 바뀌었습니다. AI와 일하는 방식이 어떻게 달라졌나요?**
   - 초반(4주차)에는 AI가 준 코드를 그대로 복사·붙여넣기하고 색이나 문구만 수정하는 수준이었지만, 5주차 인라인과 Plan 모드를 비교하고 6~8주차 PRD 문서를 작성하면서 "코드를 짜기 전에 구조와 요구사항을 먼저 설계하는 것"의 중요성을 배웠습니다. 10주차 이후 Antigravity를 쓰면서는 Implementation Plan으로 전체 아키텍처와 보안 사항을 먼저 검토한 뒤 구현을 맡기고, 이번 13주차에는 Modern Web Guidance 스킬을 통해 최신 웹 표준에 맞는지 근거까지 확인하며 협업하는 방식으로 발전했습니다.
3. **처음(4주차)의 나와 지금의 나를 비교하면, 무엇을 할 수 있게 되었나요?**
   - 4주차에는 HTML·CSS·JS 파일 분리와 `git commit`, GitHub Pages 배포 자체를 익히는 데 집중했지만, 지금은 Vite로 React 프로젝트를 직접 구성하고, 외부 API 연동 시 디바운스와 공개/비밀 키 보안 원칙을 지키며, Web Crypto API를 활용한 보안 도구를 설계·테스트하고 직접 배포 파이프라인까지 운영할 수 있게 되었습니다.
4. **앞으로 포트폴리오에 추가하고 싶은 결과물이 있다면 무엇인가요?**
   - 우선 미배포 상태인 4주차 프로필 카드를 마저 배포해 11개 결과물을 모두 라이브 링크로 채우고 싶습니다. 앞으로는 학과 수업이나 개인 프로젝트에서 만드는 모의 웹 취약점 진단 시뮬레이터(XSS/CSRF 방어 실습 도구)나 네트워크 패킷·로그 분석 대시보드 같은 사이버보안 특화 웹앱을 `src/data/projects.js`에 계속 추가해 취업 포트폴리오로 발전시키고 싶습니다.

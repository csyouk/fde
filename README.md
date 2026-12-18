# Field Guide · 팔란티어의 FDE와 온톨로지 이해하기

[학습 페이지 열기](https://csyouk.github.io/fde/)

공항의 가상 탑승구 배정 사례를 따라가는 한국어 입문 과정입니다. FDE의 현장 업무부터 온톨로지 모델링, 조건이 있는 액션까지 연습한 뒤 도서관 사례로 복습합니다. 팔란티어와 제휴하지 않은 비공식 학습 자료입니다.

## 실행과 구성

빌드 없이 저장소 루트에서 `python3 -m http.server 8134`를 실행하고 브라우저로 `http://localhost:8134`를 엽니다. GitHub Pages는 main 브랜치의 루트를 사용합니다.

- `index.html`과 `style.css`에 기본 화면과 반응형 스타일이 있습니다.
- `guide.js`에서 목차, 용어 검색, 공식 출처, 브라우저 학습 기록을 관리합니다.
- `lessons.js`에 여섯 챕터의 내용과 실습 동작이 있습니다.
- 진도와 화면 모드는 브라우저의 localStorage에만 저장됩니다. 실습에서는 실제 공항이나 Foundry 시스템을 호출하지 않습니다.

## 원문

- [팔란티어 블로그 · 현장 엔지니어의 하루](https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1)
- [팔란티어 블로그 · Dev와 Delta](https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87)
- [Foundry · 온톨로지 개요](https://www.palantir.com/docs/foundry/ontology/overview/)
- [Foundry · 핵심 개념](https://www.palantir.com/docs/foundry/ontology/core-concepts/)
- [Foundry · 액션 유형](https://www.palantir.com/docs/foundry/action-types/overview/)
- [Foundry · 실행 조건](https://www.palantir.com/docs/foundry/action-types/submission-criteria/)

## 시각 자료

[Pretendard Variable](https://github.com/orioncactus/pretendard)은 [SIL Open Font License 1.1](assets/OFL.txt)에 따라 포함했습니다. 공항과 챕터 삽화는 내장 이미지 생성 도구로 제작했습니다.

<details>
<summary>이미지 생성 프롬프트</summary>

### assets/airport.webp

Create a beautiful, crisp editorial technical illustration for the hero of a web-based aviation field guide. Standalone WIDE landscape illustration, 3:2 canvas on a completely pure white background. No typography, no labels, no logo, no text, no UI, no frame. A meticulously drawn isometric airport apron scene like a very refined Japanese architectural ink diagram / technical pen vector etching. The main focal point toward the lower middle is a large, accurate, commercial passenger jet parked, viewed from a high angle, nose pointing down and LEFT, white fuselage, dark outlines, visible cockpit, detailed tiny windows, jet engines and wings, striking solid vivid vermilion orange tail fin and orange engine cowls. A detailed airport terminal with glass curtain wall is behind on right, with boarding jetway connecting to the plane. In the upper left of the scene, a tall detailed beautiful modern air traffic control tower, orange feature stripe, thin antennas. Tiny luggage tugs and baggage carts, orange service van, a few minute ground crew with orange vests. On the ground fine aprons markings, a curved vermilion taxi line, a few dotted guide lines and delicate architectural construction lines that fade into white margins. Emphasize precise clean dark charcoal outlines with varying line weights, very light cool gray halftone and thin hatching for restrained shadows, otherwise white fills. ONLY black ink outlines, grays and selective small bright orange accents. AIRY, inviting negative space, immaculate quality. White sky, no horizon, no clouds. Isolated composition with breathing room on all edges, entire airport vignette fits inside the canvas, scene floats subtly into white at edges, NO pedestal base, NO cut-off plane or tower, no solid ground rectangle. Use image area efficiently.

### assets/chapters.webp

A clean sprite sheet of EXACTLY SIX small standalone illustrated icons in a perfect regular 3 COLUMN by 2 ROW grid, on a 3:2 landscape pure white canvas. Invisible grid, no borders, NO words, NO letters, NO labels. Each of the six illustrations is centered in its own equally sized square with generous white padding, separate from other icons. Consistent meticulous architectural technical pen linework in black on white, very light gray isometric shadows, with striking but restrained safety ORANGE accents. Beautiful miniature isometric images for a printed aviation engineering handbook. Simple thick crisp distinct contours with small delicate internal details. Read left to right:
TOP LEFT: a tilted open silver laptop with a small ORANGE software terminal window on its screen and a black call center headset with orange ear pads resting on its left side.
TOP CENTER: a single open ring binder paper clipboard with three orange checkmarks and ruled black lines and orange pencil at an angle.
TOP RIGHT: a 3D isometric network of five white outline cubes connected by thin black right-angle lines, with a central bright orange cube.
BOTTOM LEFT: An airport boarding pass with orange stripe and barcode resting on two stacked layers of data sheets.
BOTTOM CENTER: An isometric white jet airplane with orange tail and two engines, viewed from above diagonally nose pointing lower left.
BOTTOM RIGHT: A finely detailed small silver trophy cup with a solid orange star on it on a dark small plinth.
Make all six objects the same relative size and visual weight, each fills the central 72% of its cell. Keep the centers EXACTLY at 16.67%, 50%, 83.33% horizontally and 25% and 75% vertically. No additional elements whatsoever.

</details>

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5fee675915f974c71bbaf724c0643373a3cfdf83694941847000e4a9d9b377d
title: 트리맵 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6936bd7a4d384b2c1aeceaccc0900d32f0f26306efbff53dfe208b417693542b
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 트리맵 작성

트리맵을 사용하여 데이터를 중첩된 사각형으로 표시합니다. 차원을 사용하여 트리맵의 구조를 정의하고 측정값을 사용하여 개별 사각형의 크기 또는 색상을 정의합니다. 트리맵은 비교적 간단한 데이터 시각화로서, 보기 좋은 형식으로 이해를 돕습니다.

트리맵의 기본 구성 요소는 다음과 같습니다.

- **마크 유형**: 자동 또는 사각형
- **색상**: 차원 또는 측정값
- **크기**: 측정값
- **레이블** 또는 세부 정보: 차원

제품 범주 범위에서 집계된 매출 합계를 표시하는 트리맵을 만들려면 다음 단계를 수행합니다.

1. 샘플 - 슈퍼스토어 데이터 원본에 연결합니다(필요한 경우 [Tableau Public 샘플 데이터 페이지](https://public.tableau.com/ko-kr/app/learn/sample-data)에서 다운로드 가능).
2. Sub-Category 차원을 열로 끌어옵니다.
    
    제품 범주를 보여 주는 가로 축이 나타납니다.
3. Sales 측정값을 행으로 끌어옵니다.
    
    Tableau에서 측정값이 합계로 집계되고 세로 축이 만들어지며, 막대 차트(열 선반에 차원이 있고 행 선반에 측정값이 있는 경우 기본 차트 유형)를 표시합니다.
4. 툴바에서 표현 방식을 클릭한 다음 트리맵 차트 유형을 선택합니다.
    
    ![트리맵 차트 유형을 하이라이트하는 차트 선택 도구입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tree_1.png)
    
    Tableau에서 다음 트리맵을 표시합니다.
    
    ![트리맵은 다양한 사무용품 하위 범주에 따른 매출을 보여주는데, 특히 전화기와 의자가 가장 많이 팔리는 품목으로 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tree_2_10.0.png)
    
    이 트리맵에서 사각형의 크기와 색상은 모두 Sales의 값에 의해 결정됩니다. 각 범주에 대한 매출 합계가 클수록 해당 상자가 더 어두워지고 더 커집니다.
5. Ship Mode 차원을 마크 카드의 색상으로 끌어옵니다. 결과 뷰에서 Ship Mode는 사각형의 색상을 결정하고 이에 따라 사각형을 별도의 네 영역으로 분류합니다. Sales는 사각형의 크기를 결정합니다.
    
    ![다양한 제품 하위 범주에 따른 매출을 표시하는 트리맵 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tree_3_10.0.png)
6. 다른 옵션을 사용하여 트리맵을 수정해 보십시오. **실행 취소** 단추를 클릭하여 뷰에서 Ship Mode를 제거합니다.
7. Profit 측정값을 마크 카드의 색상으로 끌어옵니다. 이제 Profit이 사각형의 색상을 결정하고 Sales가 해당 크기를 결정합니다.
    
    ![제품 하위 범주를 총 수익별로 보여주는 트리맵 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tree_4_10.0.png)

트리맵의 경우 크기 및 색상이 중요한 요소입니다. 크기 및 색상에 측정값을 배치할 수 있지만 그 밖의 다른 위치에 측정값을 배치해도 아무런 효과가 없습니다. 트리맵은 색상에 하나 또는 심지어 두 치수를 포함하여 원하는 개수만큼 치수를 수용할 수 있습니다. 하지만 그 이상의 치수를 추가하면 상당한 수의 작은 사각형으로 맵이 분할될 뿐입니다. 트리맵에서 색상에 두 치수를 배치하는 방법에 대한 자세한 내용은 [예제 – 색상의 여러 필드](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties_color_ex1.htm)를 참조하십시오.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20a70faa54efffb3191aaa0fb58d9abbc9b0c163bb12a58a5d348622a1a66080
title: 하이라이트 테이블 또는 히트 맵 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a56659acfe14dfbb9233adceab775625a7f5fe8ecae579fbf1501f8319d1e50
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 하이라이트 테이블 또는 히트 맵 작성

하이라이트 테이블을 사용하여 색상으로 범주형 데이터를 비교합니다.

Tableau에서는 열 선반과 행 선반에 각각 하나 이상의 차원을 배치하여 하이라이트 테이블을 만듭니다. 그런 다음 Square를 마크 유형으로 선택하고 특정 측정값을 색상 선반에 배치합니다.

히트 맵을 만들 테이블 셀의 크기와 모양을 설정하여 이 기본 하이라이트 테이블을 향상시킬 수 있습니다.

하이라이트 테이블을 만들어 지역, 제품 하위 범주 및 고객 세그먼트별 수익의 변화를 살펴보려면 다음 단계를 수행합니다.

1. 샘플 - 슈퍼스토어 데이터 원본에 연결합니다(필요한 경우 [Tableau Public 샘플 데이터 페이지](https://public.tableau.com/ko-kr/app/learn/sample-data)에서 다운로드 가능).
2. Segment 차원을 열로 끌어옵니다.
    
    차원 멤버 이름에서 파생된 레이블을 사용하여 머리글이 만들어집니다.
3. Region 및 Sub-Category 차원을 행으로 끌어 Sub-Category를 Region의 오른쪽에 놓습니다.
    
    이제 범주형 데이터의 중첩된 테이블(즉, Sub-Category 차원이 Region 차원 내에 중첩됨)이 있습니다.
4. Profit 측정값을 마크 카드의 색상으로 끌어옵니다.
    
    측정값이 합계로 집계됩니다. 색상 범례에 연속형 데이터 범위가 반영됩니다.
    
    ![세그먼트, 지역, 하위 범주별 수익을 표시하는 히트 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/heat_6.png)
    
    이 뷰에서는 Central 지역에 대한 데이터만 볼 수 있습니다. 아래로 스크롤하여 다른 지역에 대한 데이터를 표시합니다.
    
    Central 지역에서 Copiers가 가장 수익이 좋은 하위 범주(진한 파랑)이며 Binders 및 Appliances가 가장 수익이 나쁜 하위 범주(진한 주황)로 나타납니다.
5. 마크 카드에서 색상을 클릭하여 구성 옵션을 표시합니다. 테두리 드롭다운 목록에서 중간 회색을 셀 테두리로 선택합니다. 이제 뷰에서 개별 셀을 보다 쉽게 볼 수 있습니다.
    
    ![셀 테두리를 중간 회색으로 하여 업데이트된 히트맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/heat_8.png)
6. 기본 색상표는 주황색-파란색 다중입니다. 수익에는 빨간색-검정색 다중 색상표가 더 적합할 수 있습니다. 색상표를 변경하여 색을 더 구분하기 쉽게 만들려면 다음을 수행합니다.
    
    - SUM(Profit) 색상 범례를 마우스오버하고 드롭다운 화살표가 나타나면 클릭한 후 색상 편집을 클릭합니다.
    - 색상 편집 대화 상자에서 색상표 필드에 있는 드롭다운 목록에서 빨간색-검정색 다중을 선택합니다.
    - 전체 색상 범위 사용 확인란을 선택하고 적용을 클릭한 다음 확인을 클릭합니다.
        
        ![빨간색-검정색 다중 색조가 있는 색상표 창입니다. -5,300달러에서 12,790달러까지 색조 범위가 지정되어 있습니다. '전체 색상 범위 사용' 옵션이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/heat_10.png)
        
        이 옵션을 선택하면 Tableau에서는 시작 번호와 끝 번호에 각각 전체 강도를 할당합니다. 범위가 -10에서 100 사이인 경우 음수를 나타내는 색상의 음영이 양수를 나타내는 색상보다 훨씬 급격히 바뀝니다.
        
        전체 색상 범위 사용을 선택하지 않으면 음영의 변화가 0의 양쪽에서 동일하도록 범위가 -100에서 100 사이인 것처럼 색상 강도가 할당됩니다. 이 효과는 뷰의 색상 대비를 훨씬 더 뚜렷하게 하기 위한 것입니다.
        
        색상 옵션에 대한 자세한 내용은 [색상표 및 효과](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties_color.htm)을 참조하십시오.
    
    ![빨간색-검정색 다중 색상표로 업데이트된 뷰입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/heat_11.png)

## 히트 맵을 만들 크기 수정

1. Sales 측정값을 마크 카드의 크기로 끌어 Sales 측정값으로 박스 크기를 제어합니다. 절대 매출 수치(박스 사이즈별)와 수익(색상별)을 비교할 수 있습니다.
    
    처음에는 마크가 다음과 같은 모양입니다.
    
    ![초기 상자 크기를 표시하는 뷰입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/heat_12.png)
2. 마크를 확대하기 위해 마크 카드의 **사이즈**를 클릭하여 사이즈 슬라이더를 표시합니다.
    
    ![색상, 크기, 레이블, 세부 정보 및 슬라이더에 대한 옵션이 있는 메뉴입니다. 'SUM(수익)'과 'SUM(매출)'이라는 레이블이 지정된 두 개의 단추가 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/heat_13.png)
3. 뷰의 상자가 최적의 크기가 될 때까지 슬라이더를 오른쪽으로 끌어옵니다. 이제 뷰가 완성되었습니다.
    
    ![크기가 조정된 상자가 있는 뷰입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/heat_14.png)
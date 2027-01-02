---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d8bb2bf0d27bcc8b1ba4f60ba4256d1ff0543da789b14dfa3b01078ab3f641b
title: 채워진 거품형 차트 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b945f3682bd09dfc4f540859872114305d106e5d077a1a80935cf927a7da1153
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 채워진 거품형 차트 작성

채워진 거품형 차트를 사용하여 원 클러스터에 데이터를 표시합니다. 차원은 개별 거품을 정의하고 측정값은 개별 원의 크기 및 색상을 정의합니다.

채워진 버블 차트의 기본 구성 요소는 다음과 같습니다.

- **마크 유형**: 원
- **세부 정보**: 차원
- **크기**: 측정값
- **색상**: 차원 또는 측정값
- **레이블(선택 사항)**: 차원 또는 측정값

여러 제품 범주의 매출 및 수익 정보를 보여 주는 기본적인 채워진 거품형 차트를 만들려면 다음 단계를 수행합니다.

1. 샘플 - 슈퍼스토어 데이터 원본에 연결합니다(필요한 경우 [Tableau Public 샘플 데이터 페이지](https://public.tableau.com/ko-kr/app/learn/sample-data)에서 다운로드 가능).
2. Category 차원을 열로 끌어옵니다. 가로 축은 제품 범주를 표시합니다.
3. Sales 측정값을 행으로 끌어옵니다. 측정값이 합계로 집계되고 세로 축이 나타납니다. Tableau에서 막대 차트(열 선반에 차원이 있고 행 선반에 측정값이 있는 경우 기본 차트 유형)를 작성합니다.
4. 툴바에서 표현 방식을 클릭한 다음 채워진 거품형 차트 유형을 선택합니다.
    
    ![다양한 비주얼리제이션 유형 옵션이 있는 표현 방식 패널입니다. 채워진 버블이 선택되었고 '채워진 버블의 경우 다음 시도: 1개 이상의 차원, 1개 또는 2개의 측정값' 텍스트가 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bubbles_1.png)
    
    Tableau에서 다음과 같은 채워진 버블 차트가 작성됩니다.
    
    ![Furniture(가구), Office Supplies(사무용품), Technology(기술)라는 범주로 레이블 지정된 세 개의 개별 원이 있는 버블 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bubbles_2_10.0.png)
5. 마크 카드에서 세부 수준으로 Region을 끌어 뷰에 더 많은 거품을 포함시킵니다.
    
    ![Furniture(가구), Office Supplies(사무용품), Technology(기술)라는 각 범주에 네 개의 개별 원이 있는 버블 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bubbles_3_10.0.png)

다음으로, 뷰에 또 다른 정보 계층을 추가하겠습니다.

1. Profit을 마크 카드의 색상으로 끌어옵니다.
    
    ![Furniture(가구), Office Supplies(사무용품), Technology(기술)라는 각 범주에 East(동부), Central(중부), South(남부), West(서부) 지역으로 분류된 개별 원이 있는 버블 차트입니다. 버블의 색상은 SUM(수익) 측정값을 반영하여 달라집니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bubbles_4_10.0.png)
2. 마크 카드에서 **레이블**로 Region을 끌어 각 거품이 나타내는 항목을 쉽게 알 수 있게 만듭니다.
    
    ![Furniture(가구), Office Supplies(사무용품), Technology(기술)라는 각 범주에 네 개의 개별 원이 있는 버블 차트입니다. 버블의 색상은 SUM(수익) 측정값을 반영하여 달라집니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bubbles_5_10.0.png)
    
    거품의 크기는 지역 및 범주의 여러 조합에 대한 매출을 나타냅니다. 거품의 색상은 수익을 나타냅니다. 파란색이 진할수록 수익이 커집니다.
    
    마크 레이블 서식 지정에 대한 자세한 내용은 [마크 레이블 표시, 숨기기 및 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/annotations_marklabels_showhideworksheet.htm)를 참조하십시오.

이 뷰를 더 발전시키기 위해 Profit(수익)의 색상을 편집하여 음수 수익을 다른 색상으로 표시할 수 있습니다. 또는 계산된 필드를 만들어 수익을 매출로 나눈 값(즉, 이익률)을 표시한 다음, 절대 수익 대신 이를 색상 필드에 끌어 놓습니다. 자세한 내용은 [색상표 및 효과](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties_color.htm)을 참조하십시오.
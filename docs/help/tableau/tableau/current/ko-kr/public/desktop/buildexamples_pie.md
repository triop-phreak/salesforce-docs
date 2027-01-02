---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ddfd97e7b8b00e0d500e5bdd69fe02cf94b7da74367f4a9078ac047f42fdec33
title: 파이 차트 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ce3bf58a80cf0074b8be7fad67766107e96b8d383e7ad4c03f92effa44d9618
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 파이 차트 작성

파이 차트를 사용하여 전체에 대한 비율을 표시합니다. 파이 차트는 조각 개수가 적은 것만 사용하는 것이 가장 좋습니다.

파이 차트의 기본 구성 요소는 다음과 같습니다.

- **마크 유형**: 파이
- **색상**: 차원.
    - 차원의 각 멤버는 파이의 한 조각이나 쐐기 모양으로 표현됩니다. 고유 값이 5개 이하인 차원을 사용해 보십시오.
- **각도**: 측정값. 마크 유형이 파이로 설정된 경우 마크 카드에 **각도** 속성이 나타납니다.

서로 다른 제품 범주가 총 수익에 기여하는 방법을 보여 주는 파이 차트 뷰를 만들려면 다음 단계를 수행합니다.

1. 샘플 - 슈퍼스토어 데이터 원본에 연결합니다(필요한 경우 [Tableau Public 샘플 데이터 페이지](https://public.tableau.com/ko-kr/app/learn/sample-data)에서 다운로드 가능).
2. Profit(수익) 측정값을 열로 끌어오고 Category(범주) 차원을 행으로 끌어옵니다.

Sales(매출) 측정값이 합계로 집계됩니다. 기본적으로 Tableau에는 막대 차트가 표시됩니다.

![범주별 수익에 대한 막대 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pie_1_10.0.png)5. 툴바에서 표현 방식을 클릭한 다음 파이 차트 유형을 선택합니다. 파이 차트를 사용하려면 하나 이상의 차원과 1개 또는 2개의 측정값이 필요합니다. 수익률과 같은 집계 필드로는 이러한 요구 사항을 충족할 수 없습니다.

![여러 차트 유형이 표시된 자동 표시 메뉴](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pie_2.png)

표현 방식에서 파이 아이콘을 클릭하면 세 가지 작업이 수행됩니다.

- 마크 유형이 **파이**로 변경됩니다.
- **열** 선반에 배치한 **Profit(수익)** 측정값(SUM으로 집계됨)이 마크 카드의 **크기** 및 **각도** 속성 둘 모두로 이동합니다.
- **행** 선반에 배치한 **Category(범주)** 차원이 마크 카드의 **색상** 속성으로 이동합니다.

![파이 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pie_3_10.0.png)

다소 작은 파이 차트가 만들어집니다. 차트를 더 크게 만들려면 다음과 같이 합니다.

1. 툴바에서 맞춤 메뉴로 이동하여 전체 뷰를 선택합니다.
2. 마크 카드에서 **크기** 속성을 클릭하고 파이 차트가 원하는 크기가 될 때까지 슬라이더를 끌어옵니다.

12. Category(범주) 차원을 데이터 패널에서 마크 카드의 레이블로 끌어 와 레이블을 추가합니다.

![하위 범주 레이블이 있는 파이 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pie_4.png)

**참고:** 또한 시각화에서 파이 차트를 마크 유형으로 사용할 수 있습니다. 자세한 내용은 [파이 차트 마크](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_marktypes.htm#PieMark)를 참조하십시오.
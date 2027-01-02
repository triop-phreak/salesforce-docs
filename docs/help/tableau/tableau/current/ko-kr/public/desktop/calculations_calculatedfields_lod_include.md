---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4994ab98bc95fbb378fa2bdd88e8ae8a603968853c5f39717c5a7b108d063e1f
title: INCLUDE 세부 수준 식
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 956b8c18af573e76c3294e506c6632877a5a832b632b19da4d97a1f84d545846
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# INCLUDE 세부 수준 식

INCLUDE 세부 수준 식은 지정된 차원뿐만 아니라 뷰에 있는 모든 차원을 사용하여 값을 계산합니다.

INCLUDE 세부 수준 식은 데이터베이스에서 상세한 세부 수준으로 계산하여 다시 집계한 후 뷰에는 간단한 세부 수준으로 표시하려는 경우에 유용합니다. INCLUDE 세부 수준 식에 기반하는 필드는 뷰에서 차원을 추가하거나 제거할 경우 변경됩니다.

## 예 1

다음 INCLUDE 세부 수준 식은 고객별 총 매출을 계산합니다.

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

이 계산을 AVG로 집계되도록 행 선반에 배치하고 \[Region\] 차원을 열 선반에 배치하면 뷰에 지역별 평균 고객 매출액이 표시됩니다.

![지역별 고객당 평균 매출을 보여주는 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calculations_lod_include_ex1.png)

그런 다음 \[Sales\] 측정값을 행 선반에 끌어 놓으면 결과에 매출 합계(지역별로 $390K~$700K 사이의 값)과 고객별 평균 매출(지역별로 $750~$1100 사이의 값) 간의 차이가 표시됩니다.

![고객당 평균 매출과 지역별 총 매출을 나타낸 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calculations_lod_include_ex1part2.png)

## 예 2

다음 INCLUDE 세부 수준 식은 주별로 매출 합계를 계산합니다.

`{ INCLUDE [State] : SUM(Sales)}`

행 선반에 직접 계산을 입력한 다음 필드의 상황에 맞는 메뉴를 사용하여 집계를 평균으로 변경합니다. 결과 뷰에서는 주별로 여러 범주에 대한 매출 합계의 평균을 보여 줍니다.

![범주별 평균 매출을 보여주는 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calculations_lod_include_ex2a.png)

열에 \[Segment\]를 추가한 후 행에서 레이블로 임시 계산을 복사하면(Ctrl+끌기 사용) 뷰를 더 보기 쉽게 만들 수 있습니다. 아래 이미지에서는 Segment를 색상으로 끈 다음 미적 효과를 위해 색상을 편집했습니다. 이제 주별 매출 합계 평균이 범주와 세그먼트에 따라 어떻게 달라지는지를 확인할 수 있습니다.

![세그먼트 및 범주별 평균 매출을 보여주는 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calculations_lod_include_ex2.png)
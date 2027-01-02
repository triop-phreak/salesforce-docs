---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78036b2d9ff27188371e5259b23b38c14a5528686f2e7aea859944b1f40179a9
title: 조각화 필터 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb23a165f2910f16944b8faa93d6a898114f683dcd3092219f63833d3cd96809
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 조각화 필터 만들기

슬라이서 또는 계산 필터라고도 하는 조각화 필터는 다차원 데이터 원본에 대한 작동 방식이 관계형 데이터 원본과 다른 차원 필터입니다.

Tableau의 다차원 데이터 원본은 Windows에서만 지원됩니다.

조각화 필터는 다음의 경우에 존재합니다.

- 필터 선반에 배치한 차원이 뷰의 다른 선반에 없는 경우.
- 필터가 다중 값을 포함하도록 정의된 경우. 예를 들면 다음과 같습니다.
    
    ![일반 탭이 선택되어 있고 범주 목록에서 가구 및 사무용품 범주가 선택된 계산 필터 대화 상자입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/caclfilter_1.png)

관계형 데이터 원본의 경우 조각화 필터와 관련하여 주목할 만한 사항이 없습니다. Tableau는 뷰의 각 측정값에 대한 값을 구성된 집계를 사용하여 재계산합니다.

그러나 다차원 데이터 원본에는 데이터 원본에서 집계된 데이터가 포함되므로 차원 필터가 개별 측정값으로 자른 "조각"에 대한 집계를 정의할 수 없습니다. 따라서 Tableau에서 자동으로 합계가 수행됩니다. 또한 다중 값이 정의되므로 결과는 합계 그룹의 합이 됩니다.

예를 들어 지역 및 시/도별 수익을 보여주는 아래 표시된 뷰를 살펴보겠습니다.

![시/도 및 지역별 수익을 표시하는 막대 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/hve_calcfilter1.png)

그런 다음 분기 차원의 3분기 및 4분기 멤버를 포함하는 조각화 필터가 데이터에 적용됩니다.

!['일반', '조건', '상위', '전체', '0', '1', '1분기', '2분기', '3분기' 및 '4분기' 옵션을 표시하는 스프레드시트용 필터 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/hve_calcfilter2.png)

결과 뷰에서 West 지역 Oregon의 수익은 2,567입니다. 이 숫자는 3분기와 4분기의 데이터를 합산하여 계산되었습니다.

![시/도별 수익을 표시한 막대 차트로, 서부 오리건에서 수익이 가장 높습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/hve_calcfilter3.png)

위의 뷰에서 필터 선반에 표시되는 합계 기호(Σ)는 이 필터가 조각화 필터임을 나타냅니다. 필드의 원래 집계가 비가산 집계(예: 고유 카운트)인 경우 조각화 필터를 적용하면 예상과 다른 값이 표시될 수 있습니다.
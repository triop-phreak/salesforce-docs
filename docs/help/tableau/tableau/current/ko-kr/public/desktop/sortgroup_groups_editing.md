---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6be8a725b62606ed23e6c12054466b23b4a6b0536b8c187b75ea3e917e7e6f3
title: 그룹을 사용하여 뷰 색상 지정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05ac13023c1acb7c3ad6a52d812af573b5d369bd930cfb958055876fefa58d87
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 그룹을 사용하여 뷰 색상 지정

데이터 오류를 해결하고 차원을 결합하는 것 외에도 직접 마크를 선택하여 관련 마크 그룹을 시각적으로 식별할 수 있습니다. 이 기술은 분산형 차트를 사용하거나 그룹 정의 시 선택할 수 있는 머리글이 없는 뷰를 사용할 때 특히 유용합니다.

1. 키보드에서 Ctrl 키 또는 Shift 키를 누른 상태로 뷰에서 마크를 하나 이상 선택합니다. Mac에서는 Shift 키를 사용합니다.
2. 그룹을 만들려면 다음 작업 중 하나를 수행합니다.
    
    - Tableau Desktop에서는 툴바에 있는 그룹 단추 ![클립 모양의 첨부 아이콘과 상황에 맞는 메뉴 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc1.png)를 클릭하거나 마우스 오른쪽 단추를 클릭하고 그룹을 선택합니다.
    - Tableau Server 또는 Tableau Cloud의 경우 도구 설명에서 그룹 아이콘을 클릭합니다.
    
    ![왼쪽 하단에 하나, 오른쪽 상단에 하나씩 두 개의 데이터 요소 클러스터가 있는 분산형 차트로, 첨부 파일 아이콘이 강조 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc14.png)

선택한 마크가 그룹화되고 다른 모든 멤버가 "기타" 범주로 결합됩니다. 새 그룹 필드가 자동으로 색상에 추가됩니다. 기타를 사용하여 필드를 그룹화하는 것에 대한 자세한 내용은 [기타 그룹 포함](https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_groups_creating.htm#Include)을 참조하십시오.

![하위 범주별로 분류된 수익과 매출 간의 관계를 표시하는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc15.png)

**참고:** 색상에 이미 필드가 있는 경우 해당 필드는 세부 정보로 이동되고 그룹 필드로 대체됩니다.

마크를 선택하여 그룹을 만드는 경우 마크가 다중 차원을 나타낼 수 있습니다. 예를 들어 지역 및 범주별 판매와 수익을 비교하여 표시하는 분산형 차트가 있습니다. 이 경우 마크 선택 항목은 지역 차원과 하위 범주 차원 모두의 멤버를 나타냅니다. 선택 항목이 다중 차원을 나타내는 경우 그룹 메뉴를 통해 모든 차원 또는 특정 차원에 대해 그룹화하도록 선택할 수 있습니다.

![첨부 파일 옵션을 보여주는 도구 설명이 있는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ad-hoc16.png)

위의 예에서 선택된 5개의 마크는 지역과 다음 하위 범주 조합을 나타냅니다.

- West, Copiers
- West, Binders
- West, Accessories
- East, Copiers
- Central, Copiers
- South, Art
- South, Envelopes
- South, Labels
- West, Envelopes
- West, Labels

아래 뷰에는 모든 차원, 하위 범주 및 지역에 대해 이러한 측정값을 그룹화한 결과가 나와 있습니다.

<table class="table--plain"><tbody><tr><th>모든 차원</th><th>하위 범주</th><th>지역</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/ad-hoc17.png" alt="하위 범주별로 분류된 수익과 매출 간의 관계를 표시하는 분산형 차트입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/ad-hoc18.png" alt="두 개의 데이터 요소 클러스터가 있는 분산형 차트 그래프입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/ad-hoc19.png" alt="수익과 매출 간의 상관 관계를 시각적으로 표현하고 지역별로 색 구분된 분산형 차트입니다."></td></tr><tr><td style="vertical-align: top;">5개 마크가 결합되고 나머지 마크는 "기타" 범주에 추가됩니다.</td><td style="vertical-align: top;">3개의 하위 범주와 연결된 모든 마크가 결합되고 다른 항목은 모두 "기타" 범주에 추가됩니다.</td><td style="vertical-align: top;">4개의 지역과 연결된 모든 마크가 결합되고 다른 항목은 모두 "기타" 범주에 추가됩니다.</td></tr></tbody></table>
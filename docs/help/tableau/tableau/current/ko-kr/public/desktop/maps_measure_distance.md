---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4598e520927ceef3c1b241db7285b492745469bdfc52b565348037b52b288a2
title: 맵에서 데이터 요소와 위치 간의 거리 측정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_measure_distance.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_measure_distance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d833ac6eeb31fd88ef5b5500d2a572a0217510df157fcd4ce55c69bbf66e5b6f
description: Use the Radial tool to measure approximate distances between points on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵에서 데이터 요소와 위치 간의 거리 측정

맵 뷰에서 데이터를 탐색할 때 데이터와 주변 지리, 위치 또는 랜드마크 간의 관계가 궁금할 수 있습니다. 이러한 유형의 질문에 답하기 위해 원형 도구를 사용하여 맵 뷰에서 대략적인 거리를 측정할 수 있습니다.

다음 뷰에서는 1994년 1월부터 2014년 2월까지, 전 세계에서 발생한 진도 6.0 이상의 지진 수를 보여 줍니다.

![미국의 요소 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_measure_distance1.png)

세계적인 규모에서 이 뷰는 매우 강력하지만 사용자나 잠재 고객이 특정 영역을 확대하여 보다 자세히 살펴보려 할 수 있습니다. 예를 들어 지난 10년 동안 인도네시아 특히, 수도인 자카르타를 중심으로 100마일 내에서 발생한 지진 횟수를 알고 싶을 수 있습니다.

이렇게 하려면 원형 도구를 사용하여 수도 중심으로 약 100마일 내에서 발생한 모든 지진을 찾을 수 있습니다.

원형 도구를 사용하여 거리를 측정하는 방법을 학습하려면 아래 단계를 수행합니다.

## 1단계: 영역 또는 위치 확대

맵에서 원형 도구를 사용하여 거리를 측정하는 첫 번째 단계는 맵 뷰의 영역 또는 위치로 확대하는 것입니다. 뷰에서 확대 및 축소하는 방법에 대한 자세한 내용은 [뷰 확대/축소 및 이동과 마크 선택](https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_pan_zoom.htm)를 참조하십시오.

또한 맵 검색을 사용하여 맵의 위치로 빠르게 이동할 수 있습니다. 맵 검색 사용 방법에 대한 자세한 내용은 [맵에서 위치 검색](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsearch.htm)을 참조하십시오.

**참고**: 원형 도구로 거리를 측정할 수 있으려면 맵을 여러 번 확대해야 합니다. 맵에서 지나치게 멀리 축소한 경우 측정된 거리가 나타나지 않습니다. 자세한 내용은 [측정 정밀도](#MeasurementAccuracy) 섹션을 참조하십시오.

![맵 검색 후 도쿄가 확대된 미국의 요소 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_measure_distance2.png)

## 2단계: 원형 도구 선택

뷰의 특정 영역이나 위치로 확대한 후 뷰 툴바에서 원형 도구를 선택한 다음 뷰를 클릭하고 대각선으로 끕니다. 뷰에서 끌 때 나타나는 원의 오른쪽에 측정된 거리가 나타납니다.

원형 도구를 사용하는 방법에 대한 자세한 내용은 [마크 선택](https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_pan_zoom.htm#Select)을 참조하십시오.

**참고:** 측정된 거리가 표시되지 않으면 뷰에서 위치나 영역으로 더 확대해야 합니다.

![중심부를 중심으로 반경 20마일의 원형으로 표현된 도쿄의 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_measure_distance3.png)

**참고:** 뷰 툴바를 숨긴 경우 키보드에서 **S** 키를 눌러 원형 도구를 사용할 수 있습니다.

끌기를 하면 원형 도구의 반경 내에 위치한 마크가 선택됩니다. 이 예제에서 반경은 100마일이고 중심은 자카르타에 있습니다. 즉, 이 데이터에 따르면 선택된 모든 지진(25개)이 지난 10년 동안 자카르타를 중심으로 약 100마일 내에서 발생했습니다.

![세 개의 관심 지점을 표시한 일본 도쿄의 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_measure_distance4.png)

## 측정 정밀도

기본적으로 반경 도구 측정값에는 작은 오차 범위가 있기 때문에 맵 투영에서 적도로부터 멀어질수록 거리가 과장되고 늘어납니다. 즉, 반경 도구로 대략적인 거리만 측정할 수 있습니다.

반경 도구는 적도에 가까울수록, 그리고 뷰를 더 확대할수록 거리를 더 정확하게 측정할 수 있습니다.

**참고:** 뷰를 지나치게 많이 축소하면 측정이 정확하지 않을 수 있기 때문에, 이 경우 원형 도구가 측정된 거리를 표시하지 않도록 설계되어 있습니다.

## 측정 단위 변경

기본적으로 통합 문서 로캘에 따라 원형 도구가 거리 측정에 사용하는 단위가 결정됩니다. 통합 문서 로캘이 야드파운드법을 사용하는 국가로 설정되어 있는 경우 원형 도구는 피트 및 마일 단위로 거리를 측정합니다. 통합 문서 로캘이 미터법을 사용하는 국가로 설정되어 있는 경우 원형 도구는 미터 및 킬로미터 단위로 거리를 측정합니다.

통합 문서의 맵 뷰에 대한 거리를 측정할 때 원형 도구가 사용하는 단위를 변경할 수 있습니다.

단위를 변경하려면 맵 \> 맵 옵션을 선택합니다. 단위에서 드롭다운 메뉴를 클릭하고 다음을 선택합니다.

- 미터 및 킬로미터 단위로 거리를 측정하려면 메트릭을 선택합니다.
- 피트 및 마일 단위로 거리를 측정하려면 미국을 선택합니다.
- 통합 문서 로캘에 따라 측정 단위를 결정하려면 자동을 선택합니다.

선택한 단위가 통합 문서에 저장되고 맵 뷰를 Tableau Server, Tableau Cloud 또는 Tableau Public에 게시할 경우 해당 단위가 유지됩니다.

## 참고 항목:

[맵 배율 표시](https://help.tableau.com/current/public/desktop/ko-kr/maps_customize_interaction.htm#scale)
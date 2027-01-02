---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 904bf2d8b8f69f81107baf124627586ba4f1b5156a92fabdd0473f0c35e9bbf4
title: Tableau의 매핑 작업 영역
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_workspace.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b4c687aec9371b9916ca756b549319358f59e1a2fc9f3ff5037985272ca7c61
description: Understand the elements of the Tableau mapping workspace.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau의 매핑 작업 영역

Tableau의 매핑 작업 영역은 다음과 같은 요소로 구성됩니다.

  

![6개 지점으로 레이블 지정된 맵 작업 영역입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace1.png)

## ![1번 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace_number1.png) 데이터 패널

데이터 패널은 위치 데이터를 차원 및 측정값으로 구성합니다. 일반적으로 위치 필드(예: 국가, 시/도 및 도시 이름)는 차원이어야 하며 위도 및 경도 필드는 측정값이어야 합니다. 하지만 일부 시나리오에서는 위도 및 경도 필드가 차원일 수 있습니다.

데이터 패널에서 위치 필드 옆에 있는 지구본 아이콘은 해당 필드에 지리적 역할이 할당되었음을 의미합니다. 자세한 내용은 [지리적 역할 할당](https://help.tableau.com/current/public/desktop/ko-kr/maps_geographicroles.htm)을 참조하십시오.

![지리적 역할이 적용된 필드를 가리키는 설명선이 있는 데이터 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace2.png)

**A**: 지구본 아이콘 - 필드가 지리적 필드이며 Tableau에 의해 자동 매핑될 수 있음을 나타냅니다.

**B**: 위치 필드 - 위치 이름인 경우가 많은 이러한 범주형 필드는 차원 아래에서 찾을 수 있으며, 대개 Tableau에서 인식됩니다.

**C**: 생성된 위도 및 경도 필드 - 데이터 원본에 지리적 필드가 있으면 Tableau에서 위도 및 경도 필드가 생성되는 경우가 있습니다. 이러한 생성된 필드를 사용하여 맵을 작성하거나 고유한 위도 및 경도 필드를 포함할 수 있습니다.

## ![2번 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace_number2.png) 마크 카드

마크 카드에서 맵 뷰의 세부 수준 및 시각적 상세 수준을 제어할 수 있습니다. 마크 카드에서 위치를 세부 정보로 끌어 놓아 세부 수준을 높이거나, 필드를 색상, 크기 또는 레이블로 끌어 놓아 시각적 세부 수준을 높이거나, 맵 유형을 요소 맵에서 다각형 맵으로 변경할 수 있습니다.

![마크 카드에는 마크 유형을 변경하거나, 레이블을 추가하거나, 세부 정보를 추가할 수 있는 마크 카드의 영역을 가리키는 설명선이 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace3.png)

**A**: 위치 필드를 세부 정보에 추가하여 맵을 만들고 뷰에 세부 수준을 추가합니다.

**B**: 요소 맵에 대해 자동 마크 유형을 선택하고 다각형(채워진) 맵에 대해 맵 마크 유형을 선택합니다.

**C**: 필드를 색상, 크기 및 레이블에 추가하여 뷰에서 마크(데이터 요소)의 시각적 세부 수준을 변경합니다.

## ![3번 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace_number3.png) 뷰 툴바

뷰 툴바에는 맵 데이터를 탐색하는 데 필요한 여러 도구가 있습니다.

![맵 작업 영역 도구 모음입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace4.png)

**A**: 맵 검색 아이콘을 사용하여 맵에서 위치를 검색합니다.

**B**: 더하기와 빼기 아이콘을 사용하여 맵을 확대하고 축소합니다.

**D**: 영역 확대/축소 아이콘을 사용하여 맵의 특정 영역을 확대합니다.

**E**: 이동 아이콘을 사용하여 맵을 이동합니다.

**F**: 선택 도구를 사용하여 직사각형, 원 또는 자유형 영역 내의 데이터 요소를 선택합니다. 원 선택 도구로 거리를 측정할 수도 있습니다. 자세한 내용은 [맵에서 데이터 요소와 위치 간의 거리 측정](https://help.tableau.com/current/public/desktop/ko-kr/maps_measure_distance.htm)을 참조하십시오.

## ![4번 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace_number4.png) 맵 메뉴

맵 메뉴에는 여러 가지 지도 관련 옵션이 있습니다.

- **맵** > **배경 맵**을 선택하여 맵 서비스(예: Mapbox 또는 WMS 서버)를 추가하거나 통합 문서에서 사용할 수 있는 배경 맵 간을 전환합니다. 자세한 내용은 [고유한 배경 맵 가져오기](https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm#Import)를 참조하십시오.
- **맵** > **배경 이미지**를 선택하여 뷰에 배경 맵 대신 정적인 이미지를 추가합니다.
- **맵** > **지오코딩**을 선택하여 Tableau가 인식하지 못하는 위치를 통합 문서로 가져옵니다. 자세한 내용은 [Tableau가 인식하지 못하는 위치 지오코딩 및 맵에 해당 위치 그리기](https://help.tableau.com/current/public/desktop/ko-kr/custom_geocoding.htm)를 참조하십시오.
- **맵** > **위치 편집**을 선택하여 위치 데이터를 Tableau 맵 데이터와 일치하도록 편집합니다. 자세한 내용은 [알 수 없거나 모호한 위치 편집](https://help.tableau.com/current/public/desktop/ko-kr/maps_editlocation.htm)을 참조하십시오.
- **맵** > **맵 계층**을 선택하여 배경 맵 스타일을 사용자 지정하거나, 맵 계층을 추가 또는 제거하거나, 미국 데이터 계층을 추가합니다. 자세한 내용은 [맵 디자인 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm)을 참조하십시오.
- **맵** > **맵 옵션**을 선택하여 사용자가 이동 및 확대/축소를 수행할 수 있는지, 위치를 검색할 수 있는지, 뷰 툴바를 사용할 수 있는지를 제어합니다. 자세한 내용은 [맵과 상호 작용하는 방식 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/maps_customize_interaction.htm)을 참조하십시오.

## ![5번 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace_number5.png) 열 및 행 선반

열 및 행 선반은 위도 및 경도 필드를 배치하는 장소입니다. 사용자가 지정한 위도 및 경도 필드인지, 아니면 Tableau에서 생성된 필드인지에 관계없이 경도는 열 선반에 배치되고 위도는 행 선반에 배치됩니다.

![Tableau 워크시트의 행과 열 선반입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace5.png)

## ![6번 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_workspace_number6.png) 맵 비주얼리제이션

이것이 사용자의 맵입니다. 맵을 변경하면 비주얼리제이션이 업데이트됩니다. 비주얼리제이션은 동적이며 상호 작용할 수 있습니다. 각 위치에 대한 자세한 정보를 보려면 마크를 마우스오버하십시오. 마크 카드의 도구 설명 단추를 사용하여 도구 설명에 표시되는 정보를 편집할 수 있습니다. 자세한 내용은 [마크에 도구 설명 추가](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties.htm#TooltipProp) 및 [도구 설명 안에 뷰 만들기(도구 설명 비주얼리제이션)](https://help.tableau.com/current/public/desktop/ko-kr/viz_in_tooltip.htm)를 참조하십시오.

  

매핑 작업 영역에서 사용할 수 있는 옵션 외에도 Tableau는 데이터 분석을 위한 다른 많은 옵션을 제공합니다. 예를 들어 [사용자 지정 영역 만들기](https://help.tableau.com/current/public/desktop/ko-kr/maps_custom_territories.htm), [뷰에서 데이터 필터링](https://help.tableau.com/current/public/desktop/ko-kr/filtering.htm), [매개 변수 설정](https://help.tableau.com/current/public/desktop/ko-kr/parameters_create.htm), [집합 만들기](https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_sets_create.htm) 등을 수행할 수 있습니다.

## 참고 항목

[Tableau에서 매핑 시작하기](https://help.tableau.com/current/public/desktop/ko-kr/buildexamples_maps.htm)
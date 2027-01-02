---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 242609aa4a4505eb3fca70e099ec58890f9c4c4ce92bcc3f474e0b1c59b3558e
title: 맵과 상호 작용하는 방식 사용자 지정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_customize_interaction.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_customize_interaction.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f4f0db8dd62b108f5d0af6fc7c7715f8802312a1df2868da7a26b97d02fdace
description: Customize how people interact with a map, including scale, search, pan, and zoom.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵과 상호 작용하는 방식 사용자 지정

맵 뷰를 만드는 경우 뷰에서 탐색을 수행하고 상호 작용할 수 있는 다양한 기본 방식이 있습니다. 뷰를 zoom in 및 zoom out하고, 이동하고, 마크를 선택하고, 맵 검색으로 전 세계의 장소를 검색할 수 있습니다.

하지만 잠재 고객이 맵과 상호 작용하는 방식 중 일부를 제한하고 싶은 경우가 있습니다.

맵 옵션 대화 상자를 사용하여 다음과 같은 방법으로 잠재 고객이 뷰와 상호 작용하도록 사용자 지정할 수 있습니다.

## 맵 배율 표시

사용자가 데이터 요소 간의 거리를 파악할 수 있도록 맵에 배율을 표시할 수 있습니다. 이 배율은 뷰 오른쪽 아래에 나타나며 맵을 확대하거나 축소하면 업데이트됩니다.

**참고**: 맵 배율이 플라 카레(Plate Carrée)를 사용하는 WMS과 같은 웹 메르카토르 이외의 투영에 표시되지 않습니다.

맵에 맵 배율을 표시하려면 다음을 수행합니다.

1. 맵 \> 맵 옵션을 선택합니다.
2. 뷰에 표시되는 맵 옵션 대화 상자에서 맵 배율 표시를 선택합니다.
3. 단위에서 드롭다운을 클릭하고 원하는 측정 단위를 선택합니다.

- 측정값을 미터 및 킬로미터 단위로 표시하는 배율이 필요한 경우 미터를 선택합니다.
- 측정값을 피트 및 마일 단위로 표시하는 배율이 필요한 경우 미국을 선택합니다.
- 통합 문서 로캘에 따라 측정 단위를 결정하려면 자동을 선택합니다.
    
    **참고**: 이 설정은 원형 도구가 거리 측정에 사용하는 단위도 결정합니다. 자세한 내용은 맵 뷰에서 데이터 요소와 위치 간의 거리 측정 항목에서 [측정 단위 변경](https://help.tableau.com/current/public/desktop/ko-kr/maps_measure_distance.htm#units)을 참조하십시오.

## 맵 검색 숨기기

맵 검색 아이콘을 숨겨 잠재 고객이 맵 뷰에서 위치를 검색할 수 없게 할 수 있습니다.

맵 검색 아이콘을 숨기려면:

1. 맵 \> 맵 옵션을 선택합니다.
2. 뷰에 표시되는 맵 옵션 대화 상자에서 맵 검색 표시를 선택 취소합니다.

**참고:** 맵 검색 아이콘을 숨기면 웹에 게시된 뷰에 대해 위치 찾기 단추도 숨겨집니다. 위치 찾기 단추에 대한 자세한 내용은 [맵에서 데이터 탐색](https://help.tableau.com/current/public/desktop/ko-kr/maps_explore.htm)을 참조하십시오.

## 뷰 툴바 숨기기

맵 뷰에서 뷰 툴바를 숨기면 잠재 고객이 맵을 현재 위치에 잠그거나 모든 데이터를 표시하도록 맵을 zoom할 수 없게 됩니다.

뷰 툴바를 숨기려면:

1. 맵 \> 맵 옵션을 선택합니다.
2. 뷰에 표시되는 맵 옵션 대화 상자에서 뷰 툴바 표시를 선택 취소합니다.

**참고:** 뷰 툴바를 숨긴 경우에도 여전히 바로 가기 키를 사용하여 뷰를 zoom in 및 zoom out하고, 이동하고, 마크를 선택할 수 있습니다. 자세한 내용은 [마크 선택 및 탐색에 대한 바로 가기](https://help.tableau.com/current/public/desktop/ko-kr/shortcut.htm#Shortcuts_marks)를 참조하십시오.

## 이동 및 Zoom 해제

맵 뷰 뿐만 아니라 배경 이미지에서 이동 및 Zoom in을 해제하여 잠재 고객이 뷰를 이동하거나 zoom in 또는 zoom out할 수 없게 만들 수 있습니다.

이동 및 Zoom을 해제하려면:

1. 맵 \> 맵 옵션을 선택합니다.
2. 뷰에 표시되는 맵 옵션 대화 상자에서 이동 및 Zoom 허용을 선택 취소합니다.

이동 및 Zoom을 해제한 경우 뷰 툴바에서 이동 도구와 모든 zoom 컨트롤이 제거되고 직사각형 도구가 기본 도구가 됩니다. 뷰의 zoom in 및 zoom out 또는 이동을 위한 바로 가기 키가 더 이상 작동하지 않습니다. 맵 검색 아이콘을 숨기지 않은 경우 여전히 맵 검색 상자로 위치를 검색하여 뷰를 탐색할 수 있습니다.

## 참고 항목:

[맵에서 위치 검색](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsearch.htm)

[뷰 확대/축소 및 이동과 마크 선택](https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_pan_zoom.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d26a107adc08a09eb6bfa696f6a6cea81a9289e1fb872f2337a500138ac4f593
title: 뷰의 데이터 탐색 및 검사
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/data_explore_analyze_interact.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/data_explore_analyze_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ea87db5fad58bd75c5f149353c7bacb93bb349f11e1f1bea6739deb342e0d11
description: Explore and inspect data in a view using mark selection, tooltips, and analytics objects.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰의 데이터 탐색 및 검사

뷰를 탐색 및 분석할 준비가 되면 관심 데이터를 격리할 수 있도록 도와주는 다양한 동적 데이터 검사 도구가 제공됩니다. 예를 들어 조밀한 데이터 뷰가 있는 경우 특정 영역에 포커스를 설정하고, 이상값 그룹을 선택하고, 각 마크에 대한 기초 데이터 원본 행을 볼 수 있습니다.

## 마크를 선택하여 뷰의 데이터 요소 하이라이트

뷰에 하이라이트를 추가하는 가장 간단한 방법은 하이라이트할 마크를 선택하는 것입니다. 뷰에서 수동으로 마크를 선택하면 다른 모든 마크는 흐리게 표시되어 선택한 마크가 강조됩니다. 선택 내용은 통합 문서와 함께 저장됩니다.

선택 도구를 사용하는 방법에 대한 자세한 내용은 [마크 선택](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_pan_zoom.htm#Select)을 참조하십시오. 또한 [범례 하이라이트](https://help.tableau.com/current/pro/desktop/ko-kr/actions_highlight_colorlegend.htm), [컨텍스트에 맞는 데이터 요소 하이라이트](https://help.tableau.com/current/pro/desktop/ko-kr/actions_highlight_highlighter.htm), [하이라이트 툴바 단추](https://help.tableau.com/current/pro/desktop/ko-kr/actions_highlight_toolbar.htm) 및 [하이라이트 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_highlight.htm)을 참조하십시오.

키보드에서 Ctrl 키(Mac의 경우 Command 키)를 누른 상태로 각 마크를 선택하면 여러 마크를 선택할 수 있습니다. 고급 선택 도구 중 하나를 사용하여 특정 모양 안의 마크를 선택할 수도 있습니다.

![뷰에서 여러 마크를 선택하는 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/select_marks_highlight.gif)

마크 및 머리글을 선택하여 뷰에 표시되는 항목을 필터링할 수도 있습니다. 자세한 내용은 [뷰에서 데이터 요소를 유지하거나 제외하도록 선택](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#SelectData) 및 [머리글을 선택하여 데이터 필터링](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#SelectHeaders)을 참조하십시오.

## 도구 설명을 사용하여 선택된 마크 분석

뷰에서 하나 이상의 마크를 선택하고 계속해서 동일한 지점을 마우스오버하는 경우 나타나는 도구 설명에서 데이터 검토를 위한 다양한 옵션을 사용할 수 있습니다.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 버전</b></td><td><b>웹 버전</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/inspectdata_select_marks1.png" alt="Tableau Desktop의 도구 설명 예"></p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/inspectdata_select_marks_web.png" alt="웹 작성의 도구 설명 예"></p></td></tr></tbody></table>

도구 설명은 뷰의 마크에 대한 추가적인 정보를 제공하며 다음과 같은 데이터 분석 옵션을 제공합니다.

- 뷰에서 선택한 마크만 유지합니다. ![이 항목만 유지](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/inspectdata_select_marks5.png)
    
    자세한 내용은 [뷰에서 데이터 요소를 유지하거나 제외하도록 선택](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#SelectData)을 참조하십시오.
- 뷰에서 선택한 마크를 제외합니다. ![제외](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/inspectdata_select_marks6.png)
    
    자세한 내용은 [뷰에서 데이터 요소를 유지하거나 제외하도록 선택](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#SelectData)을 참조하십시오.
- 선택한 마크를 기반으로 그룹을 만듭니다. ![클립 아이콘](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/inspectdata_select_marks7.png) 자세한 내용은 [데이터를 그룹화하여 데이터 오류 해결 또는 차원 멤버 결합](https://help.tableau.com/current/pro/desktop/ko-kr/sortgroup_groups.htm)을 참조하십시오.
- 선택한 마크를 포함하는 집합을 만듭니다(Tableau Desktop만 해당). ![집합 아이콘](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/inspectdata_select_marks8.png) 자세한 내용은 [집합 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/sortgroup_sets_create.htm)를 참조하십시오.
- 선택한 마크의 기초 데이터를 표시합니다.![기초 데이터 보기 아이콘](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/inspectdata_select_marks9.png) 자세한 내용은 [기초 데이터 보기](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_viewdata.htm)를 참조하십시오.

도구 설명 관련 정보는 [도구 설명](https://help.tableau.com/current/pro/desktop/ko-kr/view_parts.htm#Tooltips)을 참조하십시오.

관련 분석 도구에 대한 자세한 내용은 [뷰 확대/축소 및 이동과 마크 선택](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_pan_zoom.htm), [실행 취소 및 다시 실행](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_undo.htm), 및 [축 연장선](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_droplines.htm)을 참조하십시오.

## 도구 설명의 범주로 데이터 하이라이트

도구 설명에 불연속형(범주형) 차원이나 측정값을 포함시키고 이를 사용하여 뷰에서 동일한 값을 갖는 마크를 선택할 수 있습니다. 워크시트에 도구 설명 선택 항목이 설정되어 있는 경우 이러한 필드를 마우스오버하면 필드가 밑줄 적용 텍스트로 표시됩니다. 도구 설명을 클릭하면 뷰에서 동일한 값을 갖는 모든 마크가 선택됩니다.

아래 예에서 도구 설명의 Bill Shonely(Customer Name 값)를 클릭하면 뷰에서 Bill Shonely를 고객으로 포함하는 모든 마크가 선택되고 다른 모든 마크는 흐리게 표시됩니다.

![도구 설명 필터 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tooltipselection2.png)

이 기능을 설정하거나 해제하려면 도구 설명 편집 대화 상자에서 범주로 선택 허용 확인란을 선택합니다. 도구 설명 속성 설정에 대한 자세한 내용은 [마크에 도구 설명 추가](https://help.tableau.com/current/pro/desktop/ko-kr/viewparts_marks_markproperties.htm#TooltipProp)을 참조하십시오.

## 맵에서 데이터 탐색

Tableau 맵을 사용하면 전 세계를 대상으로 위치를 빠르게 찾고 데이터를 분석할 수 있습니다. 맵 뷰에서 탐색을 수행하고 상호 작용할 수 있는 다양한 방식이 있습니다. 뷰 툴바를 사용하여 뷰를 확대 및 축소하고, 이동하고, 마크를 선택하고, 맵 검색으로 전 세계의 장소를 검색할 수 있습니다.

![Tableau 맵 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/zoom_pan_maps_srvr.png)

자세한 내용은 [맵에서 데이터 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/maps_explore.htm), [맵에서 위치 검색](https://help.tableau.com/current/pro/desktop/ko-kr/maps_mapsearch.htm) 및 [맵에서 데이터 요소와 위치 간의 거리 측정](https://help.tableau.com/current/pro/desktop/ko-kr/maps_measure_distance.htm)을 참조하십시오.

## 뷰에 분석 개체 추가(추세선, 예측, 참조선 및 참조 추가)

작업 영역 왼쪽에 나타나는 분석 패널에서 참조선, 박스 플롯, 추세선 예측 및 기타 항목을 뷰로 끌어 옵니다. 데이터 패널과 분석 패널 간을 전환하려면 사이드 바 맨 위에 있는 탭을 클릭합니다. 자세한 내용은 [뷰에 고급 분석 적용(분석 패널)](https://help.tableau.com/current/pro/desktop/ko-kr/environ_workspace_analytics_pane.htm)을 참조하십시오.

![분석 패널](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/environ_analytics_pane.png)

Tableau Desktop 분석 패널

Tableau Desktop에서 뷰에 분석 개체를 추가할 수 있는 옵션은 분석 패널이나 메뉴 또는 뷰의 컨텍스트에서 사용할 수 있습니다. 예를 들어 축을 편집할 때 참조선과 구간을 사용할 수 있으며 분석 메뉴에서 추세선과 예측을 사용할 수 있습니다.

분석 패널은 다양한 옵션에 대한 끌어 놓기 액세스를 제공합니다.

웹에서 대부분의 분석 개체는 분석 패널에서 사용할 수 있습니다.

## 다시 계산된 라인으로 마크 데이터 비교

뷰에 평균 라인, 상수 라인, 추세선, 참조선이나 분포 라인 또는 구간 같은 분석 개체가 있는 경우 뷰에서 하나 이상의 마크를 선택하면 선택한 마크의 분석 데이터를 즉시 뷰의 모든 데이터와 비교할 수 있습니다.

예를 들어 추세선을 포함하는 뷰에서 마크를 선택하면 값이 선택된 마크로만 결정되는 다시 계산된 두 번째 추세선이 만들어지므로 해당 추세를 전체 트랜드와 비교할 수 있습니다.

![다시 계산된 추세선으로 2개의 뷰 비교](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/inspectdata_select_marks2.png)

분석 개체가 포함된 뷰에서 마크를 선택하면 기본적으로 다시 계산된 라인이 표시됩니다. Tableau Desktop에서 다시 계산된 라인이 만들어지지 않게 하려면 설정을 해제할 수 있습니다.

**다시 계산된 라인 해제(Tableau Desktop만 해당):**

1. 뷰에서 추세선 같은 분석 개체를 선택한 다음 편집을 클릭합니다.
2. **편집** 대화 상자에서 하이라이트되거나 선택된 데이터 요소의 다시 계산된 라인을 표시합니다 옵션을 선택 취소합니다.
    
    ![편집 대화 상자 선택 항목](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/inspectdata_select_marks3.png)

또는 뷰에서 분석 개체를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 재계산된 라인 표시를 선택 취소할 수도 있습니다.

뷰로 돌아가 마크를 선택하거나 하이라이트하면 다시 계산된 라인이 나타나지 않습니다. 자세한 내용은 [하이라이트 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_highlight.htm)을 참조하십시오.

### 다시 계산된 라인 및 하이라이트 동작

다시 계산된 라인은 워크시트 및 대시보드의 하이라이트 동작에서도 작동합니다.

예를 들어 대시보드에서 하이라이트 동작을 만드는 경우 한 시트에서 마크를 선택하면 대시보드의 다른 시트에서도 마크가 하이라이트됩니다. 이러한 다른 시트에 추세선, 참조선 또는 기타 분석 개체가 있는 경우 뷰가 업데이트될 때 다시 계산된 라인이 나타납니다.

![다시 계산된 라인 및 하이라이트 동작 예](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/inspectdata_select_marks4.png)

## 데이터 세부 정보를 사용하여 비주얼리제이션 정보 표시

2019.3부터 Tableau Server 및 Tableau Cloud에서 Data Management 제공의 일부로 Tableau Catalog를 사용할 수 있습니다. 사용자 환경이 Tableau Catalog를 사용하도록 설정된 경우 데이터 세부 정보 패널을 사용하여 비주얼리제이션 정보를 볼 수 있습니다. Tableau Catalog에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.

게시된 뷰를 살펴보고 있고 사용자 환경이 Tableau Catalog를 사용하도록 설정된 경우 통합 문서 및 대시보드의 뷰 위에 있는 툴바에서 데이터 세부 정보를 선택하여 뷰에 사용된 데이터에 대한 정보를 볼 수 있습니다. 세부 정보에는 다음이 포함됩니다.

- 지난 12주 동안 시트 또는 대시보드를 본 횟수를 보여 주는 스파크라인
- 통합 문서에 대한 정보(이름, 프로젝트, 작성자, 수정한 날짜, 데이터 품질 경고)
- 시트 또는 대시보드에 사용된 데이터 원본
- 사용 중인 필드 목록. 필드 메타데이터(예: 설명 또는 계산)를 보려면 필드를 선택합니다.

![데이터 세부 정보 예제 패널](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_data_details_sparkline.png)

데이터 세부 정보 패널의 링크를 통해 해당 항목으로 이동할 수 있습니다. 항목은 별도의 창에 열립니다.

뷰, 통합 문서 또는 대시보드에서 사용된 데이터의 계보에 데이터 품질 경고가 있는 경우 데이터 세부 정보 탭에 안에 흰색 느낌표가 있는 파란색 원이 표시됩니다. 데이터 세부 정보 탭을 클릭한 다음 데이터 품질 경고를 클릭하여 경고의 세부 정보를 확인합니다.

![데이터 품질 경고 세부 정보 보기](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_data_details_dqw.png)

### 명확한 표시 유형의 데이터 품질 경고

예를 들어 데이터 항목 소유자 또는 관리자가 데이터 품질 경고에 중요 태그를 지정한 경우

- 영향을 받는 데이터를 사용하는 게시된 뷰를 여는 모든 사용자에게 데이터 세부 정보 패널로 연결되는 링크가 있는 알림이 나타납니다.  
      
    ![뷰에 표시된 데이터 품질 경고 정보 메시지](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_dqw_hv_alert.png)
- 데이터 세부 정보 패널(및 Tableau의 다른 위치)에서 노란색 경고 기호를 사용하여 경고의 표시 유형을 올릴 수 있습니다.  
      
    ![데이터 세부 정보 패널의 명확한 표시 유형 데이터 품질 경고](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_dqw_hv_datadet.png)

### 필드는 업스트림 설명을 표시할 수 있음

뷰에 사용된 필드에 통합 문서의 설명이 없는 경우 Catalog가 업스트림에 있는 필드 또는 열의 설명을 조회하여 표시할 수 있습니다(있는 경우). 게시된 데이터 원본이 업스트림이고 이 필드에 대한 설명이 있는 경우 데이터 세부 정보 패널에 해당 필드 설명이 표시됩니다. 그렇지 않으면 이 필드는 업스트림 테이블에서 참조하는 열의 설명을 표시합니다.

필드가 업스트림 원본에서 설명을 가져오는 경우 설명 옆에 설명을 가져온 위치를 알려주는 정보 아이콘이 나타납니다.

![설명의 출처를 알려주는 정보 아이콘 텍스트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dm_data_details_description.png)

계산된 필드, 그룹 필드 또는 집합 필드와 같은 일부 필드는 업스트림 원본의 설명을 표시하는 것을 지원하지 않습니다. 또한 통합 문서 및 데이터 원본은 업스트림 필드 또는 열 설명을 표시하는 것을 지원하지 않습니다.

설명 추가에 대한 자세한 내용은 [웹 콘텐츠 관리](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm#add-or-edit-descriptions)에서 "설명 추가 또는 편집"을 참조하십시오.

## 이 섹션의 다른 문서
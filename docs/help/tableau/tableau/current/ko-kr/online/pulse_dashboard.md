---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51e242e833535b94818535536e5d16771fa7e494efc31abd9c89dc18069489dc
title: Tableau Pulse 메트릭 및 대시보드를 사용한 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/ko-kr/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d759713d4829c0c67aa618062cbdbcf3fc2507aefc6fde873497757e6cdc7bc7
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Pulse 메트릭 및 대시보드를 사용한 작업

Pulse 대시보드 개체를 사용하여 Tableau Pulse 메트릭을 대시보드로 가져오고 대시보드에 사용된 데이터를 기반으로 권장 메트릭을 만들 수 있습니다.

## 대시보드에 메트릭 추가

대시보드에서 다른 콘텐츠와 함께 메트릭을 표시하려면 Pulse 메트릭 개체를 추가하면 됩니다. 대시보드에 추가할 수 있는 메트릭은 통합 문서에서 사용하는 것과 동일한 게시된 데이터 원본에 연결되는 메트릭입니다. 대시보드 개체에 대한 자세한 내용은 [대시보드 개체 추가 및 해당 옵션 설정](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_create.htm#add-dashboard-objects-and-set-their-options)을 참조하십시오.

1. 대시보드의 개체 섹션에서 Pulse 메트릭 개체를 대시보드로 끌어다 놓습니다.
2. 해당 정의를 기반으로 하는 메트릭 목록을 보려면 메트릭 정의를 선택합니다. 표시된 메트릭 정의가 없는 경우 Tableau Pulse에서 메트릭 정의를 만듭니다.
3. 메트릭을 선택합니다.
4. 메트릭 표시의 경우 전체 카드를 표시할지, 아니면 간략한 카드를 표시할지 선택합니다.
5. Tableau Pulse 홈 페이지의 카드처럼 메트릭의 스타일을 사용 지정하려면 Tableau Pulse 스타일 사용을 켭니다. Tableau Pulse 스타일을 지정하면 둥근 모서리와 단층이 있는 테두리가 추가됩니다. 이 스타일 옵션을 사용하지 않으면 대시보드의 메트릭이 다른 테두리가 없는 대시보드 개체와 비슷해집니다.
6. 사용자가 대시보드 필터를 선택할 때 메트릭이 필터링되도록 하려면 필터 선택에 응답을 켭니다. Pulse 메트릭에 적용되는 필터를 이해하려면 [대시보드 필터가 Pulse 메트릭에 미치는 영향](#filters)을 참조하십시오.
7. Tableau Pulse 인사이트 탐색 페이지에 메트릭 카드를 연결하려면 Tableau Pulse에 연결을 켭니다. 이 링크를 선택하면 새 탭에서 열립니다.
8. 대시보드에 추가를 선택합니다.

Pulse 메트릭 개체를 추가한 후 개체의 상황에 맞는 메뉴에서 구성을 선택하여 메트릭을 변경하거나 설정을 조정할 수 있습니다.

![대시보드 개체의 상황에 맞는 메뉴](/tableau/current/ko-kr/online/ko-kr/Img/pulse_dashboard_object_configure.png)

### 대시보드 필터가 Pulse 메트릭에 미치는 영향

Pulse 메트릭이 대시보드 필터에 응답하도록 하려면 필터가 특정 조건을 충족해야 합니다.

- 필터의 데이터 원본이 메트릭 정의에 연결된 것과 동일해야 합니다.
- 필터는 메트릭 정의에 대해 조정 가능한 메트릭 필터입니다.
- 필터가 차원입니다. 대시보드의 시간 및 측정값 필터는 Pulse 메트릭을 필터링하지 않습니다.
- 필터는 노출 필터를 통해 적용되거나([뷰에 대화형 필터 표시](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#ShowFilter) 참조), 마크 또는 머리글에서 이 항목만 유지 또는 제외를 선택하여 적용됩니다([뷰에서 데이터 요소를 유지하거나 제외하도록 선택](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#SelectData) 참조). 시트 간에 정보를 전송하는 필터 동작([필터 동작](https://help.tableau.com/current/pro/desktop/ko-kr/actions_filter.htm) 참조)은 Pulse 메트릭을 필터링하지 않습니다.

대시보드에 동일한 차원에 대한 필터가 여러 개 있는 경우 Pulse 메트릭은 다음 규칙에 따라 필터 조합에 응답합니다.

- 두 필터 집합이 모두 특정 값을 포함하거나 모두 특정 값을 제외하는 경우, 선택된 값들의 합집합이 해당 메트릭에 적용됩니다. 즉, 필터 1에 값 A와 B가 포함되고 필터 2에 값 B와 C가 포함된 경우 A, B 및 C에 대한 필터가 메트릭에 적용됩니다.
- 필터 1에 포함된 값 집합을 필터 2에서 제외하는 경우, 두 필터의 효과가 상쇄되어 해당 메트릭에는 필터가 적용되지 않습니다.
- 필터 1은 값을 포함하는 필터이고 필터 2는 값을 제외하는 필터이며, 이들 값이 서로 같지 않은 경우 상쇄되지 않는 값이 메트릭에 적용됩니다. 즉, 필터 1에 A, B, C가 포함되고 필터 2에 A와 B가 제외되는 경우 포함되는 유일한 값은 C입니다.
- 필터 1의 모든 값을 포함 또는 제외로 선택하면 필터 없음과 동일하게 처리됩니다. 따라서 선택이 이루어진 필터 2만 메트릭에 적용됩니다.

## 대시보드에 대한 권장 메트릭 보기

메트릭 정의를 만들 때 보다 빠르게 시작하려면 대시보드에 표시되는 권장 메트릭 목록을 기반으로 메트릭 정의를 만들 수 있습니다.

1. 메트릭 정의를 생성하려는 대시보드를 열어 둔 상태에서 툴바의 데이터 가이드 단추를 선택합니다.
2. 대시보드에서 사용하려는 데이터가 있는 비주얼리제이션을 선택합니다.
    
    데이터 가이드는 이 비주얼리제이션에 권장되는 메트릭을 표시합니다. 비주얼리제이션의 데이터가 메트릭 요구 사항에 얼마나 잘 부합하는지에 따라 권장 메트릭이 표시되지 않을 수도 있습니다. 데이터 가이드가 전체 메트릭을 권장할 수 없는 경우에는 권장 측정값 또는 차원을 표시하거나 연결에 사용되는 기본 데이터 원본을 표시할 수 있습니다.  
      
    ![권장 메트릭을 표시하는 데이터 가이드 패널](/tableau/current/ko-kr/online/ko-kr/Img/pulse_data_guide_bootstrapping.png)
3. Tableau Pulse에서 구성할 권장 사항을 선택합니다.
4. 권장 사항은 Tableau Pulse 정의 편집기에 미리 채워져 있습니다. 정의 설정을 마치려면 [핵심 정의 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#create)을 참조하십시오.
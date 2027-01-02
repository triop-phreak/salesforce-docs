---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c8d51092a78d03815f45a6afd3867b74a2210a449cd8fa32d6b476a06498319
title: Tableau Pulse에서 수동 목표 및 임계값 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/ko-kr/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0437e01cce742e40ae702faa07dd00d3d66553dcee786b48d56cb030f6b6acb2
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Pulse에서 수동 목표 및 임계값 설정

Tableau Pulse를 사용하면 중요한 메트릭을 추적하고 이메일이나 Slack 등 작업 중인 곳에서 바로 업데이트를 받을 수 있습니다. Tableau Pulse에서 목표 또는 임계값을 설정하면 해당 값에 상대적인 메트릭의 진행 상황을 추적할 수 있습니다. 목표의 경우 Tableau Pulse는 목표 값에 대한 메트릭의 진행 상황을 보여줍니다. 목표 달성률 인사이트가 설정되어 있으면 해당 기간 말까지 메트릭이 목표를 달성할 것으로 예상되는지 여부도 확인할 수 있습니다. 임계값의 경우 Tableau Pulse는 메트릭이 임계값과 얼마나 차이가 있는지 보여줍니다.

Tableau Pulse에서 목표와 임계값을 정의하는 방법에는 데이터 원본의 일부로 정의하거나 수동으로 정의하는 두 가지 방법이 있습니다. 데이터 원본 목표 및 임계값은 메트릭 정의에 따라 설정됩니다. 이러한 목표 및 임계값은 데이터 원본의 필드를 사용하여 필터링할 수 있는 동적 값을 표시합니다. 데이터 원본 목표 및 임계값에 대해 자세히 알아보려면 [데이터 원본 목표 및 임계값 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#ds-goal)을 참조하십시오.

수동 목표 또는 임계값은 개별 메트릭에 설정되며 단일 고정 숫자입니다. 데이터 원본 목표 또는 임계값이 있는 메트릭에 수동 목표 또는 임계값을 설정하면 수동 값이 데이터 원본 값보다 우선 적용됩니다. 만든 수동 목표 또는 임계값은 메트릭을 보는 모든 사람에게 표시됩니다.

## 수동 목표 또는 임계값 만들기

수동 목표 또는 임계값을 만들면 현재 메트릭에 적용된 필터를 기반으로 수동 목표가 설정됩니다. 예를 들어, 월별 누계 메트릭에는 월별 목표 값이 있습니다.

1. 이메일이나 Slack 요약문 또는 Tableau Pulse 홈 페이지에서 메트릭을 엽니다.
2. 오른쪽 위에 있는 동작 메뉴(...)를 선택합니다.
3. 목표 또는 임계값 설정을 선택합니다. 데이터 원본 목표 또는 임계값이 있는 경우 옵션은 목표 또는 임계값 재정의입니다.
4. 유형에서 목표 또는 임계값을 설정할지를 선택합니다.
5. 값을 입력합니다. 양수, 음수 또는 0을 입력할 수 있습니다.
6. 임계값을 설정하는 경우 부정적 범위에서 임계값 초과 또는 미만이 부정적인지를 선택합니다. 부정적 범위는 메트릭 차트에서 빨간색으로 음영 처리됩니다. 집계 메트릭 값이 이 범위에 진입하면 팔로워에게 알림이 전송됩니다. 자세한 내용은 [Tableau Pulse 알림 받기](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm)를 참조하십시오.
7. 목표 또는 임계값의 레이블을 변경하려면 **사용자 지정 목표 레이블** 아래에 이름을 입력합니다. 이 사용자 지정 레이블이 목표 진행률 표시기, 차트 및 인사이트에 나타납니다.
8. 저장을 선택합니다.

수동 목표 또는 임계값을 만든 후에는 Tableau Pulse 요약문과 Tableau Pulse 홈 페이지에서 볼 수 있습니다.

![30.0k 목표의 53.6%를 달성한 Tableau Pulse 메트릭입니다. 이 목표를 달성하기까지 9일이 남았습니다.](/tableau/current/ko-kr/online/ko-kr/Img/Pulse_goals.png)

값을 변경하려면 인사이트 탐색 페이지로 돌아가서 동작 메뉴(...)를 선택하고 목표 또는 임계값 편집을 선택합니다. 수동 목표 또는 임계값 설정 대화 상자에서 삭제를 선택할 수도 있습니다. 편집하거나 삭제하면 해당 메트릭을 팔로우하는 모든 사용자의 목표 또는 임계값이 변경됩니다.

## 수동 목표 또는 임계값을 만들거나 편집하거나 삭제할 수 있는 사용자 관리

기본적으로 모든 사용자가 목표 및 임계값을 만들거나 편집하거나 삭제할 수 있습니다. 메트릭 정의를 편집할 수 있는 액세스 권한이 있는 경우 수동 목표 및 임계값을 수정할 수 있는 사용자를 제한할 수 있습니다. 메트릭 정의의 사용 권한 설정에 대한 자세한 내용은 [정의, 수동 목표 및 임계값에 대한 편집 제한](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#edit-permissions)을 참조하십시오.

## 제한 사항 이해

마지막 완료 기간으로 필터링된 메트릭에 대해서는 수동 목표나 임계값을 설정할 수 없습니다. 여기에는 어제, 지난주, 지난달, 지난 분기 및 작년의 날짜 범위를 가진 메트릭이 포함됩니다.

메트릭 정의가 편집되면, 해당 정의를 기반으로 하는 모든 메트릭도 업데이트됩니다. 예를 들어, 다른 측정값이나 시간 차원을 사용하도록 정의를 편집하는 경우 메트릭 데이터가 변경되었더라도 기존의 수동 목표 및 임계값은 그대로 유지됩니다. 기존의 모든 수동 목표 또는 임계값을 검토하여 업데이트된 메트릭 데이터에 여전히 적합한지 확인합니다.
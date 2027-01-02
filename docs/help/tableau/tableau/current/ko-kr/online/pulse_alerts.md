---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6df5fead4e82c03ede0e5e44cc46c95b2969552f04c4203f7d0b8118b6649207
title: Tableau Pulse 알림 받기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d214a6669e7de7299b89495b44795136a2151a2e054909df8d21858102408a6f
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Pulse 알림 받기

Tableau Pulse는 팔로우하는 메트릭이 부정적 임계값 범위를 넘어서거나 새로운 부정적 추세가 있을 때 알려줍니다. 데이터의 중요한 변경 사항을 놓치지 않을 수 있도록 이러한 알림은 이메일과 Slack 요약문에 표시되고 모바일 알림으로 전송됩니다. 요약문 수신 빈도를 주별 또는 월별로 설정한 경우, 요약문이 수신되지 않는 날에 발견되는 모든 알림이 포함된 이메일 및 Slack 메시지를 Tableau Pulse에서 전송합니다.

## Tableau Pulse가 알림을 식별하는 방법

Tableau Pulse는 24시간마다 알림을 확인합니다. Tableau Pulse가 이메일과 Slack 요약문을 생성하는 것과 동시에 이러한 확인 작업이 수행됩니다. 임계값 또는 추세 알림이 발견되면 그날의 요약문에 알림이 포함됩니다. 해당 날짜가 요약문을 받도록 예약된 날이 아니면 Tableau Pulse가 알림 이메일과 Slack 메시지를 전송합니다. 이러한 일정 외 메시지는 일반적으로 하루 중 요약문이 발송되는 시간과 동일한 시간에 발송됩니다. 영향을 받는 메트릭 카드와 해당 메트릭의 인사이트 탐색 페이지에도 향후 24시간 동안 알림 배지가 나타납니다. 이는 Tableau Pulse가 다음번에 알림을 확인할 때까지 지속됩니다.

### 임계값 초과 알림

부정적 임계값 범위가 정의된 메트릭의 경우 집계 메트릭 값이 부정적 범위를 초과할 때 Tableau Pulse가 알림을 보냅니다. 집계 메트릭 값은 해당 월의 측정값 합계와 같이 메트릭 범위가 지정된 전체 시간 범위에 대한 값입니다. 이 집계 값은 메트릭 카드 및 인사이트 탐색 페이지의 맨 위에 나타납니다. 일부 메트릭에는 비누적 값을 표시하는 차트가 있습니다. 누적되지 않은 값 중 하나가 부정적 임계값 범위로 초과하는 경우 해당 변경으로 인해 집계 값이 부정적 범위로 진입하지 않는 한 알림이 트리거되지 않습니다.

Tableau Pulse는 메트릭이 처음에 부정적 범위를 초과할 때만 알려줍니다. 값이 부정적 범위로 유지되는 동안에는 알림이 계속 수신되지 않습니다. 그러나 집계 값이 긍정적 범위로 되돌아간 다음 다시 부정적 임계값 범위를 초과하면 또 다른 알림을 받게 됩니다.

### 추세 변화 알림

Tableau Pulse 인사이트 플랫폼은 메트릭을 모니터링하여 데이터의 중요한 변경 내용을 감지합니다. 추세 변화 알림은 인사이트 플랫폼이 탐색하는 인사이트 유형 중 하나입니다. Tableau Pulse 인사이트에 대한 자세한 내용은 [Tableau Pulse의 인사이트 플랫폼 및 인사이트 유형](https://help.tableau.com/current/online/ko-kr/pulse_insights_platform_insight_types.htm)을 참조하십시오.

메트릭에 대한 새로운 부정적 추세가 있는 경우 추세 변화 알림이 트리거됩니다.

- 새로운 추세로 판별되기 위해서는 추세가 현재 추세와 크게 달라야 합니다. 이 변화는 이전 추세에서 가팔라지거나 평탄화되거나 반전될 수 있습니다.
- 상승 또는 하락하는 값이 부정적인지 판단하려면 메트릭 정의에 설정된 감성이 있어야 합니다.
- 추세 변화는 최소 세 기간에 걸쳐 발생해야 합니다. 긍정적 방향에서 부정적 방향으로 단 하루 동안 변화가 생겼다고 해서 추세가 생기는 것은 아닙니다.

Tableau Pulse는 추세가 처음 식별된 날에만 알림을 보냅니다. 동일한 추세가 계속되는 동안에는 알림이 계속 발송되지 않습니다. 인사이트 플랫폼은 추세를 식별할 때 데이터의 패턴을 고려하므로 예상되는 계절적 변화에 대한 알림은 보내지 않습니다.

메트릭 페이지에서 추세 변경 배지를 선택한 다음 인사이트로 이동을 선택하여 추세에 대한 세부 정보를 확인합니다.

![추세 변경 배지](/tableau/current/ko-kr/online/ko-kr/Img/pulse_trend_change_badge.png)

차트에서 인사이트를 탐색하여 부정적 추세를 구성하는 데이터 요소를 확인합니다.

![추세 변경 차트](/tableau/current/ko-kr/online/ko-kr/Img/pulse_trend_change_chart.png)

## 새 알림 보기

알림은 이메일 및 Slack, 팔로우하는 메트릭, 모바일 알림에 표시됩니다.

<table class="table--plain"><thead><tr><th width="30%">위치</th><th>알림 설명</th></tr></thead><tbody><tr><td>이메일 및 Slack 요약문</td><td>알림은 요약문 상단에 나열됩니다. 요약문에 표시되는 알림은 요약문이 생성된 시점에 발견된 알림입니다. 알림은 주간 또는 월간 요약으로 집계되지 않습니다.</td></tr><tr><td>이메일 및 Slack</td><td>요약문 수신이 예약되지 않은 날에 Tableau Pulse에서 알림이 발견되면 해당 알림이 포함된 이메일 및 Slack 메시지를 받게 됩니다.</td></tr><tr><td>Tableau 홈 페이지</td><td>알림은 홈 페이지 상단의 Tableau Pulse 알림 센터에 표시됩니다. 알림은 Tableau Pulse가 다음번에 새로운 부정적 추세를 확인할 때까지 24시간 동안 표시됩니다.<p><img src="https://help.tableau.com/current/online/ko-kr/Img/pulse_homepage_alert_center.png" alt="Tableau Pulse 알림 센터"></p><p>알림 배지는 사용자가 팔로우하는 메트릭에도 나타납니다. 관심 없는 메트릭을 탐색하거나 검색할 때는 알림이 표시되지 않습니다.</p></td></tr><tr><td>Tableau Mobile</td><td>Tableau Mobile이 기기에서 실행 중이면 모바일 알림을 받게 됩니다. Tableau Mobile 앱을 완전히 종료하면 알림을 받지 못합니다. 휴대기기에서 알림을 끄려면 Tableau Mobile에 대한 기기의 알림 설정을 조정하면 됩니다.</td></tr></tbody></table>

## 메트릭의 알림 해제

사용자는 팔로우하는 모든 메트릭에 대해 알림을 받습니다. 개별 메트릭에 대한 알림을 해제할 수 있습니다.

1. 알림을 해제하려는 메트릭을 엽니다.
2. 동작(⋯) 메뉴를 선택하고 알림 해제를 선택합니다.

동작 메뉴를 선택한 다음 알림 설정을 선택하여 알림을 다시 설정할 수 있습니다.

## Tableau Pulse의 임계값 및 추세 변화 확인 기능 제어

Tableau Pulse에서는 알림을 별도로 설정할 수 없습니다. 메트릭에 부정적 임계값 범위가 정의되어 있는 경우 해당 메트릭이 부정적 범위를 넘어서면 Tableau Pulse가 알림을 보냅니다.

'추세 변화 알림' 인사이트 설정은 Tableau Pulse가 새로운 추세에 대한 인사이트를 생성하는지 여부와 새로운 부정적 추세를 팔로워에게 알림으로 표시할지 여부를 제어합니다. 인사이트 유형을 해제하는 방법을 알아보려면 [인사이트 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#configure-insights)을 참조하십시오.

메트릭 정의에서 이 인사이트 유형을 해제하면 해당 정의에 기반한 모든 메트릭에 변경 사항이 적용됩니다. 이 설정은 메트릭의 인사이트 탐색 페이지에 있는 추세 인사이트도 해제합니다. 인사이트를 해제하지 않고는 알림을 해제할 방법이 없습니다.

인사이트 유형을 해제하라도 영향을 받는 메트릭에서 알림이 즉시 제거되지는 않습니다. 알림은 Tableau Pulse에서 다음번에 알림을 확인하고 요약문을 생성할 때 제거되며, 이 작업에는 최대 24시간이 걸릴 수 있습니다.
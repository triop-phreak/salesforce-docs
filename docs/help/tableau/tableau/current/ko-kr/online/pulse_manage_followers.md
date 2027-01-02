---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3597d0ee6f3e85425cf3cf8e4133b6384aea0633705911f89daa6395e0cd762e
title: Tableau Pulse에서 메트릭 팔로우 및 팔로워 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/pulse_manage_followers.md
canonical_url: https://help.tableau.com/current/online/ko-kr/pulse_manage_followers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9884216755ac32caeafa7ffec43b9694b756ec98cf47e0a1b7955d2dc5578b31
description: How to add and remove followers for metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Pulse에서 메트릭 팔로우 및 팔로워 관리

Tableau Pulse 메트릭을 팔로우하면 해당 메트릭을 추적할 수 있습니다. 팔로워는 메트릭 정의가 아닌 각 메트릭으로만 국한됩니다. 따라서 자신의 역할에 해당하는 메트릭을 팔로우하고 관련 인사이트만 얻을 수 있습니다. 메트릭을 필터링할 때 해당 고유 필터 집합을 가진 메트릭이 아직 존재하지 않는 경우 새 메트릭을 만들게 됩니다. 이전에 확인하던 메트릭의 팔로워는 새로운 메트릭으로 인계되지 않으므로, 새로운 메트릭을 팔로우해야 합니다. 메트릭을 만드는 방법에 대한 자세한 내용은 [메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#create-metrics)를 참조하십시오.

## 메트릭 팔로우

1. 추적하려는 메트릭을 엽니다.
2. 팔로우를 선택합니다. 또한 메트릭 카드에서 추가 동작 메뉴(...)를 선택하고 팔로우를 선택할 수도 있습니다.

팔로우하는 메트릭은 Tableau Pulse 홈 페이지와 요약문에서 볼 수 있습니다. 요약문 구성에 대한 자세한 내용은 [Tableau Pulse 요약문 관리](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#manage-digest)를 참조하십시오.

두 개 이상의 메트릭을 팔로우하는 경우 Tableau Pulse는 메트릭에 대한 최신 업데이트를 빠르게 확인할 수 있도록 인사이트 요약을 요약문과 Tableau Pulse 홈 페이지에서 제공합니다. 이러한 요약을 표시하려면 Tableau 관리자가 인사이트 요약에 대한 사이트 설정을 켜야 합니다. 자세한 내용은 [메트릭 인사이트 요약 켜기](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#pulse-insight-summaries)를 참조하십시오.

## 메트릭 팔로우 취소

1. 더 이상 팔로우하지 않으려는 메트릭을 엽니다.
2. 팔로우를 선택합니다. 또한 메트릭 카드에서 추가 동작 메뉴(...)를 선택하고 팔로우 취소를 선택할 수도 있습니다.

메트릭 팔로우를 취소하는 경우 Tableau Pulse 홈 페이지나 요약문에 더 이상 표시되지 않습니다. 사용자 그룹에 속한 멤버가 메트릭을 팔로우하는 경우 개별적으로 해당 메트릭을 팔로우 취소할 수 없습니다. 팔로워 목록에서 그룹을 제거해야 합니다. 자세한 내용은 [팔로워 제거](#remove)를 참조하십시오.

## 팔로워 추가

다른 사용자 또는 그룹을 팔로워로 메트릭에 추가할 수 있습니다.

1. 팔로워를 추가하려는 메트릭을 엽니다.
2. 팔로워 단추를 선택합니다.
3. 검색 상자에 추가하려는 사용자 또는 그룹의 이름을 입력합니다.
4. 추가를 선택합니다.

사용자를 그룹의 일부로 메트릭에 추가한 경우 해당 사용자는 개별적으로 본인만 제거할 수 없습니다. 사용자가 본인이 팔로우하는 메트릭을 제어할 수 있게 하려면 해당 사용자를 개인으로 추가해야 합니다.

## 팔로워 제거

1. 팔로워를 제거하려는 메트릭을 엽니다.
2. 팔로워 단추를 선택합니다.
3. 팔로워 이름 옆에 있는 제거를 선택합니다.

메트릭에서 제거되어도 팔로워에게 알림이 가지 않으므로 팔로워 그룹을 제거할 때는 주의하시기 바랍니다. 그룹 내 사용자가 Tableau Pulse에서 원하는 것보다 더 많은 요약 알림을 받고 있는 경우, 기본 설정을 조정하여 채널의 요약문을 해제하거나 요약문 빈도를 줄일 수 있습니다. 사용자는 개별 메트릭에 대한 알림을 해제할 수도 있습니다. 자세한 내용은 [Tableau Pulse 요약문 관리](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#manage-digest) 및 [메트릭의 알림 해제](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm#turn-off)를 참조하십시오.
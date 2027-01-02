---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a68a9090def40d387d2b7eee95a8e167dbb1724f8f99d5793b7ec90b36c32b76
title: 일정에 따라 모든 Active Directory 그룹 동기화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b72122117d4fd1e87fcca2b6a342a1f2fe8ecf3bad802b90640b65091327ed40
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 일정에 따라 모든 Active Directory 그룹 동기화

Tableau Server에서 Active Directory 그룹을 가져온 후 일정을 설정하여 Tableau Server와 동기화된 상태를 유지하도록 만들 수 있습니다. 또한, 필요 시 언제라도 서버에서 모든 Active Directory 그룹을 동기화할 수 있습니다. 사용자가 동기화될 때 그룹의 최소 사이트 역할 설정이 적용됩니다.

**참고**: 사용자 및 그룹 동기화와 관련하여 LDAP ID 저장소가 구성된 Tableau Server는 Active Directory와 동등합니다. Tableau Server의 Active Directory 동기화 기능은 올바르게 구성된 LDAP 디렉터리 솔루션에서 원활하게 작동합니다.

버전 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3, 2023.1부터 예약 그룹 동기화가 취소되기 전에 실행될 수 있는 시간에 대한 최대 시간 제한을 설정할 수 있습니다. 기본 시간 제한은 4시간입니다. 자세한 내용은 [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync)을 참조하십시오.

## 1. 동기화를 위한 최소 사이트 역할 설정

사이트에서 그룹을 클릭합니다. 그룹을 선택한 다음 동작\> 최소 사이트 역할을 클릭합니다. 최소 사이트 역할을 선택하고 사이트 역할 변경을 클릭합니다. 서버 및 사이트 관리자가 Active Directory 동기화 중에 적용될 그룹 사용자의 최소 사이트 역할을 설정할 수 있습니다. 최소 사이트 역할을 설정하지 않으면 새 사용자가 라이선스 없음으로 추가됩니다.

![그룹의 사이트 역할을 변경하기 위한 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/qs_adsync_1.png)

동기화는 사용자의 사이트 역할 수준을 올리기만 하고 내리지는 않습니다.

## 2. 일정 설정

서버 관리자는 서버에 대한 설정 페이지의 일반 탭에서 모든 Active Directory 그룹에 대한 동기화를 설정할 수 있습니다. 동기화를 설정하고 빈도 설정을 선택한 다음 저장을 클릭합니다.

![정기적으로 Active Directory 동기화를 설정하는 옵션이 있는 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/qs_adsync_2.png)

서버의 모든 Active Directory 그룹이 동일한 일정에 따라 동기화됩니다.

## 3. 필요 시 동기화 실행(선택 사항)

설정 페이지의 일반 탭에서 모든 그룹 동기화를 클릭하여 Tableau Server의 모든 Active Directory 그룹을 즉시 동기화합니다. 언제라도 이 단추를 클릭하여 새 사용자와 변경 내용을 서버의 모든 Active Directory 그룹에 반영할 수 있습니다.

![모든 그룹을 동기화하는 옵션을 포함하여 Active Directory 동기화에 대한 설정 옵션이 있는 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/qs_adsync_3.png)

일정에 따르지 않고 모든 그룹 동기화를 클릭하여 서버의 모든 Active Directory 그룹을 동기화합니다.

## 4. 동기화 작업의 상태 보기

서버 및 사이트 관리자는 **비추출용 백그라운드 작업** 관리 뷰에서 Active Directory 동기화 결과를 볼 수 있습니다. 서버 또는 사이트에서 상태를 클릭합니다. 분석 아래에서 비추출용 백그라운드 작업을 클릭하고 Active Directory 그룹 동기화 큐 처리 및 Active Directory 그룹 동기화 작업에 대한 필터를 설정합니다.

![서버에서 실행 중인 백그라운드 작업을 보여주는 서버 상태 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/groups_adsync_viewtasks.png)

**Active Directory 그룹 동기화 큐 처리**는 실행할 **Active Directory 그룹 동기화** 작업을 대기열로 보냅니다.
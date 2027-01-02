---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dafadcc4551bce6b1d00c2a0693866f7c0e869fbc3757a3c56ed89de143b8bba
title: "3단계: 흐름 작업에 대한 일정 만들기"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c3db41a101afc002693ceeca8d011f8e3d5559fa10f35207d187516e1d0ed2e
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 3단계: 흐름 작업에 대한 일정 만들기

## 새 일정 만들기:

1. **일정** 탭에서 **새 일정**을 클릭합니다.
    
    ![새 일정 단추가 표시된 Tableau Server 또는 Tableau Cloud의 일정 탭입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_schedules.png)
2. **새 일정** 대화 상자에서 다음 정보를 입력하고 **만들기**를 클릭합니다.
    
    - **이름:** 일정의 설명적 이름을 입력합니다. 일반적으로 여기에는 일정 빈도의 설명이 포함됩니다.
    - **유형:** 작업 유형으로 흐름을 선택합니다.
    - **우선 순위:** 1~100의 기본 우선 순위를 정의할 수 있습니다. 여기서 1은 가장 높은 우선 순위입니다. 이 값은 기본적으로 작업에 할당됩니다. 큐에서 보류 중인 작업이 2개인 경우 우선 순위가 높은 작업이 먼저 실행됩니다. 할당된 작업 우선 순위가 없는 경우 기본값은 가장 높은 우선 순위인 0입니다. 관리자만 작업 우선 순위를 변경할 수 있습니다. 자세한 내용은 [예약된 서버 작업의 우선 순위가 결정되는 방법](https://help.tableau.com/current/server/ko-kr/task_prioritization.htm)을 참조하십시오.
    - **실행:** 일정을 병렬로 실행할지 순차적으로 실행할지 여부를 선택합니다. 일정을 병렬로 실행하면 사용 가능한 모든 백그라운더 프로세스에서 실행되므로 빠르게 완료될 수 있습니다.
    - 연결된 작업(버전 2021.3 이상): 일정을 사용하여 흐름을 순서대로 실행하도록 예약할 수 있는 경우 확인란을 선택합니다. 연결된 작업에는 병렬 실행 방법이 필요합니다.
        
        버전 2022.1부터 이 옵션은 기본적으로 사용됩니다. 이전 버전에서는 먼저 서버 관리자가 서버에 대해 연결된 작업을 사용하도록 설정해야 사용자가 연결된 작업을 지원하도록 일정을 구성할 수 있었습니다. 자세한 내용은 [2단계: Tableau Server에 대한 흐름 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_configure_server_site_settings.htm)을 참조하십시오.
    - **빈도:** 시간, 일, 주 또는 월 단위로 일정을 정의할 수 있습니다.
        
        ![Tableau Server의 일정 만들기 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_new_schedule.png)

## 다음 단계

[4단계: 입력 및 출력 위치를 허용 목록에 추가](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_configure_network_shares.htm)

### 이 작업을 수행할 수 있는 사용자

Tableau Server 관리자는 일정을 만들고 수정할 수 있습니다. 서버 수준에서 일정을 만들고 서버의 모든 사이트에 적용할 수 있습니다.
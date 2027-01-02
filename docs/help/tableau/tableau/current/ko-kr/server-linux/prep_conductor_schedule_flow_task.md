---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d28e8e2cd8d071a33ba2a4819389f8b0f21ff4e03336f16f1eae2850ba80708d
title: 흐름 작업 일정 예약
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4fae8fd209835275142f02f4af6546f6bf17f8edfa16ffbc36e4af2462da3be
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 흐름 작업 일정 예약

**참고**: Tableau Prep Conductor를 사용하여 Tableau Cloud 또는 Tableau Server에서 실행할 흐름을 예약할 수 있습니다. Prep Conductor는 배포를 기준으로 Data Management를 통해 라이선스가 부여됩니다. Data Management를 구매하여 라이선스를 부여한 후 Prep Conductor를 사용하도록 설정해야 합니다.  
버전 2020.4.1부터 더 이상 웹에 흐름을 게시하기 위해 Data Management 라이선스가 필요하지 않습니다. 또한 Creator는 서버에서 직접 흐름을 만들고 편집할 수 있습니다. 웹에서 흐름을 작성하는 것에 대한 자세한 내용은 [웹에서의 Tableau Prep](https://help.tableau.com/current/server-linux/ko-kr/prep_web_auth.htm)을 참조하십시오.  

> [!IMPORTANT]
> 
> **참고**: 2024.1 릴리스에서는 Tableau Cloud의 흐름 일정이 변경되었습니다. 왼쪽 탐색 패널의 '일정' 탭이 제거되었으며, 이제 흐름 작업을 예약할 수 있는 권한이 있는 사용자는 흐름의 '예약된 작업' 탭에서 직접 사용자 지정 일정을 만들 수 있습니다.

흐름을 예약하여 특정 시간에 실행하거나 반복적으로 실행하려면 예약된 작업을 만들면 됩니다. 예약된 작업에는 미리 구성된 일정이 사용됩니다. 일정은 시스템 관리자가 만듭니다. Tableau Server에서 일정을 만드는 방법에 대한 자세한 내용은 Tableau Server 도움말에서 [3단계: 흐름 작업에 대한 일정 만들기](https://help.tableau.com/current/server/ko-kr/prep_conductor_create_schedule_definitions.htm)를 참조하십시오. 예약된 작업은 일정에 지정된 우선 순위에 따라 실행됩니다. 관리자만 일정 우선 순위를 변경할 수 있습니다. 자세한 내용은 [예약된 서버 작업의 우선 순위가 결정되는 방법](https://help.tableau.com/current/server/ko-kr/task_prioritization.htm)을 참조하십시오.

버전 2021.3부터는 흐름이 순서대로 실행되도록 작업을 예약할 때 흐름 실행을 함께 연결할 수 있습니다. 자세한 내용은 이 항목에서 [연결된 작업 예약](#linked_tasks)을 참조하십시오.

버전 2022.1부터는 REST API의 새로운 흐름 메서드인 연결된 작업 쿼리, 연결된 단일 작업 쿼리 및 연결된 작업 지금 실행을 사용하여 연결된 작업을 실행할 수 있습니다. 자세한 내용은 Tableau REST API 설명서에서 [흐름 메서드(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_flow.htm)를 참조하십시오.

**매개 변수가 포함된 흐름 실행**

버전 2021.4부터 흐름에 사용자 매개 변수를 포함하여 흐름을 보다 동적으로 만들 수 있습니다. 흐름을 실행할 때 매개 변수 값을 입력하라는 메시지가 표시됩니다. 일정에 따라 흐름을 설정할 때는 해당 시기에 매개 변수 값을 지정합니다.

모든 필수 매개 변수에 대한 매개 변수 값을 지정해야 합니다. 선택적 매개 변수의 경우 이러한 값을 입력하거나 매개 변수의 현재 값(기본값)을 수락할 수 있습니다. 매개 변수가 있는 흐름 실행에 대한 자세한 내용은 Tableau Prep 도움말에서 [일정에 따라 흐름 실행](https://help.tableau.com/current/prep/ko-kr/prep_parameters.htm#run-flow-schedule)을 참조하십시오.

Tableau Prep Builder 및 Tableau Cloud 버전 2023.2부터 날짜 또는 시간 시스템 매개 변수를 파일 및 게시된 데이터 원본 출력 유형의 흐름 출력 이름에 적용할 수 있습니다. 시작 시간이 흐름 출력 이름에 자동으로 추가됩니다.

**참고**: 관리자가 흐름 매개 변수 서버와 서버의 사이트 설정을 사용하도록 설정해야 Tableau Server 또는 Tableau Cloud에서 매개 변수가 포함된 흐름을 실행할 수 있습니다. 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/web_author_flows.htm#flow-parameters) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/web_author_flows.htm#flow-parameters) 도움말에서 **웹에서 흐름 만들기 및 상호 작용**을 참조하십시오.

## 흐름 작업 일정 예약

1. 다음 작업 중 하나를 수행합니다.
    - (버전 2022.1 이상) 탐색 페이지의 목록 뷰에 있는 동작 메뉴에서 흐름 예약 > 단일 작업을 선택합니다. 목록에서 흐름을 선택하는 경우 상단 동작 메뉴를 사용해도 됩니다.
        
        ![탐색 탭에서 단일 작업에 대한 흐름을 예약합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_schedule_tasks_explore.jpg)
    - 흐름의 개요 페이지에 있는 **예약된 작업** 탭에서 **새 작업**을 클릭하거나 드롭다운을 클릭하고 단일 작업을 선택합니다.
        
        ![예약된 작업 탭에서 단일 작업에 대한 흐름을 예약합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_schedule_tasks_overview.jpg)
        
        출력 단계가 작업에 할당되지 않은 경우 개요 페이지에서 새 작업을 만들 수도 있습니다. 이 페이지의 일정 필드에서 Create new task(새 작업 만들기)를 클릭합니다.
2. **새 작업** 대화 상자의 단일 작업(이전 릴리스의 새 작업) 탭에 있는 드롭다운 목록에서 일정을 선택합니다.
    
    ![새로운 작업에 대한 일정 옵션 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_newtask2.png)
3. 다음 옵션 중 하나를 선택합니다.
    
    - Automatically include all output steps for this flow(이 흐름에 대한 모든 출력 단계를 자동으로 추가)(기본값): 이 흐름에 대한 모든 현재 및 이후 출력 단계를 예약된 작업에 포함하려면 이 옵션을 선택합니다. 시간이 지남에 따라 새 출력 단계가 흐름에 추가되면 예약이 실행될 때 자동으로 포함됩니다.
    - 이 작업에 포함할 출력 단계를 선택합니다: 이 예약된 작업에 포함할 출력 단계를 수동으로 선택하려면 이 옵션을 선택합니다. 
        
        모든 출력 단계를 흐름 작업에 포함하려면 출력 단계 옆의 확인란을 선택합니다. Automatically include all output steps for this flow(이 흐름에 대한 모든 출력 단계를 자동으로 포함) 라디오 단추가 선택되어 있으면 이 영역을 편집할 수 없습니다. 이 섹션을 사용하려면 다른 라디오 단추를 선택합니다.
    
    ![출력 단계, 이름, 위치 및 새로 고침 유형을 나열하는 작업을 만드는 양식입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_newtask.png)
4. (버전 2020.2.1 이상) 새로 고침 유형을 선택합니다. 이러한 설정에 대한 자세한 내용은 [증분 새로 고침을 사용하여 흐름 데이터 새로 고치기](https://help.tableau.com/current/prep/ko-kr/prep_incremental_refresh.htm)를 참조하십시오.
    
    **참고**: 버전 2020.2.1 이상부터 입력 하나가 증분 새로 고침을 사용하도록 구성되어 있고 여러 출력과 연결된 경우 해당 출력은 함께 실행되어야 하며 동일한 새로 고침 유형을 사용해야 합니다. 그렇지 않으면 흐름이 실패합니다.
    
    - 전체 새로 고침(기본값): 모든 데이터를 새로 고치고 흐름 출력 설정을 기반으로 테이블을 만들거나 데이터를 테이블에 추가합니다.
    - 증분 새로 고침: 새 행만 새로 고치고 흐름 출력 설정을 기반으로 테이블을 만들거나 데이터를 테이블에 추가합니다. 증분 새로 고침 옵션은 이 새로 고침 유형을 사용하도록 흐름을 구성한 경우에만 사용할 수 있습니다.
        
        **참고**: Tableau Prep Conductor는 기존 출력을 찾을 수 없는 경우 선택된 실행 옵션과 관계없이 모든 출력에 대해 전체 새로 고침을 실행합니다. 후속 흐름 실행에서는 증분 새로 고침 프로세스를 사용하며 증분 새로 고침 구성 데이터가 누락되거나 기존 출력이 제거되지 않는 한 새 행만 검색하여 처리합니다.
        
        ![새로 고침 유형 드롭다운에서 전체 새로 고침이 선택된 새 작업 메뉴입니다. ](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_incremental_server_task.png)
5. (선택 사항) 흐름 소유자인 경우 흐름 성공 시 사용자에게 알림을 보내려면 완료되면 이메일 보내기를 선택합니다. 흐름 실행에 대한 이메일 알림을 전송하는 방법에 대한 자세한 내용은 [사용자에게 성공적인 흐름 실행 알림](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_subscribe_to_flow.htm)을 참조하십시오.
6. (버전 2021.4 이상) 흐름에 매개 변수가 포함되는 경우 필수 또는 선택적 매개 변수 값을 입력합니다. 필수 값을 입력해야 흐름이 실행됩니다.
    
    ![새 작업 대화 상자가 열리고 필수 매개 변수가 선택되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_parameters_schedule_task.png)
7. **Create Task(작업 만들기)**를 클릭하여 예약된 작업을 만듭니다.

## 연결된 작업 예약

_Tableau Server 및 Tableau Cloud 버전 2021.3.0 이상에서 지원됩니다._

**참고**: 버전 2022.1부터는 연결된 작업 기능이 기본적으로 사용됩니다. 서버 및 사이트 관리자는 설정 페이지와 예약 대화 상자의 흐름 예약에서 이 기능을 해제할 수 있습니다. 이전 버전에서는 서버 관리자가 먼저 이 기능을 사용하도록 설정해야 사용자가 기능을 사용하고 관리할 수 있었습니다. 자세한 내용은 [2단계: Tableau Server에 대한 흐름 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_configure_server_site_settings.htm) 및 [3단계: 흐름 작업에 대한 일정 만들기](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_create_schedule_definitions.htm)를 참조하십시오.

연결된 작업 옵션을 사용하여 최대 50개의 흐름이 순차적으로 하나씩 실행되도록 예약할 수 있습니다. 일정을 선택하여 흐름 목록을 쉽게 설정한 다음 선택한 순서대로 실행할 다운스트림 흐름을 선택합니다.

흐름은 목록에 지정된 순서대로 실행됩니다. 메뉴를 사용하여 목록에서 흐름을 이동하거나 언제든지 새 업스트림 또는 다운스트림 흐름을 목록에 추가할 수 있습니다.

흐름 실행에 포함할 출력을 선택하고 이전 흐름 실행이 실패할 때 일정의 나머지 흐름에 대해 수행할 작업을 Tableau에 알리도록 설정을 구성합니다.

![Tableau Prep 흐름 실행을 예약하고 자동화하기 위한 연결된 작업 탭입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks2.png)

1. 다음 작업 중 하나를 수행합니다.
    - (버전 2022.1 이상) 탐색 페이지의 목록 뷰에 있는 동작 메뉴에서 흐름 예약 > 연결된 작업을 선택합니다. 목록에서 여러 흐름을 선택하는 경우 상단 동작 메뉴를 사용해도 됩니다.
        
        ![탐색 탭에서 단일 작업에 대한 흐름을 예약합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_schedule_tasks_explore.jpg)
    - 흐름의 개요 페이지에 있는 **예약된 작업** 탭에서 **새 작업**을 클릭하고 연결된 작업 탭을 선택하거나 드롭다운을 클릭하고 연결된 작업을 선택합니다.
        
        ![예약된 작업 탭에서 단일 작업에 대한 흐름을 예약합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_schedule_tasks_overview.jpg)
        
        출력 단계가 작업에 할당되지 않은 경우 개요 페이지에서 새 작업을 만들 수도 있습니다. 이 페이지의 일정 필드에서 Create new task(새 작업 만들기)를 클릭합니다.
2. **새 작업** 대화 상자의 연결된 작업 탭에 있는 드롭다운 목록에서 일정을 선택합니다. 연결된 작업에 대해 사용하도록 설정된 일정만 표시됩니다.
    
    ![작업에 대한 가능한 일정 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks_schedule.png)
3. 출력 단계 선택 드롭다운을 클릭하여 실행할 흐름 출력을 선택합니다. 기본적으로 모든 흐름 출력이 포함됩니다. 특정 출력을 선택하려면 이 흐름에 대한 모든 현재 및 향후 출력 단계 포함 확인란을 선택 취소합니다.
    
    작업이 시작되는 흐름은 실행할 첫 번째 흐름으로 자동 설정되지만 다른 흐름을 목록에 추가한 후 메뉴를 사용하여 실행 순서를 변경할 수 있습니다.
    
    ![흐름 실행을 재정렬하고 새로 고침 유형을 설정하는 방법을 보여주는 연결된 작업 탭입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks3.png)
4. 다음 옵션에서 새로 고침 유형을 선택합니다.
    
    **참고**: 입력 하나가 증분 새로 고침을 사용하도록 구성되어 있고 여러 출력과 연결된 경우 해당 출력은 함께 실행되어야 하며 동일한 새로 고침 유형을 사용해야 합니다. 그렇지 않으면 흐름이 실패합니다.
    
    - 전체 새로 고침(기본값): 모든 데이터를 새로 고치고 흐름 출력 설정을 기반으로 테이블을 만들거나 데이터를 테이블에 추가합니다.
    - 증분 새로 고침: 새 행만 새로 고치고 흐름 출력 설정을 기반으로 테이블을 만들거나 데이터를 테이블에 추가합니다. 증분 새로 고침 옵션은 이 새로 고침 유형을 사용하도록 흐름을 구성한 경우에만 사용할 수 있습니다. 자세한 내용은 [증분 새로 고침을 사용하여 흐름 데이터 새로 고치기](https://help.tableau.com/current/prep/ko-kr/prep_incremental_refresh.htm)를 참조하십시오.
        
        **참고**: Tableau Prep Conductor는 기존 출력을 찾을 수 없는 경우 선택된 실행 옵션과 관계없이 모든 출력에 대해 전체 새로 고침을 실행합니다. 후속 흐름 실행에서는 증분 새로 고침 프로세스를 사용하며 증분 새로 고침 구성 데이터가 누락되거나 기존 출력이 제거되지 않는 한 새 행만 검색하여 처리합니다.
5. (선택 사항) 흐름 소유자인 경우 흐름 성공 시 사용자에게 알림을 보내려면 완료되면 이메일 보내기를 선택합니다. 흐름 실행에 대한 이메일 알림을 전송하는 방법에 대한 자세한 내용은 [사용자에게 성공적인 흐름 실행 알림](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_subscribe_to_flow.htm)을 참조하십시오.
6. 데이터 품질 경고를 추가합니다. 흐름 수준에서 흐름 실행 모니터링을 설정하거나 해제하여 흐름 실행이 실패할 경우 흐름에 표시할 데이터 품질 경고를 생성할 수 있습니다. 데이터 품질 경고를 설정하는 방법에 대한 자세한 내용은 [모니터링 품질 경고 설정 방법](https://help.tableau.com/current/online/ko-kr/dm_dqw.htm?source=productlink#how-to-turn-on-a-monitoring-quality-warning)을 참조하십시오.
    
    - 추가 동작 ![추가 동작 메뉴 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_moreoptions_icon.png "Prep") 메뉴에서 흐름 이름 옆에 있는 데이터 레이블 > 흐름 실행 모니터링을 선택합니다.
    - 흐름 실행 모니터링 대화 상자에서 흐름 실행 모니터링을 설정 또는 해제하고 필요에 따라 데이터 사용자가 문제를 인식할 수 있는 경고 메시지를 입력합니다. 이 메시지는 흐름이 성공적으로 실행될 때까지 남아 있습니다.
    
    ![흐름 데이터 품질 경고를 설정하는 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks_dqw_menu.png)
    
    ![흐름 실행 모니터링 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks_dqw_flow_run_monitoring_page.png)
7. 남은 흐름 실패 옵션을 설정합니다.
    - 남은 작업 중지: 목록의 다운스트림 작업이 실행 대기 상태가 되지 않도록 하려면 이 옵션을 선택합니다.
    - 나에게 이메일: 흐름이 실패하거나 일시 중단되거나 취소될 때 이메일 알림이 자동으로 흐름 소유자와 연결된 작업 작성자에게 전송됩니다.
8. (버전 2021.4 이상) 흐름에 매개 변수가 포함되는 경우 필수 또는 선택적 매개 변수 값을 입력합니다. 필수 값을 입력해야 흐름이 실행됩니다.
    
    !['연결된 작업' 탭이 선택된 '새 작업' 대화 상자입니다. '필수 매개 변수' 옵션이 열려 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_parameters_linked_tasks.png)
9. 다음 흐름을 추가하려면 두 번째 작업의 드롭다운을 클릭합니다. 이전 흐름의 출력을 사용하는 흐름이 자동으로 표시되거나 모든 흐름 보기를 클릭하여 사용 가능한 모든 흐름을 봅니다.
    
    하나 이상의 흐름을 선택하고 추가를 클릭하거나 다음 작업 추가를 클릭하여 더 많은 흐름 실행 작업을 목록에 추가합니다.
    
    ![연결된 작업에 더 많은 흐름을 추가하는 방법을 보여주는 연결된 작업 탭입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks4.png)
    
    흐름을 실행하는 사용 권한이 없는 경우 흐름을 목록에 추가하기 전에 흐름 소유자에게 권한 부여를 요청해야 합니다.
    
    ![선택한 흐름을 실행하려면 흐름 소유자의 사용 권한이 필요하다는 오류 메시지가 표시된 연결된 작업 만들기 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks_no_permission.png)
10. 3~5단계를 반복하여 흐름 실행 옵션을 구성합니다.
    
    **참고**: 버전 2021.4 이하에서는 새 흐름 옆의 편집 아이콘 ![편집 기능을 나타내는 연필 아이콘입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks_edit_icon.png)을 클릭하여 옵션 패널을 확장합니다.
11. (선택 사항) 번호가 매겨진 작업 옆에 있는 드롭다운을 클릭하여 메뉴를 열고 흐름 작업의 순서를 변경하거나 기존 작업 사이에 새 작업을 삽입합니다.
    
    ![작업을 다시 정렬할 수 있는 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks_move_menu.png)
12. **작업 만들기**를 클릭하여 예약된 연결된 작업을 만듭니다.

### 이 작업을 수행할 수 있는 사용자

- 서버 관리자는 서버의 모든 사이트에서 이 작업을 수행할 수 있습니다. 사이트 관리자는 액세스 권한이 있는 사이트에서 이 작업을 수행할 수 있으며 이 경우 사용자의 작업 게시 및 예약을 허용하는 설정이 사용하도록 설정되어 있어야 합니다.
- 연결된 작업의 경우 서버 관리자는 사용자가 연결된 작업을 예약할 수 있도록 서버 설정이 설정된 모든 사이트에서 이 작업을 수행할 수 있습니다. 사이트 관리자는 액세스 권한이 있는 사이트에서 이 작업을 수행할 수 있으며 이 경우 사용자의 연결된 작업 예약을 허용하는 사이트 설정이 사용하도록 설정되어 있어야 합니다.
- Creator 사이트 역할이 있는 흐름 소유자 및 프로젝트 리더는 소유한 흐름 또는 프로젝트에 대한 흐름 작업을 만들 수 있습니다.

사이트 관리자, 흐름 소유자 및 프로젝트 리더는 각자 소유한 흐름 및 프로젝트에 대한 흐름 작업을 만들 수 있습니다. Creator 사이트 역할 이상만 흐름 작업을 만들거나 편집할 수 있습니다.

자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/online/ko-kr/users_site_roles.htm) 및 [콘텐츠 소유권 및 사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)을 참조하십시오.
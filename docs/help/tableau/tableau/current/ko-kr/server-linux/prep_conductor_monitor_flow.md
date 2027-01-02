---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8835ec6a5d72b48551e510c1637669382a4411e3c5c04d29afced5e4d836751
title: 흐름 상태 및 성능 모니터링
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/prep_conductor_monitor_flow.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_monitor_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c029e97bcd15e9696472fa7dad800d95c018ec51ee82b9afba1d90ab83d930fb
description: Monitor flow health and performance and resolve errors after publishing.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 흐름 상태 및 성능 모니터링

Tableau Prep 흐름을 게시하고 정기적으로 실행하도록 일정을 예약한 후에는 해당 흐름이 예상대로 실행되고 있는지 확인하고 문제가 발생한 경우 해결해야 합니다. 또한 흐름의 성능을 모니터링, 문제 해결하고 확인할 수 있어야 합니다.

흐름 문제를 해결하는 데 도움이 필요하십니까? [Tableau Prep Builder 문제 해결](https://help.tableau.com/current/prep/ko-kr/prep_troubleshoot.htm)을 참조하십시오.

이 항목에서는 Tableau Prep 흐름 모니터링 및 문제 해결을 지원하기 위해 Tableau Server에서 제공하는 다양한 방법에 대해 설명합니다.

## 문제 발생 시 문제를 감지하고 해결

흐름 실패 시 이메일 알림을 보내도록 Tableau Server를 설정할 수 있습니다. 또는 알림 메뉴를 사용하거나 관심 흐름에 대한 흐름 페이지를 검토하여 Tableau Server의 오류를 찾고 검토할 수 있습니다. 이러한 유형의 모니터링을 사용하면 발생하는 문제를 감지할 수 있습니다.

### 흐름 실패 시 알림 받기

이메일, Tableau 사이트 또는 Slack을 통해 흐름 실패에 대한 알림을 전송하도록 Tableau Server를 구성할 수 있습니다. Tableau Server 및 사이트에 대한 알림을 설정하려면 [2단계: Tableau Server에 대한 흐름 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_configure_server_site_settings.htm#Step_3:_Configure_Server_event_notification_for_flow_failures)의 지침을 따르십시오.

### 오류 보기 및 해결

**참고**: 버전 2020.4.1부터 Tableau Server 및 Tableau Cloud에서 직접 흐름을 만들고 편집할 수 있습니다. 이 섹션의 내용은 특별히 언급하지 않는 한 모든 플랫폼에 적용됩니다. 웹에서 흐름을 작성하는 것에 대한 자세한 내용은 [웹에서의 Tableau Prep](https://help.tableau.com/current/server-linux/ko-kr/prep_web_auth.htm)을 참조하십시오.

흐름을 실행할 때 발생할 수 있는 오류는 다음과 같습니다.

- **연결 오류:** 연결 오류는 Tableau Server에서 하나 이상의 데이터 입력에 연결할 수 없거나 하나 이상의 출력 단계에서 연결을 설정할 수 없는 경우 주로 발생합니다.
    
    - 입력 연결 오류의 경우 연결 탭의 연결 편집 옵션을 사용하여 연결 세부 정보를 변경한 다음 흐름을 다시 실행합니다.
    - 출력 연결 오류의 경우 흐름 출력 단계의 출력 위치를 확인합니다. 흐름 출력이 네트워크 공유로 이동하는 경우 출력 단계가 허용 목록에 있는 위치를 가리키는지 확인합니다. 변경한 후에는 흐름을 다시 게시하고 다시 실행해 보십시오.
        
        **참고**: 파일 또는 네트워크 공유로 출력되는 흐름의 출력 연결 오류를 해결하려면 흐름을 Tableau Prep Builder에 다운로드한 다음 서버에 흐름을 다시 게시합니다. 게시된 데이터 원본 또는 데이터베이스로 출력되는 흐름은 웹에서 직접 편집할 수 있습니다.
- **흐름의 오류:** 흐름에서 하나 이상의 단계에 오류가 있으면 오류 메시지가 표시됩니다. 웹에서 직접 흐름을 편집하고 다시 게시할 수 있습니다. 또한 흐름을 Tableau Prep Builder에 다운로드하고 오류를 해결한 후 흐름을 서버에 다시 게시하고 흐름을 다시 실행할 수 있습니다.
- **일시 중단된 흐름 작업:** 예약된 흐름 작업이 구성된 횟수의 시도 후에도 실행되지 않으면 흐름 작업이 일시 중단됩니다. 기본적으로 흐름 작업은 5회 연속 실패 후 일시 중단됩니다.
    
    흐름에 여러 개의 예약된 작업이 할당된 경우 실패한 작업만 일시 중단됩니다. 다른 모든 흐름 작업은 오류가 없는 한 계속 실행됩니다. 일시 중단된 작업을 해결하려면 오류를 검토하고 해결한 다음 필요에 따라 흐름을 실행하거나 할당된 일정에 따라 자동으로 흐름이 실행되게 하십시오.
    
    **참고:** 서버 관리자는 tsm configuration set 옵션을 사용하여 흐름 실행이 일시 중단되기 전에 시도할 수 있는 횟수를 구성할 수 있습니다. 자세한 내용은 [5단계: 선택적 서버 구성](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_config_server_optional.htm#Step_7_AutoSuspension)을 참조하십시오.

다음 페이지에서 오류를 볼 수 있습니다.

#### 흐름 개요 페이지

이 페이지에서 가장 최근의 흐름 실행 및 오류 상태를 확인할 수 있습니다. 오류 텍스트를 마우스오버하여 오류 세부 정보를 검토합니다. 예약된 작업이 일시 중단된 경우 예약 옆에 경고 아이콘이 표시됩니다. 아이콘을 마우스오버하여 상태를 확인합니다.

흐름 실패 또는 작업 일시 중단을 야기한 오류를 해결한 후 수동으로 흐름을 실행하거나 할당된 일정에 따라 흐름이 실행되게 할 수 있습니다. 일시 중단된 흐름의 경우 일시 중단된 작업의 도구 설명에서 예약된 작업으로 이동 링크를 클릭하여 예약된 작업 페이지로 이동하고 예약된 작업 다시 시작 단추를 클릭하여 일시 중단된 작업을 다시 시작합니다.

!['Tableau Prep Crane'이라는 제목의 데이터 집합에 대한 프로세스 흐름에 "'출력' 단계의 증분 새로 고침에 실패했습니다"라는 오류 메시지가 표시됩니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_overview_error.png)

#### 연결 페이지

**연결** 페이지에는 최신 상태 및 관련된 연결 오류가 표시됩니다. 입력 오류를 수정하려면 입력 연결에 대한 추가 작업![3개의 점으로 표현된 기타 옵션 메뉴 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_rmoremenu.png) 메뉴를 클릭하여 연결을 편집하고 서버 이름, 포트, 사용자 이름 및 비밀번호를 변경합니다.

출력 연결 오류를 수정하려면 직접 흐름을 편집하거나 Tableau Prep Builder에서 흐름을 다운로드하고 파일 경로를 수정한 다음 흐름을 다시 게시하여 실행을 계속합니다.

!['잘못된 사용자 이름 또는 비밀번호'라는 오류 메시지가 표시된 연결 세부 정보입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_connections_error.png)

#### 예약된 작업 페이지

**참고**: 이 탭을 표시하려면 Data Management이 필요합니다.

흐름에 할당된 예약된 작업을 볼 수 있습니다. 예약된 작업이 일시 중단된 경우 여기서 해당 작업의 상태를 보고 이 페이지에서 흐름 작업을 수동으로 다시 시작할 수 있습니다. 일시 중단된 작업을 다시 시작하기 전에 흐름의 오류를 해결해야 합니다.

오류 세부 정보는 이 페이지에 표시되지 않지만 개요 또는 실행 기록 페이지에서 검토할 수 있습니다. 또한 일정 유형 열의 링크를 클릭하여 예약된 항목의 세부 정보를 보고 작업을 편집할 수 있습니다.

흐름에 대한 연결을 편집하거나 흐름 작업을 수동으로 실행하는 경우 흐름을 다시 게시하면 일시 중단된 예약된 작업이 자동으로 다시 시작됩니다. 일시 중단된 작업을 수동으로 다시 시작하려면 예약된 작업 페이지에서 Resume Scheduled Tasks(예약된 작업 다시 시작)를 클릭합니다. 이렇게 하면 흐름의 모든 일시 중단된 작업이 다시 시작됩니다.

개별 작업을 다시 시작하려면 예약된 작업에 대한 추가 작업![3개의 점으로 표현된 기타 옵션 메뉴 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_rmoremenu.png) 메뉴를 클릭하고 다시 시작을 선택합니다. 지금 실행을 클릭하여 흐름에 대한 모든 작업을 즉시 실행할 수도 있습니다.

![데이터 흐름에 대해 예약된 작업 목록과 상태입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_linked_tasks_schedule_error.png)

#### Run History(실행 기록) 페이지

**참고**: 이 탭을 표시하려면 Data Management이 필요합니다.

Run History(실행 기록) 페이지에는 각 출력에 대해 완료되었거나 진행 중인 모든 흐름 실행의 세부 정보가 표시됩니다. **오류** 열의 오류를 마우스오버하면 오류의 세부 정보가 표시됩니다. 기간 열에는 흐름 실행 시간이 표시됩니다.

**참고**: 버전 2020.2.1부터 실행 유형 필드에 출력의 새로 고침 유형이 표시됩니다. 이전 릴리스에서는 이 필드에 출력이 일정에 따라 실행되었는지, 아니면 필요에 따라 실행되었는지가 표시되었습니다. 출력 새로 고침 유형 설정에 대한 자세한 내용은 [증분 새로 고침을 사용하여 흐름 데이터 새로 고치기](https://help.tableau.com/current/prep/ko-kr/prep_incremental_refresh.htm)를 참조하십시오.

![Tableau Prep 실행 기록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_runhistory.png)

#### 알림

흐름이 실패하면 알림 메뉴에 오류 세부 정보가 입력되고 흐름을 다시 실행하거나 문제 해결을 위해 흐름을 다운로드할 수 있는 옵션이 표시됩니다.

**참고**:흐름 소유자, 서버 또는 사이트 관리자는 이 메뉴를 볼 수 있습니다.

![오류 세부 정보와 알림 메뉴 옵션을 표시하는 알림 대화 상자에서 흐름을 다시 실행하거나 흐름을 다운로드하여 문제를 해결할 수 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_server_alerts.png)

### Tableau Prep Conductor 프로세스 상태

- TSM(Tableau 서비스 관리자) 관리자는 TSM에서 TSM 상태 페이지에 액세스하여 페이지를 볼 수 있습니다. 이 페이지를 보려면 TSM에 로그인할 수 있어야 합니다.
- Tableau Server 관리자는 Tableau Server 웹 UI에 표시되는 Tableau Server 상태 페이지에 액세스할 수 있습니다. 프로세스의 상태 표시기를 마우스오버하면 도구 설명에 프로세스가 실행되고 있는 노드 이름과 포트가 표시됩니다. Tableau Server 상태 페이지에는 TSM 프로세스가 표시되지 않습니다.
    
    ![Tableau Prep Conductor 프로세스가 실행 중인 노드 이름과 포트를 보여주는 Tableau Server 상태 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_process_status.png)
    
    Tableau Server가 올바르게 작동하는 경우 Tableau Prep Conductor의 상태는 활성 또는 사용 중으로 표시됩니다.
    
    - **활성** - 프로세스가 예상대로 작동하고 있습니다.
    - **사용 중** - 프로세스에서 일부 작업이 완료되는 중입니다.
    - **중단** - 프로세스가 중단되었습니다. 이 상태의 의미는 프로세스에 따라 다릅니다.
    - **상태를 알 수 없음** - Tableau Server에서 프로세스 상태를 확인할 수 없습니다.

### 이 작업을 수행할 수 있는 사용자

- **Tableau Server 관리자**:
    - 서버 수준에서 이메일 알림 설정
    - 사이트에 대한 이메일 알림 설정
    - 오류 보기
    - 일시 중단된 작업 다시 시작
    - 알림 보기
    - 프로세스 상태 보기
- **Tableau 사이트 관리자**:
    - 사이트 수준에서 이메일 알림 설정
    - 오류 보기
    - 일시 중단된 작업 다시 시작
    - 알림 보기
- **흐름 소유자, 프로젝트 리더 및 흐름을 볼 수 있는 사용 권한이 부여된 사용자**:
    - 오류 보기
    - 일시 중단된 작업 다시 시작
    - 알림 보기(흐름 소유자)

## 이 섹션의 다른 문서
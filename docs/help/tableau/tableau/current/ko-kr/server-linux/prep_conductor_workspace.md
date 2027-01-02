---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2671bd97dd74146c4fb61a33d58d46a5f1baa3421b1e0639d747b7696aa3fdc5
title: 흐름 작업 영역 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b960ed662610166c051932d07774c25814ccae02c5ad9734e43a5a09b022dde
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 흐름 작업 영역 정보

흐름을 게시한 후 Tableau Server에서 작업 또는 연결된 작업(버전 2021.3 이상)을 예약하면 정기적인 흐름 실행을 자동화하여 출력 데이터를 최신 상태로 유지할 수 있습니다. 원하는 시간에 수동으로 흐름을 실행할 수도 있습니다(Data Management 불필요).

Tableau Prep Conductor는 Tableau Server의 Tableau Desktop에서 통합 문서 또는 데이터 원본을 관리할 때 사용하는 것과 대부분 동일한 기능을 활용하여 흐름을 관리합니다. 예를 들어 추출 새로 고침과 마찬가지로 예약된 흐름 작업 및 필요 시 흐름 실행은 백그라운드 작업으로 큐에 대기됩니다. 하지만 흐름을 작업할 때는 몇 가지 다른 점이 있습니다.

## 흐름 개요 페이지

흐름의 개요 페이지는 흐름에 대한 데이터를 보고 흐름을 예약, 모니터링 및 유지 관리할 수 있는 기본 방문 페이지입니다. Data Management이 없는 경우 옵션이 달라집니다.

목록에서 흐름을 클릭하여 흐름 개요 페이지를 엽니다. 콘텐츠 > 탐색 > 모든 흐름에서 이동하거나 흐름이 포함된 프로젝트를 열어 이동할 수 있습니다.

![Tableau Prep 흐름 개요 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_parameters_flow_overview.png)

1. 머리글에는 흐름 이름, 흐름 소유자 및 흐름의 마지막 수정 날짜가 나열됩니다. 버전 2020.4부터 편집을 클릭하여 기존 흐름을 편집합니다.
    
    흐름을 즐겨찾기에 추가하거나 추가 작업![3개의 점으로 표현된 기타 옵션 메뉴 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_rmoremenu.png)메뉴에서 흐름을 편집, 실행, 다운로드하고 사용 권한을 설정하고 흐름 소유자를 변경하고 이전 흐름 버전을 복원하는 등의 작업을 수행할 수 있습니다.
2. 흐름 설명을 보고 편집할 수 있으며 다른 사용자가 흐름을 쉽게 찾을 수 있도록 태그를 설정할 수 있습니다.
3. 흐름의 출력 단계와 흐름에 적용된 매개 변수(버전 2021.4 이상), 마지막 업데이트의 상태, 출력에 할당된 일정 및 마지막 흐름 실행의 오류를 봅니다. 또한 실행 ![두 화살표가 원 모양으로 마주보는 실행 흐름 단추입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_run_button.png)단추를 클릭하여 모든 출력 단계를 실행하거나 개별 출력 단계를 필요에 따라 실행할 수 있습니다.
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">매개 변수</span></td><td><p>흐름에 사용자 매개 변수가 포함되는 경우 흐름에서 마지막으로 실행된 매개 변수 값이 표시되며 <span class="uicontrol">출력</span> 열에서 생성된 모든 출력을 볼 수 있습니다. 흐름이 실행될 때 매개 변수 값을 입력하라는 메시지가 표시됩니다.</p><p>시스템 매개 변수(버전 2023.2 이상)는 흐름 실행 시 자동으로 생성되며 시스템 매개 변수의 유형은 <span class="uicontrol">매개 변수</span> 열에 표시됩니다. 흐름에 적용된 마지막 시스템 매개 변수 값을 보려면 흐름을 편집하십시오.</p><p>흐름에서 매개 변수를 사용하는 방법에 대한 자세한 내용은 Tableau Prep 도움말에서 <a href="https://help.tableau.com/current/prep/ko-kr/prep_parameters.htm" target="_blank">매개 변수 만들기 및 흐름에서 사용</a>을 참조하십시오.</p></td></tr><tr><td><span class="uicontrol">상태</span></td><td>흐름이 성공적으로 실행된 후에는 데이터 원본인 출력이 링크로 바뀝니다. 이 링크를 클릭하여 <span class="uicontrol">데이터 원본</span> 페이지를 열고 데이터 원본에 대한 자세한 정보를 보거나 흐름 입력 연결을 편집할 수 있습니다.</td></tr><tr><td><span class="uicontrol">일정</span></td><td><p><span class="uicontrol">일정</span> 필드에서는 출력 단계가 할당된 예약된 작업을 볼 수 있습니다. 흐름 출력은 하나 이상의 작업에 할당될 수 있습니다.</p><p>일정이 아직 할당되지 않은 경우 <span class="uicontrol">Create new task(새 작업 만들기)</span>를 클릭하여 출력 단계를 일정에 추가합니다. 흐름을 즉시 실행하여 특정 출력 단계를 업데이트하려면 행 왼쪽에 있는 <span class="uicontrol">실행</span> <img src="https://help.tableau.com/current/server-linux/ko-kr/Img/prep_server_run_button.png" alt="두 화살표가 원 모양으로 마주보는 실행 흐름 단추입니다.">단추를 클릭합니다.</p></td></tr><tr><td><span class="uicontrol">오류</span></td><td><p>흐름에 오류가 있으면 흐름 실행이 실패합니다. 연결 오류는 흐름에 대한 <span class="uicontrol">연결</span> 탭으로 이동하고 입력 연결을 편집하여 직접 해결할 수 있습니다.</p><p>다른 흐름 오류를 해결하려면 흐름을 편집한 후 다시 게시하고 흐름을 다시 실행합니다. 이전 버전의 Tableau Prep Builder를 사용하는 경우 <span class="uicontrol">추가 동작</span><img src="https://help.tableau.com/current/server-linux/ko-kr/Img/prep_server_rmoremenu.png" alt="3개의 점으로 표현된 기타 옵션 메뉴 옵션입니다.">메뉴를 사용하여 Tableau Prep Builder에서 흐름을 다운로드하여 연 후 다시 게시하고 흐름을 다시 실행할 수도 있습니다.</p></td></tr></tbody></table>
4. 흐름의 이미지를 봅니다.

### Data Management이 없는 흐름 개요 페이지

서버에 Data Management을 설치하지 않은 경우에도 여전히 흐름을 Tableau Server에 게시할 수 있지만 흐름을 관리할 수 있는 옵션이 줄어듭니다.

![Tableau Prep 연결입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_webauth_no_dm_addon.png)

## 흐름 연결 페이지

흐름의 입력 및 출력 위치, 연결 유형, 인증 설정, 입력 및 출력 단계와 모든 연결 오류를 볼 수 있습니다. 흐름을 게시할 때 인증 설정을 지정할 수 있습니다. 자세한 내용은 [흐름 게시](https://help.tableau.com/current/prep/ko-kr/prep_conductor_publish_flow.htm)를 참조하십시오.

데이터베이스 입력 유형의 경우 입력 연결에 대한 추가 작업![3개의 점으로 표현된 기타 옵션 메뉴 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_rmoremenu.png) 메뉴를 클릭하여 연결을 편집하고 서버 이름, 포트, 사용자 이름 및 암호를 변경합니다.

![Tableau Prep의 연결 유형과 해당 원본을 나타낸 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_serverconnections.png)

## 흐름의 예약된 작업 페이지(Data Management 필요)

흐름이 할당된 일정, 이러한 일정에 포함된 출력 및 흐름에 적용된 매개 변수(버전 2021.4 이상)를 봅니다. 관리자는 일정 링크를 클릭하여 일정 페이지를 열고 해당 일정에 할당된 흐름 목록을 봅니다. 흐름을 일정에 할당하는 방법에 대한 자세한 내용은 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_conductor_online_schedule_flow_task.htm) 또는 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_conductor_schedule_flow_task.htm) 도움말에서 흐름 작업 예약을 참조하십시오.

일정에 따른 출력이나 연결된 작업(버전 2021.3 이상)에 할당된 작업을 보려면 일정 유형 열의 링크를 클릭합니다.

이 페이지에서 새 작업을 추가하거나 기존 작업을 관리할 수도 있습니다. 기존 작업에 대한 작업을 수행하려면 작업 카드의 확인란을 선택한 다음 작업 드롭다운 메뉴를 클릭하여 작업을 실행, 편집 또는 삭제합니다.

구성된 연속 시도 횟수 후 흐름이 실행되지 않으면 흐름이 자동으로 일시 중단됩니다.

개요 탭과 이 탭에서 상태를 확인할 수 있습니다. 이 메뉴에서 일시 중단된 작업을 다시 시작할 수 있습니다.

일시 중단된 흐름 작업의 임계값을 설정하는 방법에 대한 자세한 내용은 [5단계: 선택적 서버 구성](https://help.tableau.com/current/server/ko-kr/prep_conductor_config_server_optional.htm)을 참조하십시오. 일시 중단된 흐름 작업에 대한 자세한 내용은 [오류 보기 및 해결](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_monitor_flow.htm#View_Errors)을 참조하십시오.

**참고**: 흐름의 예약된 작업 페이지가 버전 2021.3에서 새롭게 설계되었습니다. 서버 버전에 따라 표시되는 모양이 다를 수 있습니다.

![예약된 작업 탭이 선택된 흐름 페이지](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_parameters_scheduled_tasks.png)

## 일정 페이지

일정 페이지에서 일정에 할당된 흐름과 흐름 실행에 대한 세부 정보를 볼 수 있습니다. 일정에 연결된 작업(버전 2021.3 이상)이 포함된 경우 연결된 작업에 포함된 흐름 수가 표시됩니다.

일정을 필요에 따라 실행하고 일정에 할당된 모든 흐름을 실행할 수 있습니다. 또한 하나 이상의 흐름을 선택한 다음 작업 메뉴를 사용하여 흐름 일정 또는 우선 순위를 변경하거나 선택한 흐름을 일정에서 삭제하거나 일시 중단된 흐름을 다시 시작할 수 있습니다.

일정을 설정하는 방법에 대한 자세한 내용은 [3단계: 흐름 작업에 대한 일정 만들기](https://help.tableau.com/current/server/ko-kr/prep_conductor_create_schedule_definitions.htm)를 참조하십시오.

![우선 순위, 상태, 마지막 실행, 예약된 다음 실행 시간, 오류를 포함하여 흐름 세부 정보를 보여주는 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_schedules_page.png)

## 흐름 실행 기록(Data Management 필요)

흐름의 기록 실행 목록을 보고, 검색하고, 정렬할 수 있습니다. 이 페이지에는 실행 유형, 각 흐름 실행에 포함된 흐름에 적용된 매개 변수 값(버전 2021.4 이상), 기간, 생성된 흐름 수 등 흐름 실행에 대한 세부 정보도 포함됩니다.

흐름 출력에 오류가 있는 경우 오류를 마우스오버하여 메시지를 볼 수 있습니다. 해당하는 경우 오류 메시지에서 Go to Connections(연결로 이동) 링크를 클릭하고 연결 페이지로 이동하여 연결 오류를 해결합니다. 흐름을 직접 편집하여 오류를 수정하거나 흐름 다운로드를 클릭하여 Tableau Prep Builder에서 흐름을 다운로드하고 오류를 수정한 다음 Tableau Prep Conductor를 사용하여 흐름을 다시 게시하고 관리할 수 있습니다.

**참고**: 흐름의 실행 기록은 흐름을 삭제하지 않는 한 지속됩니다.

![실행 기록 탭이 선택되고 오류 열에 오류 관련 메시지가 표시되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_parameters_run_history.png)

## 흐름 변경 내역

흐름을 이전 버전으로 되돌리려면 흐름의 추가 작업![3개의 점으로 표현된 기타 옵션 메뉴 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_rmoremenu.png) 메뉴에서 변경 내역을 선택합니다. Revision History(변경 내역) 대화 상자의 목록에서 되돌릴 흐름 버전을 선택합니다.

![수정 버전을 복원할 수 있는 옵션이 있는 변경 내역 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_server_revisionhistory.png)

## 이 작업을 수행할 수 있는 사용자

서버 관리자는 Data Management 라이선스 키를 활성화할 수 있습니다.

서버 관리자는 Tableau Prep Conductor를 사용하도록 설정할 수 있습니다.

Creator는 흐름을 수동으로 생성, 편집 및 실행할 수 있습니다. Data Management이 설치되어 있으면 Creator가 일정에 따라 흐름을 실행할 수 있습니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0af3c413cd656d9c8c3ad4f485014e80893a637a2e20d1eae79ee2704e453939
title: Tableau Cloud의 백그라운드 작업 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/online/ko-kr/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64ee469ce4a2e0af9040de0363e4fd82401717af7eeb1620881f0fe097a3fed6
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud의 백그라운드 작업 관리

Tableau Cloud에서 사용자는 추출 새로 고침, 구독 또는 흐름을 주기적으로 실행하도록 예약할 수 있습니다.이러한 예약된 항목을 **태스크**라고 합니다.백그라운더 프로세스는 이러한 작업의 고유한 인스턴스를 초기화하고 예약된 시간에 실행합니다.결과로 초기화되는 고유한 태스크 인스턴스를 **작업**이라고 합니다.작업은 웹 인터페이스에서 **지금 실행**을 선택하거나, REST API를 통해 프로그래밍 방식을 사용하거나, tabcmd 명령을 사용하여 수동으로 초기화한 실행에서도 만들어집니다.

예를 들어 추출 새로 고침 태스크가 매일 오전 9시에 실행되도록 만들어졌습니다.이것은 추출 새로 고침 태스크이며 매일 오전 9시에 백그라운더가 실행할 작업이 만들어집니다.

이러한 모든 작업을 실행한다는 것은 백그라운더가 하루 중에 여러 번 많은 리소스를 사용할 수 있다는 의미입니다.작업 관리 기능을 사용하면 사이트 관리자가 사이트에서 발생하는 이러한 작업에 대한 보다 자세한 정보를 얻고 해당 작업에 적절한 조치를 취해 리소스 사용량을 원활하게 관리할 수 있습니다.

또한 **일반** 설정 페이지의 **지금 실행** 설정을 사용하여 사용자가 작업을 수동으로 실행하도록 허용하거나 실행하지 못하도록 차단하는 방식으로 리소스를 관리할 수 있습니다.기본적으로 이 옵션은 사용자가 수동으로 작업을 실행하는 것을 허용하도록 선택됩니다.사용자가 수동으로 작업을 실행하는 것을 막으려면 확인란을 선택 취소합니다.

작업에 대한 정보가 들어 있는 Jobs(작업) 페이지는 왼쪽 탐색 메뉴의 **Existing Tasks**(기존 작업) 메뉴로 이동하여 액세스할 수 있습니다.

**참고:** 작업에 대한 정보는 사이트 관리자만 볼 수 있습니다.

## 개요

이 항목에서는 Jobs(작업) 페이지에 표시되는 정보를 보고 이해하는 방법에 대해 설명합니다.

Tableau Cloud 사이트에는 모든 사용자의 분석 요구 사항을 지원하기 위한 용량이 있습니다.사이트의 용량에는 사이트에서 추출, 메트릭, 구독 및 흐름에 대해 수행해야 하는 저장소 및 작업에 대한 용량이 포함됩니다.(레거시 메트릭 기능은 Tableau Cloud 2024년 2월에 사용 중지되었고 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하십시오.) 작업 페이지에서는 Tableau Cloud 사이트에 대한 작업을 모니터링할 수 있습니다.사이트 용량에 대한 자세한 내용은 [Tableau Cloud 용량](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm)을 참조하십시오.

페이지 상단에는 지난 24시간 동안의 **Failed(실패)**, **Completed(완료)** 및 **Canceled(취소됨)** 상태의 작업 수에 대한 개략적인 통계가 있습니다.필터를 적용해도 이러한 값은 변경되지 않습니다.

![작업 ID, 상태, 작업 유형 및 실행 시간을 표시하는 작업 페이지 테이블입니다.](/tableau/current/ko-kr/online/ko-kr/Img/jobs_page.png)

생성된 각 작업에 대해 표시되는 정보에는 작업 ID, 해당 작업의 상태, 우선 순위, 작업이 생성된 작업의 유형, 작업과 관련된 콘텐츠, 작업이 진행 중인 경우 현재 실행 시간, 작업이 큐에서 대기하는 경우 현재 큐 대기 시간, 평균 실행 시간 및 평균 큐 대기 시간이 있습니다.

**콘텐츠** 열에서 이름을 선택하여 해당 콘텐츠 페이지로 이동합니다.콘텐츠가 삭제된 경우 **콘텐츠** 열에는 이름이나 링크가 표시되지 않습니다.

**참고:** Tableau Cloud에서는 작업 및 일정의 우선 순위를 조정할 수 없습니다.

Tableau는 평균 실행 시간 및 평균 큐 대기 시간을 계산하기 위해 기간별 실행 시간 및 큐 대기 시간을 기록합니다.평균 실행 시간과 평균 대기 시간은 모두 다음 수식을 사용하여 가중 평균으로 계산됩니다. ((현재 실행 시간 또는 대기 시간 평균 x 4) + 최근 실행 시간 또는 대기 시간)/ 5

작업 및 해당 작업에 대한 자세한 정보를 보려면 작업 ID를 선택하여 작업 세부 정보 페이지를 엽니다.작업 ID를 사용하여 관리 뷰에서 작업을 찾을 수도 있습니다.

### 작업 세부 정보

2026년 10월부터 **작업 세부 정보** 페이지에는 업무에 속한 작업과 지난 30일 동안의 실행 기록에 대한 정보가 표시됩니다.이를 사용하여 작업이 예상대로 실행되고 있는지 확인할 수 있습니다.문제가 발생하는 경우 작업 실패 이유와 콘텐츠 소유자를 확인하거나 반복되는 실패 또는 길어진 큐 시간과 같은 패턴을 파악할 수 있습니다.

업무 페이지에서 **작업 세부 정보** 페이지를 다음 두 가지 방법으로 열 수 있습니다.

- 작업 ID를 선택합니다.
- 작업 ID 옆에 있는 줄임표를 선택한 다음 **세부 정보 보기**를 선택합니다.

**참고:** 작업과 연결된 콘텐츠가 삭제된 경우 작업 ID를 선택하면 작업 세부 정보 페이지 대신 대화 상자가 열립니다.

![작업 설정 및 작업 실행 기록 테이블이 표시된 작업 세부 정보 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/task_details.png)

페이지 상단에서 작업에 대한 다음 정보를 확인할 수 있습니다.

- **콘텐츠**: 작업과 관련된 콘텐츠입니다.이름을 선택하면 콘텐츠 페이지로 이동합니다.
- **콘텐츠 소유자**: 콘텐츠를 소유한 사용자입니다.
- **프로젝트**: 콘텐츠가 포함된 프로젝트입니다.
- **사이트**: 콘텐츠가 포함된 사이트입니다.
- **마지막으로 성공한 실행**: 작업이 마지막으로 성공적으로 실행된 날짜 및 시간입니다.
- **차후 실행 날짜 및 시간**: 다음번 작업 실행이 예약된 날짜 및 시간입니다.
- **평균 실행 시간**: 작업의 업무가 실행되는 데 걸리는 평균 시간으로, 작업의 최근 업무에 대한 가중 평균으로 계산됩니다.
- **평균 큐 대기 시간**: 작업의 업무가 시작되기 전에 큐에서 대기하는 평균 시간으로, 평균 실행 시간과 동일한 방식으로 계산됩니다.
- **작업 유형**: 추출 새로 고침, 구독 또는 흐름과 같은 작업의 종류입니다.
- **일정**: 시간 및 표준 시간대를 포함하여 작업이 실행되는 빈도입니다.
- **우선 순위**: 작업의 우선 순위입니다.숫자가 낮을수록 우선 순위가 높습니다.
- **작업 작성자**: 작업을 만든 사용자입니다.

**업무 실행 기록** 섹션에는 지난 30일 동안 작업에서 생성된 각 업무가 가장 최근 업무부터 나열됩니다.이전 업무를 로드하려면 아래로 스크롤하면 됩니다.각 작업에 대해 다음을 확인할 수 있습니다.

- **작업 ID**: 작업의 ID 번호입니다.관리 뷰에서 작업을 찾는 데 사용합니다.
- **작업 LUID**: 작업의 고유 식별자입니다.REST API에서 작업을 조회하는 데 사용합니다.
- **상태**: 완료, 실패, 취소됨 등의 업무 상태입니다.
- **세부 정보**: 작업에 대한 메시지입니다.예를 들어 구독 작업에는 성공적으로 전송된 뷰 수가 표시됩니다.다른 메시지에는 실패 이유, 지연 메시지 또는 작업이 취소된 이유가 포함됩니다.
- **Bridge**: Bridge 새로 고침 작업의 경우, 작업이 실행된 Bridge 풀 및 클라이언트입니다.
- **예약된 시간**: 작업 실행이 예약된 날짜 및 시간입니다.
- **시작된 시간**: 작업 실행이 시작된 날짜 및 시간입니다.
- **완료 시간**: 작업이 완료된 날짜 및 시간입니다.
- **큐 시간**: 작업이 시작되기 전에 큐에서 대기한 시간입니다.
- **실행 시간**: 작업을 실행하는 데 걸린 시간입니다.

### 작업 유형

다양한 유형의 작업이 있습니다.

- 추출: 추출 만들기, 증분 추출 새로 고침 및 전체 추출 새로 고침이 포함됩니다.추출은 일정에 따라 실행하거나 **지금 실행**을 사용하여 수동으로 실행할 수 있습니다.
    
    - Bridge 새로 고침: Cloud 일정을 사용하는 전체 및 증분 추출 새로 고침을 포함합니다.자세한 내용은 [Bridge 새로 고침 작업 정보](#bridge)를 참조하십시오.
- 구독: 통합 문서 및 뷰에 대한 구독을 포함합니다.구독은 일정에 따라 실행하거나 데이터가 새로 고쳐질 때 실행할 수 있습니다.자세한 내용은 [뷰 또는 통합 문서에 대한 구독 만들기](https://help.tableau.com/current/online/ko-kr/subscribe_user.htm)를 참조하십시오.
- 흐름: 예약된 흐름 및 수동 흐름 실행이 포함됩니다.흐름의 최대 런타임에 대한 정보는 [작업 런타임 용량](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm)을 참조하고, 동시 흐름 작업 실행 시 용량 제한에 대한 정보는 [동시 작업 용량](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm)을 참조하십시오.보유한 리소스 블록 수보다 더 많은 흐름을 예약하면 오류가 발생할 수 있습니다.자세한 내용은 기술 자료 문서 [흐름 작업 보류](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=ko-kr)를 참조하십시오.
- 암호화: 다음을 포함합니다.
    
    - 추출 암호화 및 암호 해독
    - 흐름 암호화 및 암호 해독
    - 추출 및 흐름의 키 다시 생성

### 필터

필터링을 통해 특정 작업만 표시되게 할 수 있습니다.사용 가능한 필터는 작업 상태 유형, 작업 유형 및 시간 범위입니다.시간 범위 필터의 경우 1시간 전부터 24시간 전까지 4시간 단위로 선택할 수 있습니다.

## 작업 취소

추출 새로 고침, 구독 및 흐름 실행 작업을 취소할 수 있습니다.한 번에 하나의 작업만 취소할 수 있으며 한 번에 여러 작업을 선택하여 취소하는 것은 지원되지 않습니다.

작업을 취소하면 작업이 취소된 시간, 영향을 받는 콘텐츠 및 작업이 취소되기 전에 실행된 시간이 포함된 이메일이 **작업 취소** 대화 상자에서 선택한 수신자에게 전송됩니다.또한 이메일에 포함될 사용자 지정 메모를 추가할 수 있습니다.

수신자를 선택하지 않은 경우 작업이 취소되지만 이메일이 전송되지 않습니다.

작업을 취소하려면 작업 ID 옆에 있는 줄임표를 선택한 다음, 대화 상자를 사용하여 작업을 취소합니다.

![취소 단추입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_cancel.png)

## 상태

작업이 가질 수 있는 7가지 유형의 상태가 있으며 각 상태를 마우스오버하면 상세한 관련 정보가 표시됩니다.

- **완료:** 이 작업은 **완료했습니다**로 표시되며 상태를 마우스오버하면 표시되는 도구 설명에서 작업이 완료된 시간을 확인할 수 있습니다.
    
    !['완료'라는 단어 옆에 녹색 확인 표시가 나타납니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_completed.png)
    
    ![2019년 6월 13일 오전 10시 23분에 작업이 성공적으로 완료되었음을 나타내는 메시지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_completed_tootip.png)
- **진행 중:** 이 작업은 **진행 중**으로 표시됩니다.지금까지 작업이 실행된 시간은 상태를 마우스오버하면 나타나는 도구 설명에 표시됩니다.
    
    ![진행 중 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_inprogress.png)
    
    ![진행 중인 작업의 실행 시간을 보여주는 도구 설명입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_inprogress_tooltip.png)
- **진행 중:** 이 작업은 **진행 중**이지만 **지연 실행**되고 있습니다.Tableau는 동일한 작업에 대한 평균 실행 시간을 추적하며 현재 실행 시간이 평균 실행 시간보다 긴 경우 지연 실행 중인 것으로 간주합니다.작업이 평균 실행 시간을 초과한 시간과 평균 실행 시간은 상태를 마우스오버하면 표시되는 도구 설명에 제공됩니다.
    
    ![이전 실행보다 작업 실행 시간이 길어졌음을 나타내는 진행 중 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_late.png)
    
    ![진행 중인 작업의 실행 시간이 이전 실행 시간을 초과하는 경우를 표시하는 도구 설명입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_late_tooltip.png)
- **보류 중:** 이 작업은 현재 **보류 중**이며, 사용 가능한 백그라운더 용량이 생길 때까지 실행 대기 중입니다.지금까지 작업이 큐에 대기한 시간은 상태를 마우스오버하면 표시되는 도구 설명에 제공됩니다.
    
    ![작업 대기됨 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_queued.png)
    
    ![진행 중인 큐 시간을 보여주는 도구 설명입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_queued_tooltip.png)
- **보류 중:** 리소스 블록 수가 예약한 흐름 수보다 적고 사이트가 동시성 제한에 도달했기 때문에 흐름을 실행할 수 없습니다.
    
    ![작업 대기됨 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_queued.png)
    
    ![사이트가 추출 새로 고침 동시성 제한에 도달하여 큐에 대기 중인 작업을 실행할 수 없다는 알림입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_pending_flow.png)
- **보류 중:** 이 작업은 현재 **보류 중**이지만 **지연 실행**되고 있습니다.Tableau는 동일한 작업에 대한 평균 큐 대기 시간을 추적하며 현재 큐 대기 시간이 평균 큐 대기 시간보다 긴 경우 지연 실행 중인 것으로 간주합니다.작업이 평균 큐 대기 시간을 초과한 시간은 상태를 마우스오버하면 표시되는 도구 설명에 제공됩니다.
    
    ![이전 실행보다 큐 시간이 길어졌음을 나타내는 작업 대기됨 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_queued_late.png)
    
    ![이전 큐 시간을 초과하는 진행 중인 큐 시간을 표시하는 도구 설명입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_queued_late_toolip.png)
- **취소됨:** 이 작업은 사이트 관리자에 의해 **취소**되었습니다.작업이 취소된 시간과 취소하기 전에 실행된 기간은 상태를 마우스오버하면 표시되는 도구 설명에 제공됩니다.
    
    ![노란색 느낌표와 '취소됨'이라는 단어입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_canceled.png)
    
    ![2019년 6월 11일 오후 9시 55분에 29.5분간 실행된 작업이 취소되었다는 것을 나타내는 메시지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_canceled_tooltip.png)
- **실패:** 이 작업은 **실패**로 표시됩니다.작업이 실패한 시간, 실패하기 전에 실행된 기간 및 작업이 실패한 이유는 상태를 마우스오버하면 표시되는 도구 설명에 제공됩니다.
    
    !['실패'라는 단어 옆에 있는 빨간색 느낌표입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_failed.png)
    
    ![2019년 6월 11일 오전 4시 23분에 잘못된 자격 증명으로 인해 51.6분간 실행한 후 작업이 실패했음을 나타내는 메시지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_failed_tooltip.png)
- **일시 중단됨:** 이 작업은 일시 중지 아이콘과 함께 **실패**로 표시됩니다.작업이 연속적으로 5번 실패하면 작업이 일시 중단됩니다.일시 중단된 작업은 여전히 사용할 수 있지만 백그라운더는 사용자가 다시 시작할 때까지 이러한 작업에 대한 작업을 생성하지 않습니다.
    
    ![작업 일시 중단됨 아이콘입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_suspended.png)
    
    ![일시 중단된 작업에는 작업을 실행할 수 없음을 설명하는 도구 설명입니다.](/tableau/current/ko-kr/online/ko-kr/Img/backgrounder_job_suspended_details.png)

### Bridge 새로 고침 작업 정보

Bridge 새로 고침 작업은 다른 작업 유형과 동일한 상태를 생성할 수 있지만 Bridge 새로 고침 작업은 다음과 같은 점에서 다릅니다.

- **작업 취소**: Bridge 새로 고침 작업은 작업 페이지에서 취소할 수 없습니다.새로 고침의 오용을 방지하려면 대신 Bridge 클라이언트에 적절한 시간 제한이 구성되어 있는지 확인합니다.자세한 내용은 [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#timeout)을 참조하십시오.
- **'Bridge로 전송됨' 작업 상태**: 새로 고침 작업이 풀의 Bridge 클라이언트로 성공적으로 전송되었습니다.
- **'완료' 작업 상태**: 새로 고침이 성공적으로 완료되었습니다.
- **'실패' 작업 상태**: 어떤 이유로든 새로 고침이 실패하면 상태가 '실패'로 변경됩니다. 계정 알림과 실패 이메일 알림을 통해 게시자(데이터 원본 소유자)에게 알립니다.이러한 알림은 문제 해결에 도움이 되는 게시자 문제 해결 단계를 제공합니다.
- **구독 및 Bridge 새로 고침 작업**: 완료된 Bridge 새로 고침 작업에서는 구독 작업을 시작할 수 없습니다.완료된 Bridge 새로 고침 작업은 새로 고침 작업이 성공적으로 완료되었는지 여부가 아니라 새로 고침 작업이 풀의 Bridge 클라이언트로 전송되었는지 여부만 나타내기 때문입니다.

**참고:**

- Bridge(레거시) 일정에서 시작된 새로 고침 작업은 작업 페이지에서 캡처되지 않습니다.Bridge(레거시) 일정의 새로 고침 작업을 모니터링하려면 Bridge 추출 관리 뷰를 참조할 수 있습니다.자세한 내용은 [Bridge 추출](https://help.tableau.com/current/online/ko-kr/adminview_bridge_extract.htm)을 참조하십시오.
- 작업 페이지에 표시되는 Bridge 오류 문제를 해결하려면 [풀링 문제 해결](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#errors)를 참조하십시오.

### Data Connect 및 Tableau Bridge를 위한 모니터링 솔루션

Data Connect 및 Tableau Bridge에 대한 다양한 모니터링 시나리오를 관리하는 데 도움이 되는 여러 모니터링 솔루션을 Tableau Cloud에서 사용할 수 있습니다.기본적으로 관리자에게는 이러한 모든 솔루션이 제공됩니다.원하는 경우 관리자 인사이트를 다른 개인이 사용할 수 있도록 설정할 수 있습니다.

- 작업 페이지: 이 항목의 앞부분에서 설명한 대로 지난 24시간 동안 수행된 작업에 대한 실시간 추출 작업 상태를 모니터링합니다.
- 관리 뷰: 추출 작업 상태와 성능을 실시간으로 모니터링합니다.장기 분석을 위해 최근 작업 내역을 포함합니다. [관리 뷰 찾기](https://help.tableau.com/current/online/ko-kr/adminview.htm)를 참조하십시오.
- 관리자 인사이트: 환경에 게시된 Tableau Cloud 데이터 원본을 사용하여 작업 상태와 성과를 모니터링합니다.이 데이터는 매일 업데이트되며 장기적인 분석을 위한 기간별 데이터를 보여줍니다.원하는 경우 관리자가 아닌 사용자와 공유할 수 있습니다.[관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

이러한 도구와 Data Connect 및 Bridge 배포를 위한 기타 모범 사례를 사용하는 방법에 대한 자세한 내용을 보려면 [Tableau Cloud를 사용하여 사설망 데이터에 액세스 - Data Connect 및 Tableau Bridge를 위한 모범 사례(영문)](https://www.tableau.com/ko-kr/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) 백서를 다운로드하십시오.
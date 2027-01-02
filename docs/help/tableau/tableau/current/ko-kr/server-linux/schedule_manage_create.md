---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8007d488c5d9e4c69b23f054094757c08777a597e8564ceafaa663c5ba86768
title: 일정 만들기 또는 수정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3adb1b7dada6565d6d7895aa64be446ebc29285a83664fda00ff07fa3d3fd208
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 일정 만들기 또는 수정

일정 페이지는 Tableau Server 관리자만 액세스할 수 있습니다. 이 페이지에는 일정 이름, 유형, 용도(범위), 작업 수, 동작(동시 또는 직렬 처리) 및 실행 예약 시간이 포함된 일정 목록이 표시됩니다.

**참고**: 하나 이상의 사이트에서 사용자 지정 구독 일정을 사용하도록 설정하면 이러한 사이트의 구독 일정을 사용자가 제어하게 됩니다. 자세한 내용은 [사용자 지정 구독 일정 사용](https://help.tableau.com/current/server-linux/ko-kr/schedule_enable_custom.htm)을 참조하십시오.

## 새 일정을 만들려면

1. 사이트에서 일정을 클릭합니다.
2. **새 일정**을 클릭합니다.

![사이트 상태, 분석 및 설정을 포함하는 일정 만들기 대화 상자입니다. 백그라운더 대시보드, 미사용 콘텐츠에 대한 통계, 로그인 기반 라이선스 사용량 등이 포함된 사이트 상태 옵션 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/new-schedule-create.png)

4. 일정에 대한 설명적인 이름을 지정합니다.
5. 일정에 처리할 **작업 유형**(추출 새로 고침, 흐름 실행 또는 구독 전달)을 선택합니다.
6. 1에서 100 사이의 우선 순위를 정의해야 하며, 여기서 1은 가장 높은 우선 순위입니다. 이 우선 순위가 기본적으로 작업에 할당됩니다. 큐에서 두 작업이 대기 중인 경우 백그라운더는 추출 새로 고침 및 흐름에 대한 작업 우선 순위와 구독에 대한 일정 우선 순위를 평가하고 먼저 실행할 작업을 결정합니다. 자세한 내용은 [예약된 서버 작업의 우선 순위가 결정되는 방법](https://help.tableau.com/current/server-linux/ko-kr/task_prioritization.htm)을 참조하십시오.
7. 실행: 일정을 병렬로 실행할지 순차적으로 실행할지 여부를 선택합니다. 일정을 병렬로 실행하면 사용 가능한 모든 백그라운더 프로세스에서 실행되므로 빠르게 완료될 수 있습니다.
    
    **참고:** 이 옵션을 병렬로 설정한 경우에도 동일한 통합 문서의 일정은 항상 순차적으로 실행됩니다.
8. 일정 정의를 마칩니다. 시간별, 일별, 주별 또는 월별 일정을 정의할 수 있습니다. **빈도**는 선택을 기반으로 자동으로 채워집니다.
    
    ![사이트 상태, 분석, 설정을 제공하는 탐색 메뉴입니다. 백그라운더 대시보드, 미사용 콘텐츠에 대한 통계, 로그인 기반 라이선스 사용량 등이 포함된 사이트 상태 옵션 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/new-schedule-monthly.png)
9. 만들기를 클릭합니다.

## 기존 일정을 수정하려면

1. 일정 페이지로 이동합니다.
2. 기존 일정을 선택하고 동작 드롭다운 화살표를 클릭한 다음 **설정 편집**을 선택합니다.
    
    ![설정 편집, 지금 실행, 이름 바꾸기 또는 삭제 옵션이 있는 예약 추출 새로 고침의 목록입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sched8.png)
3. 일정 편집을 마치고 저장을 클릭합니다.

## 일정 만들기 또는 수정을 위한 규칙

다음은 새 일정을 만들거나 기존 일정을 수정할 때 따라야 하는 규칙입니다.

**참고:** 이러한 규칙을 따르지 않는 기존 일정이 있는 경우 적절히 수정해야 합니다. 그렇게 하지 않으면 예기치 않은 동작이 발생할 수 있으며 작업이 예약된 시간에 실행되지 않을 수 있습니다.

- 15분 또는 30분마다 실행되는 일정은 시작 및 종료 시간이 해당 시간에 속해야 합니다. 시간의 예는 오전 5시부터 오전 6시입니다.

- 모든 반복 실행의 일별 일정에서 시작 시간과 종료 시간(분)이 동일해야 합니다. 예를 들어 오전 10:35부터 오후 4:35까지여야 합니다. 시간은 다를 수 있습니다. 하지만 일별 일정이 하루에 한 번 실행되도록 설정된 경우 시작 시간만 필요하며 종료 시간은 없어도 됩니다.

## 참고 항목

[작업 관리](https://help.tableau.com/current/server-linux/ko-kr/task.htm)

[추출 새로 고침 일정](https://help.tableau.com/current/server-linux/ko-kr/publish.htm)

[흐름 작업 일정 예약](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_schedule_flow_task.htm)
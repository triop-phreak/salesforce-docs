---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d77f992f2be94fa6483cfa3ec540a820af851e0e7eab6b6d26904962264dc95
title: 작업 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/task.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a49335afc0a2eb10229de697daf14725ce80a83449368731ed06fd761e982c5
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 작업 관리

관리자는 일정이 예약된 추출 새로 고침의 우선 순위를 다른 서버 작업을 기준으로 변경하거나, 수동으로 추출을 새로 고치거나, 일정을 삭제할 수 있습니다. 흐름 일정의 우선 순위를 변경할 수도 있습니다.

## 새로 고침 작업 관리

1. 관리하려는 일정이 있는 사이트에 로그인하고 작업을 클릭합니다.
2. 일정이 예약된 추출 새로 고침을 하나 이상 선택합니다.
3. 동작 메뉴에서 다음 작업 중 하나를 수행합니다.
    
    - 일정 변경을 선택하고 목록에서 새 일정을 선택합니다.
    - 지금 실행을 선택하여 수동으로 새로 고칩니다.
        
        **참고:** 추출에 일정이 예약된 새로 고침이 없는 경우 데이터 연결 페이지에서 언제라도 새로 고칠 수 있습니다.
    - 우선 순위 변경을 선택하고 1-100 사이의 숫자를 입력하여 우선 순위 목록에서 위 또는 아래로 추출을 이동합니다.
        
        ![선택한 추출 새로 고침의 우선 순위를 변경하기 위한 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sched5.png)
    - 삭제를 선택하여 선택한 데이터 원본에 대한 일정을 완전히 제거합니다.

## 흐름 작업 관리

관리자는 작업 페이지에서 흐름 일정의 빈도를 변경하거나 우선 순위를 변경할 수 있을 뿐만 아니라 흐름의 일정을 편집하거나 흐름을 수동으로 실행할 수 있습니다.

1. 관리하려는 일정이 있는 사이트에 로그인하고 작업을 클릭합니다.
2. 흐름 탭에서 관리하려는 흐름을 하나 이상 선택합니다.
3. 동작 메뉴에서 다음 작업 중 하나를 수행합니다.
    
    - 지금 실행을 선택하여 흐름을 수동으로 실행합니다.
    - 작업 편집을 선택하여 흐름 작업을 편집합니다.
    - 일정 변경을 선택하고 목록에서 새 일정을 선택한 다음 빈도 변경을 선택합니다.
    - 우선 순위 변경을 선택하고 1~100 사이의 숫자를 입력하여 우선 순위 목록에서 위 또는 아래로 흐름 실행을 이동합니다.
        
        ![우선 순위 변경 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_schedule_tasks_change_priority.png)
    - 삭제를 선택하여 선택한 흐름에 대한 일정을 완전히 제거합니다.

## 참고 항목

[추출 새로 고침 일정 및 실패 알림 설정](https://help.tableau.com/current/server-linux/ko-kr/schedule_enable.htm)
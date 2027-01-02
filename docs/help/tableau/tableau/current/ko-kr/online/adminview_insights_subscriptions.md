---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 057b89f622c5197ab709d46f243749919b81b7592355f4210a4d19cd0a900d74
title: 구독 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e86a3715e6d0fff39660dc7a44bd0e3bc113ce5c5da4b04794cf8fdd341425b
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 구독 데이터 원본

구독 데이터 원본은 작성자와 받는 사람의 이름, 콘텐츠 항목, 작업 상태 및 일정을 포함하여 사이트의 구독에 대한 세부 정보를 제공합니다. 사이트 관리자는 이 데이터를 기반으로 구독을 통해 콘텐츠에 액세스하는 사용자의 보기 환경을 개선할 수 있습니다.

2024년 2월부터 구독 데이터 원본에 사이트의 Tableau Pulse 정보가 포함됩니다. 'Subscriber Group Name(구독자 그룹 이름)' 및 'Subscriber Group LUID(구독자 그룹 LUID)' 필드가 사용자 폴더에 포함되어 있습니다. 사용자가 그룹의 일부로 메트릭을 팔로우하는 경우 이러한 필드에는 그룹 이름과 LUID가 표시됩니다.

## 사용자 지정 뷰 만들기

사이트 관리자 또는 관리자 인사이트 프로젝트에 대한 액세스 권한이 있는 사용자는 Tableau Cloud에서 웹 작성을 사용하거나 Tableau Desktop을 통해 직접 관리자 인사이트 데이터 원본에 액세스하여 사용자 지정 뷰를 작성할 수 있습니다. 관리자 인사이트 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 예: 사용자가 구독을 받는 빈도는 어떻게 됩니까?

사용자가 구독을 받는 빈도를 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. 구독 및 TS 이벤트 데이터 원본에 연결합니다.
2. 데이터 > 혼합 관계 편집을 선택합니다.
3. 혼합 관계 대화 상자에서 주 데이터 원본을 구독으로 설정하고 사용자 지정 라디오 버튼을 선택합니다.
4. 추가를 클릭합니다.
5. 필드 매핑 추가/편집 대화 상자에서 Subscriber Email(구독자 이메일)을 Actor User Name(액터 사용자 이름)에 매핑하고 확인을 클릭합니다.
6. 확인을 클릭하여 혼합 관계 대화 상자를 종료합니다.
7. 데이터 패널에서 Subscriber Email(구독자 이메일), Subject(제목) 및 Last Sent (local)(마지막으로 보낸 날짜(로컬))을 행 선반으로 끌어옵니다.
8. 데이터 패널에서 Number of Events(이벤트 수)를 열 선반으로 끌어옵니다.
9. Item LUID(항목 LUID), Item Type(항목 유형) 및 Actor User Name(액터 사용자 이름)이 데이터 패널의 연결 필드인지 확인합니다. 끊긴 링크가 있으면 필드명 옆에 있는 아이콘을 클릭하여 두 데이터 원본을 연결합니다.
10. 데이터 패널에서 Subscription Status(구독 상태)를 마크 카드의 색상으로 끌어옵니다.

### 예: 가장 인기 있는 Pulse 메트릭은 무엇입니까?

가장 인기 있는 Tableau Pulse 메트릭을 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. 구독 데이터 원본에 연결합니다.
2. 데이터 패널에서 Item Type(항목 유형)을 필터 선반으로 끌고 대화 상자에서 메트릭 확인란을 선택합니다.
3. Item LUID(항목 LUID) 및 Item Name(항목 이름)을 행 선반으로 끌어옵니다.
4. CNT(Subscriber User LUID(구독자 사용자 LUID))를 열 선반으로 끌어옵니다.
5. 툴바에서 내림차순 정렬 단추를 선택하여 X축을 정렬합니다.
    
    **참고:** 비주얼리제이션에는 구독한 사용자가 개별적으로 표시됩니다. 구독한 사용자를 그룹별로 보려면 'Subscriber Group Name(구독자 그룹 이름)' 및 'Subscriber Group LUID(구독자 그룹 LUID)' 필드를 사용하십시오.
6. 메뉴에서 분석 > 계산된 필드 만들기를 클릭합니다.
    
    1. 이름:
        
        Is Group Follow
    2. 계산:
        
        NOT ISNULL(Subscriber Group LUID)
7. 데이터 패널에서 Is Group Follow(그룹의 팔로우 여부)를 마크 카드의 색상으로 끌어옵니다.
8. Subscriber Group Name(구독자 그룹 이름)을 마크 카드의 세부 정보로 끌어옵니다.
    
    > [!TIP]
    > 
    > **팁:** 다른 사람이 추가한 메트릭이 아니라 어떤 사용자가 직접 팔로우하기로 선택했는지 이해하면 자연스럽게 어떤 메트릭이 인기가 있는지 파악하는 데 도움이 될 수 있습니다.
9. 메뉴에서 분석 > 계산된 필드 만들기를 클릭합니다.
    
    1. 이름:
        
        User Self-Followed
    2. 계산:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. 데이터 패널에서 User Self-Followed(사용자 본인이 팔로우)를 마크 카드의 색상으로 끌어옵니다.

## 더 많은 데이터 활용

Tableau Prep을 사용하면 다음 필드에서 구독 데이터 원본을 다른 관리자 인사이트 데이터 원본과 조인하여 사이트에 대한 더 많은 가시성을 확보할 수 있습니다. 여러 Tableau Cloud 사이트의 데이터를 분석하는 경우 "Site LUID = Site LUID"에서도 조인해야 합니다.

- "Subscriber Email = Actor User Name"에서 구독을 TS 이벤트에 조인합니다.

자세한 내용은 Tableau Prep 도움말에서 [데이터 집계, 조인 또는 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

## 데이터 스키마

다음 표에는 구독 데이터 원본에 포함된 필드가 나열되어 있습니다. 각 데이터 행은 구독 및 수신자 조합에 해당합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>폴더</th><th>필드명</th><th>유형</th><th>설명</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>문자열</td><td>구독에 포함된 항목의 LUID</td></tr><tr><td>Item Type</td><td>문자열</td><td>구독에 포함된 항목 유형으로, 통합 문서 또는 뷰 중 하나입니다.</td></tr><tr><td>Item Name</td><td>문자열</td><td>구독에 포함된 항목의 표시 이름</td></tr><tr><td>Item Owner Email</td><td>문자열</td><td>항목 소유자의 이메일 주소</td></tr><tr><td>Item Hyperlink</td><td>문자열</td><td>사이트에 있는 항목의 전체 URL</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>문자열</td><td>구독이 전송되는 경우에 대한 조건으로, 항상 또는 데이터가 사용 가능한 경우 중 하나임</td></tr><tr><td>Has Image Attached</td><td>부울</td><td>구독 이메일에 이미지가 첨부되어 있는지 여부를 나타냄</td></tr><tr><td>Has PDF Attached</td><td>부울</td><td>구독 이메일에 PDF가 첨부되어 있는지 여부를 나타냄</td></tr><tr><td>Is Extract Refresh Triggered</td><td>부울</td><td>구독과 연관된 데이터 추출을 새로 고쳤는지 여부를 나타냄</td></tr><tr><td>Schedule LUID</td><td>문자열</td><td>일정의 LUID</td></tr><tr><td>Schedule Name</td><td>문자열</td><td>일정의 이름</td></tr><tr><td>Subject</td><td>문자열</td><td>구독의 제목</td></tr><tr><td>Subscription LUID</td><td>문자열</td><td>구독의 LUID</td></tr><tr><td>Subscription Status</td><td>문자열</td><td>구독 상태이며, 활성 또는 일시 중단됨 중 하나입니다.</td></tr><tr><td>Subscription ID</td><td>숫자</td><td>구독의 ID</td></tr><tr><td>Created At</td><td>날짜/시간</td><td>구독을 만든 날짜 및 시간(UTC 기준)</td></tr><tr><td>Created At (Local)</td><td>날짜/시간</td><td>구독을 만든 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>Last Sent</td><td>날짜/시간</td><td>구독을 마지막으로 보낸 날짜 및 시간(UTC 기준)</td></tr><tr><td>Last Sent (Local)</td><td>날짜/시간</td><td>구독을 마지막으로 보낸 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>문자열</td><td>구독을 만든 사용자의 이메일 주소</td></tr><tr><td>Created By User LUID</td><td>문자열</td><td>구독을 만든 사용자의 LUID</td></tr><tr><td>Subscriber Email</td><td>문자열</td><td>구독을 받는 사용자의 이메일 주소</td></tr><tr><td>Subscriber User LUID</td><td>문자열</td><td>구독을 받는 사용자의 LUID</td></tr><tr><td>Subscriber Group Name</td><td>문자열</td><td>사용자가 그룹의 일원으로 메트릭을 팔로우하는 경우, 그룹의 이름입니다.</td></tr><tr><td>Subscriber Group LUID</td><td>문자열</td><td>사용자가 그룹의 일원으로 메트릭을 팔로우하는 경우, 그룹의 LUID입니다.</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>문자열</td><td>이 일정이 실행될 월의 일자</td></tr><tr><td>Day of Week</td><td>문자열</td><td>이 일정이 실행될 요일</td></tr><tr><td>Schedule Type</td><td>문자열</td><td>일정이 매시간, 매일, 매주 또는 매월 실행되는지를 나타냅니다.</td></tr><tr><td>Minute Interval</td><td>문자열</td><td>일정이 실행되는 빈도(분)입니다.</td></tr><tr><td>Start At Minute</td><td>문자열</td><td>하루 중 일정이 시작되는 시간</td></tr><tr><td>End At Minute</td><td>문자열</td><td>하루 중 일정이 종료되는 시간</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>문자열</td><td>작업의 LUID</td></tr><tr><td>Task ID</td><td>숫자</td><td>작업의 ID</td></tr><tr><td>Task Type</td><td>문자열</td><td>이 작업과 연관된 백그라운드 작업의 유형으로, 추출, 구독 또는 Bridge 새로 고침 등이 있습니다.</td></tr><tr><td>Consecutive Failure Count</td><td>숫자</td><td>작업이 실패한 횟수</td></tr><tr><td>Historical Queue Time</td><td>숫자</td><td>작업이 큐에서 대기한 기간(초)입니다.</td></tr><tr><td>Historical Run Time</td><td>숫자</td><td>작업을 완료하는 데 소요된 기간(초)입니다. 큐 시간은 포함되지 않습니다.</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>날짜/시간</td><td>관리자 인사이트 데이터 원본이 마지막으로 게시된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Number of Recipients</td><td>숫자</td><td>수신자의 고유 카운트</td></tr><tr><td>Number of Subscriptions</td><td>숫자</td><td>구독의 고유 카운트</td></tr><tr><td>Timezone</td><td>문자열</td><td>날짜를 표시할 표준 시간대를 지정합니다. 이 필드는 UTC로부터 오프셋할 시간을 결정하는 데 사용되는 정수 값을 나타냅니다. 일광 절약 시간 조정은 고려되지 않습니다.</td></tr></tbody></table>
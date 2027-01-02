---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62484c79cf3af6475e7326dac368bef7a4f0b577b4a046c7b816b2a90141606c
title: 작업 성능 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_job_performance.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_job_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3659ac2672d4b46b957d02babc74843491e2af52240f28dd67313bbfead99a0a
description: Build custom views from the Job Performance data source covering extract refreshes and flow runs.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 작업 성능 데이터 원본

작업 성능에는 추출 새로 고침, 흐름 실행 등 사이트의 백그라운드 작업에 대한 이벤트 및 런타임 정보가 포함됩니다. 2023년 5월부터 작업 성능에는 Bridge 클라이언트 이름, 풀링 데이터, 새로 고침 시작 및 완료 시간을 비롯한 Tableau Bridge 새로 고침 데이터가 포함됩니다.

## 사용자 지정 뷰 만들기

사이트 관리자 또는 관리자 인사이트 프로젝트에 대한 액세스 권한이 있는 사용자는 Tableau Cloud에서 웹 작성을 사용하거나 Tableau Desktop을 통해 직접 관리자 인사이트 데이터 원본에 액세스하여 사용자 지정 뷰를 작성할 수 있습니다. 관리자 인사이트 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 예: 사이트에서 발생한 추출 새로 고침 및 흐름 실행은 몇 번입니까?

사이트에서 발생하는 추출 새로 고침 및 흐름 실행의 총 횟수를 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. 작업 성능 데이터 원본에 연결합니다.
2. 데이터 패널에서 Item Name(항목 이름), Item Type(항목 유형), Owner Email(소유자 이메일) 및 Job Type(작업 유형)을 행 선반으로 끌어옵니다.
3. 행 선반에서 Item Name(항목 이름)을 마우스 오른쪽 단추로 클릭하고 정렬을 선택합니다.
4. 정렬 대화 상자에서 정렬 기준 > 필드를 선택하고 필드명 > 작업 ID를 선택합니다. 대화 상자를 닫습니다.
5. 데이터 패널에서 Started At (local)(시작 시기(로컬))을 열 선반으로 끌어옵니다.
6. 열 선반에서 Started At (local)(시작 시기(로컬))을 마우스 오른쪽 단추로 클릭하고 정확한 날짜를 선택합니다. 그러면 차원이 측정값으로 변환됩니다.
7. 데이터 패널에서 Job Result(작업 결과)를 색상으로 끌고 Job Execution Duration (Days)(작업 실행 기간(일))을 마크 카드의 크기로 끌어옵니다.

### 예: 큐에 대기되는 작업의 평균 기간은 얼마입니까?

평균 작업 대기 기간을 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. 작업 성능 데이터 원본에 연결합니다.
2. 데이터 패널에서 Started At(시작 시기)를 열 선반으로 끌고 Started At (local)(시작 시기(로컬))을 행 선반으로 끌어옵니다.
3. 열 선반에서 Started At(시작 시기) 필드를 마우스 오른쪽 단추로 클릭하고 두 번째 값 집합에서 일(예: 2022년 5월 11일)을 선택합니다. 그러면 필드가 측정값으로 변환됩니다.
4. 행 선반에서 Started At (local)(시작 시기(로컬))을 마우스 오른쪽 단추로 클릭하고 첫 번째 값 집합에서 자세히 > 시간(예: 9)을 선택합니다.
5. 마크 카드의 모양 드롭다운 메뉴에서 사각형을 선택합니다.
6. 데이터 패널에서 Job Queued Duration(작업이 큐에 대기된 기간)을 마크 카드의 색상으로 끌어옵니다. 필드를 마우스 오른쪽 단추로 클릭하고 측정값 > 평균 을 선택합니다.
7. 데이터 패널에서 Job ID(작업 ID)를 마크 카드의 크기로 끌어옵니다. 필드를 마우스 오른쪽 단추로 클릭하고 측정값 > 카운트(고유)를 선택합니다.

## 더 많은 데이터 활용

Tableau Prep을 사용하면 다음 필드에서 작업 성능 데이터 원본을 다른 관리자 인사이트 데이터 원본과 조인하여 사이트에 대한 더 많은 가시성을 확보할 수 있습니다. 여러 Tableau Cloud 사이트의 데이터를 분석하는 경우 "Site LUID = Site LUID"에서도 조인해야 합니다.

- "Item ID = Item ID"에서 작업 성능을 사이트 콘텐츠에 조인

자세한 내용은 Tableau Prep 도움말에서 [데이터 집계, 조인 또는 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

## 데이터 스키마

다음 표에는 작업 성능 데이터 원본에 포함된 필드가 나열되어 있습니다. 각 데이터 행은 고유한 백그라운드 작업과 관련 콘텐츠 항목에 해당하며, 작업 상태, 기간 및 오류 세부 정보에 대한 정보를 제공합니다.

**참고:** 작업 성능 데이터 원본에는 가상 연결 정보가 포함되지 않습니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>폴더</th><th>필드명</th><th>유형</th><th>설명</th></tr><tr><td rowspan="9">Bridge</td><td>Agent is Pooled?</td><td>문자열</td><td>Bridge 클라이언트가 풀의 일부인지 여부를 나타냄</td></tr><tr><td>Agent Name</td><td>문자열</td><td>새로 고침을 수행한 Bridge 클라이언트의 이름</td></tr><tr><td>Agent Timezone</td><td>문자열</td><td>Bridge 클라이언트의 표준 시간대</td></tr><tr><td>Agent Version</td><td>문자열</td><td>컴퓨터에 배포된 Bridge 버전</td></tr><tr><td>Bridge Error Message</td><td>문자열</td><td>실패한 요청과 연관된 오류 메시지</td></tr><tr><td>Bridge Error Type</td><td>문자열</td><td>새로 고침 오류의 유형</td></tr><tr><td>Bridge Initiator User Name</td><td>문자열</td><td>예약된 작업이나 수동 실행에서 새로 고침 요청을 시작한 사용자</td></tr><tr><td>Bridge Job Result</td><td>문자열</td><td>Bridge 새로 고침 작업의 결과입니다. 성공 또는 실패 중 하나입니다.</td></tr><tr><td>Pool Name</td><td>문자열</td><td>Bridge 클라이언트와 연관된 풀의 이름</td></tr><tr><td rowspan="14">Dates</td><td>Bridge Completed At</td><td>날짜/시간</td><td>Bridge 새로 고침이 완료된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Bridge Completed At (Local)</td><td>날짜/시간</td><td>Bridge 새로 고침이 완료된 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다. 일광 절약 시간이 고려되지 않습니다.</td></tr><tr><td>Bridge Started At</td><td>날짜/시간</td><td>Bridge 새로 고침이 시작된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Bridge Started At (Local)</td><td>날짜/시간</td><td>Bridge 새로 고침이 시작된 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다. 일광 절약 시간이 고려되지 않습니다.</td></tr><tr><td>Completed At</td><td>날짜/시간</td><td>작업이 완료된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Completed At (Local)</td><td>날짜/시간</td><td>작업이 완료된 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다. 일광 절약 시간이 고려되지 않습니다.</td></tr><tr><td>Created At</td><td>날짜/시간</td><td>작업을 만든 날짜 및 시간(UTC 기준)</td></tr><tr><td>Created At (Local)</td><td>날짜/시간</td><td>작업을 만든 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다. 일광 절약 시간이 고려되지 않습니다.</td></tr><tr><td>Overflow Queued At</td><td>날짜/시간</td><td>작업이 오버플로 큐에서 대기하기 시작한 날짜 및 시간(UTC 기준)입니다. 이는 동시 작업 용량에 포함되는 작업에만 적용됩니다. 다른 작업의 경우 NULL입니다.</td></tr><tr><td>Overflow Queued At (Local)</td><td>날짜/시간</td><td>작업이 오버플로 큐에서 대기하기 시작한 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다. 일광 절약 시간이 고려되지 않습니다.</td></tr><tr><td>Queued At</td><td>날짜/시간</td><td>작업이 큐에서 대기하기 시작한 날짜 및 시간(UTC 기준)입니다. 이는 동시 작업 용량에 포함되지 않는 작업에만 적용됩니다. 다른 작업의 경우 NULL입니다.</td></tr><tr><td>Queued At (Local)</td><td>날짜/시간</td><td>작업이 큐에서 대기하기 시작한 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다. 일광 절약 시간이 고려되지 않습니다.</td></tr><tr><td>Started At</td><td>날짜/시간</td><td>작업이 시작된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Started At (Local)</td><td>날짜/시간</td><td>작업이 시작된 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다. 일광 절약 시간이 고려되지 않습니다.</td></tr><tr><td>Hyperlinks</td><td>Item Hyperlink</td><td>문자열</td><td>사이트에 있는 항목의 전체 URL</td></tr><tr><td rowspan="7">Item</td><td>Item ID</td><td>문자열</td><td>작업과 관련된 항목의 ID입니다. ID는 각 항목 유형 및 사이트 내에서 고유합니다.</td></tr><tr><td>Item LUID</td><td>문자열</td><td>항목의 LUID입니다. LUID는 각 항목 유형 및 사이트 내에서 고유합니다. 주로 REST API를 통해 콘텐츠를 참조하는 데 사용됩니다.</td></tr><tr><td>Item Name</td><td>문자열</td><td>데이터 원본, 흐름 및 통합 문서의 경우 작업과 관련된 항목의 표시 이름입니다.</td></tr><tr><td>Item Type</td><td>문자열</td><td>작업과 관련된 항목의 유형입니다. 데이터 원본, 흐름, 통합 문서 또는 뷰 중 하나입니다.</td></tr><tr><td>Owner Email</td><td>문자열</td><td>항목 소유자의 이메일 주소</td></tr><tr><td>Parent Project Name</td><td>문자열</td><td>이 항목의 상위 프로젝트의 항목 이름입니다.</td></tr><tr><td>Parent Project Owner Email</td><td>문자열</td><td>항목이 위치한 상위 프로젝트(있는 경우) 소유자의 이메일 주소입니다.</td></tr><tr><td rowspan="11">Job</td><td>Error Message</td><td>문자열</td><td>ID, 상태, 오류 메시지 등 작업과 관련된 런타임 세부 정보</td></tr><tr><td>Final Job Result</td><td>문자열</td><td>백그라운드 작업의 최종 결과로, 성공 또는 실패 중 하나임</td></tr><tr><td>Job ID</td><td>문자열</td><td>생성된 작업의 ID입니다. ID는 작업 유형 및 사이트별로 고유합니다.</td></tr><tr><td>Job LUID</td><td>문자열</td><td>작업의 LUID입니다. LUID는 각 작업 유형 및 사이트마다 고유합니다. 주로 REST API를 통해 콘텐츠를 참조하는 데 사용됩니다.</td></tr><tr><td>Job Result</td><td>문자열</td><td>백그라운드 작업의 결과이며, 성공 또는 실패 중 하나입니다.</td></tr><tr><td>Job Type</td><td>문자열</td><td>작업의 유형입니다. 추출 새로 고침, 증분 새로 고침, 흐름 실행, 구독, 데이터 알림 또는 메트릭 중 하나입니다.</td></tr><tr><td>Subscriber Email</td><td>문자열</td><td>구독을 받는 개인의 이메일 주소</td></tr><tr><td>Subscriber ID</td><td>문자열</td><td>구독 생성자의 사용자 ID</td></tr><tr><td>Subscription Subject</td><td>문자열</td><td>사용자가 통합 문서나 뷰를 구독할 때 입력한 이메일 제목입니다.</td></tr><tr><td>Was Manual Run</td><td>부울</td><td>사이트에서 '지금 실행' 옵션을 선택하여 작업이 수동으로 시작되었는지 여부입니다.</td></tr><tr><td>Was Overflow Queued</td><td>부울</td><td>작업이 동시 작업 용량에 포함되는지 여부입니다. 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm" class="xref">Tableau Cloud 용량</a>을 참조하십시오.</td></tr><tr><td rowspan="2">Schedule</td><td>Schedule LUID</td><td>문자열</td><td>백그라운드 작업과 연관된 일정의 LUID</td></tr><tr><td>Schedule Name</td><td>문자열</td><td>백그라운드 작업과 연관된 일정의 이름</td></tr><tr><td rowspan="8">-</td><td>Admin Insights Published At</td><td>날짜/시간</td><td>관리자 인사이트 데이터 원본이 마지막으로 게시된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Bridge Extract Upload Duration</td><td>숫자</td><td>추출을 업로드하는 데 걸린 기간(초)</td></tr><tr><td>Bridge Refresh Duration</td><td>숫자</td><td>새로 고침이 시작된 후 경과된 기간(초)</td></tr><tr><td>Job Duration</td><td>숫자</td><td>큐에서 대기한 시간을 포함하여 작업을 실행하는 데 걸린 시간(초)입니다.</td></tr><tr><td>Job Execution Duration</td><td>숫자</td><td>작업이 시작된 후 실행된 기간(초)입니다.</td></tr><tr><td>Job Overflow Queued Duration</td><td>숫자</td><td>오버플로 큐에서 대기한 기간(초)입니다. 이는 동시 작업 용량에 포함되는 작업에만 적용됩니다. 다른 작업의 경우 NULL입니다.</td></tr><tr><td>Job Queued Duration</td><td>숫자</td><td>큐에서 대기한 기간(초)입니다. 이는 동시 작업 용량에 포함되지 않는 작업에만 적용됩니다. 다른 작업의 경우 NULL입니다.</td></tr><tr><td>Timezone</td><td>숫자</td><td>날짜를 표시할 표준 시간대를 지정합니다. 이 필드는 UTC로부터 오프셋할 시간을 결정하는 데 사용되는 정수 값을 나타냅니다. 일광 절약 시간 조정은 고려되지 않습니다.</td></tr></tbody></table>
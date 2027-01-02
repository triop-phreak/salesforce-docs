---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78f23291e65d84cde5ff9e9784e900a2f792916ed7eb48dc9f307a907a334ea6
title: TS 이벤트 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3031c18c4d447f8f5636a9d5960c00ea346f9fca13ff341f502ee6f8e4862bf
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# TS 이벤트 데이터 원본

TS 이벤트는 주 감사 데이터 원본으로 작동합니다. 여기에는 로그인, 게시, 뷰 액세스 등을 비롯한 사이트에서 발생하는 다양한 이벤트에 대한 데이터가 포함됩니다.

## 사용자 지정 뷰 만들기

사이트 관리자 또는 관리자 인사이트 프로젝트에 대한 액세스 권한이 있는 사용자는 Tableau Cloud에서 웹 작성을 사용하거나 Tableau Desktop을 통해 직접 관리자 인사이트 데이터 원본에 액세스하여 사용자 지정 뷰를 작성할 수 있습니다. 관리자 인사이트 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 예제: 가장 인기 있는 뷰는 무엇입니까?

사이트에서 가장 인기 있는 뷰를 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. TS 이벤트 데이터 원본에 연결합니다.
2. 데이터 패널에서 Item Name(항목 이름)을 행 선반으로 끌고 Number of Events(이벤트 수)를 열 선반으로 끌어옵니다.
3. 데이터 패널에서 Item Type(항목 유형)을 필터 선반으로 끌고 보기 확인란을 선택합니다.

## 더 많은 데이터 활용

Tableau Prep을 사용하면 다음 필드에서 TS 이벤트 데이터 원본을 다른 관리자 인사이트 데이터 원본과 조인하여 사이트에 대한 더 많은 가시성을 확보할 수 있습니다. 여러 Tableau Cloud 사이트의 데이터를 분석하는 경우 "Site LUID = Site LUID"에서도 조인해야 합니다.

- "Actor User ID = User ID"에서 TS 이벤트를 TS 사용자에 조인
- "Item ID = Item ID" 및 "Item Type = Item Type"에서 TS 이벤트를 사이트 콘텐츠에 조인

자세한 내용은 Tableau Prep 도움말에서 [데이터 집계, 조인 또는 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

## 데이터 스키마

다음 표에는 TS 이벤트 데이터 원본에 포함된 필드가 나열되어 있습니다. 각 데이터 행은 Tableau Cloud 사이트에서 발생하는 단일 이벤트와 상관 관계가 있습니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>폴더</th><th>필드명</th><th>유형</th><th>설명</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>문자열</td><td>이벤트를 시작한 사용자의 라이선스 역할은 Creator, Explorer 또는 Viewer(뷰어) 중 하나입니다.</td></tr><tr><td>Actor Site Role</td><td>문자열</td><td>이벤트를 시작한 사용자의 사이트 역할</td></tr><tr><td>Actor User Id</td><td>숫자</td><td>이벤트를 시작한 사용자의 사용자 ID입니다.</td></tr><tr><td>Actor User Name</td><td>문자열</td><td>이벤트를 시작한 사용자의 이메일 주소</td></tr><tr><td>Target User Id</td><td>숫자</td><td>이벤트의 대상이 된 사용자의 사용자 ID입니다.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>문자열</td><td>이벤트가 수행된 시점에 이벤트가 수행된 데이터 원본 또는 통합 문서의 이름입니다.</td></tr><tr><td>Historical Item Repository Url</td><td>문자열</td><td><p>이벤트가 수행된 데이터 원본, 통합 문서 또는 뷰의 고유한 URL 스타일 경로입니다.</p><p>이 값은 이벤트가 수행되는 동안 항목의 기간별 경로를 유지합니다.</p></td></tr><tr><td>Historical Project Name</td><td>문자열</td><td>이벤트가 발생한 프로젝트의 이름으로, 이벤트 발생 시점에 이름이 명명됩니다.</td></tr><tr><td>Item Id</td><td>숫자</td><td>이벤트가 수행된 데이터 원본, 통합 문서 또는 뷰의 ID입니다.</td></tr><tr><td>Item LUID</td><td>문자열</td><td>이벤트가 수행된 데이터 원본, 통합 문서 또는 뷰의 LUID입니다.</td></tr><tr><td>Item Type</td><td>문자열</td><td>콘텐츠에 대해 수행된 이벤트인 경우 값은 데이터 원본, 통합 문서 또는 뷰입니다. 콘텐츠에 대해 이벤트가 수행되지 않은 경우 항목 유형은 NULL이 됩니다.</td></tr><tr><td>Item Name</td><td>문자열</td><td><p>구독에 포함된 항목의 표시 이름입니다.</p><p>이벤트가 수행된 데이터 원본 또는 통합 문서의 현재 이름입니다.</p></td></tr><tr><td>Item Owner Email</td><td>문자열</td><td><p>항목 소유자의 이메일 주소입니다.</p><p>이벤트가 수행된 뷰, 데이터 원본 또는 통합 문서를 소유한 사용자의 이메일입니다.</p></td></tr><tr><td>Item Owner Id</td><td>숫자</td><td>이벤트가 수행된 뷰, 데이터 원본 또는 통합 문서를 현재 소유한 사용자의 ID입니다.</td></tr><tr><td>Item Repository Url</td><td>문자열</td><td><p>이벤트가 수행된 데이터 원본, 통합 문서 또는 뷰의 고유한 URL 스타일 경로입니다.</p><p>이 값은 항목을 사용할 수 있는 현재 경로를 나타냅니다. 위에 나열된 세 가지 항목 중 하나에 대해 이벤트가 수행되지 않았거나 해당 항목이 삭제된 경우 NULL이 됩니다.</p></td></tr><tr><td>Project Name</td><td>문자열</td><td>콘텐츠에 대해 이벤트가 수행된 경우 이벤트가 발생한 프로젝트의 현재 이름입니다.</td></tr><tr><td>Site Luid</td><td>문자열</td><td>이벤트가 발생한 사이트의 LUID</td></tr><tr><td>Site Name</td><td>문자열</td><td>이벤트가 발생한 사이트의 이름</td></tr><tr><td>Workbook Name</td><td>문자열</td><td>이벤트가 수행된 시점에 이벤트가 수행된 통합 문서의 이름입니다.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>날짜/시간</td><td>해당 이벤트가 발생한 날짜와 시간(UTC 기준)입니다.</td></tr><tr><td>Event Date (local)</td><td>날짜/시간</td><td><p>해당 이벤트가 발생한 날짜와 시간으로, 설정한 표준 시간대 매개 변수에 따라 조정됩니다.</p><p><b>참고:</b> 오래된 데이터의 경우 일광 절약 시간제를 사용하는 표준 시간대면 이와 같은 단순 조정은 정확하지 않습니다.</p></td></tr><tr><td>Event Id</td><td>숫자</td><td>이벤트의 고유 식별자입니다.</td></tr><tr><td>Event Name</td><td>문자열</td><td>발생한 특정 이벤트의 이름</td></tr><tr><td>Event Type</td><td>문자열</td><td>이벤트는 만들기, 액세스, 업데이트 및 삭제와 같은 동작 유형으로 그룹화됩니다.</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>날짜/시간</td><td>관리자 인사이트 데이터 원본이 마지막으로 게시된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Count of Distinct Actors</td><td>계산된 필드</td><td>고유 액터(이벤트를 시작한 사용자) 수를 나타내는 측정값입니다.</td></tr><tr><td>Number of Events</td><td>계산된 필드</td><td>총 이벤트 수를 나타내는 측정값</td></tr></tbody></table>
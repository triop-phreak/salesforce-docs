---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81c8559c15e679f24b77d8d475a837f66e99267288b4baa64778256bceb4bce6
title: 비주얼리제이션 로드 시간 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8c71daa9616a4ae57aa5c5b1c55edf2edc2a5c08b125ddc04f8c1028c949c21
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 비주얼리제이션 로드 시간 데이터 원본

비주얼리제이션 로드 시간에는 사이트의 뷰 로드 시간 정보가 포함됩니다. 이 정보는 콘텐츠 작성자가 뷰 로드 시 사용자 경험을 이해하는 데 도움이 됩니다.

## 사용자 지정 뷰 만들기

사이트 관리자 또는 관리자 인사이트 프로젝트에 대한 액세스 권한이 있는 사용자는 Tableau Cloud에서 웹 작성을 사용하거나 Tableau Desktop을 통해 직접 관리자 인사이트 데이터 원본에 액세스하여 사용자 지정 뷰를 작성할 수 있습니다. 관리자 인사이트 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 예: 로드 시간이 가장 긴 뷰는 어느 것입니까?

다음 단계에 따라 로드 시간을 표시하는 뷰를 만들어 로드하는 데 가장 오래 걸리는 뷰를 식별할 수 있습니다.

1. 비주얼리제이션 로드 시간 데이터 원본에 연결합니다.
2. 데이터 패널에서 Item Name(항목 이름)을 행 선반으로 끌고 Duration(기간)을 열 선반으로 끌어옵니다.
3. 데이터 패널에서 Status Code Type(상태 코드 유형)을 필터 선반으로 끌고 성공 확인란을 선택합니다.
4. 열 선반에서 차원을 마우스 오른쪽 단추로 클릭하고 측정값(카운트) > 중앙값을 선택합니다.

## 더 많은 데이터 활용

Tableau Prep을 사용하면 다음 필드에서 비주얼리제이션 로드 시간 데이터 원본을 다른 관리자 인사이트 데이터 원본과 조인하여 사이트에 대한 더 많은 가시성을 확보할 수 있습니다. 여러 Tableau Cloud 사이트의 데이터를 분석하는 경우 "Site LUID = Site LUID"에서도 조인해야 합니다.

- 비주얼리제이션 로드 시간을 TS 이벤트 및 사이트 콘텐츠의 “Item Repository URL = Item Repository URL”에 조인합니다.
- 비주얼리제이션 로드 시간을 TS 이벤트 및 사이트 콘텐츠의 “Item Type = Item Type”에 조인합니다.

자세한 내용은 Tableau Prep 도움말에서 [데이터 집계, 조인 또는 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

## 데이터 스키마

다음 표에는 비주얼리제이션 로드 시간 데이터 원본에 포함된 필드가 나열되어 있습니다. 각 데이터 행은 콘텐츠 항목에 대한 요청과 로드 기간(초 단위로 측정)에 해당합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>폴더</th><th>필드명</th><th>유형</th><th>설명</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>문자열</td><td>사이트에 있는 항목의 전체 URL</td></tr><tr><td>Item Luid</td><td>문자열</td><td>요청된 항목(데이터 원본 또는 뷰)의 LUID입니다.</td></tr><tr><td>Item Name</td><td>문자열</td><td>항목의 표시 이름</td></tr><tr><td>Item Owner Email</td><td>문자열</td><td>항목 소유자의 이메일 주소</td></tr><tr><td>Item Repository URL</td><td>문자열</td><td>이름의 ASCII 문자에서 파생된, 요청과 관련된 항목(데이터 원본 또는 뷰)의 고유 이름이며, URL에서 이를 나타내기 위해 사용될 수 있습니다.</td></tr><tr><td>Item Type</td><td>문자열</td><td>항목의 유형이며, 데이터 원본 또는 뷰 중 하나입니다.</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>문자열</td><td><p>항목을 포함하는 프로젝트의 이름</p></td></tr><tr><td>Project Owner User Name</td><td>문자열</td><td>프로젝트 소유자의 이메일 주소</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>문자열</td><td>요청 URI</td></tr><tr><td>HTTP User Agent</td><td>문자열</td><td>클라이언트가 제공한 에이전트 문자열</td></tr><tr><td>Request ID</td><td>문자열</td><td>요청에 대한 기본 키</td></tr><tr><td>Request Time</td><td>날짜/시간</td><td>요청이 시작된 날짜와 시간(UTC 기준)입니다.</td></tr><tr><td>Request Time (local)</td><td>날짜/시간</td><td>요청이 시작된 날짜 및 시간이며, 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>Status Code</td><td>숫자</td><td>클라이언트에 반환된 상태</td></tr><tr><td>Status Code Type</td><td>문자열</td><td>상태 코드의 유형입니다. 값은 1 = 정보성 응답, 2 = 성공, 3 = 리디렉션, 4 = 클라이언트 오류, 5 = 서버 오류입니다.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>문자열</td><td>뷰의 경우, 요청된 항목이 포함된 상위 통합 문서의 이름입니다.</td></tr><tr><td>Workbook Owner User Name</td><td>문자열</td><td>뷰의 경우, 요청된 항목이 포함된 상위 통합 문서 소유자의 이메일 주소입니다.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>날짜/시간</td><td>관리자 인사이트 데이터 원본이 마지막으로 게시된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Timezone</td><td>문자열</td><td>날짜를 표시할 표준 시간대를 지정합니다. 이 필드는 UTC로부터 오프셋할 시간을 결정하는 데 사용되는 정수 값을 나타냅니다. 일광 절약 시간 조정은 고려되지 않습니다.</td></tr></tbody></table>
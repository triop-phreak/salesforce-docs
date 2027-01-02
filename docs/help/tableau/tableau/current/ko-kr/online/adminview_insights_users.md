---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38aee6295a57aff544120ac6bbe5374f95eada9c5f44edd7fc6caa30ba40ca73
title: TS 사용자 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_users.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 748205daf442d5d49a0529f258dfc96109aace0fd44b8f26727b4ea92d2d65fb
description: Build custom views from the TS Users data source covering site roles, licenses, and product usage.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# TS 사용자 데이터 원본

TS 사용자는 남은 라이선스, 사이트 역할과 사용자 소유의 통합 문서 등 사용자에 대한 데이터를 포함합니다. 2023년 5월부터 TS 사용자에게는 Tableau Desktop, Tableau Prep, 웹 작성 및 사이트 역할별 기능에 대한 제품 활성화 및 사용량 데이터가 포함됩니다.

사용자의 사이트 역할이 라이선스 없음으로 변경되면 해당 정보는 TS 사용자 데이터 원본에 그대로 유지됩니다. 하지만 사용자가 사이트에서 제거되면 해당 정보는 36시간 이내에 TS 사용자의 정보에서도 제거됩니다.

## 사용자 지정 뷰 만들기

사이트 관리자 또는 관리자 인사이트 프로젝트에 대한 액세스 권한이 있는 사용자는 Tableau Cloud에서 웹 작성을 사용하거나 Tableau Desktop을 통해 직접 관리자 인사이트 데이터 원본에 액세스하여 사용자 지정 뷰를 작성할 수 있습니다. 관리자 인사이트 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 예: 사용 중인 라이선스 수는 몇 개입니까?

사용된 라이선스 수를 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. TS 사용자 데이터 원본에 연결합니다.
2. 데이터 패널에서 Measure Names(측정값 이름) 필드를 행 선반으로 끌고 Measure Values(측정값) 필드를 열 선반으로 끌어옵니다.
3. 행 선반에서 Measure Names(측정값 이름) 필드를 마우스 오른쪽 단추로 클릭하고 필터 표시를 선택합니다.
4. 측정값 이름 필터 드롭다운 메뉴를 클릭하고 사용자 지정 > 적용 단추 표시를 선택합니다.
5. 필터에서 Total Allowed Licenses(허용된 총 라이선스 수) 및 Total Occupied Licenses(사용된 총 라이선스 수) 확인란을 선택하고 적용을 클릭합니다.

## 더 많은 데이터 활용

Tableau Prep을 사용하면 다음 필드에서 TS 사용자 데이터 원본을 다른 관리자 인사이트 데이터 원본과 조인하여 사이트에 대한 더 많은 가시성을 확보할 수 있습니다. 여러 Tableau Cloud 사이트의 데이터를 분석하는 경우 "Site LUID = Site LUID"에서도 조인해야 합니다.

- "User LUID = User LUID"에서 TS 사용자를 그룹에 조인
- “User ID = Actor User Id”에서 TS 사용자를 TS 이벤트에 조인
- “User Email = Owner Email” 또는 “User Email = Item Parent Project Owner Email”에서 TS 사용자를 사이트 콘텐츠에 조인

자세한 내용은 Tableau Prep 도움말에서 [데이터 집계, 조인 또는 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

## 데이터 스키마

다음 표에는 TS 사용자 데이터 원본에 포함된 필드가 나열되어 있습니다. 각 데이터 행은 Tableau Cloud 사이트의 고유 사용자에 해당합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>폴더</th><th>필드명</th><th>유형</th><th>설명</th></tr><tr><td rowspan="9">License Utilization</td><td>Allowed Creators</td><td>숫자</td><td>허용된 Creator 라이선스의 총 수</td></tr><tr><td>Allowed Explorers</td><td>숫자</td><td>구매한 Explorer 라이선스의 총 수</td></tr><tr><td>Allowed Viewers</td><td>숫자</td><td>구매한 Viewer 라이선스의 총 수</td></tr><tr><td>Occupied Creator Licenses</td><td>계산된 필드</td><td>사용된 Creator 라이선스의 수</td></tr><tr><td>Occupied Explorer Licenses</td><td>계산된 필드</td><td>사용된 Explorer 라이선스의 수</td></tr><tr><td>Occupied Viewer Licenses</td><td>계산된 필드</td><td>사용된 Viewer 라이선스의 수</td></tr><tr><td>Total Allowed Licenses</td><td>숫자</td><td><p>허용된 라이선스의 총 수</p></td></tr><tr><td>Total Occupied Licenses</td><td>계산된 필드</td><td>사용된 라이선스의 총 수</td></tr><tr><td>Total Remaining Licenses</td><td>계산된 필드</td><td>남은 라이선스의 총 수</td></tr><tr><td rowspan="3">Site</td><td>Site Luid</td><td>문자열</td><td>사용자와 연관된 사이트의 LUID입니다. 주로 Tableau Server API에서 사이트를 참조하는 데 유용합니다.</td></tr><tr><td>Site Name</td><td>문자열</td><td>Tableau Cloud 사이트의 이름</td></tr><tr><td>Site Version</td><td>문자열</td><td>사이트를 호스팅하는 Tableau Cloud 포드에서 실행되는 Tableau Server 버전</td></tr><tr><td rowspan="4">Traffic to Content - Historical</td><td>Total Traffic - Data Sources</td><td>숫자</td><td><p>사용자의 데이터 원본에 액세스한 총 횟수</p></td></tr><tr><td>Total Traffic - Views</td><td>숫자</td><td>사용자의 뷰에 액세스한 총 횟수</td></tr><tr><td>Unique Visitors - Data Sources</td><td>숫자</td><td><p>사용자의 데이터 원본에 액세스한 고유 사용자 수</p></td></tr><tr><td>Unique Visitors - Views</td><td>숫자</td><td>사용자의 뷰에 액세스한 고유 사용자 수</td></tr><tr><td rowspan="8">User</td><td>User Creation Date</td><td>날짜/시간</td><td>사용자 계정을 만든 날짜 및 시간(UTC 기준)</td></tr><tr><td>User Email</td><td>문자열</td><td>사용자 계정과 연관된 이메일 주소</td></tr><tr><td>User Friendly Name</td><td>문자열</td><td>사용자 계정과 연결된 사용자 식별 이름</td></tr><tr><td>User ID</td><td>숫자</td><td>사용자의 내부 ID</td></tr><tr><td>User License Type</td><td>문자열</td><td><p>사용자와 연관된 사용자 기반 라이선스로, Viewer, Explorer 또는 Creator 중 하나입니다.</p></td></tr><tr><td>User LUID</td><td>문자열</td><td>사용자의 LUID입니다. 주로 Tableau Server API에서 사용자를 참조하는 데 유용함</td></tr><tr><td>User Name</td><td>문자열</td><td>사용자 계정과 연관된 사용자 이름입니다.</td></tr><tr><td>User Site Role</td><td>문자열</td><td>사용자의 사이트 역할. 사용자가 사이트에서 가질 수 있는 최대 액세스 수준을 결정합니다.</td></tr><tr><td rowspan="4">User Activity - Historical</td><td>Access Events - Data Sources</td><td>숫자</td><td>사용자가 게시된 데이터 원본에 액세스한 횟수입니다.</td></tr><tr><td>Access Events - Views</td><td>숫자</td><td>사용자가 뷰에 액세스한 횟수입니다.</td></tr><tr><td>Publish Events - Data Sources</td><td>숫자</td><td>사용자가 데이터 원본을 게시한 횟수입니다.</td></tr><tr><td>Publish Events - Workbooks</td><td>숫자</td><td>사용자가 통합 문서를 게시한 횟수입니다.</td></tr><tr><td rowspan="13">User Activity - Most Recent Event</td><td>Data Source - Last Access Date</td><td>날짜/시간</td><td>사용자가 게시된 데이터 원본에 마지막으로 액세스한 날짜 및 시간(UTC 기준)</td></tr><tr><td>Data Source - Last Publish Date</td><td>날짜/시간</td><td>사용자가 게시된 데이터 원본을 마지막으로 게시한 날짜 및 시간(UTC 기준)</td></tr><tr><td>Last Login Date</td><td>날짜/시간</td><td>사용자가 마지막으로 로그인한 날짜와 시간(UTC 기준)입니다.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date</td><td>날짜/시간</td><td>사용자가 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>에서 Tableau Cloud에 마지막으로 연결한 날짜 및 시간(UTC 기준)입니다. <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>을 활성화하기 위해 LBLM(로그인 기반 라이선스 관리)을 사용하는 경우에만 기록됩니다.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date (Local)</td><td>날짜/시간</td><td>사용자가 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>에서 Tableau Cloud에 마지막으로 연결한 날짜 및 시간으로, 표준 시간대 매개 변수에 따라 조정됩니다. <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>을 활성화하기 위해 LBLM(로그인 기반 라이선스 관리)을 사용하는 경우에만 기록됩니다.</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - 마지막 제품 버전</td><td>문자열</td><td>Tableau Cloud에 연결하는 데 마지막으로 사용된 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>의 버전입니다. <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>을 활성화하기 위해 LBLM(로그인 기반 라이선스 관리)을 사용하는 경우에만 기록됩니다.</td></tr><tr><td>Tableau Prep - Last Access Date</td><td>날짜/시간</td><td>사용자가 Tableau Prep에서 Tableau Cloud에 마지막으로 연결한 날짜 및 시간(UTC 기준)입니다. LBLM(로그인 기반 라이선스 관리)을 사용하여 Tableau Prep을 활성화하는 경우에만 기록됩니다.</td></tr><tr><td>Tableau Prep - Last Access Date (Local)</td><td>날짜/시간</td><td>사용자가 Tableau Prep에서 Tableau Cloud에 마지막으로 연결한 날짜 및 시간으로, 표준 시간대 매개 변수에 따라 조정됩니다. LBLM(로그인 기반 라이선스 관리)을 사용하여 Tableau Prep을 활성화하는 경우에만 기록됩니다.</td></tr><tr><td>Tableau Prep - Last Product Version</td><td>문자열</td><td>Tableau Cloud 연결에 마지막으로 사용된 Tableau Prep 버전입니다. LBLM(로그인 기반 라이선스 관리)을 사용하여 Tableau Prep을 활성화하는 경우에만 기록됩니다.</td></tr><tr><td>View - Last Access Date</td><td>날짜/시간</td><td>사용자가 뷰에 마지막으로 액세스한 날짜 및 시간(UTC 기준)입니다.</td></tr><tr><td>Web Authoring - Last Access Date</td><td>날짜/시간</td><td>사용자가 웹 작성 환경에 마지막으로 액세스한 날짜 및 시간(UTC 기준)입니다.</td></tr><tr><td>Web Authoring - Last Access Date (Local)</td><td>날짜/시간</td><td>사용자가 마지막으로 웹 작성 환경에 액세스한 날짜 및 시간으로, 표준 시간대 매개 변수에 따라 조정됩니다.</td></tr><tr><td>Web Authoring - Last Publish Date</td><td>날짜/시간</td><td>사용자가 통합 문서를 마지막으로 게시한 날짜 및 시간(UTC 기준)</td></tr><tr><td rowspan="7">User Content</td><td>Certified Data Sources</td><td>숫자</td><td>사용자가 소유한 인증된 데이터 원본의 수입니다.</td></tr><tr><td>Data Sources</td><td>숫자</td><td>사용자가 소유한 게시된 데이터 원본의 수</td></tr><tr><td>Projects</td><td>숫자</td><td>사용자가 소유한 프로젝트 수입니다.</td></tr><tr><td>Size of Data Sources (MB)</td><td>숫자</td><td>사용자가 소유한 모든 게시된 데이터 원본의 총 크기(메가바이트)입니다.</td></tr><tr><td>Size of Workbooks (MB)</td><td>숫자</td><td>사용자가 소유한 모든 통합 문서의 총 크기(메가바이트)입니다.</td></tr><tr><td>Views</td><td>숫자</td><td>사용자가 소유한 뷰 수입니다.</td></tr><tr><td>Workbooks</td><td>숫자</td><td>사용자가 소유한 통합 문서 수입니다.</td></tr><tr><td rowspan="2">User Metrics</td><td>Days Since Last Login</td><td>숫자</td><td>사용자가 마지막으로 로그인한 이후 경과한 일 수입니다.</td></tr><tr><td>User Account Age</td><td>숫자</td><td>사용자 계정을 만든 후 경과한 일 수</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>날짜/시간</td><td>관리자 인사이트 데이터 원본이 마지막으로 게시된 날짜 및 시간(UTC 기준)</td></tr></tbody></table>
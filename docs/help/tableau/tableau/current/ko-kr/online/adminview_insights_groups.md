---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 958b54446d7cc10b11e99ed8053bf0bbd430d86a07a5e961ac84311f6ddef54b
title: 그룹 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cd5b83d2686c63f775f99a35e950f5b0ad405877d60e2a74831db9fa2420862
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 그룹 데이터 원본

그룹 데이터 원본은 사이트의 사용자 그룹 멤버십을 식별합니다. 고유한 조합의 그룹 및 사용자 쌍마다 하나의 데이터 행이 있습니다. 멤버가 없는 그룹과 그룹에 없는 사용자는 'NULL'로 표시되는 null 값의 데이터 행으로 포함됩니다.

## 사용자 지정 뷰 만들기

사이트 관리자 또는 관리자 인사이트 프로젝트에 대한 액세스 권한이 있는 사용자는 Tableau Cloud에서 웹 작성을 사용하거나 Tableau Desktop을 통해 직접 관리자 인사이트 데이터 원본에 액세스하여 사용자 지정 뷰를 작성할 수 있습니다. 관리자 인사이트 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 예: 지정된 그룹에 속한 사용자는 누구입니까?

그룹에 있는 사용자를 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. 그룹 데이터 원본에 연결합니다.
2. 데이터 패널에서 Group Name(그룹 이름)을 행 선반으로 끌어옵니다.
3. (선택 사항) 뷰에서 탐색할 그룹을 선택한 다음 이 항목만 유지를 선택합니다.
4. 데이터 패널에서 User Email(사용자 이메일)을 행 선반으로 끌어 Group Name(그룹 이름) 필드의 오른쪽에 놓습니다.

## 더 많은 데이터 활용

Tableau Prep을 사용하면 다음 필드에서 그룹 데이터 원본을 다른 관리자 인사이트 데이터 원본과 조인하여 사이트에 대한 더 많은 가시성을 확보할 수 있습니다. 여러 Tableau Cloud 사이트의 데이터를 분석하는 경우 "Site LUID = Site LUID"에서도 조인해야 합니다.

- "User LUID = User LUID"에서 그룹을 TS 사용자에 조인

자세한 내용은 Tableau Prep 도움말에서 [데이터 집계, 조인 또는 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

## 데이터 스키마

다음 표에는 그룹 데이터 원본에 포함된 필드가 나열되어 있습니다. 각 데이터 행은 고유한 조합의 그룹 및 사용자 쌍에 해당합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>폴더</th><th>필드명</th><th>유형</th><th>설명</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>부울</td><td>로그인 시 라이선스 부여를 사용할지 여부</td></tr><tr><td>Group LUID</td><td>문자열</td><td>사용자와 연관된 그룹의 LUID입니다. 주로 REST API에서 그룹을 참조하는 데 유용합니다.</td></tr><tr><td>Group Minimum Site Role</td><td>문자열</td><td>그룹과 연관된 최소 사이트 역할입니다. 로그인 시 라이선스 부여가 사용되지 않는 경우 null이 됩니다.</td></tr><tr><td>Group Name</td><td>문자열</td><td>그룹의 이름</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>문자열</td><td>사용자와 연관된 사이트의 LUID입니다. 주로 REST API에서 사이트를 참조하는 데 유용합니다.</td></tr><tr><td>Site Name</td><td>문자열</td><td>사용자와 연관된 사이트의 이름</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>문자열</td><td><p>사용자 계정과 연관된 이메일 주소</p></td></tr><tr><td>User LUID</td><td>문자열</td><td>사용자의 LUID입니다. 주로 REST API에서 사용자를 참조하는 데 유용함</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>날짜/시간</td><td>관리자 인사이트 데이터 원본이 마지막으로 게시된 날짜 및 시간(UTC 기준)</td></tr><tr><td>Count of Distinct Groups</td><td>숫자</td><td>사이트에 있는 그룹의 고유 카운트</td></tr><tr><td>Count of Distinct Users</td><td>숫자</td><td>사이트에 있는 사용자의 고유 카운트</td></tr></tbody></table>
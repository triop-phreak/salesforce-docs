---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be54ba5ba25be70dd6dff0fd669502ea4c45d0231577e4f0ca4a0cf3678f008d
title: 사용 권한 데이터 원본
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a109cbdcb3315310e92b1e0e647cf0376960d347d2831a975e17cabc72fd096
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용 권한 데이터 원본

사용 권한에는 사이트의 모든 사용자와 콘텐츠에 대한 명시적 사용 권한이 포함됩니다. 관리자는 데이터 원본을 사용하여 사용 권한 보안 내의 차이를 식별하고 적절한 사용자만 콘텐츠 항목에 액세스할 수 있는지 확인할 수 있습니다.

**참고:** 사이트 역할은 사용자가 가질 수 있는 최대 기능을 결정합니다. 예를 들어 Viewer(뷰어)는 사용자 또는 그룹 역할에서 허용되는 경우라도 웹 편집을 수행할 수 없습니다. 사용 권한이 평가되는 순서에 따라 사용자는 데이터 원본에 나열된 것과 다른 기능을 가질 수 있습니다. 자세한 내용은 [유효 사용 권한](https://help.tableau.com/current/online/ko-kr/permission_effective.htm)을 참조하십시오.

## 사용자 지정 뷰 만들기

사이트 관리자 또는 관리자 인사이트 프로젝트에 대한 액세스 권한이 있는 사용자는 Tableau Cloud에서 웹 작성을 사용하거나 Tableau Desktop을 통해 직접 관리자 인사이트 데이터 원본에 액세스하여 사용자 지정 뷰를 작성할 수 있습니다. 관리자 인사이트 데이터 원본에 대한 자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

### 예: 어느 사용자와 그룹이 콘텐츠에 액세스할 수 있습니까?

콘텐츠에 액세스할 수 있는 사용자 및 그룹을 표시하는 뷰를 만들려면 다음 단계를 따르십시오.

1. 사용 권한 데이터 원본에 연결합니다.
2. 데이터 패널에서 Item Type(항목 유형), Item Name(항목 이름), Item Parent Project Name(항목 상위 프로젝트 이름) 및 Controlling Permissions Project Name(사용 권한 제어 프로젝트 이름)을 행 선반으로 끌어옵니다. 그러면 사이트 콘텐츠에 대한 계층 뷰가 만들어지고 사용 권한이 결정되는 방식이 표시됩니다. 예를 들어 사용 권한이 프로젝트 수준에서 설정되는지 아니면 개별 콘텐츠 항목에서 설정되는지 알 수 있습니다.
3. 데이터 패널에서 Grantee Name(피부여자 이름) 및 Grantee Type(피부여자 유형)을 행 선반으로 끌어옵니다. 이러한 차원을 추가하면 콘텐츠에 액세스할 수 있는 사용자와 그룹이 표시됩니다.
4. 데이터 패널에서 Capability Type(기능 유형)을 행 선반으로 끌어옵니다. 사용자 및 그룹의 기능이 표시됩니다.

## 잠긴 프로젝트 및 상속된 사용 권한

프로젝트가 잠기면 프로젝트에 포함된 콘텐츠 항목은 해당 프로젝트에서 사용 권한을 상속합니다. 이러한 항목으로는 통합 문서, 데이터 원본 및 Prep 흐름이 있습니다. 이들 항목에는 자체적으로 명시적 사용 권한 규칙이 없습니다.

사용 권한 데이터 원본에서 잠긴 프로젝트의 콘텐츠 항목은 단일 행으로 표시되고, 여기서 Grantee Name(피부여자 이름) 및 Capability Type(기능 유형)은 null로 나타납니다. null 값은 항목이 Controlling Permissions Project Name(권한 제어 프로젝트 이름) 필드에 지정된 제어 프로젝트에서 사용 권한을 상속한다는 의미입니다. 이는 데이터의 누락이나 액세스 권한이 없는 것을 나타내는 것이 아닙니다.

콘텐츠 항목에 적용되는 사용 권한을 확인하려면 다음 단계를 수행합니다.

1. 사용 권한 데이터 원본에 연결합니다.
2. 데이터 패널에서 Item Name(항목 이름), Item Type(항목 유형), Controlling Permissions Project Name(권한 제어 프로젝트 이름), Grantee Name(피부여자 이름) 및 Capability Type(기능 유형)을 행 선반으로 끌어옵니다.
3. 데이터 패널에서 Item Name(항목 이름)을 필터 선반으로 끌고 잠긴 프로젝트에서 콘텐츠 항목을 선택합니다. 해당 항목의 Grantee Name(피부여자 이름) 및 Capability Type(기능 유형) 값이 null로 표시됩니다.
4. Item Name(항목 이름) 필터를 클릭한 다음 Controlling Permissions Project Name(권한 제어 프로젝트 이름) 필드에서 프로젝트 이름으로 필터링합니다. 뷰에 콘텐츠 항목에 적용되는 피부여자와 기능이 표시됩니다.

## 더 많은 데이터 활용

Tableau Prep을 사용하면 다음 필드에서 사용 권한 데이터 원본을 다른 관리자 인사이트 데이터 원본과 조인하여 사이트에 대한 더 많은 가시성을 확보할 수 있습니다. 여러 Tableau Cloud 사이트의 데이터를 분석하는 경우 "Site LUID = Site LUID"에서도 조인해야 합니다.

- "Item LUID = Item LUID"에서 사이트 콘텐츠를 사용 권한에 조인(왼쪽 조인)
- "User LUID = User LUID"에서 사용 권한을 TS 사용자에 조인
- "Grantee LUID = Group LUID"에서 사용 권한을 그룹에 조인(오른쪽 조인)

> [!TIP]
> 
> **팁:** 분석을 간소화하려면 모든 사용자 그룹 규칙을 삭제하거나 규칙을 편집하여 사용 권한을 제거합니다.

자세한 내용은 Tableau Prep 도움말에서 [데이터 집계, 조인 또는 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm)을 참조하십시오.

## 데이터 스키마

다음 표에는 사용 권한 데이터 원본에 포함된 필드가 나열되어 있습니다. 각 데이터 행은 사용자, 콘텐츠 항목 및 사용 권한 기능의 조합에 해당합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>폴더</th><th>필드명</th><th>유형</th><th>설명</th></tr><tr><td rowspan="3">Capabilities</td><td>Capability Type</td><td>문자열</td><td>항목에 지정된 동작을 수행할 수 있는 기능입니다. 옵션에는 보기, 필터링, 다운로드 또는 삭제가 포함되며 항목 유형에 따라 고유합니다. 잠긴 프로젝트에 있는 콘텐츠 항목의 경우 이 값은 null입니다.</td></tr><tr><td>Permissions Description</td><td>문자열</td><td>사용 권한 값의 설명입니다.</td></tr><tr><td>Permission Value</td><td>숫자</td><td>콘텐츠 항목에 대한 명시적 사용 권한을 숫자로 나타낸 것입니다. 값이 낮을수록 우선 순위가 높습니다. 예를 들어, 그룹에 대한 기능 거부(8)는 그룹 내 사용자에게 해당 기능을 허용(7)함으로써 재정의됩니다.</td></tr><tr><td rowspan="3">Grantees</td><td>Grantee LUID</td><td>문자열</td><td>피부여자의 LUID입니다. 사용자 LUID 또는 그룹 LUID 중 하나입니다. 주로 REST API를 통해 콘텐츠를 참조하는 데 사용됩니다.</td></tr><tr><td>Grantee Name</td><td>문자열</td><td>피부여자의 이름입니다. 사용자 이메일이나 그룹 이름 중 하나입니다. 잠긴 프로젝트에 있는 콘텐츠 항목의 경우 이 값은 null입니다.</td></tr><tr><td>Grantee Type</td><td>문자열</td><td>피부여자의 유형입니다. 사용자 또는 그룹 중 하나입니다.</td></tr><tr><td rowspan="7">Items</td><td>Controlling Permissions Project Name</td><td>문자열</td><td>중첩된 프로젝트에 대한 사용 권한을 제어하는 프로젝트의 이름입니다. 잠긴 프로젝트에 있는 콘텐츠 항목의 경우 이 필드는 항목의 사용 권한이 상속되는 프로젝트를 식별합니다. 자세한 내용은 <a href="#locked-projects" class="xref">잠긴 프로젝트 및 상속된 사용 권한</a>을 참조하십시오.</td></tr><tr><td>Item Hyperlink</td><td>문자열</td><td>사이트에 있는 항목의 전체 URL입니다. 대시보드에서 하이퍼링크를 만드는 데 유용합니다.</td></tr><tr><td>Item LUID</td><td>문자열</td><td>항목의 LUID입니다. LUID는 각 항목 유형 및 사이트 내에서 고유합니다. 주로 REST API를 통해 콘텐츠를 참조하는 데 사용됩니다.</td></tr><tr><td>Item Name</td><td>문자열</td><td>항목의 표시 이름입니다.</td></tr><tr><td>Item Parent Project Name</td><td>문자열</td><td>항목의 상위 프로젝트 이름입니다.</td></tr><tr><td>Item Type</td><td>문자열</td><td>콘텐츠 항목의 유형입니다. 데이터 원본, Prep 흐름, 프로젝트 또는 통합 문서 등입니다.</td></tr><tr><td>Top Parent Project Name</td><td>문자열</td><td>항목의 최상위 프로젝트 이름입니다.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>문자열</td><td>Tableau Cloud 사이트의 LUID입니다. 주로 REST API를 통해 콘텐츠를 참조하는 데 사용됩니다.</td></tr><tr><td>Site Name</td><td>문자열</td><td>Tableau Cloud 사이트의 이름입니다.</td></tr><tr><td rowspan="5">-</td><td>Admin Insights Published At</td><td>날짜/시간</td><td>관리자 인사이트 데이터 원본이 마지막으로 게시된 날짜 및 시간(UTC 기준)입니다.</td></tr><tr><td>User Email</td><td>문자열</td><td>명시적 사용 권한이 있는 사용자의 이메일 주소입니다.</td></tr><tr><td>User LUID</td><td>문자열</td><td>명시적 사용 권한이 있는 사용자의 LUID입니다.</td></tr><tr><td>User Site Role</td><td>문자열</td><td>사용자의 사이트 역할입니다.</td></tr><tr><td>Has Permission?</td><td>계산된 필드</td><td>피부여자가 항목에 액세스할 수 있는지 여부를 나타냅니다. 사이트 관리자 기능은 고려되지 않습니다. 사이트 관리자는 계산 결과에 반영된 것보다 더 많은 사용 권한을 가지고 있습니다.</td></tr></tbody></table>
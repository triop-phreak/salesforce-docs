---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0bf3e1ecc76a54877558253995570012836309d8766199d7fc71b8ebb65997b4
title: Tableau Lightning 웹 구성 요소에서 UAF(사용자 특성 함수) 활용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/lwc_uaf.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/lwc_uaf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03d0dc9ea433bde0687964ad7962e630a752573a38339813fc4ccc84ed2addaa
description: Use User Attribute Functions (UAF) with Tableau Lightning web components for row-level security.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Lightning 웹 구성 요소에서 UAF(사용자 특성 함수) 활용

Tableau 뷰 및 Pulse LWC(Lightning 웹 구성 요소)와 함께 UAF(사용자 특성 함수)를 활용하여 비주얼리제이션을 보는 사용자의 특성에 따라 특정 데이터를 표시할 수 있습니다. [사용자 특성 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm)는 행 수준 보안을 제공하여 비주얼리제이션을 보는 사람들이 본인과 관련된 데이터만 볼 수 있도록 합니다. UAF에 대한 자세한 내용은 [사용자 특성 함수를 통해 개인 맞춤형 분석의 최대 활용](https://www.tableau.com/ko-kr/blog/unlock-power-personalized-analytics-user-attribute-functions)을 참조하십시오.

필수 요건

- Tableau Lightning 웹 구성 요소에 대해 토큰 인증을 사용한 SSO(Single Sign-On)가 구성되어 있어야 합니다. [토큰 인증을 사용하여 Tableau Lightning 웹 구성 요소 및 SSO(Single Sign-On) 구성](https://help.tableau.com/current/server/ko-kr/lwc_seamless_auth.htm)을 참조하십시오.
- Tableau가 인증 워크플로우에서 사용자 특성을 캡처하도록 구성되어 있습니다. [사용자 특성 캡처 허용](https://help.tableau.com/current/server/ko-kr/lwc_seamless_auth.htm#allow-capture-of-user-attributes)을 참조하십시오.
- 내장할 Tableau 콘텐츠에 [사용자 특성 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm)가 포함되어 있어야 합니다. Tableau 통합 문서에서 사용자 특성 함수를 사용하는 방법에 대한 예는 [콘텐츠 작성자가 사용자 특성 함수를 포함하는지 확인](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_user_attributes.html#4-ensure-the-content-author-includes-user-attribute-functions)을 참조하십시오.

## Salesforce의 Tableau UAF 클레임 정의

Tableau UAF 클레임 정의를 사용하면 JWT에 사용자 특성에 대한 클레임을 포함할 수 있습니다. 이러한 특성의 값을 Salesforce의 Account(계정), User(사용자), Opportunity(기회) 또는 Case(케이스) 개체에서 가져올 수 있습니다. Tableau 콘텐츠의 사용자 특성 함수와 함께 사용하는 경우 지정된 특성과 일치하는 데이터만 표시됩니다.

예를 들어, \[State/Province\] 데이터 열의 값이 'state' 특성에 대한 JWT 클레임의 값 중 하나와 일치하는 매출 데이터만 표시하도록 Tableau 대시보드를 구성할 수 있습니다.

**구문**: USERATTRIBUTEINCLUDES('특성\_이름', 예상 값)

**예**: USERATTRIBUTEINCLUDES('state', \[State/Province\])

Salesforce에서 클레임 정의를 만들면 JWT에 적절한 사용자별 정보를 포함할 수 있습니다. 이 예에서는 Billing State/Province(청구 주/시/도) 필드에서 값을 가져와서 현재 사용자가 계정 소유자인 계정의 값으로 'state' 특성을 채울 수 있습니다.

**클레임 정의 예**

- Definition Name(정의 이름): state\_Account\_BillingState
- Attribute Name(특성 이름): state
- Target Object(대상 개체): Account
- Target Object Field(대상 개체 필드): Billing State/Province
- Viewer Target Object Relationship(열람자 대상 개체 관계): Current Viewer is the Account Owner(현재 열람자가 계정 소유자임)

워싱턴, 오리건, 캘리포니아에 계정을 소유한 영업 담당자의 경우 JWT에는 값이 \[WA, OR, CA\]인 'state'에 대한 클레임이 포함됩니다. 그러면 Tableau 대시보드에는 WA, OR 또는 CA와 일치하는 \[State/Province\] 값이 있는 데이터만 표시됩니다.

## Experience Cloud의 외부 사용자 지원

UAF(사용자 특성 함수) 및 호스트 매핑은 Experience Cloud 사이트를 통해 Tableau에 액세스하는 **외부 사용자**를 지원합니다. 따라서 로그인한 외부 사용자와 연결된 Salesforce 특성을 JWT에 포함할 수 있고 해당 사용자의 데이터를 기반으로 개인화된 Tableau 뷰를 사용할 수 있습니다.

외부 사용자로는 파트너 및 고객 커뮤니티 사용자와 같은 인증된 Experience Cloud 사용자가 포함됩니다. **게스트 사용자는 지원되지 않습니다.**

적절한 기능을 보장하려면:

- UAF 및 호스트 매핑에 사용되는 관련 레코드에 액세스할 수 있는 권한이 외부 사용자에게 있어야 합니다.
- 외부 액세스(예: 공용 읽기 전용)를 허용하도록 다음 개체를 구성해야 합니다.
    - 분석 사용자 특성 함수 토큰
    - 호스트 매핑
- UAF 클레임을 만들고 구성하려면 설정 액세스 권한이 있는 내부 Salesforce 사용자여야 합니다.

적절한 공유 구성이 설정되어 있으면 내부 사용자와 마찬가지로 외부 사용자에 대해 UAF 및 호스트 매핑이 동일하게 작동합니다.

## 정의 만들기

사용자 특성 정의를 만들려면 다음 단계를 수행합니다.

1. Salesforce 앱에서 오른쪽 상단의 톱니바퀴를 선택한 다음 Setup(설정)을 선택합니다.
2. 왼쪽 탐색 패널의 Quick Find(빠른 찾기) 검색 표시줄에서 "Tableau"를 입력합니다.
3. Tableau UAF Claims Definition(클레임 정의) 설정 페이지를 선택합니다.
4. Create New(새로 만들기)를 선택합니다.
5. 정의 값을 입력합니다.
    
    1. Definition Name(정의 이름): 고유 이름을 입력합니다. (예: state\_Account\_BillingState)
    2. Attribute Name(특성 이름): Tableau의 사용자 특성 함수에 지정된 특성 이름을 입력합니다. (예: state)
    3. Target Object(대상 개체): 값을 가져올 대상 개체를 선택합니다. Tableau LWC는 현재 Users(사용자) 및 Accounts(계정) 개체를 지원합니다.
    4. Target Object Field(대상 개체 필드): 값을 가져올 대상 개체의 필드를 선택합니다. (예: Billing State/Province)
    5. Viewer Target Object Relationship(열람자 대상 개체 관계): 현재 열람자와 대상 개체 간의 관계를 선택합니다. (예: Current Viewer is the Account Owner).
6. Save(저장)를 선택합니다. 또는 저장하지 않고 Tableau UAF Claims Definition(클레임 정의) 설정 페이지로 돌아가려면 Cancel(취소)을 선택합니다.

## Tableau Lightning 웹 구성 요소 페이지에 정의 추가

### Lightning의 Home(홈), App(앱) 및 Record(레코드) 페이지

정의를 추가하려면:

1. Select(선택)…을 선택합니다.
2. 화살표를 사용하여 사용 가능한 정의를 Selected(선택됨) 필드로 이동합니다.
3. 확인을 선택합니다.
4. 동일한 페이지의 모든 Tableau Lightning 웹 구성 요소에 대해 반복합니다. 자세한 내용은 [한 페이지에 여러 구성 요소가 있는 경우의 고려 사항](#Consider)을 참조하십시오.

### Experience Cloud 페이지 및 유틸리티 표시줄

UAF 클레임 정의 이름의 쉼표로 구분된 목록을 입력합니다. 정의 이름을 복사하려면 Salesforce 앱에서 Tableau UAF Claims Definition(Tableau UAF 클레임 정의) 설정 페이지로 이동하고 Copy(복사)를 선택합니다.

### 한 페이지에 여러 구성 요소가 있는 경우의 고려 사항

한 페이지에 여러 Tableau 뷰 또는 Tableau Pulse Lightning 웹 구성 요소가 추가된 경우 각 구성 요소에는 동일한 UAF 정의 이름 집합이 있어야 합니다. 구성 요소 중 하나만 Tableau에 인증되며, 해당 세션은 두 구성 요소를 모두 로드하는 데 사용됩니다. 즉, 인증을 수행하는 구성 요소에 관계없이 두 구성 요소 모두에 대한 관련 사용자 특성 정보가 해당 세션에 있어야 합니다.

예를 들면 다음과 같습니다.

- 두 개의 Tableau 뷰 구성 요소가 있고 한 구성 요소에는 정의 A의 사용자 특성 정보가 필요하고 다른 구성 요소에는 정의 B의 사용자 특성 정보가 필요한 경우 두 구성 요소 모두에 정의 A와 B 둘 다가 포함되어야 합니다.
- Tableau 뷰 구성 요소에 정의 A가 필요하지만 동일한 페이지의 Tableau Pulse 구성 요소에는 사용자 특성 정보가 필요하지 않은 경우, 두 구성 요소 모두에 정의 A가 포함되어야 합니다.

## 정의 삭제

사용자 특성 정의를 삭제하려면 다음 단계를 수행합니다.

1. Salesforce 앱에서 오른쪽 상단의 톱니바퀴를 선택한 다음 Setup(설정)을 선택합니다.
2. 왼쪽 탐색 패널의 Quick Find(빠른 찾기) 검색 표시줄에서 "Tableau"를 입력합니다.
3. Tableau UAF Claims Definition(클레임 정의) 설정 페이지를 선택합니다.
4. 삭제할 정의에 대해 Delete(삭제)를 선택합니다.

### Lightning의 Home(홈), App(앱) 및 Record(레코드) 페이지

Tableau LWC에 이미 추가된 정의를 삭제하는 경우 Lightning App Builder에서 페이지를 새로 고쳐서 사용 가능한 정의를 업데이트하십시오. 삭제된 정의는 자동으로 제거됩니다.

### Experience Cloud 페이지 및 유틸리티 표시줄

삭제된 정의는 Tableau LWC 구성 요소 필드에서 자동으로 제거되지 않습니다. UAF Definition Names(UAF 정의 이름) 구성 요소 필드에서 삭제된 정의는 문제를 일으키지 않지만 불필요하고 혼란스럽게 보일 수 있습니다. Tableau LWC 구성 요소 필드에서 정의를 제거하려면 UAF Definition Names(UAF 정의 이름) 필드를 선택하고 더 이상 사용하지 않는 이름을 수동으로 삭제합니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75a7ae1eacc8039e2398008d20693eabdcf644006f1ba4dd6c3b56e942dbb88a
title: 사용자 함수
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73714dbacba98461b59a18ed6b1b90be7cd7734b7c9afc8feea0a0318cb2a64f
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 함수

이 문서에서는 Tableau의 사용자 함수와 관련 사용법을 소개합니다. 또한 예제를 사용하여 사용자 계산을 만드는 방법을 보여 줍니다.

## 사용자 함수를 사용하는 이유

사용자 함수를 사용하면 Tableau Server 또는 Tableau Cloud에 게시된 비주얼리제이션에 적용되는 사용자 필터 또는 행 수준 보안 필터를 만들어 특정 사용자만 비주얼리제이션을 보게 만들 수 있습니다.

예를 들어 부서에 속한 각 직원의 매출 실적을 보여 주며 Tableau Server 또는 Tableau Cloud에 게시된 비주얼리제이션이 있는 경우 각 직원이 이 비주얼리제이션에 액세스할 때 자신의 매출 수치만 볼 수 있게 하려고 합니다.

이 경우 ISMEMBEROF 함수를 사용하여 서버에 로그인한 사람의 사용자 이름이 지정된 그룹(서버 쪽)의 멤버인 경우(예: "Managers" 그룹) True를 반환하는 필드를 만들 수 있습니다. 이런 방식으로 이 계산된 필드를 사용하여 뷰를 필터링하면 해당 그룹에 속한 사람만 데이터를 볼 수 있습니다.

이 경우 계산은 다음과 유사하게 나타납니다.

ISMEMBEROF('Managers')

참고: 그룹 또는 사용자 이름에 영숫자가 아닌 특정 문자가 포함되어 있으면 함수를 사용할 때 특수 문자에 HTML URL 인코딩을 사용해야 합니다.

`_ ( ) !` 밑줄, 괄호 및 느낌표와 같은 일부 특수 문자는 HTML URL 인코딩 없이 허용됩니다. 다른 많은 문자는 인코딩되어야 합니다.

예를 들어 `ISMEMBEROF("USERS+")` 함수를 `ISMEMBEROF("USERS%2B")`로 작성해야 합니다. 여기서, '%2B'는 '+' 기호의 HTML URL 인코딩입니다. HTML URL 인코딩에 대한 자세한 내용은 W3schools 웹 개발자 사이트에서 [HTML URL Encoding Reference(HTML URL 인코딩 참조)](https://www.w3schools.com/tags/ref_urlencode.asp)를 참조하십시오.

### 데이터 액세스를 제어하고 사용자 지정하는 사용자 특성 함수

Tableau의 사용자 함수 중에 사용자 특성 함수라고 하는 함수의 하위 집합을 사용하여 콘텐츠에 액세스하는 사용자에 따라 데이터를 숨기거나 표시할 수 있습니다. 사용자 특성 함수가 작동할 수 있으려면 사용자 특성은 인증 워크플로우의 일환으로 실행 시점에 Tableau로 전달되어야 합니다.

작성 시 고려 사항:

- 사용자 특성 함수는 Tableau Desktop, Tableau Cloud 또는 Tableau Server에서 작성된 콘텐츠에 포함할 수 있습니다.
- OIDC 또는 SAML SSO(Single Sign-On) 워크플로우를 통해 액세스하는 콘텐츠의 사용자 특성 함수는 Tableau Cloud 및 Tableau Server에서만 지원됩니다.
- Tableau Desktop, Tableau Cloud 또는 Tableau Server에서 작성하는 경우 이러한 함수를 사용하는 콘텐츠의 미리 보기를 사용할 수 없습니다. 사용자 특성 함수는 NULL 또는 FALSE 값을 반환합니다. 사용자 특성 함수가 예상대로 작동하는지 확인하려면 제공된 콘텐츠를 검토하시길 권장합니다. 이러한 사용자 함수가 포함된 워크플로우에 대한 자세한 내용은 [Tableau Embedding API v3(영문)](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_user_attributes.html) 도움말, Tableau Cloud [OIDC](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#user_attributes) 항목을 참조하거나 Tableau Server [OIDC](https://help.tableau.com/current/server/ko-kr/openid_auth_requirements.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/server/ko-kr/config_saml.htm#user_attributes) 항목을 참조하십시오.
- Tableau Bridge를 사용하는 워크플로우에서는 사용자 특성 함수를 사용할 수 없습니다.

#### 워크플로우 1: 내장 워크플로우(Tableau 연결된 앱 또는 통합 액세스 토큰을 사용한 JWT)

다음을 통해 JWT(JSON 웹 토큰)에 전달된 사용자 특성을 사용해 내장된 콘텐츠의 사용자 특성 함수(USERATTRIBUTE 및 USERATTRIBUTEINCLUDES)를 사용하도록 설정할 수 있습니다.

- Tableau Cloud의 [Tableau 연결된 앱](https://help.tableau.com/current/online/ko-kr/connected_apps.htm)
- Tableau Server 2025.1 이상의 [Tableau 연결된 앱](https://help.tableau.com/current/online/ko-kr/connected_apps.htm)
- 2025년 12월부터 Tableau Cloud의 [통합 액세스 토큰](https://help.tableau.com/current/api/cloud-manager/ko-kr/docs/unified_access_tokens.html)

JWT에서 사용자 특성이 전달될 때, 이러한 함수로 작성된 내장 콘텐츠는 사용자에게 표시되는 데이터를 제어하고 사용자 지정할 수 있습니다.

**참고:**

- 워크플로우에 영향을 미칠 수 있는 _알려진 문제_ 및 _제한 사항_에 대해서는 [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_user_attributes.html#known-issues) 도움말을 확인하십시오.
- 사용자 특성이 작동하려면 다음을 충족해야 합니다.
    
    - Tableau Cloud에서 사이트 관리자가 1) 인증 워크플로우의 사용자 액세스 제어 설정을 사용하도록 설정하고, 2) JWT의 사용자 특성 클레임 값으로 연결된 앱 또는 통합 액세스 토큰을 구성하고, 3) 콘텐츠 작성자가 사용자 특성 함수(USERATTRIBUTE 또는 USERATTRIBUTEINCLUDES)를 만들어야 합니다.
    - Tableau Server에서 서버 관리자가 1) Tableau REST API를 사용하여 [사이트 업데이트](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_site.htm#update_site) 메서드를 통해 Tableau 특성 기능을 사용하도록 설정하고 필요에 따라 [features.VizDataServiceClientEnable](https://help.tableau.com/current/server/ko-kr/cli_configuration-set_tsm.htm#uaf) TSM 옵션을 사용하도록 설정해야 합니다. 2) JWT에서 사용자 특성 클레임 값으로 연결된 앱을 구성하고, 3) 콘텐츠 작성자가 [사용자 특성 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm#user_attributes)를 만들어야 합니다.
        
        자세한 내용은 Tableau Embedding API v3 도움말에서 [사용자 특성을 사용하여 데이터 액세스 사용자 지정 및 제어(영문)](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_user_attributes.html)를 검토하십시오.

#### 워크플로우 2: 직접 SAML 또는 OIDC 로그인을 사용하는 콘텐츠 워크플로우

위에서 설명한 내장 워크플로우 외에도 사용자 특성 함수 기능이 추가적인 내장 및 비내장 워크플로우로 확장됩니다. OIDC 또는 SAML SSO를 사용하여 로그인하도록 구성된 경우, 콘텐츠 내 사용자 특성 함수는 사용자가 콘텐츠에 액세스하기 위해 로그인할 때 캡처되는 OIDC 클레임 또는 SAML 어설션으로 전달된 사용자 특성을 통해 사용하도록 설정할 수 있습니다. 클레임 또는 어설션에서 특성이 전달되면 이러한 함수(USERATTRIBUTE 및 USERATTRIBUTEINCLUDES)로 작성된 콘텐츠는 사용자에게 표시되는 데이터를 제어하고 사용자 지정할 수 있습니다.

**참고:**

- 워크플로우에 영향을 줄 수 있는 알려진 문제 및 제한 사항은 Tableau Cloud [OIDC](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm#user_attributes_known_issues) 또는 [SAML](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#user_attributes_known_issues) 항목을 참조하거나 Tableau Server [OIDC](https://help.tableau.com/current/server/ko-kr/openid_auth_requirements.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/server/ko-kr/config_saml.htm#user_attributes) 항목(Tableau Server 2026.2부터)을 참조하십시오.
- 사용자 특성이 작동하려면 관리자가 OIDC 클레임 또는 SAML 어설션에 사용자 특성을 포함해야 하며 콘텐츠 작성자가 사용자 특성 함수(USERATTRIBUTE 또는 USERATTRIBUTEINCLUDES)를 만들어야 합니다.

## Tableau에서 사용할 수 있는 사용자 함수

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>FULLNAME( )</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td><p>현재 사용자의 전체 이름을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>FULLNAME( )</pre><p>로그인한 사용자의 전체 이름(예: "Hamlin Myrer")을 반환합니다.</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>관리자 "Hamlin Myrer"가 로그인된 경우 이 예에서는 뷰의 관리자 필드에 "Hamlin Myrer"가 포함된 경우에만 TRUE를 반환합니다.</p></td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 전체 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 전체 이름</li></ul><p><b>사용자 필터</b></p><p><code>[Username field] = FULLNAME( )</code> 등의 계산된 필드를 필터로 사용하면 서버에 로그인한 사람과 관련된 데이터만 표시하는 사용자 필터를 만들 수 있습니다.</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td><p>현재 사용자의 전체 이름이 지정된 전체 이름과 일치하면 <code>TRUE</code>를 반환하고 그렇지 않으면 <code>FALSE</code>를 반환합니다.</p></td></tr><tr><td>예</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"User Full Name"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 전체 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 전체 이름</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>출력</td><td>부울 또는 null</td></tr><tr><td>정의</td><td><p>현재 Tableau를 사용하고 있는 사람이 지정된 문자열과 일치하는 그룹의 멤버인 경우 <code>TRUE</code>를 반환하고, 멤버가 아닌 경우 <code>FALSE</code>를 반환하고, 로그인하지 않은 경우 <code>NULL</code>을 반환합니다.</p></td></tr><tr><td>예</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"Group Full Name"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>사용자가 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 또는 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>에 로그인한 경우 그룹 멤버십은 Tableau 그룹에 따라 결정됩니다. 주어진 문자열이 "All Users"인 경우 함수는 TRUE를 반환합니다.</p><p><code>ISMEMBEROF( )</code> 함수에 Active Directory 도메인도 사용할 수 있습니다. 계산에서 그룹 이름을 사용하여 Active Directory 도메인이 선언되어야 합니다.</p><p>사용자의 그룹 멤버십이 변경되면 그룹 멤버십을 기반으로 하는 데이터의 변경 사항이 통합 문서나 새 세션의 뷰에 반영됩니다. 기존 세션에는 오래된 데이터가 반영됩니다.</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td>현재 사용자의 사용자 이름이 지정된 사용자 이름과 일치하면 <code>TRUE</code>를 반환하고, 일치하지 않으면 <code>FALSE</code>를 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>참고</td><td><p><code>&lt;"username"&gt;</code> 인수는 필드 값이 아닌 리터럴 문자열이어야 합니다.</p><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 사용자 이름</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>현재 사용자의 도메인을 반환합니다.</td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 도메인</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자가 도메인에 있는 경우 로컬 도메인</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERNAME( )</code></td></tr><tr><td>출력</td><td>문자열</td></tr><tr><td>정의</td><td>현재 사용자의 사용자 이름을 반환합니다.</td></tr><tr><td>예</td><td><pre xml:space="preserve">USERNAME( )</pre><p>로그인한 사용자의 사용자 이름(예: "hmyrer")을 반환합니다.</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>관리자 "hmyrer"가 로그인된 경우 이 예에서는 뷰의 관리자 필드에 "hmyrer"가 포함된 경우에만 TRUE를 반환합니다.</p></td></tr><tr><td>참고</td><td><p>이 함수는 다음을 확인합니다.</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 및 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: 로그인한 사용자의 사용자 이름</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: 사용자의 로컬 또는 네트워크 사용자 이름</li></ul><p><b>사용자 필터</b></p><p><code>[Username field] = USERNAME( )</code> 등의 계산된 필드를 필터로 사용하면 서버에 로그인한 사람과 관련된 데이터만 표시하는 사용자 필터를 만들 수 있습니다.</p></td></tr></tbody></table>

### USERATTRIBUTE

**참고**: 이 함수를 사용하기 전에 [데이터 액세스를 제어하고 사용자 지정하는 사용자 특성 함수](#user_attributes)를 참조하십시오. 자세한 내용은 워크플로우에 따라 Embedding API v3 도움말의 [인증 및 내장된 뷰(영문)](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_auth.html), Tableau Cloud [OIDC](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#user_attributes) 항목 또는 Tableau Server [OIDC](https://help.tableau.com/current/server/ko-kr/openid_auth_requirements.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/server/ko-kr/config_saml.htm#user_attributes) 항목을 참조하십시오.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>출력</td><td>문자열 또는 null</td></tr><tr><td>정의</td><td><p><code>&lt;'attribute_name'&gt;</code>이 (연결된 앱, UAT, OIDC 클레임을 통해) Tableau로 전달된 JWT 또는 SAML XML 응답에 포함된 경우 계산은 <code>&lt;'attribute_name'&gt;</code>의 첫 번째 값을 반환합니다.</p><p><code>&lt;'attribute_name'&gt;</code>이 없는 경우 null을 반환합니다.</p></td></tr><tr><td>예</td><td><p>'Region'이 JWT 또는 SAML 응답에 포함되어 Tableau로 전달되는 사용자 특성이라고 가정하겠습니다.</p><p>이 경우 통합 문서 작성자는 지정된 지역을 기준으로 데이터를 필터링하도록 비주얼리제이션을 설정할 수 있습니다. 이 필터에서 다음 계산을 참조할 수 있습니다.</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>서부 지역의 User2가 내장된 비주얼리제이션을 볼 때 Tableau는 서부 지역의 해당하는 데이터만 표시합니다.</p></td></tr><tr><td>참고</td><td><code>&lt;'attribute_name'&gt;</code>에서 여러 값이 반환될 것으로 예상되는 경우 <code>USERATTRIBUTEINCLUDES</code> 함수를 사용할 수 있습니다.</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**참고**: 이 함수를 사용하기 전에 [데이터 액세스를 제어하고 사용자 지정하는 사용자 특성 함수](#user_attributes)를 참조하십시오. 자세한 내용은 워크플로우에 따라 Embedding API v3 도움말의 [인증 및 내장된 뷰(영문)](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_auth.html), Tableau Cloud [OIDC](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#user_attributes) 항목 또는 Tableau Server [OIDC](https://help.tableau.com/current/server/ko-kr/openid_auth_requirements.htm#user_attributes) 또는 [SAML](https://help.tableau.com/current/server/ko-kr/config_saml.htm#user_attributes) 항목을 참조하십시오.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>구문</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>출력</td><td>부울</td></tr><tr><td>정의</td><td><p>다음이 모두 참인 경우 <code>TRUE</code>를 반환합니다.</p><ul><li><code>&lt;'attribute_name'&gt;</code>이 (연결된 앱, UAT, OIDC 클레임을 통해) Tableau로 전달된 JWT 또는 SAML XML 응답에 포함된 경우</li><li><code>&lt;'attribute_name'&gt;</code> 값 중 하나가 <code>&lt;'expected_value'&gt;</code>와 같은 경우.</li></ul><p>그렇지 않으면 <code>FALSE</code>를 반환합니다.</p></td></tr><tr><td>예</td><td><p>'Region'이 JWT 또는 SAML 응답에 포함되어 Tableau로 전달되는 사용자 특성이라고 가정하겠습니다.</p><p>이 경우 통합 문서 작성자는 지정된 지역을 기준으로 데이터를 필터링하도록 비주얼리제이션을 설정할 수 있습니다. 이 필터에서 다음 계산을 참조할 수 있습니다.</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>서부 지역의 User2가 내장된 비주얼리제이션에 액세스하면 Tableau가 Region 사용자 특성이 [Region] 필드 값 중 하나와 일치하는지 확인합니다. 참인 경우 비주얼리제이션에 해당하는 데이터가 표시됩니다.</p><p>북부 지역의 User3이 동일한 비주얼리제이션에 액세스할 때는 [Region] 필드 값과 일치하는 데이터가 없기 때문에 어떤 데이터도 표시되지 않습니다.</p></td></tr></tbody></table>

## 사용자 계산 만들기

사용자 계산은 Tableau Server 또는 Tableau Cloud에서 설정한 사용자 및 그룹에 직접 작동합니다. 사용자 계산을 만들어 필터로 사용하면 사용자에게 관련 데이터만 표시할 수 있습니다.

예를 들어 미국 48개 주의 매출 데이터를 보여 주는 다음과 유사한 맵 비주얼리제이션이 있는 경우 지역 관리자와 국가 관리자의 관련 데이터와 같이, 각 사용자와 관련된 맵 부분만 표시하도록 사용자 계산을 만들 수 있습니다. (국가 관리자는 전체 지역의 데이터를 볼 수 있지만 지역 관리자는 관리하는 지역의 데이터만 볼 수 있어야 합니다.)

국가 관리자가 로그인하면 다음과 같은 비주얼리제이션이 표시됩니다.

![지역별 총 매출을 보여주는 미국의 채워진 맵입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/userfunctions1.png)

서부 지역 관리자가 로그인하면 관리하는 지역의 매출만 표시됩니다.

![색 구분된 미국 서부 맵으로, 캘리포니아가 매출량이 가장 높은 것으로 나타났습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/userfunctions2.png)

이 예제와 유사한 기능을 수행하는 사용자 함수를 만들려면 아래 단계를 수행합니다.

### 시작하기 전에

이 예제를 따라 하려면 Tableau Server 또는 Tableau Cloud에 액세스할 수 있어야 합니다. 또한 서버 관리자이거나 사이트 관리자여야 합니다.

### 1단계: 사용자 및 그룹 만들기

1. Tableau Server 또는 Tableau Cloud에 로그인합니다.
2. Tableau Server 또는 Tableau Cloud에서 다음과 같은 사용자를 추가합니다.
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    자세한 내용은 Tableau Server 도움말에서 [사이트에 사용자 추가](http://onlinehelp.tableau.com/current/server/ko-kr/sites_addusers.htm)를 참조하십시오.
3. **National Managers**라는 새 그룹을 만듭니다.
    
    자세한 내용은 Tableau Server 도움말에서 [로컬 그룹 만들기](http://onlinehelp.tableau.com/current/server/ko-kr/groups_create_local.htm)를 참조하십시오.
4. 사용자 자신을 National Managers 그룹에 추가합니다.
    
    자세한 내용은 Tableau Server 도움말에서 [그룹에 사용자 추가](http://onlinehelp.tableau.com/current/server/ko-kr/users_add_group.htm)를 참조하십시오.

### 2단계: 비주얼리제이션 만들기

1. Tableau Desktop을 열고 Tableau와 함께 제공된 **Sample-Superstore** 데이터 원본에 연결합니다.
2. 작업 영역 왼쪽 아래에서 데이터 원본 탭을 클릭합니다.
3. 데이터 원본 페이지의 왼쪽에 있는 연결 패널에서 People 시트를 조인 영역에 끌어 놓습니다.
4. 조인 아이콘을 클릭하고 Left를 선택합니다.
    
    ![왼쪽 조인을 만듭니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/user_functions1.gif)
5. 새 워크시트로 이동합니다.
6. **데이터** 패널의 차원에서 State를 두 번 클릭합니다.
    
    맵 뷰가 만들어집니다.
7. **데이터** 패널의 측정값 아래에서 Sales를 마크 카드의 색상에 끌어 놓습니다.
8. 열 선반에서 키보드의 Ctrl 키(Mac의 경우 Comman 키)를 누른 채로 경도 필드를 선택하여 복사할 수 있게 만듭니다. 복사본을 열 선반의 원본 오른쪽으로 끌어 놓습니다.
    
    ![Tableau에서 이중 축 맵을 만듭니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/user_functions2.gif)
9. 마크 카드에서 두 번째(아래쪽) **경도** 탭을 클릭합니다.
10. **데이터** 패널에서 Region을 마크 카드의 색상으로 끌어 놓습니다.
    
    오른쪽에 있는 맵 뷰가 새 색상으로 업데이트됩니다.
    
    ![새로운 색상표가 적용된 맵 뷰입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/user_functions3.png)
11. 마크 카드에서 마크 유형 드롭다운을 클릭한 다음 **맵**을 선택합니다.
    
    ![맵이 선택된 마크 카드입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/user_functions4.png)
12. 마크 카드에서 **색상**을 클릭하고 불투명도 아래에서 슬라이더를 50%로 조정합니다.
13. 마크 카드에서 첫 번째 **경도** 탭을 클릭합니다.
14. 마크 카드에서 색상 \> 색상 편집을 클릭한 다음 색상표 드롭다운 목록에서 **회색**을 선택합니다.
    
    왼쪽의 맵 뷰가 업데이트됩니다.
    
    ![새로운 색상표가 적용된 맵 뷰입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/user_functions5.png)
15. 열 선반에서 오른쪽에 있는 **경도** 필드를 마우스 오른쪽 단추로 클릭하고 이중 축을 선택합니다.
    
    ![이중 축이 선택된 열 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/user_functions7.png)

맵은 다음과 유사합니다.

![새로운 열이 적용된 맵 뷰입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/user_functions6.png)

### 3단계: 사용자 계산 만들기

1. 분석 > 계산된 필드 만들기를 선택합니다.
2. 계산 에디터가 열리면 다음을 수행합니다.

- 계산된 필드의 이름을 User Filter로 지정합니다.
- 다음 수식을 입력합니다.
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    이 계산은 사용자가 Region (People) 필드에 포함되는지 또는 National Managers 그룹에 포함되는지 여부를 확인합니다. 포함되는 경우 true를 반환합니다.
- 작업을 마쳤으면 확인을 클릭합니다.

새 사용자 계산이 데이터 패널의 차원 아래에 나타납니다. 다른 필드와 마찬가지로, 하나 이상의 비주얼리제이션에서 이 필드를 사용할 수 있습니다.

### 4단계: 사용자 계산을 필터 선반에 추가

1. 데이터 패널의 차원에서 User Filter를 필터 선반에 끌어 놓습니다.
2. 필터 대화 상자가 열리면 True를 선택하고 확인을 클릭합니다.
    
    **참고**: Tableau Server 또는 Tableau Cloud에 로그인하지 않는 경우 True 옵션이 표시되지 않습니다. 이 옵션을 선택하려면 Tableau Desktop에서 Tableau Server 또는 Tableau Cloud에 로그인하십시오. 자세한 내용은 [Tableau Desktop에서 Tableau Server 또는 Tableau Cloud에 로그인](https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm)을 참조하십시오.

### 5단계: 계산 테스트

1. Tableau Desktop의 작업 영역 오른쪽 아래에서 사용자로 필터링 드롭다운을 클릭하고 사용자를 Sadie Pawthorne으로 변경합니다.
    
    Sadie는 People 시트에서 West 지역에 할당되어 있기 때문에 맵이 미국 서부 지역만 표시하도록 업데이트됩니다.
2. 다시 사용자로 필터링 드롭다운을 선택하고 사용자를 Roxanne Rodriguez로 변경합니다.
    
    Roxanne는 People 시트에서 Central 지역에 할당되어 있기 때문에 맵이 미국 중부 지역만 표시하도록 업데이트됩니다.
3. 다시 사용자로 필터링 드롭다운을 선택하고 사용자를 Chuck Magee로 변경합니다.
    
    Chuck은 People 시트에서 East 지역에 할당되어 있기 때문에 맵이 미국 동부 지역만 표시하도록 업데이트됩니다.
4. 다시 사용자로 필터링 드롭다운을 선택하고 사용자를 Fred Suzuki로 변경합니다.
    
    Fred는 People 시트에서 South 지역에 할당되어 있기 때문에 맵이 미국 남부 지역만 표시하도록 업데이트됩니다.
5. 사용자로 필터링 드롭다운을 한 번 더 선택하고 사용자를 자신으로 변경합니다.
    
    사용자는 서버에서 National Managers 그룹에 속하므로 맵이 모든 데이터를 표시하도록 업데이트됩니다.

이 동작은 Tableau Server 또는 Tableau Cloud에 뷰를 게시할 때 계속 유지됩니다. National Managers 그룹이나 Sample Superstore 데이터 원본의 People 시트에 나열되어 있지 않은 사용자인 경우 빈 비주얼리제이션만 표시됩니다.

## 참고 항목

[Tableau의 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions.htm)

[Tableau 함수(범주별)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_categories.htm)

[Tableau 함수(사전순)](https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_alphabetical.htm)
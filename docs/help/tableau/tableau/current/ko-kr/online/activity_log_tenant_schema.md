---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33d69abb7b61a69d333274e30d055d1fe5f978321d24e8796f74d0f17dea019f
title: 작업 로그의 tenant 이벤트 유형 참조
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/ko-kr/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3bf1acea6a4f590919ebfe3738e47e3bcb3fd0fadd112ef9c2d94ce2c1f2ec3
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 작업 로그의 tenant 이벤트 유형 참조

이 항목에서는 작업 로그의 tenant 이벤트 유형 및 특성이 설명되어 있습니다. site 이벤트에 대한 자세한 내용은 [작업 로그의 site 이벤트 유형 참조](https://help.tableau.com/current/online/ko-kr/activity_log_schema.htm)를 참조하십시오.

## 이벤트 유형 세부 정보

다음 콘텐츠에서는 작업 로그의 tenant 이벤트 유형 및 특성에 대해 설명합니다. 오른쪽에 있는 사전순으로 정렬된 이벤트 유형 목록을 사용하거나 **Ctrl/cmd-f** 키를 눌러 원하는 키워드로 바로 이동합니다.

**참고:** 이벤트의 타임스탬프는 ISO 8601 UTC를 기준으로 기록됩니다.

## 공통 특성

표에는 모든 작업 로그의 tenant 이벤트에 기록되는 공통 특성이 수록되어 있습니다. 이벤트별 특성의 경우 이 항목의 개별 이벤트 표를 검토하십시오.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>eventId</td><td>문자열</td><td>이벤트의 고유 식별자</td></tr><tr><td>eventOutcome</td><td>문자열</td><td>작업의 최종 결과를 나타냅니다. 가능한 값은 다음과 같습니다.<ul><li><b>success:</b> 시도된 작업이 성공적으로 완료되었습니다.</li><li><b>unauthorized:</b> 작업을 시작한 사용자에게 작업을 수행할 권한이 없습니다.</li><li><b>client_error:</b> 클라이언트/호출자에서 기인한 원인으로 인해 작업이 실패했습니다. 예를 들어 잘못된 API 요청 매개 변수, 클라이언트 연결 시간 초과, 정체 등의 원인이 있을 수 있습니다.</li><li><b>internal_error:</b> 예기치 않은 내부 오류로 인해 작업이 실패했습니다.</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>문자열</td><td>이벤트 결과에 대한 추가 세부 정보를 제공합니다.</td></tr><tr><td>eventProcessedTime</td><td>문자열</td><td>작업 로그에서 이벤트를 사용할 수 있게 된 시점의 타임스탬프. 이벤트가 발생한 시점의 타임스탬프를 보려면 <code>eventTime</code> 특성을 사용합니다.</td></tr><tr><td>eventTime</td><td>문자열</td><td>이벤트가 발생한 시기의 타임스탬프</td></tr><tr><td>eventType</td><td>문자열</td><td>이벤트의 유형</td></tr><tr><td>eventVersion</td><td>문자열</td><td>이벤트의 스키마 버전</td></tr><tr><td>initiatingSessionId</td><td>문자열</td><td>작업을 시작한 사용자 세션의 ID</td></tr><tr><td>initiatingUrl</td><td>문자열</td><td>호출된 REST API 끝점의 URL과 같이 작업을 시작한 요청과 관련된 URL입니다.</td></tr><tr><td>initiatingUserAgent</td><td>문자열</td><td>작업을 시작한 요청과 관련된 User-Agent HTTP 헤더</td></tr><tr><td>initiatingUserDisplayName</td><td>문자열</td><td>작업을 시작한 사용자의 표시 이름</td></tr><tr><td>initiatingUserEmail</td><td>문자열</td><td>작업을 시작한 사용자의 이메일 주소</td></tr><tr><td>initiatingUserId</td><td>문자열</td><td>작업을 시작한 사용자의 ID</td></tr><tr><td>initiatingUserIpAddress</td><td>문자열</td><td>작업을 시작한 요청의 원격 클라이언트 IP 주소입니다. 유효한 IPv4 또는 IPv6 주소 중 하나입니다.</td></tr><tr><td>initiatingUserRole</td><td>문자열</td><td>작업을 시작한 사용자에게 허용된 역할 또는 권한 수준</td></tr><tr><td>podUri</td><td>문자열</td><td>작업이 발생한 포드의 URI(Uniform Resource Identifier)</td></tr><tr><td>siteId</td><td>문자열</td><td>작업이 발생한 사이트의 ID</td></tr><tr><td>siteName</td><td>문자열</td><td>작업이 발생한 사이트의 이름</td></tr><tr><td>siteUri</td><td>문자열</td><td>작업이 발생한 사이트의 URI(Uniform Resource Identifier)</td></tr><tr><td>tenantId</td><td>문자열</td><td>작업이 발생한 테넌트의 ID</td></tr><tr><td>tenantName</td><td>문자열</td><td>작업이 발생한 테넌트의 이름</td></tr><tr><td>tenantUri</td><td>문자열</td><td>작업이 발생한 테넌트의 URI(Uniform Resource Identifier)</td></tr><tr><td>traceUuid</td><td>문자열</td><td>자동 생성된 UUID이며 배치의 모든 이벤트(예: 단일 사용자 동작에 의한 여러 차례의 사용 권한 변경)에서 동일합니다.</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

`batch_revoke_personal_access_token` 이벤트는 테넌트가 일시 중단 또는 삭제될 때 또는 사용자가 제거될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>patUserId</td><td>문자열</td><td>PAT가 해지된 사용자의 ID입니다. 전체 테넌트에 대한 PAT가 해지된 경우는 제외합니다.</td></tr></tbody></table>

## batch\_revoke\_session

`batch_revoke_sessions` 이벤트는 테넌트 또는 사용자와 연관된 모든 세션이 해지될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>sessionUserId</td><td>문자열</td><td>세션이 해지된 사용자의 ID입니다. 전체 테넌트에 대한 세션이 해지된 경우는 제외합니다.</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

`create_or_update_oidc_config` 이벤트는 OIDC 구성이 변경될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>isSecretUpdated</td><td>부울</td><td>암호가 업데이트되었는지 여부를 나타냅니다. 실제 암호 값은 기록되지 않습니다. 이 특성은 관리자가 시스템 기능에 영향을 주거나 예약된 암호 순환이 제대로 수행되는지 확인하는 등 조직의 변경 사항을 추적하는 데 도움이 됩니다.</td></tr><tr><td>newSettingsValue</td><td>문자열</td><td>새로운 OIDC 구성 설정</td></tr><tr><td>oldSettingsValue</td><td>문자열</td><td>이전 OIDC 구성 설정</td></tr><tr><td>resourceId</td><td>문자열</td><td>OIDC 구성의 리소스 ID</td></tr></tbody></table>

## create\_or\_update\_saml\_config

`create_or_update_saml_config` 이벤트는 SAML 구성이 변경될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>newSettingsValue</td><td>문자열</td><td>새로운 SAML 구성 설정</td></tr><tr><td>oldSettingsValue</td><td>문자열</td><td>이전 SAML 구성 설정</td></tr><tr><td>resourceId</td><td>문자열</td><td>SAML 구성의 리소스 ID</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

`create_or_update_uat_configuration` 이벤트는 UAT(통합 액세스 토큰) JWT(JSON Web Token) 구성이 변경될 때 발생합니다. 이 이벤트는 보안 규정 준수 및 문제 해결을 위한 변경 내용을 추적하는 데 사용됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>configId</td><td>문자열</td><td>UAT JWT 구성의 고유 식별자(UUID)</td></tr><tr><td>isSecretUpdated</td><td>부울</td><td>암호가 업데이트되었는지 여부를 나타냅니다. 실제 암호 값은 기록되지 않습니다. 이 특성은 관리자가 공개 키 또는 jwks_uri 값에 대한 변경 내용을 추적하는 데 도움이 됩니다.</td></tr><tr><td>issuer</td><td>문자열</td><td>JWT 발급자 클레임 값입니다. 구성 변경의 영향을 받는 IdP를 식별하는 데 사용됩니다.</td></tr><tr><td>newSettingsValue</td><td>문자열</td><td>새로운 UAT JWT 구성 설정입니다. 값은 JSON으로 직렬화되며 publicKey, publicKeyActive 등의 민감한 키는 제외됩니다.</td></tr><tr><td>oldSettingsValue</td><td>문자열</td><td>이전의 UAT JWT 구성 설정입니다. 값은 JSON으로 직렬화되며 publicKey, publicKeyActive 등의 민감한 키는 제외됩니다.</td></tr></tbody></table>

## create\_personal\_access\_token

`create_personal_access_token` 이벤트는 PAT(개인용 액세스 토큰)가 생성될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>expiresAt</td><td>문자열</td><td>PAT가 만료되는 시점의 타임스탬프입니다. 만들기 시도가 실패한 경우는 제외합니다.</td></tr><tr><td>tokenId</td><td>문자열</td><td>만든 PAT의 ID입니다. 만들기 시도가 실패한 경우는 제외합니다.</td></tr><tr><td>tokenName</td><td>문자열</td><td>PAT의 이름</td></tr></tbody></table>

## create\_private\_connection

`create_private_connection` 이벤트는 비공개 연결이 생성될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>description</td><td>문자열</td><td>비공개 연결에 대한 설명</td></tr><tr><td>endpointServiceName</td><td>문자열</td><td>비공개 연결의 AWS 끝점 서비스 이름</td></tr><tr><td>name</td><td>문자열</td><td>비공개 연결의 이름</td></tr><tr><td>privateConnectionId</td><td>문자열</td><td>만든 비공개 연결의 ID</td></tr><tr><td>region</td><td>문자열</td><td>비공개 연결을 만드는 AWS 지역</td></tr></tbody></table>

## create\_site

`create_site` 이벤트는 테넌트에서 사이트를 만들 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## create\_tenant

`create_tenant` 이벤트는 테넌트를 만들 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## create\_user

`create_user` 이벤트는 테넌트에서 새 사용자를 만들 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>email</td><td>문자열</td><td>테넌트에 추가된 사용자의 이메일</td></tr><tr><td>language</td><td>문자열</td><td>테넌트에 추가된 사용자의 언어 코드</td></tr><tr><td>locale</td><td>문자열</td><td>테넌트에 추가된 사용자의 로캘 코드</td></tr><tr><td>userId</td><td>문자열</td><td>테넌트에 추가된 사용자의 고유 식별자</td></tr><tr><td>userName</td><td>문자열</td><td>테넌트에 추가된 사용자의 사용자 이름</td></tr></tbody></table>

## create\_uat\_revocation

`create_uat_revocation` 이벤트는 JWT(JSON Web Token)가 차단 목록에 추가될 때 발생합니다. 이 이벤트는 보안 규정 준수 및 액세스 제어에 대한 변경 내용을 추적하는 데 사용됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>revokedJwtRecords</td><td>문자열</td><td>차단 목록에 추가된 JWT 레코드의 JSON 배열입니다. 각 레코드에는 'jti'(JWT ID) 및 'exp'(Unix epoch 초 단위의 만료 타임스탬프)가 포함됩니다.</td></tr></tbody></table>

## delete\_oidc\_config

`delete_oidc_config` 이벤트는 OIDC 구성이 삭제될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>idpConfigurationId</td><td>문자열</td><td>IdP 구성의 ID</td></tr><tr><td>idpConfigurationName</td><td>문자열</td><td>IdP 구성의 이름</td></tr><tr><td>resourceId</td><td>문자열</td><td>OIDC 구성의 리소스 ID</td></tr></tbody></table>

## delete\_private\_connection

`delete_private_connection` 이벤트는 테넌트에서 비공개 연결이 삭제될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>privateConnectionId</td><td>문자열</td><td>삭제된 비공개 연결의 ID</td></tr></tbody></table>

## delete\_saml\_config

`delete_saml_config` 이벤트는 SAML 구성이 삭제될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>idpConfigurationId</td><td>문자열</td><td>IdP 구성의 ID</td></tr><tr><td>idpConfigurationName</td><td>문자열</td><td>IdP 구성의 이름</td></tr><tr><td>resourceId</td><td>문자열</td><td>SAML 구성의 리소스 ID</td></tr></tbody></table>

## delete\_site

`delete_site` 이벤트는 사이트가 테넌트에서 삭제될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## delete\_tenant

`delete_tenant` 이벤트는 테넌트가 삭제될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## delete\_user

`delete_user` 이벤트는 사용자가 테넌트에서 삭제될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>email</td><td>문자열</td><td>제거된 사용자의 이메일</td></tr><tr><td>userId</td><td>문자열</td><td>제거된 사용자의 ID</td></tr><tr><td>userName</td><td>문자열</td><td>제거된 사용자의 사용자 이름</td></tr></tbody></table>

## delete\_uat\_configuration

`delete_uat_configuration` 이벤트는 IdP(ID 공급자)에 대한 JWT(JSON Web Token) 구성이 제거될 때 발생합니다. 이 이벤트는 보안 규정 준수 및 액세스 모니터링에 대한 변경 내용을 추적하는 데 사용됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>configId</td><td>문자열</td><td>삭제된 UAT JWT 구성의 고유 식별자(UUID)</td></tr><tr><td>issuer</td><td>문자열</td><td>삭제된 구성의 JWT 발급자 클레임 값입니다. 영향을 받는 IdP를 식별하는 데 사용됩니다.</td></tr></tbody></table>

## delete\_uat\_revocation

`delete_uat_revocation` 이벤트는 JWT(JSON Web Token)가 차단 목록에서 삭제될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>jti</td><td>문자열</td><td>차단 목록에서 삭제된 JWT ID</td></tr></tbody></table>

## get\_sites

`get_sites` 이벤트는 테넌트에 속한 사이트 목록이 요청될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## get\_users

`get_user` 이벤트는 테넌트 또는 사이트 내의 사용자 목록이 요청될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## jwt\_login

`jwt_login` 이벤트는 JWT(JSON Web Token)를 사용하여 TCM(Tableau Cloud Manager)에 로그인할 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>jti</td><td>문자열</td><td>JWT ID 클레임입니다. TCM에 로그인할 때 토큰을 추적하는 데 사용됩니다.</td></tr><tr><td>jwtType</td><td>문자열</td><td>로그인 요청에 사용된 JWT 유형</td></tr><tr><td>newSessionId</td><td>문자열</td><td>로그인 요청으로 만든 세션의 ID입니다. 실패한 로그인 시도에는 이 특성이 포함되지 않습니다.</td></tr></tbody></table>

## list\_personal\_access\_tokens

`list_personal_access_tokens` 이벤트는 TCM(Tableau Cloud Manager)의 모든 유효한 PAT(개인용 액세스 토큰)가 요청될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## merge\_tenant

`merge_tenant` 이벤트는 Tableau Cloud Manager 테넌트가 다른 테넌트에 병합될 때 발생합니다. 이러한 통합을 통해 Cloud 관리자는 모든 사이트를 하나의 테넌트에서 관리하고 통합 거버넌스의 이점을 누릴 수 있습니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>sourceTenantId</td><td>문자열</td><td>병합 작업의 원본 테넌트 ID</td></tr><tr><td>sourceTenantName</td><td>문자열</td><td>병합 작업의 원본 테넌트 이름</td></tr><tr><td>sourceTenantUri</td><td>문자열</td><td>병합 작업의 원본 테넌트 URI(Uniform Resource Identifier)</td></tr></tbody></table>

## migrate\_site

`migrate_site` 이벤트는 사이트가 테넌트로 마이그레이션될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## personal\_access\_token\_login

`personal_access_token_login` 이벤트는 PAT(개인용 액세스 토큰)를 사용하여 Tableau Cloud Manager에 로그인할 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>newSessionId</td><td>문자열</td><td>이 로그인 요청으로 만든 세션의 ID입니다. 로그인에 실패한 경우는 제외합니다.</td></tr><tr><td>tokenId</td><td>문자열</td><td>로그인에 사용된 PAT의 ID</td></tr><tr><td>tokenName</td><td>문자열</td><td>PAT의 이름</td></tr></tbody></table>

## reactivate\_site

`reactivate_site` 이벤트는 테넌트의 사이트가 다시 활성화될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## revoke\_personal\_access\_token

`revoke_personal_access_token` 이벤트는 Tableau Cloud Manager에서 PAT(개인용 액세스 토큰)가 해지될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>tokenId</td><td>문자열</td><td>해지된 PAT의 ID</td></tr><tr><td>tokenName</td><td>문자열</td><td>PAT의 이름</td></tr></tbody></table>

## revoke\_session

`revoke_session` 이벤트는 사용자가 명시적으로 로그아웃하거나 세션이 만료되는 등 세션이 해지되어 사용자가 로그아웃될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td colspan="3">이 이벤트는 공통 특성만 사용합니다. 자세한 내용은 이 항목의 <a href="#common-attributes">공통 특성</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## site\_capacity\_change

`site_capacity_change` 이벤트는 특정 사이트의 용량 할당이 변경될 때 발생합니다. 각 이벤트는 단일 용량 유형에 적용됩니다. 여러 용량을 변경하면 각 용량에 대해 별도의 이벤트가 생성됩니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>capacityName</td><td>문자열</td><td>변경된 용량 유형의 정규 이름</td></tr><tr><td>newCapacityAmount</td><td>정수</td><td>사이트에 할당된 새 용량 크기</td></tr><tr><td>oldCapacityAmount</td><td>정수</td><td>사이트에 할당된 이전 용량 크기</td></tr></tbody></table>

## site\_capacity\_default\_change

`site_capacity_default_change` 이벤트는 테넌트 수준에서 기본 사이트 용량 할당이 변경될 때 발생합니다. 기본값은 테넌트에 추가된 새 사이트에 적용되고 기존 사이트를 변경하지 않습니다. 변경하면 특정 사이트를 수정하는 대신 테넌트 기본값이 설정되므로 `siteId`, `siteName` 및 `siteUri` 특성이 null입니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>capacityName</td><td>문자열</td><td>변경된 용량 유형의 정규 이름</td></tr><tr><td>newCapacityAmount</td><td>정수</td><td>새로운 기본 용량 크기</td></tr><tr><td>oldCapacityAmount</td><td>정수</td><td>이전 기본 용량 크기</td></tr></tbody></table>

## site\_limits\_change

`site_limits_change` 이벤트는 사이트 역할(Creator, Explorer 또는 Viewer)에 대한 사이트 수준 라이선스 용량 제한이 변경될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>newCreatorCapacity</td><td>정수</td><td>Creator 사이트 역할 제한에 대한 새로운 값입니다. 새로운 제한이 기본 Cloud 제한인 경우는 제외됩니다.</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>부울</td><td>새로운 Creator 제한이 기본 Cloud 제한으로 설정되었습니다.</td></tr><tr><td>newExplorerCapacity</td><td>정수</td><td>Explorer 사이트 역할 제한에 대한 새로운 값입니다. 새로운 제한이 기본 Cloud 제한인 경우는 제외됩니다.</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>부울</td><td>새로운 Explorer 제한이 기본 Cloud 제한으로 설정됩니다.</td></tr><tr><td>newViewerCapacity</td><td>정수</td><td>Viewer(뷰어) 사이트 역할 제한에 대한 새로운 값입니다. 새로운 제한이 기본 Cloud 제한인 경우는 제외됩니다.</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>부울</td><td>새로운 Viewer(뷰어) 제한이 기본 Cloud 제한으로 설정됩니다.</td></tr><tr><td>oldCreatorCapacity</td><td>정수</td><td>Creator 사이트 역할 제한에 대한 이전 값입니다. 이전 제한이 기본 Cloud 제한이었던 경우는 제외합니다.</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>부울</td><td>이전 Creator 제한이 기본 Cloud 제한으로 설정되었습니다.</td></tr><tr><td>oldExplorerCapacity</td><td>정수</td><td>Explorer 사이트 역할 제한에 대한 이전 값입니다. 이전 제한이 기본 Cloud 제한이었던 경우는 제외합니다.</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>부울</td><td>이전 Explorer 제한이 기본 Cloud 제한으로 설정되었습니다.</td></tr><tr><td>oldViewerCapacity</td><td>정수</td><td>Viewer(뷰어) 사이트 역할 제한에 대한 이전 값입니다. 이전 제한이 기본 Cloud 제한이었던 경우는 제외합니다.</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>부울</td><td>이전 Viewer(뷰어) 제한이 기본 Cloud 제한으로 설정되었습니다.</td></tr></tbody></table>

## suspend\_site

`suspend_site` 이벤트는 테넌트의 사이트가 일시 중단될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>suspensionSource</td><td>문자열</td><td>사이트 일시 중단의 원인</td></tr></tbody></table>

## tcm\_activity\_log\_access

`tcm_activity_log_access` 이벤트는 TCM(Tableau Cloud Manager) 작업 로그 데이터에 액세스할 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>eventProcessedTimeEnd</td><td>문자열</td><td>액세스한 데이터의 종료 시간(이벤트가 처리된 타임스탬프 기준)입니다. 포함되지 않은 경우, 사용 가능한 모든 데이터에 액세스한 것으로 가정합니다.</td></tr><tr><td>eventProcessedTimeStart</td><td>문자열</td><td>액세스한 데이터의 시작 시간(이벤트가 처리된 타임스탬프 기준)입니다. 포함되지 않은 경우, 사용 가능한 모든 데이터에 액세스한 것으로 가정합니다.</td></tr><tr><td>eventTypeAccessed</td><td>문자열</td><td>액세스한 이벤트의 유형입니다. 포함되지 않은 경우, 사용 가능한 모든 데이터에 액세스한 것으로 가정합니다.</td></tr></tbody></table>

## track\_private\_connection\_usage

`track_private_connection_usage` 이벤트는 테넌트의 비공개 연결 사용 현황을 모니터링하여 매시간 데이터를 기록합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>endpointId</td><td>문자열</td><td>비공개 연결의 VPC(가상 사설 클라우드) 끝점 ID</td></tr><tr><td>endpointServiceName</td><td>문자열</td><td>비공개 연결의 AWS 끝점 서비스 이름</td></tr><tr><td>endpointServiceRegion</td><td>문자열</td><td>비공개 연결의 AWS 끝점 서비스 지역</td></tr><tr><td>usageQuantity</td><td>긴 정수</td><td>비공개 연결을 통해 전송된 데이터의 양(바이트)입니다. 이 값은 로그 입력 이전 시간의 사용량을 반영합니다.</td></tr></tbody></table>

## update\_personal\_access\_token

`update_personal_access_token` 이벤트는 PAT(개인용 액세스 토큰)가 업데이트될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>expiresAt</td><td>문자열</td><td>PAT가 만료되는 시점의 타임스탬프</td></tr><tr><td>tokenId</td><td>문자열</td><td>만든 PAT의 ID입니다. 만들기 시도가 실패한 경우는 제외합니다.</td></tr><tr><td>tokenName</td><td>문자열</td><td>PAT의 이름</td></tr></tbody></table>

## update\_private\_connection

`update_private_connection` 이벤트는 비공개 연결이 업데이트될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>newDescription</td><td>문자열</td><td>비공개 연결에 대한 새로운 설명</td></tr><tr><td>newSiteIds</td><td>문자열</td><td>새로운 비공개 연결 사이트 ID 목록(쉼표로 구분된 목록)입니다.</td></tr><tr><td>oldDescription</td><td>문자열</td><td>비공개 연결에 대한 이전 설명</td></tr><tr><td>oldSiteIds</td><td>문자열</td><td>이전 비공개 연결 사이트 ID 목록(쉼표로 구분된 목록)입니다.</td></tr><tr><td>privateConnectionId</td><td>문자열</td><td>업데이트된 비공개 연결의 ID</td></tr></tbody></table>

## update\_session

`update_session` 이벤트는 세션 만료 시간이 업데이트될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>expiresAt</td><td>문자열</td><td>세션의 새로운 만료 시간</td></tr></tbody></table>

## update\_tenant

`update_tenant` 이벤트는 테넌트 이름 또는 상태가 업데이트될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>newStatus</td><td>문자열</td><td>업데이트 후 테넌트 상태</td></tr><tr><td>newTenantName</td><td>문자열</td><td>업데이트 후 테넌트 이름</td></tr><tr><td>newTenantOrg62Id</td><td>문자열</td><td>업데이트 후 테넌트 Org62 ID</td></tr><tr><td>newTenantUri</td><td>문자열</td><td>업데이트 후 테넌트 URI(Uniform Resource Identifier)</td></tr><tr><td>oldStatus</td><td>문자열</td><td>업데이트 전 테넌트 상태</td></tr><tr><td>oldTenantOrg62Id</td><td>문자열</td><td>업데이트 전 테넌트 Org62 ID</td></tr></tbody></table>

## update\_user

`update_user` 이벤트는 테넌트의 기존 사용자가 업데이트될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>newEmail</td><td>문자열</td><td>사용자의 새로운 이메일</td></tr><tr><td>newLanguage</td><td>문자열</td><td>사용자의 새로운 언어 코드</td></tr><tr><td>newLocale</td><td>문자열</td><td>사용자의 새로운 로캘 코드</td></tr><tr><td>oldEmail</td><td>문자열</td><td>사용자의 이전 이메일</td></tr><tr><td>oldLanguage</td><td>문자열</td><td>사용자의 이전 언어 코드</td></tr><tr><td>oldLocale</td><td>문자열</td><td>사용자의 이전 로캘 코드</td></tr><tr><td>userId</td><td>문자열</td><td>추가된 사용자의 고유 ID</td></tr><tr><td>userName</td><td>문자열</td><td>테넌트에 추가된 사용자의 사용자 이름</td></tr></tbody></table>

## update\_user\_site\_role

`update_user_site_role` 이벤트는 사이트 역할이 추가, 변경 또는 제거되는 방식으로 사용자의 사이트 액세스가 업데이트될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>email</td><td>문자열</td><td>테넌트에 추가된 사용자의 이메일</td></tr><tr><td>newIdp</td><td>문자열</td><td>사이트 사용자에게 할당된 새로운 인증 방법이거나, 사용자가 사이트에서 제거되는 경우에는 null이 반환됩니다.</td></tr><tr><td>newRole</td><td>문자열</td><td>사이트에서 사용자의 새로운 역할이거나, 사용자가 사이트에서 제거되는 경우 null이 반환됩니다.</td></tr><tr><td>oldIdp</td><td>문자열</td><td>사이트 사용자에게 할당된 이전 인증 방법이거나, 사용자가 이전에 사이트에서 역할을 할당받은 적이 없는 경우 null이 반환됩니다.</td></tr><tr><td>oldRole</td><td>문자열</td><td>사이트에서 사용자의 이전 역할이거나, 사용자가 이전에 사이트에서 역할을 할당받은 적이 없는 경우 null이 반환됩니다.</td></tr><tr><td>userId</td><td>문자열</td><td>사용자의 고유 식별자</td></tr><tr><td>userName</td><td>문자열</td><td>사이트에 추가된 사용자의 사용자 이름</td></tr></tbody></table>

## update\_user\_tenant\_role

`update_user_tenant_role` 이벤트는 Clould 관리자 역할이 추가, 변경 또는 제거되는 방식으로 테넌트에 대한 사용자 액세스가 업데이트될 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>email</td><td>문자열</td><td>테넌트에 추가된 사용자의 이메일</td></tr><tr><td>newIdp</td><td>문자열</td><td>테넌트 사용자에게 할당된 새로운 인증 방법이거나, 사용자가 테넌트에서 제거되는 경우에는 null이 반환됩니다.</td></tr><tr><td>newRole</td><td>문자열</td><td>테넌트에서 사용자의 새로운 역할이거나, 사용자가 테넌트에서 제거되는 경우 null이 반환됩니다.</td></tr><tr><td>oldIdp</td><td>문자열</td><td>테넌트 사용자에게 할당된 이전 인증 방법이거나, 사용자가 이전에 테넌트에서 역할을 할당받은 적이 없는 경우 null이 반환됩니다.</td></tr><tr><td>oldRole</td><td>문자열</td><td>테넌트에서 사용자의 이전 역할이거나, 테넌트가 이전에 사이트에서 역할을 할당받은 적이 없는 경우 null이 반환됩니다.</td></tr><tr><td>userId</td><td>문자열</td><td>사용자의 고유 식별자</td></tr><tr><td>userName</td><td>문자열</td><td>테넌트에 추가된 사용자의 사용자 이름</td></tr></tbody></table>

## user\_login\_create\_session

`user_login_create_session` 이벤트는 사용자가 로그인 페이지나 기타 대화형 로그인을 통해 TCM(Tableau Cloud Manager)에 로그인할 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>expiresAt</td><td>문자열</td><td>세션이 만료되는 시점의 타임스탬프입니다. 만들기 시도가 실패한 경우는 제외합니다.</td></tr><tr><td>idpId</td><td>문자열</td><td>사용자가 인증되는 방법을 나타내는 IdP의 ID입니다.</td></tr><tr><td>idpName</td><td>문자열</td><td>사용자가 인증되는 방법을 나타내는 IdP의 이름입니다.</td></tr><tr><td>newSessionId</td><td>문자열</td><td>세션 키의 새로운 ID입니다. 만들기 시도가 실패한 경우는 제외합니다.</td></tr></tbody></table>

## validate\_uat\_jwt

`validate_uat_jwt` 이벤트는 JWT(JSON Web Token)의 유효성을 검사할 때 발생합니다.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>특성 이름</th><th>유형</th><th>설명</th></tr><tr><td>configId</td><td>문자열</td><td>유효성 검사에 사용되는 JWT 구성 ID</td></tr><tr><td>jti</td><td>문자열</td><td>JWT ID 클레임입니다. 로그인 시 토큰을 추적하는 데 사용됩니다.</td></tr><tr><td>jwtIssuer</td><td>문자열</td><td>JWT 발급자(iss)의 클레임</td></tr><tr><td>resourceId</td><td>문자열</td><td>유효성 검사 끝점에 전달된 리소스의 ID입니다. tenantId 또는 siteId 중 하나입니다.</td></tr><tr><td>scope</td><td>문자열</td><td>권한 부여에 사용되는 JWT 범위 클레임</td></tr><tr><td>tokenExpirationTime</td><td>문자열</td><td>JWT 만료 시간(exp)의 클레임 값</td></tr><tr><td>username</td><td>문자열</td><td>JWT에 포함된 사용자 이름</td></tr></tbody></table>
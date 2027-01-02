---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d4c38795b32659fe4a0f1511d7797358f2e1bbbfbb5d475da80c851c30142d9
title: OpenID Connect
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/openid_auth.md
canonical_url: https://help.tableau.com/current/online/ko-kr/openid_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57279c702e2be18689dcb636a43c3948e0a2916c33b334b9c2c2cf27b00ec7b5
description: Understand how Tableau Cloud supports OpenID Connect (OIDC) for single sign-on (SSO).
---
[주요 콘텐츠로 건너뛰기](#main-content)

# OpenID Connect

SSO(Single Sign-on)에 대해 OIDC(OpenID Connect)를 지원하도록 Tableau Cloud 또는 TCM(Tableau Cloud Manager)을 구성할 수 있습니다. OIDC는 Google, Salesforce 등의 IdP(ID 공급자)에 로그인할 수 있도록 지원하는 표준 인증 프로토콜입니다. IdP에 로그인하고 나면 자동으로 Tableau Cloud 또는 TCM에 로그인됩니다.

OIDC 구성에는 여러 단계가 필요합니다. 이 섹션의 항목에서는 Tableau Cloud 또는 TCM 및 OIDC 사용에 대한 일반 정보와 IdP 및 Tableau Cloud 또는 TCM 구성 절차를 설명합니다.

**참고:** Tableau Cloud 및 TCM에 대한 OIDC 인증을 사용하려면 별도의 설정 및 앱 통합이 필요합니다.

Tableau REST API를 사용하여 OIDC를 구성하려면 Tableau REST API 도움말에서 [OpenID Connect 인증 방법](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_openid_connect.htm)을 참조하십시오. **참고:** Tableau Cloud에만 적용됩니다.

## 인증 개요

이 섹션에서는 Tableau Cloud 또는 TCM의 OIDC(OpenID Connect) 인증 프로세스에 대해 설명합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/openid_auth_overview_cloud.png)

1\. 사용자가 클라이언트 컴퓨터에서 Tableau Cloud 또는 TCM에 로그인하려고 합니다.

2\. Tableau Cloud가 인증 요청을 IdP 게이트웨이로 리디렉션합니다.

3\. 사용자가 자격 증명을 입력하고 IdP에 성공적으로 인증됩니다. IdP는 리디렉션 URL로 Tableau Cloud 또는 TCM에 다시 응답합니다. 리디렉션 URL에는 사용자에 대한 인증 코드가 포함되어 있습니다.

4\. 클라이언트가 Tableau Cloud 또는 TCM으로 리디렉션되고 인증 코드가 표시됩니다.

5\. Tableau Cloud 또는 TCM이 고유한 클라이언트 자격 증명과 함께 IdP에 클라이언트의 인증 코드를 제공합니다. Tableau Cloud 또는 TCM은 IdP의 클라이언트이기도 합니다. 이 단계는 스푸핑 또는 메시지 가로채기(man-in-the-middle) 공격을 방지하기 위한 것입니다.

6\. IdP가 액세스 토큰 및 ID 토큰을 Tableau Cloud 또는 TCM에 반환합니다.

- JWT(JSON Web Token) 유효성 검사: 기본적으로 Tableau는 IdP JWT에 대한 유효성 검사를 수행합니다. 검색 중에 Tableau는 IdP 구성 검색 문서에서 `jwks_uri`로 지정된 공개 키를 검색합니다. Tableau는 ID 토큰의 만료에 대한 유효성을 검사하고 JWS(JSON 웹 서명), 발급자(IdP) 및 클라이언트 ID를 확인합니다. JWT 프로세스에 대한 자세한 내용은 OIDC 설명서에서 [10\. Signatures and Encryption(서명 및 암호화)](http://openid.net/specs/openid-connect-core-1_0.html#SigEnc)와 IETF 제안 표준 [JSON Web Token](https://tools.ietf.org/html/rfc7519)에서 확인할 수 있습니다. IdP에서 지원하지 않는 경우가 아니라면 JWT 유효성 검사를 사용 설정된 상태로 두는 것이 좋습니다.
- ID 토큰은 사용자의 특성 키 쌍 집합입니다. 이러한 키 쌍을 _클레임_이라고 합니다. 다음은 사용자의 IdP 클레임에 대한 예입니다.
    
    "sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5"
    "email"                   : "alice@example.com",
    "email\_verified"          : true,
    "name"                    : "Alice Adams",
    "given\_name"              : "Alice",
    "family\_name"             : "Adams"

7\. Tableau Cloud 또는 TCM이 IdP 클레임에서 사용자를 식별하고 1단계의 인증 요청을 완료합니다. 이 프로세스에 다른 클레임을 사용하도록 Tableau Cloud를 구성할 수 있습니다. 자세한 내용은 [요구 사항](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm#requirements)을 참조하십시오.

8\. Tableau Cloud 또는 TCM은 사용자에게 권한을 부여합니다.

## Tableau와 OpenID Connect의 작동 원리

OIDC(OpenID Connect)는 서비스 제공업체(여기서 Tableau Cloud 또는 TCM)와 IdP 사이에 교환하는 정보를 위한 다수의 옵션을 지원하는 유연한 프로토콜입니다. 다음 목록에 OIDC의 Tableau Cloud 및 TCM 구현에 대한 세부 정보가 나와 있습니다. 이러한 세부 정보는 Tableau Cloud 또는 TCM에서 전송하고 필요로 하는 정보의 유형과 IdP를 구성하는 방법을 이해하는 데 도움이 될 수 있습니다.

- Tableau Cloud 및 TCM에서는 OpenID Connect 설명서의 [OpenID Connect 최종 사양](http://openid.net/specs/openid-connect-core-1_0.html)에 설명된 대로 OpenID Authorization Code Flow만 지원합니다.
- Tableau Cloud 및 TCM에서는 검색 또는 공급자 URL을 사용하여 IdP 메타데이터를 검색합니다.
- Tableau Cloud 및 TCM에서는 `client_secret_basic`(기본값) 및 `client_secret_post` 클라이언트 인증 그리고 OpenID Connect 사양에 지정된 기타 매개 변수가 지원됩니다. 이들은 Tableau REST API를 사용해서만 구성할 수 있습니다.

## OIDC 클레임의 동적 그룹 멤버십

**참고:** Tableau Cloud에만 적용됩니다.

2024년 6월부터 OIDC 인증이 구성되어 있고 해당 기능의 설정이 사용하도록 설정된 경우 IdP(ID 공급자)가 전송한 JWT(JSON 웹 토큰)에 포함된 사용자 지정 클레임을 통해 그룹 멤버십을 동적으로 제어할 수 있습니다.

구성된 경우 사용자 인증 중에 IdP는 사용자를 어설션할 그룹(`https://tableau.com/groups`)과 그룹 이름(예: "Group1" 및 "Group2")이라는 두 개의 사용자 지정 그룹 멤버십 클레임이 포함된 OIDC 어설션을 전송합니다. Tableau는 어설션의 유효성을 검사한 다음 그룹 및 콘텐츠(사용 권한이 해당 그룹에 따라 달라짐)에 대한 액세스를 허용합니다.

자세한 내용은 [어설션을 사용한 동적 그룹 멤버십](https://help.tableau.com/current/online/ko-kr/to_add_users_groups.htm#assertions)를 참조하십시오.

**JWT 예**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"https://tableau.com/groups": \["Group1", "Group2"\]

## OIDC 클레임의 사용자 특성

**참고:** Tableau Cloud에만 적용됩니다.

2025년 10월(Tableau 2025.3)부터 해당 기능 설정을 구성하고 사용하도록 설정한 경우, 로그인 시 IdP(ID 공급자)가 Tableau Cloud로 전송하는 JWT(JSON 웹 토큰)에 사용자 특성 클레임을 전달할 수 있습니다. 이러한 사용자 특성은 Tableau의 사용자 특성 함수`(USERATTRIBUTE()`, `USERATTRIBUTEINCLUDES()`)와 함께 사용하여 콘텐츠를 동적으로 제어하고 사용자 지정할 수 있습니다. Tableau는 클레임의 유효성을 검사한 다음 콘텐츠에 대한 액세스를 허용할 수 있습니다.

자세한 내용은 [사용자 특성을 사용하여 데이터 액세스 사용자 지정 및 제어](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm#user_attributes)을 참조하십시오.

**JWT 예**

"sub"                     : "7gYhRR3HiRRCaRcgvY50ubrtjGQBMJW4rXbpPFpg2cptHP62m2sqowM7G1LwjN5",
"email"                   : "alice@example.com",
"email\_verified"          : true,
"name"                    : "Alice Adams",
"given\_name"              : "Alice",
"family\_name"             : "Adams",
"region"                 : \["South", "South West"\]

## 이 섹션의 다른 문서
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 620a8ec0631efeeef2ceddc79e8dce28cdf10dda47c3f92d0a67aa5322febc4c
title: OpenID Connect용 IdP(ID 공급자) 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/current/online/ko-kr/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec18ddfe15b831fb6b5576ab93f00c0b598cf8d5469b6057df5cb5270222c8e9
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# OpenID Connect용 IdP(ID 공급자) 구성

이 항목에서는 Tableau Cloud 또는 TCM(Tableau Cloud Manager)에서 OIDC(OpenID Connect)를 사용하도록 IdP(ID 공급자)를 구성하는 방법에 대한 자세한 정보를 제공합니다. 이 단계는 여러 단계로 구성된 프로세스 중 하나입니다. 다음 항목에서는 Tableau에서 OIDC를 구성하고 사용하는 방법에 대한 자세한 정보를 제공합니다.

1. [OpenID Connect](https://help.tableau.com/current/online/ko-kr/openid_auth.htm) 개요
2. OpenID Connect용 IdP(ID 공급자) 구성(현재 위치)
3. [OpenID Connect에 대해 Tableau Cloud 또는 TCM 구성](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm)

OpenID Connect를 Tableau Cloud 및 TCM에 사용할 수 있으려면 먼저 IdP(ID 공급자)의 계정이 있어야 하며 해당 IdP의 프로젝트 또는 응용 프로그램이 있어야 합니다. Tableau Cloud 및 TCM을 구성할 때 다음 정보를 제공할 수 있어야 합니다.

- **클라이언트 ID:** 이는 IdP가 사용자의 응용 프로그램에 할당한 식별자입니다.
- **클라이언트 암호:** 이는 Tableau에서 IdP의 응답 신뢰성을 확인하는 데 사용하는 토큰입니다. 이 값은 암호이므로 안전하게 보관해야 합니다.
- **구성 URL:** 이 URL은 OpenID 공급자 메타데이터가 포함된 공급자 구성 검색 문서의 URL입니다.

**참고:** TCM에 대해 OIDC 인증을 사용하려면 별도의 설정과 Tableau Cloud의 앱 통합이 필요합니다.

#### 리디렉션 URL

일부 IdP에는 Tableau Cloud 사이트 또는 TCM 테넌트에 대한 리디렉션 URL이 필요합니다.

#### 서명 알고리즘

Tableau Cloud는 RS256(SHA-256을 사용하는 RSA)을 지원합니다.
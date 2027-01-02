---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09f968dd54687f7f2af4ac349fb92c690f4d07c4da16490e8b76dcf1a04615a4
title: Impala에 대한 외부 OAuth 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_oauth_impala.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87b1e56daf2eb26630620e87bd68bdb7103e5befb17015e5c16d94f52b22a909
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Impala에 대한 외부 OAuth 구성

Tableau Desktop 및 Tableau Server의 Tableau 2025.3과 Tableau Cloud 2026.1부터 OAuth 2.0/OIDC를 사용하여 외부 ID 공급자의 ID를 Impala에 페더레이션할 수 있습니다.

ID 공급자에 따라 통합을 구성하는 데 여러 단계가 필요할 수 있습니다.다음은 개요 수준의 정보입니다.

## Impala에서 IDP 구성

Impala에서 IdP를 구성하는 방법에 대한 자세한 내용은 Cloudera 설명서에서 [OAuth 인증 구성(영문)](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Impala에서 OAuth를 구성하기 위한 Cloudera 문서 링크")을 참조하십시오.

## IdP 구성

1. IDP에서Tableau Desktop 및 Tableau Server 또는 Tableau Cloud용 OAuth 클라이언트를 만듭니다.Tableau Desktop 클라이언트에서는 [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce)를 사용하도록 설정하고 `http://localhost` 리디렉션을 사용해야 합니다.
2. Tableau OAuth 구성 파일을 만듭니다.이를 수행하는 방법에 대한 자세한 내용은 [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "GitHub의 OAuth 설명서")의 [OAuth 구성 및 사용(영문)](https://tableau.github.io/connector-plugin-sdk/docs/oauth) 및 [여기](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "GitHub의 OAuth 예시")에서 예를 참조하십시오.다른 IDP의 사례도 유용합니다.
    
    1. Tableau OAuth 구성 ID 앞에 '`custom_`'을 붙여야 합니다.
        
        **참고:** OAuth 구성 ID는 최대 36자로 제한합니다.이보다 긴 ID를 사용하면 오류가 발생하지는 않지만 작동하지도 않습니다.
    2. IDP가 동적 localhost 포트를 지원하는 경우 `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`을 사용하지 않도록 설정합니다.IDP가 지원하지 않는 경우 구성 파일과 IDP의 허용 목록에 여러 localhost 콜백 URL을 추가해야 합니다.
3. 데스크톱 호스트의 각 응용 프로그램과 연결된 `OAuthConfigs` 폴더(Tableau Desktop, Tableau Prep Builder, Tableau Bridge)와 사이트 설정 페이지를 통해 OAuth를 사용할 각 Tableau Server 및 Tableau Cloud 사이트에 새 Tableau OAuth 구성 파일을 설치합니다.자세한 내용은 [Tableau Desktop의 사용자 지정 OAuth 구성](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) 및 [사이트 수준 OAuth 클라이언트](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients)를 참조하십시오.

## Impala에 연결

사용자는 OAuth를 사용하여 로그인을 선택하고 이전에 설치한 OAuth 공급자를 선택해야 합니다.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/impala_oauth_connect.png)
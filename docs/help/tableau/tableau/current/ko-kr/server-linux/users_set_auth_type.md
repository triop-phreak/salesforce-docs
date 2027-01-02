---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73686053215913cd4625890abcd683d38c7c6995247f13cb7703c9999dc81d7d
title: SAML용 사용자 인증 유형 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a852469ce5e93137d7b32ff8b6c66215faf78f62b5cb7c771ca7c807a9d728ce
description: Set the authentication method for users on a Tableau Cloud site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SAML용 사용자 인증 유형 설정

사이트별 SAML이 구성된 사이트에서는 관리자가 사용자의 인증 유형을 지정할 수 있습니다. 예를 들어 Tableau Server가 사이트별 SAML 및 서버 전체 SAML로 구성된 경우 관리자는 사이트별 SAML로 인증할 사용자와 서버 전체 SAML로 인증할 사용자를 지정할 수 있습니다.

Tableau Server에 사용자를 추가할 때 뿐만 아니라, 나중에 언제라도 인증 방법을 할당할 수 있습니다.

1. Tableau Server 사이트에 로그인하고 **사용자**를 선택합니다.
2. 사이트사용자 페이지에서 인증 유형을 할당하거나 변경하려는 사용자 옆의 확인란을 선택합니다.
3. 동작 메뉴에서 인증을 선택합니다.
    
    ![인증 옵션이 있는 동작 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/users_set_authentication.png)
4. 인증 대화 상자에서 사이트 SAML 또는 서버 기본값을 선택합니다.

## 참고

- 사이트별 SAML을 사용하여 인증하는 사용자는 한 사이트에만 속할 수 있습니다. 사용자가 여러 사이트에 속해야 하는 경우 사용자 인증 유형을 서버 기본값으로 설정하십시오. 서버 관리자가 사이트별 SAML을 구성한 방식에 따라, 서버 기본값은 로컬 인증이거나 서버 전체 SAML일 수 있습니다.
- 사용자의 인증을 사이트별 SAML로 변경하면 사용자가 다음 번에 로그인할 때 자격 증명을 제공할 수 있도록 ID 공급자의 사이트로 안내됩니다.
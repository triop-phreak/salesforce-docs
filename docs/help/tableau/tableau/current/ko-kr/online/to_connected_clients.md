---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e14ccc81ad226e1531253709107dcf9e34bcba6e22444aadf540af305c31dbd7
title: 연결된 클라이언트에서 직접 사이트 액세스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_connected_clients.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4393042c266c258ffc4ef38bdeb053f230ba76cff7b1d45b5a8f88a86fc23d5
description: Manage direct access to sites from connected Tableau clients.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 연결된 클라이언트에서 사이트 액세스

기본적으로 Tableau Cloud에서는 사용자가 Tableau _클라이언트_에서 직접 사이트에 액세스하도록 허용합니다. 이 액세스는 사용자가 클라이언트에서 처음 로그인할 때 자격 증명을 제공한 후 부여됩니다. 이 경우 클라이언트는 Tableau 응용 프로그램이거나 Tableau Cloud와 정보를 교환할 수 있는 서비스입니다. Tableau 클라이언트의 예로는 Tableau Desktop, Tableau Prep Builder, Tableau Bridge 및 Tableau Mobile이 있습니다.

Tableau Cloud에서 _연결된 클라이언트_를 설정하는 방식은, 사용자가 클라이언트에서 로그인할 때 사용자를 고유하게 식별하는 보안 새로 고침 토큰을 생성하는 것입니다.

### Tableau Bridge에 대한 연결된 클라이언트 요구 사항

기본 _연결된 클라이언트_ 옵션은 Tableau Bridge 클라이언트가 자동으로 실행될 수 있도록 사이트에서 계속 사용되어야 하며, 사용하도록 설정된 경우 Tableau 인증과 함께 다단계 인증을 지원해야 합니다. 연결된 클라이언트가 사이트에서 사용되지 않도록 설정된 경우 Bridge는 Tableau 사용자 이름 및 비밀번호 인증만 지원할 수 있습니다.

**참고:** Tableau 인증에 MFA(다단계 인증)를 사용하는 경우 Bridge 클라이언트에서 Tableau Bridge 버전 2021.1 이상을 실행해야 합니다. Tableau 및 MFA에 대한 자세한 내용은 [다단계 인증 및 Tableau Cloud 정보](https://help.tableau.com/current/online/ko-kr/security_auth.htm#mfa_requirement)를 참조하십시오.

## 새로 고침 토큰 만료 정보

연결된 클라이언트 세션은 새로 고침 토큰으로 관리됩니다. 연결된 클라이언트에서 Tableau Cloud에 성공적으로 로그인하면 새로 고침 토큰이 생성됩니다. 새로 고침 토큰은 14일 내에 사용되지 않으면 만료됩니다. 새로 고침 토큰이 만료된 후에는 연결된 클라이언트에서 Tableau Cloud에 새로 로그인해야 합니다.

새로 고침 토큰이 정기적으로 사용되면 만료 기간은 사이트가 활성화된 시점에 따라 달라집니다. 2023년 6월(Tableau 2023.2) 이후에 활성화된 사이트에서 생성된 새로 고침 토큰은 180일 후에 만료됩니다. 다른 모든 사이트에서 생성된 새로 고침 토큰은 1년 후에 만료됩니다.

새로 고침 토큰이 만료된 후 사용자는 연결된 클라이언트에서 로그인하여 Tableau Cloud에 대한 인증된 연결을 다시 설정해야 합니다.

## 연결된 클라이언트 허용 취소

Tableau Cloud에 방문할 때마다 명시적으로 로그인하도록 사용자에게 요청하려는 경우 사이트 관리자는 이 기능을 해제할 수 있습니다.

사이트에 SAML이 설정되어 있는 경우 IdP의 SAML 디렉터리에서 제거된 사용자가 Tableau Cloud에 액세스할 수 없도록 하려면 연결된 클라이언트 허용을 취소하는 것이 좋습니다.

1. 사이트 관리자 자격 증명을 사용하여 Tableau Cloud에 로그인합니다.
2. 설정을 선택한 후 인증 탭을 선택합니다.
3. 연결된 클라이언트에서 클라이언트가 이 Tableau Cloud 사이트에 자동으로 연결하도록 허용 확인란을 선택 취소합니다.

연결된 클라이언트의 허용을 취소하려는 경우 다음 사항에 주의하십시오.

- 일부 클라이언트는 정보 저장 확인란을 제공하므로 사용자는 본인의 사용자 이름을 저장하도록 선택할 수 있습니다. 사용자가 항상 암호를 제공해야 합니다.
- SAML 인증 기반의 SSO(Single Sign-On)로 구성된 사이트의 경우 사용자는 처음에 로그인한 후 사이트에 직접 액세스할 수 있습니다. 로그아웃 링크를 선택하여 명시적으로 로그아웃하지 않는 한 사이트에 계속 액세스할 수 있습니다.

## 사용자의 연결된 클라이언트 제거

사이트 관리자는 특정 사용자에게 연결된 클라이언트(새로 고침 토큰)를 제거할 수 있습니다. 예를 들어 사용자가 더 이상 사이트의 멤버가 아니거나 사용자에게 사용자 계정의 최대 클라이언트 수가 초과된다는 메시지가 표시되는 경우 이 작업을 수행할 수 있습니다.

1. 사용자를 선택하고 사이트 사용자 페이지에서 사용자의 표시 이름에 대한 링크를 선택합니다.
2. 사용자의 페이지에서 설정 탭을 선택합니다.
3. 연결된 클라이언트 섹션에서 해당하는 클라이언트를 제거합니다.

사용자도 자신의 내 계정 설정 페이지로 이동하여 특정 클라이언트를 제거할 수 있습니다.

## 새로 고침 토큰 사용량 모니터링

Advanced Management가 적용된 Tableau Cloud을 사용하면 작업 로그를 사용하여 새로 고침 토큰 사용량을 모니터링할 수 있습니다. 새로 고침 토큰 사용량을 캡처하는 작업 로그의 이벤트에는 토큰 발급, 토큰 사용 및 토큰 해지가 포함되지만 이에 국한되지 않습니다. 이러한 이벤트에 대한 자세한 내용은 [작업 로그의 site 이벤트 유형 참조](https://help.tableau.com/current/online/ko-kr/activity_log_schema.htm)를 참조하십시오.

## 참고 항목

[Tableau Cloud에 로그인](https://help.tableau.com/current/online/ko-kr/to_signin.htm)

[OAuth 연결](https://help.tableau.com/current/online/ko-kr/protected_auth.htm)
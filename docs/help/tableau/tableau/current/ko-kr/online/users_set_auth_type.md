---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10d00279fefbdc6ac7ea7a2e27f3cb3354dd9362a0e86fc356b890a165482ed3
title: 사용자 인증 유형 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/ko-kr/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 978afe9377be1b04ea032f3e81ed8d6f536aadfa7755cd08e44464086d4001bc
description: Set the authentication method for users on a Tableau Cloud site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 인증 유형 설정

Google, OIDC, Salesforce 또는 SAML 지원 사이트또는 TCM(Tableau Cloud Manager) 테넌트, 사이트 또는 클라우드에서 관리자는 사용자의 인증 방법을 지정할 수 있습니다. 예를 들어 SSO(Single Sign-on) 자격 증명을 사용하여 Tableau Cloud 또는 TCM에 액세스할 수 있는 사용자를 지정할 수 있습니다.

Tableau Cloud에 사용자를 추가할 때 뿐만 아니라, 나중에 언제라도 인증 방법을 할당할 수 있습니다.

**Tableau Cloud의 경우**

1. Tableau Cloud 사이트에 로그인하고 **사용자**를 선택합니다.
2. 사용자 페이지에서 인증 유형을 할당하거나 변경하려는 사용자 옆의 확인란을 선택합니다.
3. 동작 메뉴에서 인증을 선택합니다.
    
    ![인증 옵션이 있는 동작 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/users_set_authentication.png)
4. 인증 대화 상자에서 인증 방법 또는 Tableau 및 MFA를 선택합니다.

**TCM의 경우**

1. TCM에 로그인한 경우 **사용자**를 선택합니다.
2. 사용자 페이지에서 페이지 왼쪽에 있는 필터 아이콘을 선택하고 Cloud 관리자만 표시 확인란을 선택합니다.
3. 인증 유형을 할당하거나 변경하려는 사용자 옆의 확인란을 선택합니다.
4. 동작 메뉴에서 사이트 멤버십을 선택합니다.
5. 사이트 멤버십 대화 상자의 Tableau Cloud Manager에 대한 인증 드롭다운 메뉴에서 인증 방법 또는 Tableau 및 MFA를 선택합니다.

## 참고

- Tableau Cloud에서 사이트에 대한 인증이 변경되면 사용자에게 해당 인증 방법이 할당될 때 사용자 페이지의 인증 열에 경고 기호가 표시됩니다. 2025년 1월(Tableau 2024.3)부터 구성이 삭제된 인증 방법에 사용자를 할당한 경우 해당 사용자의 인증 열에 '정의되지 않음'이 표시됩니다.
    
    **참고:** Tableau REST API를 사용하여 사용자에게 인증 방법을 할당할 때 `authSetting` 특성이 `idpConfigurationId` 특성 대신 사용된 경우에도 '정의되지 않음'이 표시될 수 있습니다. 자세한 내용은 Tableau REST API 도움말의 [사이트에 사용자 추가](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) 및 [사용자 업데이트](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_users_and_groups.htm#update_user) 메서드를 참조하십시오.
- 사용자의 인증을 'Tableau 및 MFA'에서 Google로 변경하면 사용자가 다음번에 로그인할 때 자격 증명을 제공할 수 있도록 ID 공급자의 사이트로 안내됩니다.
- 사용자가 외부 IdP 자격 증명을 사용하여 로그인한 상태일 때 사용자의 인증 유형을 Tableau 및 MFA로 변경한 경우 사용자에게 기존 Tableau 자격 증명이 없다면 Tableau에서 새 Tableau 자격 증명을 만드는 지침이 포함된 이메일을 발송합니다.
- 'Tableau 및 MFA' 인증이 항상 구성되어 있는 전용 사이트 관리자 또는 Cloud 관리자 계정을 사용하는 것이 좋습니다. IdP 관련 문제가 발생하는 경우 전용 Tableau 계정을 사용하면 사이트 또는 테넌트에 항상 액세스할 수 있습니다.
- Tableau 및 MFA 인증 옵션에 대한 자세한 내용 또는 [다단계 인증 및 Tableau Cloud](https://help.tableau.com/current/online/ko-kr/to_security_mfa.htm)를 참조하십시오.
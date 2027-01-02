---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5098536b2236e9f0f221e56a80a3dffa92e8f473c88151638160969034b27d1
title: Google 인증
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/ko-kr/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d73c22f2b721c24585486f757b2615bcc497ac1ec73add95730d8a9f9fbeb786
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Google 인증

조직에서 Google을 사용하는 경우 Tableau Cloud 또는 TCM에서 OpenID Connect를 통한 MFA(다단계 인증)와 함께 SSO(Single Sign-On)에 Google 계정을 사용하도록 설정할 수 있습니다. Tableau는 인증 유형으로 Google 인증을 지원합니다. Google 인증을 사용하도록 설정하면 사용자가 Google 로그인 페이지에서 자격 증명을 입력해야 하고 자격 증명은 Google에 저장 및 관리됩니다.

## 인증 유형 구성

조직에서 이미 Google을 사용하고 있는 경우 Tableau Cloud 또는 TCM에서 인증 유형을 Google로 설정합니다.

**Tableau Cloud의 경우**

1. 사이트 관리자로 Tableau Cloud에 로그인합니다.
2. 설정 > 인증을 선택하고 새 구성 단추를 클릭한 다음 인증 드롭다운에서 Google을 선택합니다.
    
    **참고:** 사용 가능한 옵션 목록에 Google이 없으면 사이트에서 Google 인증이 이미 사용되도록 설정되어 있는 것입니다.
3. 구성의 이름을 입력하고 변경 내용 저장을 클릭합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/to_site_auth_google.png)
    
    **참고:** 2025년 1월(Tableau 2024.3) 이전에 만든 구성은 이름을 바꿀 수 없습니다.
4. 새 사용자를 추가하거나 이전 사용자를 업데이트하여 Google을 구성된 인증 유형으로 사용합니다.
    
    - 사용자를 추가하려면 [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm)를 참조하십시오.
    - 사용자 인증 방법을 업데이트하려면 [사용자 인증 유형 설정](https://help.tableau.com/current/online/ko-kr/users_set_auth_type.htm)을 참조하십시오.

**TCM의 경우**

1. Cloud 관리자로 TCM에 로그인합니다.
2. 설정 > 인증을 선택하고, 추가 인증 방법 사용 확인란을 선택합니다.
3. 인증 드롭다운 메뉴에서 Google을 선택합니다.
4. 새 사용자를 추가하거나 이전 사용자를 업데이트하여 Google을 구성된 인증 유형으로 사용합니다.
    
    - 사용자를 추가하려면 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm)를 참조하십시오.
    - 사용자 인증 방법을 업데이트하려면 [사용자 인증 유형 설정](https://help.tableau.com/current/online/ko-kr/users_set_auth_type.htm)을 참조하십시오.
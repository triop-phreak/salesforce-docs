---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b62c5b9f56918975c2cab4ad7bb4acdc13f643424b482dbe25202b0614d148e7
title: Microsoft Entra ID로 SCIM 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/scim_config_azure_ad.md
canonical_url: https://help.tableau.com/current/online/ko-kr/scim_config_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5c163aada9d577a6d7b36bd956d8a30d2b383f21dd8c97d38e40c480bda21cc
description: Configure SCIM user and group provisioning with Microsoft Entra ID.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft Entra ID로 SCIM 구성

Microsoft Entra ID(일명: Azure Active Directory(AD))를 통해 사용자 관리를 구성하고, 그룹을 프로비저닝하고, Tableau Cloud 사이트 역할을 할당할 수 있습니다.

다음 단계를 완료하는 동안 Entra ID 설명서를 참조하는 것이 도움이 될 수 있습니다. [자동 사용자 프로비저닝을 위한 Tableau Cloud 구성](https://docs.microsoft.com/ko-kr/azure/active-directory/saas-apps/tableau-online-provisioning-tutorial) 자습서를 참조하십시오.

**참고:**

- 응용 프로그램에 대한 프로비저닝을 이미 사용하도록 설정했고 Tableau SCIM 2.0 끝점을 사용하도록 업데이트하려는 경우 Microsoft 문서 [Tableau Cloud 애플리케이션 업데이트](https://docs.microsoft.com/ko-kr/azure/active-directory/saas-apps/tableau-online-provisioning-tutorial#update-a-tableau-cloud-application-to-use-the-tableau-cloud-scim-20-endpoint)를 참조하십시오. Tableau Cloud 응용 프로그램의 새 인스턴스에 대한 프로비저닝을 설정하는 경우 아래의 단계를 수행하십시오.

- 이러한 단계는 타사 응용 프로그램에 의존하기 때문에 당사가 모르는 사이에 변경될 수 있습니다. 여기에 설명되어 있는 단계가 IdP 계정에 표시되는 화면과 일치하지 않는 경우 IdP의 설명서에 따라 일반적인 [SCIM](https://help.tableau.com/current/online/ko-kr/scim_config_online.htm)를 사용할 수 있습니다.
- IdP의 구성 단계는 Tableau에서 보는 것과 순서가 다를 수 있습니다.

## 1단계: 필수 요건 수행

SCIM 기능을 사용하려면 SAML, OIDC 또는 Google SSO(Single Sign-On)를 지원하도록 사이트를 구성해야 합니다.

1. SAML 인증을 사용하는 경우 [Microsoft Entra ID로 SAML 구성](https://help.tableau.com/current/online/ko-kr/saml_config_azure_ad.htm)에서 'Microsoft Entra ID 응용 프로그램에 Tableau Cloud 추가' 섹션을 완료합니다.
2. OIDC 인증을 사용하는 경우 [OpenID Connect에 대해 Tableau Cloud 또는 TCM 구성](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm)을 완료합니다.
3. Azure Marketplace에서 Tableau Cloud을 추가한 후 다음 페이지가 표시된 상태에서 Entra 포털과 Tableau Cloud에 로그인한 상태를 유지합니다.
    
    - Tableau Cloud의 설정 > 인증 페이지
    - Entra 포털에서 Tableau Cloud 응용 프로그램 > 프로비저닝 페이지

## 2단계: SCIM 지원 사용

다음 단계에 따라 Microsoft Entra ID를 통한 SCIM 지원을 사용하도록 설정합니다. 아래 [Azure Active Directory의 SCIM 지원에 대한 참고 사항 및 제한 사항](#azure-ad-support-notes) 섹션도 참조하십시오.

**참고:** Entra 포털에서 단계를 수행하려면 갤러리에서 Tableau Cloud 앱을 사용하고 있는지 확인하십시오.

### Tableau Cloud의 경우

1. Tableau Cloud 사이트에 사이트 관리자로 로그인하고 설정 > 인증을 선택합니다.
2. 다음을 수행합니다.
    
    1. 인증 페이지의 SCIM(System for Cross-domain Identity Management)에서 **새 구성** 단추를 클릭합니다.
    2. 새 SCIM 구성 대화 상자에서 다음을 수행합니다.
        
        1. SCIM 구성의 이름을 입력합니다.
        2. IdP의 SCIM 설정에 사용할 기준 URL을 복사합니다.
        3. 인증 드롭다운에서 SCIM과 연결할 인증 구성을 선택합니다.
        4. **저장**을 클릭합니다.
            
            **참고:** 이렇게 하면 SCIM 토큰 섹션이 채워집니다.
            
            ![새로운 SCIM 구성](/tableau/current/ko-kr/online/ko-kr/Img/scim_config_new.png)
    3. SCIM 토큰에서 다음을 수행합니다.
        
        1. 새 암호 단추를 클릭합니다.
        2. 새 암호 대화 상자에서 새 암호 단추를 다시 클릭합니다. 새로 생성된 암호가 표시됩니다.
            
            ![](/tableau/current/ko-kr/online/ko-kr/Img/scim_config_newsecret_newsecret.png)
        3. 암호를 복사하고 안전한 위치에 저장합니다.
            
            **중요:**
            
            - IdP의 SCIM 설정에 암호를 추가하기 전에 SCIM 구성을 닫은 경우 SCIM 구성을 편집할 수 있지만 새 암호를 생성하려면 새 암호를 다시 클릭해야 합니다.
            - 암호는 SCIM 구성을 만든 Tableau 사이트 관리자 사용자에게 연결됩니다. 해당 사용자의 사이트 역할이 변경되거나 사용자가 더 이상 사이트의 멤버가 아닌 경우 암호가 무효화됩니다. 이 경우 다른 사이트 관리자가 기존 SCIM 구성에 대한 새 암호를 생성하여 IdP의 SCIM 설정에 추가하거나, 기준 URL과 암호가 IdP의 SCIM 설정에 추가되도록 하는 새 SCIM 구성을 만들 수 있습니다.
            
            ![](/tableau/current/ko-kr/online/ko-kr/Img/scim_config_secret.png)
        4. **닫기**를 클릭합니다.

### Microsoft Entra의 경우

1. Entra 포털의 Provisioning(프로비저닝) 페이지에서 다음을 수행합니다.
    
    - 프로비저닝 모드에 대해 자동을 선택합니다.
    - 인증 방법에 대해 전달자 인증을 선택합니다.
    - 테넌트 URL에 Tableau Cloud SCIM 설정에 표시된 기본 URL을 복사하여 붙여 넣습니다.
    - 암호 토큰의 경우, 생성된 Tableau Cloud SCIM 암호를 복사하여 붙여 넣습니다.
    
    ![Tableau Cloud 프로비저닝 설정이 있는 구성 화면입니다.](/tableau/current/ko-kr/online/ko-kr/Img/scim-azure-ad-configure-provisioning.png)
2. 연결 테스트 단추를 클릭하여 자격 증명이 예상대로 작동하는지 확인한 다음 저장을 클릭합니다.
3. 매핑 섹션에서 Microsoft Entra ID 그룹 프로비저닝 및 Microsoft Entra ID 사용자 프로비저닝이 사용되도록 설정되었는지 확인합니다.
    
    ![Microsoft Entra ID와 Tableau Cloud SCIM 간의 데이터 흐름을 정의하는 설정 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/scim-azure-ad-mappings.png)
4. Microsoft Entra ID 그룹 프로비저닝을 선택하고 특성 매핑 페이지에서 Entra ID에서 Tableau Cloud으로 동기화된 특성을 검토합니다. 변경 내용을 저장하려면 저장을 클릭합니다.
    
    ![Microsoft Entra ID 특성에 매핑한 Tableau Cloud SCIM 특성입니다.](/tableau/current/ko-kr/online/ko-kr/Img/scim-azure-ad-groups.png)
5. Microsoft Entra ID 사용자 프로비저닝을 선택하고 특성 매핑 페이지에서 Entra ID에서 Tableau Cloud으로 동기화된 특성을 검토합니다. 변경 내용을 저장하려면 저장을 클릭합니다.
    
    ![동기화를 정의하는 특성 매핑을 보여주는 테이블입니다.](/tableau/current/ko-kr/online/ko-kr/Img/scim-azure-ad-users.png)

## 3단계: Tableau Cloud 앱에 및 그룹 할당

다음 단계를 사용하여 그룹을 Microsoft Entra ID의 Tableau Cloud 갤러리 앱에 할당합니다.

1. 응용 프로그램 페이지에서 엔터프라이즈 앱 > 사용자 및 그룹을 선택합니다.
2. 사용자/그룹 추가를 클릭합니다.
3. 할당 추가 페이지에서 그룹을 선택하고 다음 사이트 역할 중 하나를 할당합니다.
    
    - _Creator_
    - _사이트 관리자 Creator_
    - _Explorer_
    - _사이트 관리자 Explorer_
    - _Explorer(게시 가능)_
    - _Viewer(뷰어)_
    - _라이선스 없음_
    
    **참고:** 위 목록에 없는 역할을 선택하면 오류가 수신됩니다. 사이트 역할에 대한 자세한 내용은 [사용자의 사이트 역할 설정](https://help.tableau.com/current/online/ko-kr/users_site_roles.htm)을 참조하십시오.
4. 할당을 클릭합니다.

### 사이트 역할에 대한 그룹 만들기

사용자는 Entra ID에서 여러 그룹의 멤버일 수 있지만 Tableau Cloud에서 가장 허용적인 사이트 역할만 받게 됩니다. 예를 들어 사용자가 두 그룹의 구성원이고 사이트 역할이 Viewer(뷰어) 및 Creator인 경우 Tableau는 Creator 사이트 역할을 할당합니다.

역할 할당을 추적하기 위해 Entra ID에서 _“Tableau - Creator”_, _“Tableau - Explorer”_ 등과 같은 역할별 그룹을 만드는 것이 좋습니다. 그런 다음 이 그룹을 사용하여 Tableau Cloud의 올바른 역할에 대한 신규 사용자를 빠르게 프로비저닝할 수 있습니다.

사이트 역할은 허용되는 권한이 가장 많은 것부터 작은 순서로 아래에 나열되어 있습니다.

- 사이트 관리자 Creator
- 사이트 관리자 Explorer
- Creator
- Explorer(게시 가능)
- Explorer
- Viewer(뷰어)

**참고:** 사용자 및 해당 특성은 Entra ID를 통해 관리되어야 합니다. Tableau Cloud 내에서 직접 변경할 경우 예기치 않은 동작과 덮어쓴 값이 발생할 수 있습니다.

## 4단계: 그룹 프로비저닝

SCIM 지원을 사용하도록 설정하고 그룹을 Entra ID의 Tableau Cloud 응용 프로그램에 할당한 후 다음 단계는 사용자를 Tableau Cloud 사이트에 프로비저닝하는 것입니다.

1. 프로비저닝 페이지에서 설정 섹션을 확장하고 범위에서 Tableau Cloud에 프로비저닝하려는 그룹을 정의합니다.
    
    ![오류 발생 시 이메일 알림을 수신하고 사용자 및 그룹 동기화에 대한 매개 변수를 설정하는 설정 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/scim-azure-ad-enable.png)
    
    **참고:** Entra ID 설정 'Sync all users and groups(모든 사용자 및 그룹 동기화)'는 Tableau Cloud에서 지원되지 않습니다.
2. 프로비저닝 상태를 설정으로 전환합니다.
3. 저장을 클릭합니다.

저장하면 범위에 정의된 그룹의 최초 동기화가 시작됩니다. Entra ID 프로비저닝 서비스가 실행되는 동안 동기화는 약 40분마다 발생합니다. 일정 외에 수동으로 사용자를 프로비저닝하려면 주문형 프로비전을 선택합니다. 주문형 프로비저닝에 대한 자세한 내용은 Microsoft 문서 [Microsoft Entra ID의 주문형 프로비저닝](https://docs.microsoft.com/ko-kr/azure/active-directory/app-provisioning/provision-on-demand)을 참조하십시오.

프로비저닝이 완료되면 Entra ID의 그룹이 Tableau Cloud의 사이트 사용자 페이지에 표시됩니다.

### Tableau Cloud에서 사용자 인증 변경

기본적으로 프로비저닝된 사용자에게는 SCIM과 연결된 인증 유형이 할당됩니다. 사용자의 인증 유형을 변경하려면 아래 단계를 사용합니다.

1. Tableau Cloud에서 사용자를 선택합니다.
2. 사이트 사용자 페이지에서 인증 유형을 할당하려는 사용자 옆의 확인란을 선택합니다.
3. 동작 메뉴에서 인증을 선택합니다.
4. 인증 대화 상자에서 사용자의 기본 인증 유형을 선택합니다.

Tableau Cloud의 다른 인증 유형에 대한 자세한 내용은 [인증](https://help.tableau.com/current/online/ko-kr/security_auth.htm)을 참조하십시오.

## Azure Active Directory의 SCIM 지원에 대한 참고 사항

- SCIM을 사용하여 관리하려는 각 사이트에 대해 별도의 Tableau Cloud 앱을 추가해야 합니다.
- Azure AD의 Tableau Cloud 응용 프로그램에서 사용자의 프로비저닝을 해제하거나 사용자가 Azure AD에서 완전히 삭제되는 경우 해당 사용자는 Tableau Cloud에서 라이선스 없음 사이트 역할로 전환됩니다. 사용자가 콘텐츠를 소유하는 경우 먼저 해당 콘텐츠 자산의 소유권을 다시 할당해야 Tableau Cloud에서 사용자를 수동으로 삭제할 수 있습니다.
- 2024년 2월(Tableau 2023.3)부터 [로그인 시 라이선스 부여](https://help.tableau.com/current/online/ko-kr/grant_role.htm)(GLSI)와 함께 SCIM 사용이 지원됩니다. GLSI를 사용하려면 다음을 수행해야 합니다.
    
    1\. 그룹에 대한 옵션을 수동으로 사용하도록 설정하고 Tableau Cloud에서 _직접_ 그룹 멤버인 사용자의 최소 사이트 역할을 선택해야 합니다. Azure AD에서 GLSI 특성을 가진 그룹을 설정할 수는 없지만 Tableau Cloud의 Azure AD에서 프로비저닝한 그룹에 대한 특성을 설정할 수 있습니다.  
    2\. 사용자는 IdP에서 _라이선스 없음_으로 프로비저닝되어야 합니다.
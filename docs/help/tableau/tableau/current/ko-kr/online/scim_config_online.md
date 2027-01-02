---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9d0ce1d13f6ec06e6bc01a4b07fc79cf7322a95b3d3abd406f06a2e4e20d9ab
title: SCIM
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/scim_config_online.md
canonical_url: https://help.tableau.com/current/online/ko-kr/scim_config_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b4568a3900ce3c77c0b9e664b8a4df38c19dd41f57d70751c83af3586ab8de8
description: Configure SCIM provisioning of users and groups for Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SCIM

SCIM(System for Cross-domain Identity Management)은 Tableau Cloud와 같은 클라우드 기반 응용 프로그램에 대한 사용자 및 그룹 프로비저닝의 자동화를 표준화하는 프로토콜입니다. Tableau Cloud는 SCIM을 지원하므로 IdP(ID 공급자)가 중앙에서 사용자 ID를 관리하는 동시에 Tableau Cloud에서 사용자 및 그룹 멤버십을 관리하는 프로세스를 간소화할 수 있습니다. IdP는 SCIM을 사용하여 적시에 액세스 권한이 부여 및 해지되고 Tableau Cloud가 IdP의 프로비저닝 할당과 동기화된 상태로 유지되도록 보장합니다. 이러한 유형의 통합은 보안을 개선하고 Tableau Cloud에서 사이트 관리자의 수작업을 줄여줍니다.

![SCIM 및 Tableau Cloud에 연결되는 ID 공급자를 간략히 보여주는 그림입니다.](/tableau/current/ko-kr/online/ko-kr/Img/scim_provisioning.jpg)

위의 다이어그램에서 IdP는 Tableau Cloud로 업데이트를 _푸시_하고 Tableau Cloud의 SCIM 끝점이 호출되는 빈도를 제어하여 사용자와 그룹이 적절히 미러링되도록 합니다.

## IdP별 구성

이 항목의 후반부에 있는 단계에서는 Tableau Cloud 사이트에서 SCIM을 구성할 때 IdP의 설명서와 함께 사용할 수 있는 일반 정보를 제공합니다. 지원되는 다음 IdP에 대한 IdP별 구성 단계를 사용할 수 있습니다.

- [Microsoft Entra ID로 SCIM 구성](https://help.tableau.com/current/online/ko-kr/scim_config_azure_ad.htm)
- [Okta로 SCIM 구성](https://help.tableau.com/current/online/ko-kr/scim_config_okta.htm)
- [OneLogin으로 SCIM 구성](https://help.tableau.com/current/online/ko-kr/scim_config_onelogin.htm)
- [PingFederate로 SCIM 구성](https://help.tableau.com/current/online/ko-kr/scim_config_pingfederate.htm)

## SCIM 지원 사용 개요

Tableau Cloud 및 IdP에서 SCIM 통합을 사용하도록 설정하려면 다음 단계를 검토하십시오. 이 과정을 완료하려면 IdP에서 제공하는 설명서가 필요합니다. SCIM 프로비저닝을 위한 서비스 공급자를 구성하거나 사용하는 항목을 참조하십시오.

**참고:**

- SCIM을 사용하도록 설정한 후 사용자 및 해당 특성은 IdP를 통해 관리되어야 합니다. Tableau Cloud 내에서 직접 변경할 경우 예기치 않은 동작과 덮어쓴 값이 발생할 수 있습니다.
- 2025년 1월부터 시작(Tableau 2024.3):
    
    - SCIM과 연결할 SAML 인증 구성을 선택할 수 있습니다. 하지만 사이트에서 SCIM을 지원할 수 있는 SAML 인증 구성은 하나뿐입니다.
    - SCIM 기능은 더 이상 사이트 관리자 범위에 속하지 않습니다. 즉, 모든 사이트 관리자가 SCIM을 구성하고 편집할 수 있습니다.
- 2025년 6월부터 시작(Tableau 2025.2):
    
    - 사이트에서 하나 이상의 SCIM 구성을 설정할 수 있습니다.
    - Tableau가 생성하는 SCIM 토큰을 우회하고 대신 외부에서 생성된 JWT(Tableau 연결 앱 사용)를 사용하여 Tableau Cloud에서 SCIM 요청을 지원할 수 있습니다.
- 2025년 12월부터 [Tableau SCIM API](https://help.tableau.com/current/api/scim-api/ko-kr/index.html)를 사용하여 사용자 및 그룹 프로비저닝을 자동화할 수 있습니다.
- 2026년 2월(Tableau 2026.1)부터 OIDC 및 Google 인증 중에서 선택하여 SCIM과 연결할 수 있습니다.
- 2026년 6월부터(Tableau 2026.2), [사용자 지정 도메인](https://help.tableau.com/current/online/ko-kr/custom_domain.htm)은 SCIM 통합을 통해 지원됩니다.

### 1단계: 필수 요건 수행

Tableau Cloud 사이트에서 SCIM 통합을 사용하도록 설정하기 전에 다음 요구 사항을 충족해야 합니다.

- 사이트 관리자가 Tableau Cloud 사이트에 액세스할 수 있어야 합니다.
- Tableau Cloud에 대한 IdP 설정을 수정할 수 있어야 합니다.
- SAML 또는 OIDC/Google SSO(Single Sign-On)를 지원하도록 사이트가 이미 구성되어 있어야 합니다. 아직 구성하지 않은 경우 [사이트 또는 TCM에서 SAML 인증 사용](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm) 또는 [OpenID Connect에 대해 Tableau Cloud 또는 TCM 구성](https://help.tableau.com/current/online/ko-kr/openid_auth_server_config.htm)을 참조한 다음 IdP의 설명서에 따라 Tableau Cloud을 응용 프로그램으로 추가하십시오.
- 외부 토큰 생성 및 관리를 사용하는 경우 필요에 따라 다음이 가능합니다.
    
    1. Tableau 연결된 앱을 만들고 사용하도록 설정합니다. 아직 구성하지 않은 경우 [Tableau의 연결된 앱을 사용하여 응용 프로그램 통합](https://help.tableau.com/current/online/ko-kr/connected_apps.htm)을 참조하십시오.
    2. `tableau:users:*` 및 `tableau:groups:*` 범위를 포함하는 유효한 JWT가 있습니다.

### 2단계: SCIM 지원 사용

#### Tableau Cloud에서: Tableau에서 생성된 토큰 사용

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
3. IdP의 SCIM 설정으로 이동하여 해당 필드에 Tableau Cloud 기본 URL과 SCIM 토큰을 붙여 넣습니다.

#### Tableau Cloud에서 외부 토큰 사용

1. Tableau Cloud 사이트에 사이트 관리자로 로그인하고 설정 > 인증을 선택합니다.
2. 다음을 수행합니다.
    
    1. SCIM(System for Cross-domain Identity Management)에서 새 구성 단추를 클릭합니다.
    2. 새 SCIM 구성 대화 상자에서 다음을 수행합니다.
        
        1. SCIM 구성의 이름을 입력합니다.
        2. IdP의 SCIM 설정에 사용할 기준 URL을 복사합니다.
        3. 인증 드롭다운에서 SCIM과 연결할 인증 구성을 선택합니다.
        4. 저장을 클릭합니다.
            
            **참고:** 이렇게 하면 SCIM 토큰 섹션이 채워지며 이 섹션은 무시해도 됩니다.
        5. 마쳤으면 닫기를 클릭합니다.
3. IdP의 SCIM 설정으로 이동하여 해당 필드에 Tableau Cloud 기준 URL을 붙여 넣습니다.

#### IdP에서

필수 요건을 충족하고 Tableau Cloud에서 SCIM을 사용하도록 설정한 후 IdP 설명서의 단계에 따라 IdP(ID 공급자)를 통해 SCIM 지원을 사용하도록 설정합니다. 특정 IdP에 대한 몇 가지 일반적인 지침은 [IdP별 구성](#idp_specific)을 참조하십시오.

### 3단계: 사용자 및 그룹 프로비저닝

SCIM 지원을 사용하도록 설정한 후 IdP의 설명서에 따라 사용자 및 그룹을 프로비저닝합니다. 특정 IdP에 대한 몇 가지 일반적인 지침은 [IdP별 구성](#idp_specific)을 참조하십시오.

[Tableau SCIM API](https://help.tableau.com/current/api/scim-api/ko-kr/index.html)를 사용하여 사용자 및 그룹 프로비저닝을 자동화할 수도 있습니다.

#### 지원되는 사용자 특성

SCIM을 통해 사용자 및 그룹을 프로비저닝할 때 Tableau Cloud는 IdP에서 보낸 특성 집합을 따릅니다.IdP에서 보낸 기타 특성은 무시되며 Tableau에 저장되거나 업데이트되지 않습니다.

| SCIM 동작 | Tableau에서 적용되는 특성 |
| --- | --- |
| 사용자 만들기 | `userName`, `siteRoles` |
| 사용자 업데이트 | `siteRoles`, `active`(true 또는 false) |
| 그룹 만들기 | `displayName` |
| 그룹 업데이트 | `displayName`, `members`, `minimumSiteRole` |

**참고:** 

- Tableau Cloud에서 `userName` 특성은 이메일 주소입니다.그러나 `emails` 특성은 지원되지 않으므로 무시됩니다.
- `siteRoles`가 포함되지 않은 경우 사용자는 Tableau에서 _Viewer_(뷰어) 사이트 역할로 생성됩니다.

## Tableau에서 생성한 SCIM 토큰 바꾸기

Tableau에서 생성한 SCIM 토큰을 바꿔야 하는 경우 아래 단계에 따라 기존 SCIM 구성에 대한 새 암호를 생성합니다.

**참고:** 기존 SCIM 구성에 대해 새 토큰을 생성하려면 SCIM 구성을 만든 사이트 관리자여야 합니다.

1. Tableau Cloud에서 설정 > 인증으로 이동합니다.
2. SCIM 구성 옆에 있는 SCIM(System for Cross-domain Identity Management)에서 **동작** > **구성 편집**을 선택합니다.
3. SCIM 토큰에서 다음을 수행합니다.
    
    1. 새 암호 단추를 클릭합니다.
    2. 새 암호 대화 상자에서 새 암호 단추를 다시 클릭합니다. 새로 생성된 암호가 표시됩니다.
    3. 암호를 복사하고 안전한 위치에 저장합니다.
        
        **중요:**
        
        - IdP의 SCIM 설정에 암호를 추가하기 전에 SCIM 구성을 닫은 경우 SCIM 구성을 편집할 수 있지만 새 암호를 생성하려면 새 암호를 다시 클릭해야 합니다.
        - 암호는 SCIM 구성을 만든 Tableau 사이트 관리자 사용자에게 연결됩니다. 해당 사용자의 사이트 역할이 변경되거나 사용자가 더 이상 사이트의 멤버가 아닌 경우 암호가 무효화됩니다. 이 경우 다른 사이트 관리자가 기존 SCIM 구성에 대한 새 암호를 생성하여 IdP의 SCIM 설정에 추가하거나, 기준 URL과 암호가 IdP의 SCIM 설정에 추가되도록 하는 새 SCIM 구성을 만들 수 있습니다.

## 이 섹션의 다른 문서
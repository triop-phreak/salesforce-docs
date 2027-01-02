---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4a654df9aca1c64a6d91f4d42901a4e24b59d3bda2592902768d81c8600f104
title: Salesforce로 SAML 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/ko-kr/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e2b1702b2274b2ff78e7a0cb0393ae370a5b6706b1a50595ec32a27897eb61e
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Salesforce로 SAML 구성

Salesforce를 SAML IdP(ID 공급자)로 구성한 경우 이 항목의 정보와 Salesforce 설명서의 정보를 함께 사용하여 Tableau Cloud 또는 TCM(Tableau Cloud Manager)을 SSO(Single Sign-On) 응용 프로그램에 추가하십시오.

**참고:** 

- 다음 단계는 Salesforce 응용 프로그램을 반영하기 때문에 당사가 모르는 사이에 변경될 수 있습니다. 여기에 설명된 단계가 Salesforce에 표시되는 화면과 일치하지 않는 경우 Salesforce 설명서와 함께 일반적인 [SAML 구성 단계](https://help.tableau.com/current/online/ko-kr/saml_config_site.htm#SAML)를 참조할 수 있습니다.
- 2022년 2월부터 Tableau Cloud 및 Salesforce에서 Salesforce의 MFA(다단계 인증)가 필요합니다.
- IdP의 구성 단계는 Tableau Cloud 또는 TCM에서 보는 것과 순서가 다를 수 있습니다.

## 1단계: Tableau Cloud 또는 TCM에서 SAML 구성

Salesforce 응용 프로그램을 구성하려면 Tableau Cloud 또는 TCM SAML 설정의 정보를 사용해야 합니다.

1. Tableau Cloud 사이트에 사이트 관리자로 로그인하고 설정 > 인증을 선택합니다.
2. 인증 탭에서 새 구성 단추를 클릭하고 인증 드롭다운에서 SAML을 선택한 다음 구성의 이름을 입력합니다.
    
    ![Tableau Cloud 사이트 인증 설정의 새 구성 페이지 스크린샷](/tableau/current/ko-kr/online/ko-kr/Img/saml_config_site3.png)
    
    **참고:** 2025년 1월(Tableau 2024.3) 이전에 만든 구성은 이름을 바꿀 수 없습니다.

또는 TCM에서 다음을 수행합니다.

1. TCM에 Cloud 관리자로 로그인하고 설정 > 인증을 선택합니다.
2. 추가 인증 방법 사용 확인란을 선택하고 인증 드롭다운에서 SAML을 선택합니다.
3. 구성(필수) 드롭다운 화살표를 클릭합니다.

## 2단계: IdP에서 'Tableau Cloud 응용 프로그램' 구성

서비스 공급자를 Salesforce 조직과 통합하려면 SAML 2.0을 구현하는 외부 클라이언트 앱을 사용하십시오. 자세한 내용은 Salesforce 도움말에서 [외부 클라이언트 앱의 SAML 2.0 설정 및 정책 구성](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5)을 참조하십시오.

또는 Salesforce 연결된 앱을 계속 사용할 수 있는 경우 [Salesforce에서 Tableau Cloud로 SSO 구성](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5)(사용 중단)에 설명된 단계를 수행할 수 있습니다.

## 3단계: SAML 지원 Tableau Cloud 사이트 또는 TCM에 사용자 추가

1. Salesforce 구성 단계를 완료했으면 Tableau Cloud 사이트 또는 TCM으로 돌아갑니다.
2. Salesforce 응용 프로그램 프로필 할당 페이지에서 기존 Tableau Cloud 또는 TCM 사용자를 선택하여 Tableau Cloud 또는 TCM에 할당된 사용자를 추가하거나 SAML에 대해 승인할 새 사용자를 추가하여 SAML 구성을 완료합니다.
    
    사용자를 추가하거나 가져올 때 사용자의 인증 유형도 지정합니다. 사용자를 추가한 후 사용자 페이지에서 언제라도 사용자의 인증 유형을 변경할 수 있습니다. 자세한 내용은 다음 중 하나를 참조하십시오.
    
    - [사이트에 사용자 추가](https://help.tableau.com/current/online/ko-kr/sites_addusers.htm) 또는 Tableau Cloud의 [사용자 가져오기](https://help.tableau.com/current/online/ko-kr/users_import.htm) 항목
    - TCM의 경우 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm) 항목
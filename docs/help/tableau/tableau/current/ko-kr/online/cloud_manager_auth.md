---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2c766433bf36d1a1c1c8404b812554825c51911a983e32694021c5b0c4b8332
title: Tableau Cloud Manager 인증
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_auth.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddffcbe07dfc07d4122b6fa998f66318f105efb61409ee97d88c26a6a8cbede1
description: Configure authentication types and MFA for cloud administrators signing in to Tableau Cloud Manager.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud Manager 인증

인증은 TCM Cloud 관리자가 TCM(Tableau Cloud Manager)에 로그인하는 방법과 처음으로 로그인한 후 액세스하는 방법에 대한 옵션을 나타냅니다. 인증은 사용자의 ID를 확인합니다.

TCM은 다단계 인증 유형을 지원하며, **설정** 페이지에서 각 인증 유형을 구성할 수 있습니다. 이 항목에서 설명하는 구성 단계는 TCM으로 제한되며, 사이트 관리자는 사이트 인증을 별도로 구성합니다.

## 지원되는 인증 유형

TCM(Tableau Cloud Manager)은 다음 인증 유형을 지원합니다.

- **SSO:** TCM에서 외부 인증을 사용하도록 설정하는 경우 외부 자격 증명을 사용하여 로그인할 사용자와 Tableau 자격 증명을 사용할 사용자를 선택할 수 있습니다. TCM에서 Tableau 및 MFA와 외부 공급자 하나를 사용할 수 있지만 각 사용자는 두 유형 중 하나를 사용하도록 설정되어야 합니다. 사용자 페이지에서 사용자 인증 옵션을 구성할 수 있습니다. 자세한 내용은 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm)를 참조하십시오.
    
    - **Google:** 조직에서 Google 응용 프로그램을 사용하는 경우 TCM에서 OIDC(OpenID Connect)를 통한 MFA와 함께 SSO(Single Sign-On)에 Google 계정을 사용하도록 설정할 수 있습니다. Google 인증을 사용하도록 설정하면 사용자가 Google 로그인 페이지에서 자격 증명을 입력하게 되고 자격 증명은 Google에 저장됩니다.
    - **OIDC(OpenID Connect):** 일반 OIDC를 통해 SSO를 사용하도록 설정할 수 있습니다. 이렇게 하려면 타사 IdP(ID 공급자)를 MFA와 함께 사용하고 해당 IdP와 신뢰할 수 있는 관계를 설정하도록 사이트를 구성합니다. OIDC를 사용하도록 설정하면 사용자가 IdP의 로그인 페이지로 리디렉션되며, 이 페이지에서 사용자가 IdP에 이미 저장되어 있는 자신의 SSO 자격 증명을 입력하게 됩니다. **참고:** TCM에 대해 OIDC 인증을 사용하려면 별도의 설정과 Tableau Cloud의 앱 통합이 필요합니다.
    - **Salesforce:** 조직에서 Salesforce를 사용하는 경우 TCM에서 OIDC(OpenID Connect)를 통한 MFA와 함께 SSO(Single Sign-On)에 Salesforce 계정을 사용하도록 설정할 수 있습니다. Salesforce 인증을 사용하도록 설정하면 사용자가 Salesforce 로그인 페이지에서 자격 증명을 입력하게 되고 자격 증명은 Salesforce에서 관리 및 저장됩니다.
    - **SAML(Security Assertion Markup Language):** 마지막으로 SSO를 사용하는 또 다른 방법은 SAML을 이용하는 것입니다. 이렇게 하려면 타사 IdP(ID 공급자)를 MFA와 함께 사용하고 해당 IdP와 신뢰할 수 있는 관계를 설정하도록 사이트를 구성합니다. SAML을 사용하도록 설정하면 사용자가 IdP의 로그인 페이지로 리디렉션되며, 이 페이지에서 사용자가 IdP에 이미 저장되어 있는 자신의 SSO 자격 증명을 입력하게 됩니다. **참고:** TCM에 대해 SAML 인증을 사용하려면 별도의 설정과 Tableau Cloud의 앱 통합이 필요합니다.
- **Tableau 및 MFA:** 기본 제공되는 기본 인증 유형입니다. 사용자가 TCM에 저장된 사용자 이름 및 비밀번호로 구성된 Tableau ID와 인증 앱 또는 보안 키와 같은 MFA 확인 방법을 제공하여 사용자의 신원을 확인해야 합니다. 지원되는 MFA 방법에 대한 자세한 내용은 [다단계 인증 및 Tableau Cloud](https://help.tableau.com/current/online/ko-kr/to_security_mfa.htm)를 참조하십시오.

> [!IMPORTANT]
> 
> **중요:** 앞서 설명된 인증 요구 사항과 함께 **Tableau 및 MFA** 인증이 구성되어 있는 전용 Cloud 관리자 계정을 사용하는 것이 좋습니다. 문제가 발생하는 경우 전용 **Tableau 및 MFA** 계정을 사용하면 TCM에 액세스할 수 있습니다.

## 인증 요구 사항

구성하는 인증 유형에 관계없이 MFA(다단계 인증)이 TCM에 액세스할 때의 기본 및 필수 인증 방법입니다. MFA는 사용자가 기본 자격 증명 외에 추가 확인 방법을 제공하도록 하여 로그인 보안을 크게 강화하고 조직의 데이터를 보호합니다.

### MFA 구현

MFA(다단계 인증)은 사용자가 자신의 계정에 액세스하기 위해 비밀번호 이상의 것을 제공하도록 요구하는 다단계 로그인 프로세스입니다. 다음 두 가지 방법 중 하나로 MFA를 구현할 수 있습니다.

- **SSO(Single Sign-On) 및 MFA(권장 방법):** MFA 요구 사항을 충족하기 위해 Google, OIDC.Salesforce 또는 SAML IdP(ID 공급자)와 함께 MFA를 사용하도록 설정하는 것이 가장 좋습니다.
- **Tableau 및 MFA(대안 방법):** SSO IdP와 직접 연동하지 않을 경우 1) Tableau에 저장되는 Tableau 및 MFA 자격 증명 그리고 2) Cloud 관리자가 TCM에 액세스하기 전에 추가 확인 방법을 조합하여 사용할 수 있습니다. 또한 긴급 상황에 대비할 목적으로만 백업 확인 방법으로 복구 코드를 설정하는 것이 좋습니다. 자세한 내용은 [다단계 인증 및 Tableau Cloud](https://help.tableau.com/current/online/ko-kr/to_security_mfa.htm)를 참조하십시오.

### 1단계: Tableau Cloud Manager에 대한 인증 구성

TCM(Tableau Cloud Manager)에서 인증을 구성하려면 다음 단계를 따르십시오.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 설정 페이지로 이동합니다.
3. 인증 유형 아래에서 추가 인증 방법 사용을 선택합니다.
4. 드롭다운 메뉴에서 원하는 인증 유형을 선택합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/tcm_auth_type.png)
5. 변경 내용 저장을 클릭합니다.

### 2단계: Cloud 관리자에게 인증 할당

TCM 인증을 구성한 후 사용자 페이지에서 Cloud 관리자에게 인증 방법을 할당할 수 있습니다. 기타 사용자 세부 정보 변경에 대한 자세한 내용은 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm)를 참조하십시오.

인증을 할당하려면 다음 단계를 수행합니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 사용자 페이지로 이동하고 수정할 사용자를 선택합니다.
    
    **참고:** 한 번에 최대 50명의 사용자를 선택할 수 있습니다. 50명이 넘는 사용자를 수정하려면 원하는 변경 사항이 포함된 CSV 파일을 가져오면 됩니다. 사용자를 일괄로 수정하는 방법에 대한 자세한 내용은 [사용자 일괄 가져오기](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm#bulk-import-users)를 참조하십시오.
3. 동작 > 사이트 멤버십을 선택합니다.
4. Tableau Cloud Manager에 대한 인증 드롭다운 메뉴에서 인증 방법을 선택합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/tcm_auth_admin.png)
    
    **참고:** TCM 인증에 대해 Tableau 및 MFA 이외의 인증 유형이 구성된 경우 기본적으로 TCM은 새 Tableau Cloud 관리자를 추가할 때 기본이 아닌 인증 유형을 사용합니다. 위 그림에 있는 사이트 멤버십 대화 상자의 Tableau Cloud Manager에 대한 인증 드롭다운에서 언제든지 변경할 수 있습니다.
5. 저장을 클릭합니다.

## Tableau 및 MFA 관리

TCM Cloud 관리자는 TCM에서 Tableau 및 MFA 확인 방법을 관리하고, 다른 Cloud 관리자 및 테넌트 전체 사이트 사용자의 Tableau 및 MFA 확인 방법을 재설정할 수 있습니다.

### 확인 방법 관리

내 계정 설정 페이지에서 Tableau 및 MFA 확인 방법을 관리할 수 있습니다. MFA 확인 방법 관리 링크를 클릭한 후 복구 코드 추가를 포함하여 확인 방법을 더 추가하거나 제거할 수 있습니다.

**중요:** 테넌트에서 잠기지 않도록 하려면 복구 코드 옵션을 등록하는 것이 좋습니다. 복구 코드는 긴급한 경우에만 사용해야 합니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 페이지 오른쪽 위에서 프로필을 클릭하고 내 계정 설정을 선택합니다.
3. 계정에서 MFA 확인 방법 관리를 클릭합니다.

![확인 방법 목록을 가리키는 구부러진 화살표입니다.](/tableau/current/ko-kr/online/ko-kr/Img/mfa_manage_methods_tcm.png)

### 확인 방법 재설정

Cloud 관리자는 테넌트의 사이트 전체에서 사용자를 담당합니다. 관리자 권한의 일환으로, 테넌트 내의 다른 클라우드 관리자, 사이트 관리자 및 사이트 사용자의 MFA 확인 방법을 재설정할 수 있습니다.

사용자가 테넌트 또는 사이트에서 잠긴 경우 사이트 또는 테넌트에 다시 액세스할 수 있도록 Tableau 및 MFA 확인 방법을 재설정하면 됩니다. 아래 표를 검토하여 다음 단계를 결정하십시오.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">사용자의 역할</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">대상 사용자</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">대상 멤버십</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">MFA 재설정 가능?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">이유 또는 다음 단계</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">TCM Cloud 관리자</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">TCM Cloud 관리자</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">동일한 테넌트</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">예</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">TCM <span class="uicontrol">사용자</span> 페이지에서 확인 방법을 재설정합니다. 자세한 내용은 아래에서 <a href="#reset-mfa-users" class="xref">테넌트의 사용자에 대한 확인 방법 재설정</a>을 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">다른 테넌트</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">아니요</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">보안상의 이유로 Cloud 관리자는 멀티 테넌트 사용자에 대한 확인 방법을 재설정할 수 없습니다. 자세한 내용은 <a href="#reset-mfa-multi-tenant-users" class="xref">다중 테넌트의 사용자에 대한 확인 방법 재설정 정보</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">사이트 관리자 또는 사이트 사용자</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">단일 또는 다중 사이트, 동일한 테넌트</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">예</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>TCM <span class="uicontrol">사용자</span> 페이지에서 확인 방법을 재설정합니다. 자세한 내용은 아래에서 <a href="#reset-mfa-users" class="xref">테넌트의 사용자에 대한 확인 방법 재설정</a>을 참조하십시오.</p><p><b>참고:</b> Cloud 관리자 겸 사이트 수준 사용자인 경우 확인 방법을 재설정하면 이 프로세스는 해당 사용자가 속한 사이트 및 TCM에 대한 Tableau 및 MFA 확인 방법을 재설정합니다.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">다중 사이트, 다른 테넌트</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">아니요</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">보안상의 이유로 Cloud 관리자는 멀티 테넌트 사용자에 대한 확인 방법을 재설정할 수 없습니다. 자세한 내용은 <a href="#reset-mfa-multi-tenant-users" class="xref">다중 테넌트의 사용자에 대한 확인 방법 재설정 정보</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">테넌트의 TCM Cloud 관리자만</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">본인 자신</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">단일 테넌트</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">아니요</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau 지원 팀에 문의하십시오. Tableau 지원 팀에 문의하려면 <a href="https://help.salesforce.com/s/articleView?id=000393090&amp;type=1" target="_blank">Salesforce 도움말에서 지원받는 방법</a> 기술 자료에 설명된 단계를 따르십시오.</td></tr></tbody></table>

#### 테넌트의 사용자에 대한 확인 방법 재설정

Cloud 관리자, 사이트 관리자 또는 사이트 사용자가 TCM 또는 테넌트의 사이트에 다시 액세스할 수 있도록 TCM의 사용자 페이지에서 Tableau 및 MFA라는 Tableau 확인 방법을 재설정할 수 있습니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 사용자 페이지로 이동하고 TCM 또는 사이트 액세스 권한을 다시 얻어야 하는 사용자를 찾아 이동합니다.
3. 동작 메뉴에서 MFA 확인 프로그램 재설정을 선택합니다.
4. MFA 확인 프로그램 재설정 대화 상자에서 MFA 확인 프로그램 재설정 단추를 클릭합니다.
    
    **참고:**
    
    - 다시 말해, 확인 방법을 재설정하는 옵션은 다음 조건 중 _하나_라도 해당되는 경우에만 사용할 수 있습니다.
        
        - 사용자가 동일한 TCM 테넌트 아래에 있는 하나 이상의 사이트에 속합니다.
        - Cloud 관리자가 하나의 TCM 테넌트에만 속합니다.
    - Cloud 관리자 겸 사이트 수준 사용자인 경우 확인 방법을 재설정하면 이 프로세스는 해당 사용자가 속한 사이트 및 TCM에 대해 Tableau 및 MFA 확인 방법을 재설정합니다.

#### 다중 테넌트의 사용자에 대한 확인 방법 재설정 정보

보안 모범 사례에 따라 여러 테넌트에 속한 Cloud 관리자나 여러 테넌트에 걸친 사이트에 속한 사용자의 경우, Tableau 및 MFA 확인 방법을 재설정하려면 Tableau 지원 팀에 문의해야 합니다.

Tableau 지원 팀에 문의하려면 [Salesforce 도움말에서 지원받는 방법](https://help.salesforce.com/s/articleView?id=000393090&type=1) 기술 자료에 설명된 단계를 따르십시오.

## Tableau Cloud 사이트에 대한 인증 구성

사이트 인증은 사이트 관리자만 사이트 수준에서 직접 구성할 수 있습니다. Cloud 관리자인 경우 인증 설정을 변경하려면 사이트 관리자 권한도 있어야 합니다.

사이트 인증을 수정하려면 다음 단계를 수행합니다.

1. Cloud 관리자로 Tableau Cloud Manager에 로그인합니다.
2. 사이트 페이지로 이동합니다.
3. 수정할 사이트 옆에 있는 말줄임표 아이콘(**...**)을 클릭합니다.
4. 동작 메뉴에서 인증 유형을 선택하면 사이트의 인증 설정으로 리디렉션됩니다. 사이트 관리자로 사이트 인증을 구성하는 방법에 대한 자세한 내용은 [인증](https://help.tableau.com/current/online/ko-kr/security_auth.htm)을 참조하십시오.

사이트 관리자가 아닌 경우 필요한 역할을 할당하는 방법에 대한 지침이 있는 대화 상자가 표시됩니다. 사이트 인증 구성을 계속 진행하려면 사이트 관리자 Explorer 또는 사이트 관리자 Creator 역할을 가진 사이트 관리자여야 합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/tcm_auth_site_permission.png)

### 사이트 사용자에 대한 사용자 인증 할당

Cloud 관리자는 사이트 인증 설정을 직접 구성할 수 없습니다. 그러나 사이트에 여러 인증 방법이 설정된 경우 Tableau Cloud Manager의 사용자 페이지에서 사이트에 대한 사용자 인증을 수정할 수 있습니다. 자세한 내용은 [사용자의 사이트 멤버십 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm#manage-site-membership)를 참조하십시오.
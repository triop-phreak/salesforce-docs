---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7eb393967995e0b10b67ca9ed7341bc2a5c53ac4cd465b32f41806374280a625
title: 다단계 인증 및 Tableau Cloud
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_security_mfa.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_security_mfa.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38d94ebeef8fa05363b4f6b2f7efbb0e968aae16b26897ea401c8368b65ed713
description: Configure multi-factor authentication (MFA) for Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 다단계 인증 및 Tableau Cloud

[광범위한 Salesforce 에코시스템의 일부로](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ), 사이트 소유자는 소유자 본인과 다른 사용자의 계정 보안 메커니즘을 구성해야 합니다. 계정 보안을 설정하는 방법은 조직에서 사용할 수 있는 기술에 따라 달라집니다. 2022년 2월 1일부터 Tableau Cloud를 사용하려면 MFA 인증이 필요합니다. MFA는 로그인 보안을 강화하고 조직과 조직의 데이터를 보안 위협으로부터 보호하는 데 효과적인 도구입니다. 자세한 내용은 Salesforce 도움말에서 [Salesforce 다단계 인증 FAQ](https://help.salesforce.com/apex/HTViewSolution?urlname=Salesforce-Multi-Factor-Authentication-FAQ) 항목을 참조하십시오.

MFA 요구 사항을 충족하기 위해 SSO(Single Sign-On) IdP(ID 공급자)를 사용할 수 있습니다. IdP와 직접 연동하지 않는 경우 Tableau 및 MFA 기능을 통해 Tableau 인증용 MFA를 사용하도록 설정할 수 있습니다.

**중요:** Tableau 및 MFA 사용을 결정한 경우 이 항목을 전체적으로 검토하십시오. 특히 [잠긴 후 사이트 액세스 권한 다시 얻기](#mfa_lockedout)를 참조하십시오.

## 사용자 계정 및 다단계 인증

MFA(다단계 인증)는 사용자가 Tableau Cloud에 로그인할 때 두 개 이상의 정보(단계)를 제공하여 신원을 증명해야 하는 안전한 계정 인증 방법입니다. 첫 번째 단계는 사용자가 알고 있는 고유한 정보, 즉 사용자 이름 및 비밀번호입니다. 다른 단계는 인증 앱, 보안 키 또는 기본 제공 인증기와 같이 사용자가 보유하고 있는 확인 방법입니다.

MFA는 사용자가 Tableau Cloud에 로그인할 때 여러 가지 요소를 적용하여 피싱 공격 및 계정 탈취 같은 일반적인 위협의 성공을 더욱 어렵게 만듭니다. MFA는 로그인 보안을 강화하고 조직과 조직의 데이터를 보안 위협으로부터 보호하는 데 효과적인 도구입니다.

> **권장 방법 - SSO에서 MFA 사용:** 현재 보안을 강화하기 위해 조직의 SSO IdP를 MFA와 함께 사용하고 있다면 이를 계속 사용해야 합니다. 그렇지 않은 경우 MFA 요구 사항을 충족하기 위해 SSO를 사용하도록 사이트를 구성하고 SSO IdP를 통해 MFA를 사용해야 합니다. Google, Salesforce 또는 SAML 공급자에서 인증하도록 사이트 사용자를 구성할 수 있습니다.
> 
> **보조 방법 - Tableau 및 MFA:** SSO IdP와 직접 연동하지 않을 경우 또는 TableauID를 사용하는 경우, MFA와 Tableau 인증을 함께 사용하여 MFA 요구 사항을 충족할 수 있습니다. 이 기능을 사용하면 사이트에 성공적으로 인증되기 전에 확인 방법을 사용하는 추가 단계를 수행할 수 있습니다.
> 
> Tableau 및 MFA를 사용하는 경우 다음과 같은 확인 방법이 지원됩니다.
> 
> - Salesforce Authenticator 앱
> - Goolge Authenticator, Microsoft Authenticator 및 Authy를 비롯한 타사 TOTP(시간 기반 일회용 암호) 인증 앱
> - WebAuthn 또는 U2F를 지원하는 보안 키(예: Yubico YubiKey 또는 Google Titan Security Key)
> - 기본 제공 인증자(예: Touch ID, Face ID 및 Windows Hello)
> - 복구 코드(백업 전용)
> 
> **중요:** Tableau Desktop, Tableau Prep Builder, Tableau Bridge 및 Tableau Content Migration Tool에서 Tableau Cloud에 인증할 때는 WebAuthn 또는 U2F 및 기본 제공 인증자를 지원하는 보안 키를 사용할 수 없습니다. 이러한 확인 방법 중 하나가 등록된 경우 관리자(및 사용자)는 Tableau Cloud의 내 계정 설정 페이지에서 추가적인 확인 방법을 등록할 수 있습니다.
> 
> 지원되는 확인 방법을 비교하고 사용 시 요구 사항을 검토하려면 Salesforce 도움말의 [다단계 인증에 대한 확인 방법](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) 항목을 참조하십시오.

## Tableau 인증을 통해 MFA 사용

조직에서 SSO IdP와 직접 연동하지 않는 경우 기본 'Tableau 및 MFA' 인증을 통해 MFA 요구 사항을 충족할 수 있습니다. 자세한 내용은 [다단계 인증 및 Tableau Cloud 정보](https://help.tableau.com/current/online/ko-kr/security_auth.htm#mfa_requirement)을 참조하십시오.

'Tableau 및 MFA'를 요구하도록 사이트를 업데이트하지 않은 경우 다음 단계에 따라 MFA를 사용하도록 설정하십시오. YouTube의 [다단계 인증 시행 | Tableau Cloud(영문)](https://www.youtube.com/watch?v=U8909ayNKjI) 동영상에서도 이 프로세스의 개요를 볼 수 있습니다.

1. 사이트 관리자 자격 증명을 사용하여 Tableau Cloud에 로그인하고 사용자 페이지로 이동합니다.
2. 나열된 첫 번째 사용자 옆에서 다음을 수행합니다.
    
    1. 동작 메뉴를 클릭하고 인증을 선택한 다음 Tableau 및 MFA를 선택합니다.
        
        ![다단계 인증을 사용하거나 사용하지 않고 사용자를 인증할 수 있는 옵션이 있는 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/mfa_option_new_sites.png)
    2. 업데이트를 클릭하여 변경 내용을 저장합니다.
3. 사이트 관리자를 포함하여 나열된 각 사용자에 대해 2단계를 반복합니다.

사용자가 Tableau 사용자 이름 및 비밀번호를 사용하여 Tableau Cloud에 로그인하면 지원되는 확인 방법을 선택하라는 메시지가 표시됩니다. 확인 방법을 등록하고 관리하는 사용자 프로세스에 대한 자세한 내용은 [다단계 인증 등록](https://help.tableau.com/current/online/ko-kr/to_signin.htm#mfa_register_user)을 참조하십시오.

Tableau Bridge, tabcmd 2.0 및 Tableau REST API용 MFA 로그인 환경에 대한 개요는 YouTube의 [다단계 인증: 시행 이후 | Tableau Cloud](https://www.youtube.com/watch?v=8qMMEQZgMLM) 동영상을 참조하십시오.

### 사이트 관리자 계정에 대한 MFA 모범 사례

사용자에 대해 Tableau 및 MFA를 사용할 때 사이트 관리자 계정에 대해 다음 모범 사례를 권장합니다.

- **최소 두 가지 확인 방법 등록:** 각 사이트 관리자 계정에 대해 최소한 두 가지 이상의 확인 방법을 등록하여 사이트에서 잠길 위험을 줄이십시오. 예를 들어 주 확인 방법을 등록한 후에는 복구 코드 옵션을 추가하여 백업용으로 복구 코드 집합을 생성하는 것이 좋습니다.
- **사용자 및 MFA를 관리할 사이트 관리자 계정을 하나 이상 지정:** 사용자 및 MFA 설정을 관리할 수 있는 사용 권한이 있는 사이트 관리자 수준 계정(사이트 관리자 Creator 또는 사이트 관리자 Explorer)을 하나 이상 지정합니다. 이러한 이중 장치를 통해 다른 관리자가 사이트에서 잠겨 있는 경우 관리자 액세스가 지연되지 않도록 할 수 있습니다.

### 확인 방법 관리

관리자(및 사용자)는 내 계정 설정 페이지에서 확인 방법을 관리할 수 있습니다. MFA 확인 방법 관리 링크를 클릭한 후 복구 코드 추가를 포함하여 확인 방법을 더 추가하거나 제거할 수 있습니다.

![확인 방법 목록을 가리키는 구부러진 화살표입니다.](/tableau/current/ko-kr/online/ko-kr/Img/mfa_manage_methods.png)

### 복구 코드 정보 - 긴급 상황 대비 전용

잠금 시나리오의 위험을 줄이려면 MFA에 등록한 후 백업용으로 복구 코드 옵션을 추가하는 것이 좋습니다. 일반적인 MFA 확인 방법에 액세스할 수 없는 경우 긴급한 상황에서만 사용해야 하는 복구 코드를 통해 Tableau Cloud에 로그인할 수 있습니다. 복구 코드 옵션을 추가하면 Tableau Cloud에 로그인하는 데 사용할 수 있는 10개의 일회용 코드 목록이 생성됩니다.

**중요:** 

- 복구 코드 옵션을 추가한 후에는 코드 목록에 액세스할 수 없으므로 긴급 상황에서 코드를 사용할 수 있도록 이러한 코드를 즉시 복사하여 안전한 위치에 저장하십시오.
- 복구 코드는 기본 확인 방법이 아니므로, **백업** 전용으로만 사용해야 합니다. 대신, 복구 코드는 일반적인 MFA 확인 방법에 액세스할 수 없는 긴급한 상황에만 사용할 수 있습니다.

### 잠긴 후 사이트 액세스 권한 다시 얻기

**중요:** 사이트에서 잠기지 않도록 하려면 복구 코드 옵션을 등록하는 것이 좋습니다. 복구 코드는 긴급한 경우에만 사용해야 합니다.

일반적인 확인 방법에 모두 실패한 경우 사이트에 다시 액세스하려면 MFA 확인 방법을 재설정해야 합니다. MFA 확인 방법을 재설정하는 프로세스는 사용자의 역할과 하나 이상의 사이트에 속하는지 여부에 따라 다릅니다. 아래 표를 검토하여 다음 단계를 결정하십시오.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">사용자의 역할</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">대상 사용자</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">대상 사이트 멤버십</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">MFA 재설정 가능?</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">이유 또는 다음 단계</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">사이트 관리자</td><td rowspan="3" class="TableStyle-Basic-Border-BodyE-Column1-Body1">사이트 관리자 또는 사이트 사용자</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">단일 사이트</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">예</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">사용자</span> 페이지에서 확인 방법을 재설정합니다. 자세한 내용은 아래에서 <a href="#reset_verifiers" class="xref">확인 방법 재설정</a>을 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">다중 사이트, 동일한 테넌트</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">아니요</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">사이트 관리자는 다중 사이트 사용자의 MFA 확인 방법을 재설정할 수 없습니다. TCM Cloud 관리자만 다중 사이트 사용자에 대한 확인 방법을 재설정할 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/cloud_manager_auth.htm#reset_mfa" class="xref">확인 방법 재설정</a>을 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">다중 사이트, 다른 테넌트</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">아니요</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">보안상의 이유로 사이트 관리자 또는 TCM Cloud 관리자는 다중 테넌트의 사용자에 대한 확인 방법을 재설정할 수 없습니다. 자세한 내용은 아래의 <a href="#reset_verifiers_multi_tenant" class="xref">다중 테넌트의 사용자에 대한 확인 방법 재설정 정보</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">사이트의 사이트 관리자만</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">본인 자신</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">단일 사이트</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">아니요</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau 계정 관리자에게 문의하십시오. 자세한 내용은 아래에서 <a href="#reset_verifiers_only_admin" class="xref">유일한 사이트 관리자로 사이트 액세스 권한 다시 얻기</a>을 참조하십시오.</td></tr></tbody></table>

#### 확인 방법 재설정

사이트에 액세스할 수 있도록 하려면 Tableau Cloud의 사용자 페이지에서 Tableau 및 MFA 확인 방법을 재설정합니다.

**중요:** 보안상의 이유로 사이트 관리자는 단일 사이트에 속한 사용자의 확인 방법만 재설정할 수 있습니다. 그러나 Cloud 관리자이기도 한 경우 TCM(Tableau Cloud Manager)을 사용하여 여러 사이트 사용자의 [확인 방법을 재설정](https://help.tableau.com/current/online/ko-kr/cloud_manager_auth.htm#reset_mfa)할 수 있습니다. 이러한 요구 사항 중 하나를 충족하지 못하는 경우 Tableau 지원 팀에 연락하여 사용자의 확인 방법을 재설정하는 지원 사례를 제출할 수 있습니다. 자세한 내용은 기술 자료의 [Salesforce 도움말에서 지원받는 방법](https://help.salesforce.com/s/articleView?id=000393090&type=1)을 참조하십시오.

1. 사이트 관리자로 Tableau Cloud에 로그인합니다.
2. 사용자 페이지로 이동하고 사이트 액세스 권한을 다시 얻어야 하는 사용자를 선택합니다.
3. 동작 메뉴를 클릭한 다음 MFA 확인 프로그램 재설정을 선택합니다.
4. 사용자의 프로필 페이지에서 설정 탭을 클릭한 다음 MFA 확인 프로그램 재설정 단추를 클릭합니다.  
    **참고:** MFA 확인 프로그램 재설정 단추가 표시되려면 사용자의 인증 방법이 Tableau 및 MFA로 설정되어야 합니다.
5. MFA 확인 방법을 재설정한 후 사용자에게 연락하여 [다단계 인증 등록](https://help.tableau.com/current/online/ko-kr/to_signin.htm#mfa_register_user)에 설명된 절차에 따라 MFA를 다시 등록하도록 요청합니다.

**참고:** 다중 사이트의 사용자 또는 TCM(Tableau Cloud Manager) 사용자에 대한 확인 방법을 재설정하려는 Cloud 관리자는 [확인 방법 재설정](https://help.tableau.com/current/online/ko-kr/cloud_manager_auth.htm#reset_mfa)을 참조하십시오.

#### 유일한 사이트 관리자로 사이트 액세스 권한 다시 얻기

유일한 사이트 관리자이고 일반적인 모든 MFA 및 Tableau 확인 방법에 실패한 경우 Tableau 계정 관리자에게 문의해야 합니다.

Tableau Cloud에 다시 액세스하려면 Tableau에서 사용자의 신원을 수동으로 확인한 다음 확인 방법을 재설정해야 합니다. 원활한 계정 복구 프로세스를 보장하려면 다음 사항에 유의하십시오.

- Tableau에서는 TableauID 프로필([Tableau.com](http://tableau.com/))의 정보를 사용하여 사용자를 확인할 수 있습니다. 따라서 전화 번호와 같은 프로필 정보를 최신 상태로 유지하는 것이 중요합니다. TableauID 프로필 편집에 대한 자세한 내용은 Tableau 커뮤니티 사이트의 [Tableau 커뮤니티에서 이름, 제목 또는 이메일 주소 변경](https://community.tableau.com/s/changing-contact-information)을 참조하십시오.
- 프리미엄 지원이 있고 주말에 지원을 받아야 하는 경우 Tableau 지원 사례를 제출할 수 있습니다. 자세한 내용은 [웹 양식에서 사례 제출](https://kb.tableau.com/articles/HowTo/submitting-a-case-from-the-webform?lang=ko-kr) 기술 자료를 참조하십시오.

자세한 내용은 [Tableau Cloud에서 다단계 인증으로 Tableau ID에 대한 인증자 재설정](https://kb.tableau.com/articles/issue/reset-authenticator-for-tableau-id-with-multifactor-authentication?lang=ko-kr) 기술 자료를 참조하십시오.

#### 다중 테넌트의 사용자에 대한 확인 방법 재설정 정보

보안 모범 사례에 따라 여러 테넌트에 걸친 사이트에 속한 사용자의 경우, Tableau 및 MFA 확인 방법을 재설정하려면 Tableau 지원 팀에 문의해야 합니다.

Tableau 지원 팀에 문의하려면 [Salesforce 도움말에서 지원받는 방법](https://help.salesforce.com/s/articleView?id=000393090&type=1) 기술 자료에 설명된 단계를 따르십시오.
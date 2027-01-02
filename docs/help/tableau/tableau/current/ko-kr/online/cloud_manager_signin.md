---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 921bbf0c069a5cd12defa5a68f480a57d180f949e81775b4a5bd55e3f1e8fb18
title: Tableau Cloud Manager에 로그인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cloud_manager_signin.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cloud_manager_signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9899cc1ef5cab44efc8f5077adddeba886e5e388614cf68399fdd15c369042ab
description: Sign in to Tableau Cloud Manager and navigate between sites and tenants after authenticating.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Cloud Manager에 로그인

Cloud 관리자는 Tableau Cloud 로그인 페이지에서 TCM(Tableau Cloud Manager)에 로그인할 수 있습니다. 사이트나 테넌트 등 두 개 이상의 리소스에 액세스할 수 있는 경우 인증 후 사이트 선택 메뉴에서 리소스 간을 탐색할 수 있습니다. Cloud 관리자로 추가되면 TCM에 액세스할 수 있는 링크가 포함된 이메일을 받게 됩니다. 사용자 추가에 대한 자세한 내용은 [Tableau Cloud Manager로 사용자 관리](https://help.tableau.com/current/online/ko-kr/cloud_manager_users.htm)를 참조하십시오.

## 로그인 옵션 및 단계

TCM(Tableau Cloud Manager) 설정 방법에 따라 다음 방법(또는 _인증_ 유형) 중 하나를 사용하여 Cloud 관리자로 로그인합니다.

- **SSO(Single Sign-On)**
    
    SSO(Single Sign-On)는 사용자가 회사 내 다른 응용 프로그램에 사용하는 것과 동일한 사용자 이름 및 비밀번호(자격 증명)를 사용할 수 있도록 TCM을 구성했다는 의미입니다.
    
    SSO를 사용하는 경우 사용자의 자격 증명은 Tableau 외부의 타사 IdP(ID 공급자)를 통해 관리됩니다. TCM에 로그인하면 해당 IdP는 사용자가 승인된 사용자임을 Tableau Cloud에 알립니다. TCM은 Google, OIDC, Salesforce, 및 SAML을 통한 인증을 지원합니다.

- **Tableau 및 MFA**
    
    TableauID라고도 하는 Tableau 인증과 함께 MFA(다단계 인증)를 사용하면 Tableau 및 MFA 자격 증명과 확인 방법을 조합하여 TCM에 액세스할 수 있습니다.
    
    TableauID 자격 증명은 TCM에 액세스하는 데 사용되는 이메일 주소와 비밀번호로 구성되어 있습니다. 또한 이러한 자격 증명을 통해 Tableau 웹 사이트에 있는 백서 등의 다른 콘텐츠에 액세스할 수 있습니다. MFA를 등록한 후 확인 방법을 선택할 수 있습니다. 자세한 내용은 [다단계 인증 등록](#mfa-register-user)을 참조하십시오.

### TCM에 사용되는 자격 증명의 유형을 확인하는 방법

TCM(Tableau Cloud Manager)이 SSO(Single Sign-On) 자격 증명을 사용하도록 설정된 경우 Cloud 관리자가 사용자에게 그 사실을 통보하고, 사용자는 조직 내의 다른 응용 프로그램에 로그인할 때 사용하는 것과 동일한 사용자 이름과 비밀번호를 사용할 수 있습니다.

TCM이 SSO에 대해 설정되지 않은 경우 Tableau 및 MFA를 사용하여 로그인할 수 있습니다. 이 경우 TCM에 대한 이메일 초대장을 받게 됩니다. 이메일의 링크를 클릭하면 암호를 만들 수 있습니다. 이 이메일 주소와 암호가 사용자의 TableauID가 됩니다. 그러면 로그인할 때마다 신원을 확인할 수 있는 확인 방법을 하나 이상 등록하라는 메시지가 표시됩니다.

### Tableau Cloud Manager에 로그인

인증 유형에 따라 다음 중 하나를 수행합니다.

#### SSO의 경우

1. [Tableau Cloud Manager 로그인](https://cloudmanager.tableau.com/) 페이지에서 이메일 주소를 입력하고 로그인을 클릭합니다.
2. 액세스하려는 TCM(Tableau Cloud Manager)에 대한 URI(Uniform Resource Identifier)를 입력한 다음 계속을 클릭합니다. 인증을 완료할 수 있도록 ID 공급자의 로그인 양식으로 이동됩니다.
    
    URI는 TCM의 고유 식별자이며 인증 후 사이트 URL에 나타납니다. 예를 들어 https://**cloudmanageruri**.cloudmanager.tableau.com과 같습니다. TCM으로 빠르게 리디렉션하고 인증하려면 URL을 책갈피에 추가하면 됩니다.
    
    **참고:** Cloud Manager URI가 기억나지 않는 경우 URI 찾기를 클릭하고 지침에 따라 이메일 주소를 확인합니다. 확인 코드는 5분에 하나씩만 발급될 수 있습니다. 이메일이 표시되지 않으면 스팸 폴더에서 Tableau의 메시지를 확인하십시오. 여러 번 잘못 입력하면 코드가 만료될 수 있으므로 코드를 올바르게 입력해야 합니다. 확인되면 사용자 이름에 연결된 TCM 및 사이트 목록으로 리디렉션됩니다. 해당 클라이언트에서는 30일간 이메일 주소를 다시 확인하지 않아도 됩니다.

#### Tableau 및 MFA의 경우

1. [Tableau Cloud Manager 로그인](https://cloudmanager.tableau.com/) 페이지에서 이메일 주소와 비밀번호를 입력한 다음 로그인을 클릭합니다.
2. 액세스하려는 TCM(Tableau Cloud Manager)에 대한 URI(Uniform Resource Identifier)를 입력한 다음 계속을 클릭합니다.
3. 비밀번호를 입력하고 로그인을 클릭합니다.
4. 로그인 프로세스를 완료하려면 MFA 등록 중에 선택한 확인 방법을 사용하여 신원을 확인하라는 Tableau Cloud 메시지를 따릅니다.
    
    - 처음으로 TCM에 로그인하거나 MFA를 등록하는 경우 [다단계 인증 등록](#mfa-register-user)을 참조하십시오.
    - TCM에 로그인할 때 하나의 확인 방법(기본 제공 인증자, 보안 키 또는 복구 코드)만 등록한 경우 추가 백업 확인 방법을 등록하라는 메시지가 표시됩니다.

### 로그아웃

로그아웃하려면 페이지의 오른쪽 위에서 자신의 표시 이름을 선택하고 로그아웃을 선택합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/to_signout.png)

TCM(Tableau Cloud Manager)에서 Single Sign-On을 사용하는 경우 로그아웃 옵션이 표시되지 않으면 브라우저 탭이나 창을 닫으면 됩니다. 회사의 사용자 정보를 관리하는 ID 공급자 및 TCM이 단일 로그아웃을 지원하도록 구성되지 않은 경우 로그아웃 링크가 나타나지 않습니다.

## 로그인 자격 증명 저장

Tableau Cloud에서 사용자 이름을 기억하도록 하려면 로그인 페이지에서 아이디 저장을 선택합니다. 그러면 다음에 로그인할 때 사용자 이름이 입력되어 있습니다. 단, 비밀번호는 계속 입력해야 합니다.

SSO 인증의 경우 Tableau는 사용자 이름을 기억하고 기본 TCM(Tableau Cloud Manager)을 설정합니다. 다시 로그인하면 사용자 이름이 채워지고 Cloud Manager URI를 묻는 메시지가 표시되지 않고 인증을 위해 IdP로 리디렉션됩니다.

다음의 경우 두 시나리오 모두에서 기본 TCM이 대체됩니다.

- 다른 TCM에 로그인하고 아이디 저장을 다시 선택합니다.
- 특정 페이지를 가리키는 URL인 딥 링크를 사용하여 Tableau Cloud에 액세스하고 해당 TCM에 로그인할 때 아이디 저장을 선택합니다.

Tableau Cloud에서 사용자 정보를 삭제하려면 웹 브라우저의 쿠키를 지워야 합니다.

## 다단계 인증 등록

계정 보안을 보장하기 위해 모든 Tableau Cloud 계정에는 필수 보안 조치로 MFA(다단계 인증)가 필요합니다. MFA를 사용하도록 설정한 경우 Tableau Cloud Manager에 로그인할 때마다 신원을 확인하는 확인 방법을 하나 이상 등록해야 합니다.

MFA는 Tableau Cloud에 로그인할 때 "단계 요소"라고도 하는 두 개 이상의 정보를 제공하여 신원을 증명하도록 요구하는 보안 계정 인증 방법입니다. 첫 번째 요소는 Tableau Cloud에 로그인하는 데 사용하는 사용자 이름 및 비밀번호입니다(즉, TableauID 자격 증명). 추가 요소는 Salesforce Authenticator 또는 타사 TOTP(시간 기반 일회용 암호) 앱과 같은 인증 앱에서 생성된 코드입니다.

지원되는 확인 방법을 비교하고 사용 시 요구 사항을 검토하려면 Salesforce 도움말의 [다단계 인증에 대한 확인 방법](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm)을 참조하십시오.

중요:

- 대부분의 경우 Tableau Cloud의 확인 방법은 휴대폰에 설치해야 하는 모바일 인증 앱입니다.
- 복구 코드 옵션은 초기 확인 방법 집합을 등록한 후에만 사용할 수 있습니다.

MFA를 등록하려면 다음을 수행합니다.

1. 사용자 이름 및 비밀번호를 사용하여 Tableau Cloud Manager에 로그인합니다. MFA를 등록하라는 메시지가 표시됩니다.
2. 확인 방법을 선택합니다.
    
    예를 들어 Salesforce Authenticator를 클릭합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/mfa_methods_prompt.png)
3. 대화 상자의 단계에 따라 선택한 확인 방법을 Tableau Cloud 계정과 연결합니다.
    
    예를 들어 2단계에서 Salesforce Authenticator 앱을 선택한 경우 다음을 수행하라는 메시지가 표시됩니다.
    
    1. iOS 또는 Android 휴대기기에서 App Store 또는 Google Play에서 무료 Salesforce Authenticator 앱을 다운로드하여 설치합니다.
    2. 휴대기기에서 앱 설치가 완료되면 앱을 열고 계정 추가를 누릅니다.
    3. Tableau Cloud의 대화 상자에서 앱의 두 단어 구문을 입력하고 연결을 클릭합니다.
        
        ![](/tableau/current/ko-kr/online/ko-kr/Img/mfa_methods_sfauth_prompt.png)
4. 로그인 프로세스를 완료하기 위해 Tableau Cloud는 휴대기기에서 인증 앱을 통해 요청을 승인하라는 메시지를 표시합니다. 요청을 수락하면 신원을 확인할 수 있습니다. 그런 다음 Tableau Cloud Manager로 리디렉션됩니다.
    
    예를 들어 Salesforce Authenticator 확인 방법을 사용하는 경우 다음을 수행합니다.
    
    1. Tableau Cloud에 다음 메시지가 표시되면 휴대기기에서 푸시 알림에 응답합니다.
        
        ![](/tableau/current/ko-kr/online/ko-kr/Img/mfa_desktop_prompt.png)
    2. Salesforce Authenticator 앱에서 요청 세부 정보가 올바른지 확인합니다.
    3. 승인을 누릅니다. Tableau Cloud Manager로 리디렉션됩니다.
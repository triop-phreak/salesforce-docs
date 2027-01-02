---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f34d85397969b99095455aeaced52e4d7e48cbacc9ad37565c74699772344461
title: OneDrive 및 SharePoint Online
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_onedrive.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_onedrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44344b7b7ccab824d53f68d27cd87cf6e5ef302e82d2e744d64ce41dd1a75b96
description: Connect Tableau to OneDrive and SharePoint Online document libraries and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# OneDrive 및 SharePoint Online

이 문서에서는 Tableau를 OneDrive 및 SharePoint Online 문서 라이브러리 데이터에 연결하는 방법과 데이터 원본을 설정하는 방법에 대해 설명합니다.

Tableau 버전 2024.2부터 OneDrive 및 SharePoint Online 커넥터가 테넌트별 연결과 사용자 지정 연결을 지원합니다. 이전 버전(2024.1 이하)의 경우 Tableau에 대한 연결이 제대로 작동하려면 Microsoft 측의 응용 프로그램 연결을 다중 테넌트로 구성해야 합니다.

## 시작하기 전에

시작하기 전에 다음 작업을 완료하십시오.

1. Microsoft 계정의 이메일 주소와 비밀번호를 준비합니다.
2. Microsoft Graph API에 대한 위임된 사용 권한을 Azure AD에 추가합니다.
3. Tableau가 다음 API(응용 프로그램 프로그래밍 인터페이스) 사용 권한을 사용하여 OneDrive 및 SharePoint Online 문서 라이브러리의 파일에 액세스하는 데 동의합니다.
    - `Files.Read.All`
    - `Sites.Read.All`
    - `User.Read`
    - `offline_access`
4. OAuth 인스턴스 URL(엔드포인트)과 테넌트 ID를 찾아 기록합니다.
    - 아직 테넌트 ID가 없는 경우 Microsoft Entra 관리자에게 문의하십시오. 더 많은 기술적인 정보는 Microsoft 도움말에서 [앱의 OpenID 구성 문서 URI 찾기](https://learn.microsoft.com/ko-kr/entra/identity-platform/v2-protocols-oidc#find-your-apps-openid-configuration-document-uri)를 참조하십시오.
    - 도메인(끝점)을 결정하는 방법에 대한 정보는 [Microsoft Entra 인증 엔드포인트](https://learn.microsoft.com/ko-kr/entra/identity-platform/authentication-national-cloud#azure-ad-authentication-endpoints)를 참조하십시오.
    - Tableau에서 사용하는 형식은 `https://[endpoint]/[tenantID]`입니다. 예를 들면 다음과 같습니다.  
        `https://login.microsoftonline.com/common`  
        `https://login.microsoftonline.com/690b6114-8fc7-4554-b27b-acc18e6fc5cd`

## 권장 사항

회사의 IT 정책을 사용하도록 사용자 지정 OAuth 클라이언트 설정

사용자 지정 OAuth 클라이언트를 사용하면 자체 IT 정책에 따라 OAuth 구성을 완전히 제어할 수 있습니다. 자체 OAuth 클라이언트를 사용하는 옵션을 통해 관리자는 Tableau 해제 주기와 Tableau의 OAuth 클라이언트 순환 일정 관리 업무에서 해방됩니다. 자체 OAuth 클라이언트를 구성하는 방법에 대한 자세한 내용은 Tableau Server 설명서의 [OAuth에 대해 Azure AD 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_azure_ad.htm#custom) 및 Tableau Cloud 설명서의 [OAuth 연결](https://help.tableau.com/current/online/ko-kr/protected_auth.htm)을 참조하십시오.

## 연결한 후 데이터 원본 설정

**참고**: Tableau에서 지원되는 파일 형식은 Excel, .csv/텍스트 및 JSON입니다.

1. Tableau를 시작하고 연결에서 OneDrive 및 **SharePoint** **Online**을 선택합니다. OAuth 인스턴스 URL 대화 상자가 열리면 다음 중 하나를 수행할 수 있습니다.
    1. 일반적인 OAuth 인증을 사용하려면 URL의 기본값(https://login.microsoftonline.com/common)을 그대로 둡니다.
    2. 인증에 사용자 지정 URL을 사용하려면 Microsoft OAuth에 대해 구성한 URL을 입력합니다.  
        ![Oauth 인스턴스 URL 대화 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/onedrive_oauth_url.png)
2. 기본 브라우저에서 열리는 탭에서 다음을 수행합니다.
    1. 이메일 주소를 입력하고 다음을 선택합니다.
    2. 비밀번호를 입력한 다음 로그인을 선택합니다.
    3. 예를 선택하여 Tableau가 OneDrive 파일 및 SharePoint Online 문서 라이브러리 파일에 액세스하도록 허가합니다.
    4. 브라우저 패널을 닫으라는 알림이 나타나면 창을 닫습니다.
    5. 연결할 파일을 검색하거나 선택한 다음 **연결**을 선택합니다. 파일은 3개 범주 중 하나에 포함될 수 있습니다.
        - OneDrive(개인 파일): 사용자가 소유한 파일
        - OneDrive(내게 공유된 항목): 다른 소유자가 공유한 파일
            
            **참고:** OneDrive(내게 공유된 항목)는 OneDrive 개인 계정에서 사용할 수 없습니다.
        - SharePoint 사이트: SharePoint Online 문서 라이브러리에서 사용자가 액세스할 수 있는 파일
3. 데이터 원본 페이지에서 다음을 수행합니다.
    1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다. 예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.
    2. 분석을 시작하려면 시트 탭을 선택합니다.

참고: Tableau는 OneDrive 또는 SharePoint Online 문서 라이브러리에서 피벗 테이블을 지원하지 않습니다.

## 데이터 해석기를 사용하여 데이터 지우기

분석할 데이터 원본을 최적화할 수 있는 경우 데이터 해석기를 사용하라는 메시지가 표시됩니다. 데이터 해석기는 하위 테이블을 검색하며, 이 하위 테이블을 사용하여 분석의 후속 단계에서 문제를 일으킬 수 있는 고유한 서식을 제거할 수 있습니다. 데이터 정리에 대한 자세한 내용은 [데이터 해석기를 사용하여 Excel, CSV, PDF 및 Google 스프레드시트의 데이터 정리](https://help.tableau.com/current/pro/desktop/ko-kr/data_interpreter.htm)를 참조하십시오.

Tableau Prep의 데이터 해석기는 직접 Microsoft Excel 연결만 지원합니다. 클라우드 드라이브에 저장된 Excel 파일에는 현재 데이터 해석기를 사용할 수 없습니다. 자세한 내용은 Tableau Prep 도움말의 [데이터에 연결](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm?#considerations-when-using-builtin-connectors) 항목에서 "Microsoft Excel 데이터에 연결하고 데이터 해석기로 정리"를 참조하십시오.

## OneDrive 및 SharePoint Online 문제 해결

### 여러 계정에 대한 연결

웹 작성을 사용하거나 웹에 게시하는 경우 동일한 통합 문서에서 여러 OneDrive 계정을 사용할 수 없습니다. Desktop에서는 여러 계정에 연결할 수 있습니다.

### Internet Explorer 11 및 Edge를 사용한 웹 작성

Internet Explorer 11 및 Edge에서는 보안되지 않은 연결(http)을 사용하여 서버에 액세스할 수 없습니다. 보안 연결(https)을 사용하거나 다른 브라우저로 전환하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.
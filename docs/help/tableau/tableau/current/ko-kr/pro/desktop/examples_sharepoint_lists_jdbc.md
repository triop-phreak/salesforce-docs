---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e2d9948e1bc891c518880d16c664eeb99ce99f652544d72d1adeabd2b62a1d1
title: SharePoint 목록(JDBC)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/examples_sharepoint_lists_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/examples_sharepoint_lists_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4af0ba3d441f7a377edfecae4b5e5b0e46ebf126e2c2b0f18b865a2f801b7bfd
description: Connect Tableau to the SharePoint Lists (JDBC) driver and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SharePoint 목록(JDBC)

이 문서에서는 Tableau를 SharePoint 목록(JDBC) 드라이버에 연결하고 데이터 원본을 설정하는 방법에 대해 설명합니다.

**참고:** SharePoint 목록 JDBC 커넥터를 사용하려면 Tableau 2022.3 이상과 SharePoint 목록 JDBC 드라이버가 필요합니다.

## 연결 준비

시작하기 전에 다음과 같은 연결 정보를 수집하십시오.

- 연결하려는 목록이 포함된 SharePoint 사이트에 대한 URL
- SharePoint 서버 버전(온프레미스 또는 SharePoint Online)
- 인증 방법: Azure AD, 타사 SSO 또는 통합 인증
- 사용자 이름 또는 이메일 주소, 비밀번호 및 SSO 도메인(선택적으로 필요한 경우)

### 필요한 API 사용 권한

SharePoint에서 Tableau에 다음 API(응용 프로그래밍 인터페이스) 사용 권한을 부여하십시오.

- profile
- openid
- email
- AllSites.Manage
- offline\_access
- User.Read

### 사용자 지정 OAuth 클라이언트 사용

Tableau에서는 자체 IT 정책에 따라 OAuth 구성을 완전히 제어할 수 있도록 사용자 지정 OAuth 클라이언트를 설정할 것을 권장합니다. 자체 OAuth 클라이언트를 사용하는 옵션을 통해 관리자는 또한 Tableau 해제 주기와 Tableau의 OAuth 클라이언트 순환 일정 관리 업무에서 해방됩니다. 자체 OAuth 클라이언트를 구성하는 방법에 대한 자세한 내용은 [사이트에 대해 사용자 지정 OAuth 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_azure_ad.htm#custom)을 참조하십시오.

### 필요한 드라이버

이 커넥터가 데이터베이스와 통신하려면 드라이버가 필요합니다. 컴퓨터에 드라이버가 설치되어 있지 않으면 연결 대화 상자에 드라이버 링크 및 설치 지침을 찾을 수 있는 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에 대한 링크와 함께 메시지가 표시됩니다.

### Tableau Server에서 SharePoint 목록(JDBC) 구성

Tableau Server를 사용하는 경우 먼저 각 서버 노드에 커넥터와 드라이버를 모두 설치해야 합니다.

1. 패키지된 Sharepoint 목록(JDBC) Tableau 커넥터(TACO) 파일 또는 'cdata.sharepoint.taco'를 [Tableau Exchange](https://exchange.tableau.com/en-GB/products/728)에서 다운로드합니다.
2. .taco 파일을 Tableau Server 인스턴스의 각 노드에서 다음 디렉터리로 이동합니다.

- **Windows**: C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\vizqlserver\\Connectors
- **Linux**: \[Tableau Server 설치 디렉터리\]/data/tabsvc/vizqlserver/Connectors

1. [Tableau 드라이버 센터](https://www.tableau.com/ko-kr/support/drivers)에서 SharePoint 목록(JDBC) 드라이버를 다운로드하고 설치합니다. JDBC 드라이버(data.tableau.sharepoint.jar)는 Tableau Server 인스턴스의 각 노드에서 다음 디렉터리에 배치되어야 합니다.

- **Windows**: C:\\Program Files\\Tableau\\Drivers
- **Linux**: /opt/tableau/tableau\_driver/jdbc

1. Tableau Server를 다시 시작합니다.
2. SharePoint 목록(JDBC)과 함께 OAuth를 사용하려는 경우 Tableau Server의 일부 추가 구성이 필요합니다. 자세한 내용은 [OAuth 및 최신 인증에 대해 Azure AD 구성](https://help.tableau.com/current/server/ko-kr/config_oauth_azure_ad.htm)을 참조하십시오.

## 연결한 후 데이터 원본 설정

1. Tableau를 시작하고 **연결**에서 **SharePoint 목록(JDBC)**을 선택합니다.
2. 서버 텍스트 상자에 **SharePoint URL**을 입력합니다.
3. **버전**을 **온프레미스** 또는 **SharePoint Online** 중에서 선택합니다.
4. **인증** 방법을 선택합니다. **Azure AD**, **사용자 이름 및 비밀번호**, **NTLM**, **ADFS** 또는 **기본** 중에서 선택합니다.
5. Azure AD를 선택한 경우 **로그인**을 선택합니다.
6. 다른 인증 방법의 경우 필요한 정보를 입력한 다음 **로그인**을 선택합니다.

다음으로, , 데이터 원본 페이지에서 다음을 수행합니다.

1. (선택 사항) 페이지 상단에서 기본 데이터 원본 이름을 선택한 다음 Tableau에서 사용할 고유한 데이터 원본 이름을 입력합니다.

예를 들어 데이터 원본을 사용하는 다른 사용자가 어떤 데이터 원본에 연결해야 하는지를 쉽게 알 수 있는 데이터 원본 명명 규칙을 사용하십시오.

1. 분석을 시작하려면 시트 탭을 선택합니다.

## Mac 로그인

Mac에서 Tableau Desktop을 사용할 경우 연결할 서버 이름을 입력할 때 mydb 또는 mydb.test와 같은 상대적인 도메인 이름 대신 mydb.test.ourdomain.lan과 같은 정규화된 도메인 이름을 사용하십시오.

다른 방법으로, Mac 컴퓨터의 도메인 검색 목록에 도메인을 추가합니다. 이렇게 하면 연결할 때 서버 이름만 제공하면 됩니다. 도메인 검색 목록을 업데이트하려면 시스템 환경 설정 > 네트워크 > 고급으로 이동한 후 DNS 탭을 엽니다.

Mac의 경우 두 인증 방법 모두에서 사용자 이름과 비밀번호를 입력해야 연결할 수 있습니다.

## 데이터 새로 고침

Tableau는 SharePoint 목록에 대해 라이브 연결이 아닌 추출 연결만 지원합니다. 추출 항목을 새로 고침하여 데이터를 업데이트할 수 있습니다. 증분 새로 고침은 지원되지 않습니다. 자세한 내용은 [추출 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_refresh.htm)을 참조하십시오. 새로 고침 일정에 대한 자세한 내용은 [통합 문서를 게시할 때 추출 새로 고침 예약](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_schedules.htm)을 참조하십시오.

## 참고 항목

- [데이터 원본 설정](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_prepare.htm) – 이 데이터 원본에 더 많은 데이터를 추가하거나 데이터를 분석할 수 있도록 준비합니다.
- [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm) – 데이터 분석을 시작합니다.
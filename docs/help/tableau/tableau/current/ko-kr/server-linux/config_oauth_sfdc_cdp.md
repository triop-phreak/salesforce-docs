---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4169e914602c5d137b644389c2371aeaa71a39989a244f33d062c9d9983e8c1e
title: Tableau Server를 Salesforce Data Cloud에 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_oauth_sfdc_cdp.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_oauth_sfdc_cdp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1cc250c6f1b4e6694da2518af665d5cadf949b4fdb8dc5857a080d4722c794c
description: Connect Tableau Server to Salesforce Data Cloud (Data 360) using OAuth and the JDBC driver.
products:
  - Data Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server를 Salesforce Data Cloud에 연결

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

Salesforce Data Clou 커넥터는 Tableau Desktop 및 Tableau Prep 2023.2 버전용으로, Tableau Cloud 2023년 6월 버전용으로 그리고 Tableau Server 2023.3 버전용으로 출시되었습니다. 이 커넥터를 사용하면 Tableau가 Data Cloud에 원활하게 연결되며 Tableau Desktop, Tableau Cloud, Tableau Server 및 Tableau Prep에서 사용할 수 있습니다. 이전 CDP 커넥터에 비해 Salesforce Data Cloud 커넥터는 연결이 더 쉽고, API 이름 대신 개체 레이블을 표시하며, 가속화된 쿼리로 구동됩니다.

**참고:** Data Cloud의 이전 명칭은 CDP(Customer Data Platform)였습니다. CDP 커넥터는 Tableau Server 2023.3에서 사용 중단되었고, Tableau Server 2024.2에서는 사용할 수 없게 되었으며, Tableau Server 2025.1 이상에서 완전히 제거됩니다. CDP 커넥터를 사용하는 기존 자산은 Salesforce Data Cloud 커넥터를 사용하여 다시 만들어야 합니다.

Tableau Server 2023.1 이하를 사용하는 경우 [Tableau Server(버전 2023.1 이하)](#Tableau)를 참조하십시오.

## Tableau Server(버전 2023.3 이상)

### 1단계: Salesforce에서 앱 통합 사용

Tableau를 Salesforce와 통합하려면 Salesforce에서 응용 프로그램 통합을 먼저 구성해야 합니다. 외부 클라이언트 앱을 사용하는 것이 좋습니다. 사용 가능한 경우 Salesforce 연결된 앱을 사용할 수 있습니다.

#### 외부 클라이언트 앱 만들기(권장)

2026년 봄 릴리스부터 Salesforce에서 외부 클라이언트 앱은 차세대 연결된 앱이며 Tableau와 Salesforce 통합을 사용하도록 설정하는 데 권장됩니다.

1. Salesforce.com 개발자 계정에 로그인하고 페이지의 오른쪽 위에 있는 사용자 이름을 클릭한 다음 설정을 선택합니다.
2. 왼쪽 탐색 패널의 앱 아래에서 앱 관리자를 선택합니다.
3. Lightning Experience 앱 관리자에서 새로운 외부 클라이언트 앱을 클릭합니다.
4. 외부 클라이언트 앱 관리자에서 고객 키, 고객 암호 및 콜백 URL을 구성합니다. 이는 2단계에서 필요한 구성입니다.
5. 만들기를 클릭합니다.
6. 앱을 만든 후 설정 탭을 선택합니다.
7. OAuth 설정에서 소비자 키 및 암호를 확인합니다.

마치면 **2단계: Salesforce.com OAuth에 대해 Tableau Server 구성**으로 이동합니다.

외부 클라이언트 앱을 만드는 방법에 대한 자세한 내용은 Salesforce 도움말에서 [외부 클라이언트 앱 만들기](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)를 참조하십시오.

#### Salesforce 연결된 앱 만들기(사용 중단됨)

> [!WARNING]
> 
> **중요:** Salesforce의 2026년 봄 릴리스부터 연결된 앱 만들기가 제한됩니다. 2026년 봄 릴리스 이후에도 기존 연결된 앱을 계속 사용할 수 있지만 외부 클라이언트 앱을 사용하는 것이 가장 좋습니다. 자세한 내용은 Salesforce 도움말에서 [2026년 봄 릴리스에서 더 이상 연결된 앱을 새로 만들 수 없음](https://help.salesforce.com/s/articleView?id=005228017&type=1), [외부 클라이언트 앱 만들기](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) 및 [연결된 앱에서 외부 클라이언트 앱으로의 마이그레이션](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)을 참조하십시오.

Salesforce Data Cloud 커넥터를 사용하려면 Salesforce에서 연결된 앱을 만들어야 합니다.

Salesforce Data Cloud 커넥터와 Salesforce 커넥터 둘 다 동일한 연결된 앱을 공유합니다. 따라서, Salesforce 커넥터를 이미 사용하고 있는 경우 기존 연결된 앱에 7단계에 나열된 세 가지 Customer Data Platform 범위만 추가하면 됩니다.

일반적인 단계는 Salesforce 도움말에서 [기본 연결된 앱 설정 구성](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5)을 참조하십시오. 또는 아래에 설명된 절차를 따릅니다.

1. Salesforce.com 개발자 계정에 로그인하고 오른쪽 위에 있는 사용자 이름을 클릭한 다음 설정을 선택합니다.
2. 왼쪽 탐색 패널의 앱 아래에서 '외부 클라이언트 앱'을 검색한 다음 외부 클라이언트 앱 설정을 선택합니다.
3. 새로 연결된 앱을 클릭합니다.
4. Basic Information(기본 정보)에서 앱 이름을 지정하고 API 필드 탭으로 이동합니다. 올바른 형식으로 자동 입력되면 앱의 담당자 이메일을 입력합니다.
5. API \[Enable OAuth Settings\](https://help.tableau.com/current/server-linux/ko-kr/API/[OAuth 설정 사용\]) 섹션에서 Enable OAuth Settings(OAuth 설정 사용)를 선택합니다.
6. 나타난 새 OAuth 설정에서 Callback URL(콜백 URL)에 대해 `https` 프로토콜을 사용하는 서버의 정규화된 도메인 이름을 입력하고 URL 끝에 `auth/add_oauth_token` 텍스트를 추가합니다.  
    예를 들면 다음과 같습니다.  
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. 다음 항목을 Available OAuth Scopes(사용 가능한 OAuth 범위)에서 Selected OAuth Scopes(선택된 OAuth 범위)로 이동합니다.
    - ID URL 서비스 액세스(id, profile, email, address, phone)
    - API를 통해 사용자 데이터 관리(api)
    - 언제든지 요청 수행(refresh\_token, offline access)
    - Customer Data Platform 데이터에서 ANSI SQL 쿼리 수행(cdp\_query\_api)
    - Customer Data Platform 프로필 데이터 관리(cdp\_profile\_api)
    - Customer Data Platform 수집 API 데이터 관리(cdp\_ingest\_api)
8. 저장을 클릭합니다.

앱을 저장하면 API 섹션에 Tableau Server를 구성하는 데 사용할 다음 ID가 입력됩니다.

- 소비자 키
- 소비자 암호
- 콜백 URL

### 2단계: Salesforce.com OAuth에 대해 Tableau Server 구성

Salesforce에서 연결된 앱을 만들고 고객 키, 고객 암호 및 콜백 URL을 확인한 후에는 Salesforce 데이터 연결과 출력 및 Einstein Discovery에 대해 Tableau Server를 구성할 수 있습니다.

1. Tableau Server 컴퓨터의 명령 프롬프트에서 다음 명령을 실행합니다.  
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`  
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`  
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (선택 사항) 기본 로그인 서버를 변경하려면 다음 명령을 입력합니다.  
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. 다음 명령을 입력하여 변경 사항을 적용합니다.  
    `tsm pending-changes apply`  
    보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 pending-changes apply 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다. 자세한 내용은 tsm pending-changes apply를 참조하십시오.

## 사이트에 대해 사용자 지정 OAuth 구성

설정 지침은 [OAuth 연결](https://help.tableau.com/current/server-linux/ko-kr/protected_auth.htm#configure-custom-oauth-for-a-site) 항목을 참조하십시오.

## Tableau Server(버전 2023.1 이하)

> [!WARNING]
> 
> **중요:** Customer Data Platform은 2023년 10월에 사용 중단되었고, Tableau Server 2024.2에서 사용할 수 없게 되었으며, Tableau Server 2025.1 이상에서 완전히 제거됩니다. CDP 커넥터를 사용하는 자산을 사용하는 경우, Tableau는 대신 Salesforce Data Cloud 커넥터를 업그레이드하여 사용할 것을 강력히 권장합니다.

이 섹션에서는 OAuth 인증을 통해 Tableau Server에서 Salesforce Customer Data Platform에 연결하는 방법을 설명합니다.

이 섹션에 설명된 단계는 Tableau Server에서 Salesforce Customer Data Platform을 사용할 때 필요합니다.

### 1단계: 커넥터 설정

1. [Tableau Exchange 커넥터](https://extensiongallery.tableau.com/ko-kr/products/270) 사이트에서 최신 Salesforce Customer Data Platform 커넥터(Salesforce\_CDP.taco 파일)를 다운로드합니다.
2. .taco 파일을 Tableau 커넥터 폴더로 이동합니다.

- Windows: `C:\Users[Windows User]\Documents\My Tableau Repository\Connectors`
- Linux: `/opt/tableau/connectors` 또는 `/var/opt/tableau_server/data/tabsvc/vizqlserver/Connectors/`

1. Tableau Server를 다시 시작합니다.

### 2단계: Customer Data Platform JDBC 드라이버 설치

**참고:** Server용 Tableau 버전 2023.1은 JDBC 드라이버 버전 18 이상과만 호환됩니다.

1. Salesforce CDP GitHub 사이트([https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases))에서 최신 JDBC 드라이버(Salesforce-CDP-jdbc-\[version\].jar 파일)를 다운로드합니다.
2. 다운로드한 Salesforce-CDP-jdbc-\[version\].jar 파일을 다음 위치로 이동합니다.

- Windows: `C:\Program Files\Tableau\Drivers`
- Linux: `/opt/tableau/tableau_driver/jdbc`

### 3단계: Salesforce의 연결된 앱 만들기

> [!WARNING]
> 
> **중요:** Salesforce의 2026년 봄 릴리스부터 연결된 앱 만들기가 제한됩니다. 2026년 봄 릴리스 이후에도 기존 연결된 앱을 계속 사용할 수 있지만 외부 클라이언트 앱을 사용하는 것이 가장 좋습니다. 자세한 내용은 Salesforce 도움말에서 [2026년 봄 릴리스에서 더 이상 연결된 앱을 새로 만들 수 없음](https://help.salesforce.com/s/articleView?id=005228017&type=1), [외부 클라이언트 앱 만들기](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) 및 [연결된 앱에서 외부 클라이언트 앱으로의 마이그레이션](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)을 참조하십시오.

API 범위를 만든 후 연결된 앱을 만드십시오. 일반적인 단계는 Salesforce 도움말에서 [기본 연결된 앱 설정 구성](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5)을 참조하십시오. 또는, 아래에 설명된 단계를 따라 Tableau Server의 OAuth 위임을 처리합니다.

1. Salesforce Customer Data Platform 계정에 관리자로 로그인하고 오른쪽 위에 있는 사용자 이름을 클릭한 다음 Setup(설치)를 선택합니다.
2. 왼쪽 탐색 패널의 앱 아래에서 '외부 클라이언트 앱'을 검색한 다음 외부 클라이언트 앱 설정을 선택합니다.
3. 새로 연결된 앱을 클릭합니다.
4. Basic Information(기본 정보)에서 연결된 앱의 이름(예: Example.com)을 지정하고 API 필드 탭으로 이동합니다. 올바른 형식으로 자체 입력되면 앱의 연락처 이메일 주소를 입력합니다.
5. API \[Enable OAuth Settings\](https://help.tableau.com/current/server-linux/ko-kr/API/[OAuth 설정 사용\]) 섹션에서 Enable OAuth Settings(OAuth 설정 사용)를 선택하고 다음을 수행합니다.
    
    1. 나타난 새 OAuth 설정에서 Callback URL(콜백 URL)에 대해 `https` 프로토콜을 사용하여 Tableau Server의 FQDN(정규화된 도메인 이름)을 입력하고 URL 끝에 `/auth/add_oauth_token` 텍스트를 추가합니다.
        
        예: `https://example.com/auth/add_oauth_token`
    2. 다음 항목을 Available OAuth Scopes(사용 가능한 OAuth 범위)에서 Selected OAuth Scopes(선택된 OAuth 범위)로 이동합니다.
        
        - API를 통해 사용자 데이터 관리(api)
        - 언제든지 자동으로 요청(refresh\_token, offline\_access)
        - Customer Data Cloud 프로필 데이터 관리(cdp\_profile\_api)
        - Customer Data Platform 데이터에서 ANSI SQL 쿼리 수행(cdp\_query\_api)
6. 작업을 마쳤으면 Save(저장)를 클릭합니다.
7. App Manager(앱 관리자) 목록에서 연결된 앱으로 이동하고 드롭다운 화살표를 클릭한 다음 Manage(관리)를 선택합니다.

앱을 저장하면 API (Enable OAuth Settings)(API(OAuth 설정 사용)) 섹션에 Tableau Server를 구성하는 데 사용할 다음 ID가 입력됩니다.

- 소비자 키
- 소비자 암호
- 콜백 URL
    
    **참고:** 나중에 사용할 수 있도록 소비자 키, 암호 및 콜백 URL을 저장하십시오.

## Customer Data Platform에서 OAuth 사용

1) 서버에 구성된 OAuth 클라이언트를 재정의하거나 2) 고유한 OAuth 클라이언트가 필요한 데이터에 대한 안전한 연결을 지원하려면 사용자 지정 OAuth 클라이언트를 구성하는 것이 좋습니다.

Salesforce에서 연결된 앱을 만들고 소비자 키, 소비자 암호 및 콜백 URL을 확인한 후에는 Customer Data Platform OAuth 연결에 대해 Tableau Server를 구성할 수 있습니다. 시작하려면 다음 정보를 수집합니다.

- **소비자 키:** Tableau에서 클라이언트 ID라고 하는 소비자 키는 4단계 끝의 절차에서 생성됩니다. 다음 tsm 명령에서 `[your_consumer_key]`에 이 값을 사용합니다.
- **소비자 암호:** Tableau에서 클라이언트 암호라고 하는 소비자 암호는 4단계 끝의 절차에서 생성됩니다. 다음 tsm 명령에서 `[your_consumer_secret]`에 이 값을 사용합니다.
- **콜백 URL:** Tableau에서 리디렉션 URL이라고 하는 콜백 URL은 Tableau Server URL `https://example.com`에 "`/auth/add_oauth_token`"이 추가된 것입니다. 다음 tsm 명령에서 `[your_callback_url]`에 이 값을 사용합니다.
- **구성 ID:** 다음 tsm 명령에서 `oauth.config.id` 매개 변수에 대한 값입니다. `customer_360_audience`

##### TSM 명령을 사용하여 OAuth 설정

다음 tsm 명령을 실행하여 OAuth를 구성합니다.

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"customer_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}]" --force-keys`

`tsm pending-changes apply`

##### 여러 커넥터 설정

여러 커넥터를 설정해야 하는 경우 단일 명령에 모든 커넥터를 포함해야 합니다. 예를 들면 다음과 같습니다. 

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"custom_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}, {\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### 1단계: OAuth 클라이언트 ID 및 클라이언트 암호 등록

사용자 지정 OAuth 클라이언트를 사이트에 등록하려면 다음 절차를 완료하십시오.

1. 사이트 관리자 자격 증명을 사용하여 Tableau Server에 로그인하고 **설정** 페이지로 이동합니다.
2. **OAuth 클라이언트 레지스트리**에서 **OAuth 클라이언트 추가** 단추를 선택합니다.
3. **연결 유형**으로 Customer Data Platform을 선택합니다.
4. OAuth 공급자로 **사용자 지정 IDP**를 선택합니다.
5. **클라이언트 ID**를 입력합니다.
6. **클라이언트 암호**를 입력합니다.
7. **리디렉션 URL**을 입력합니다.
8. OAuth 구성 파일 선택에서 **파일 선택** 단추를 선택하고 구성 파일을 업로드합니다.
9. **OAuth 클라이언트 추가** 단추를 선택하여 등록 프로세스를 완료합니다.
10. 설정 페이지의 맨 아래 또는 맨 위에 있는 저장 단추를 선택하여 변경 내용을 저장합니다.

### 2단계: 저장된 자격 증명의 유효성 검사 및 업데이트

중단 없는 데이터 액세스를 보장하려면 관리자(및 사이트 사용자)가 이전에 저장된 자격 증명을 삭제하고 다시 추가해야 합니다.

1. 내 계정 설정 페이지로 이동합니다.
2. **데이터 원본의 저장된 자격 증명** 아래에서 저장된 기존 자격 증명 옆의 **삭제**를 선택합니다.
3. 동일한 커넥터 옆에 있는 **추가**를 선택합니다.
4. 안내 메시지에 따라 Customer Data Platform 커넥터에 연결합니다.
5. **저장**을 선택합니다.

### 3단계: 사용자에게 저장된 자격 증명을 업데이트하도록 알림

사이트 사용자에게 알려 Customer Data Platform 커넥터에 대해 저장된 자격 증명을 업데이트하도록 하십시오. 사이트 사용자는 데이터 연결을 위한 저장된 자격 증명 관리에 설명된 절차를 사용하여 저장된 자격 증명을 업데이트할 수 있습니다.

##### 참고 항목

- Salesforce 도움말: [Customer Data Platform에서 Tableau 설정](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=ko_KR)
- Salesforce 도움말: [Tableau에서 Customer Data Platform 활성화](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=ko_KR)
- Salesforce 도움말: [Tableau의 Customer Data Platform 데이터 사용](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=ko_KR)
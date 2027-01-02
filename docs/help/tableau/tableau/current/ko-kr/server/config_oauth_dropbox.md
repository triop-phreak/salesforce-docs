---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d392be33a6192d3a7105a62680c443ede38be66e3564fdc23b72e38d4dd40f0d
title: Dropbox에 대한 OAuth 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/config_oauth_dropbox.md
canonical_url: https://help.tableau.com/current/server/ko-kr/config_oauth_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d296c6fec50d10ade81144718c930ca679cb551759cc0b08d4911a687fe624b
description: Set up OAuth authentication for Dropbox data sources on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Dropbox에 대한 OAuth 설정

이 항목에서는 Dropbox 데이터 원본을 OAuth 인증에 맞게 설정하는 방법을 설명합니다. Tableau Server 인스턴스마다 이 단계를 완료합니다.

Dropbox에 대한 OAuth 설정은 다음 작업으로 구성됩니다.

1. Dropbox 개발자 포털 앱 콘솔에서 새 앱을 만듭니다.
2. 새 앱을 만드는 과정에서 얻은 정보를 사용하여 서버를 구성합니다.
3. (선택 사항) 사이트별 OAuth를 구성합니다.

## 1단계: 새 앱 만들기

1. Dropbox 개발자 콘솔에 로그인하고 **App console**(앱 콘솔)을 선택합니다.
2. **Create app**(앱 만들기) 단추를 클릭합니다.
3. 앱을 구성하고 이름을 지정한 다음 **Create app**(앱 만들기) 단추를 선택합니다.
4. 앱을 만든 후 Permissions(사용 권한) 탭으로 이동하여 files.content.read 사용 권한이 선택되어 있는지 확인합니다.
5. **Settings**(설정) 탭으로 이동하고 Tableau Server의 인터넷 주소를 사용하여 리디렉션 URI를 추가합니다.
6. URI 끝에 auth/add\_oauth\_token 텍스트를 추가합니다. 예:
7. https://your\_server\_url.com/auth/add\_oauth\_token
8. **Settings**(설정) 탭에서 앱 키, 앱 암호 및 리디렉션 URI를 복사합니다.

## 2단계: Dropbox에 대한 Tableau Server 구성

Tableau Server 컴퓨터에서 bash 셸을 열고 다음 tsm 명령을 실행합니다.

`tsm configuration set -k oauth.dropbox.redirect_uri -v <your_authorized_redirect_uri>`

`tsm configuration set -k oauth.dropbox.client_id -v <your_app_key>`

`tsm configuration set -k oauth.dropbox.client_secret -v <your_app_secret>`

`tsm pending-changes apply`

보류 중인 변경 내용을 적용하기 위해 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 변경 내용이 메시지 없이 적용됩니다. 자세한 내용은 [tsm pending-changes apply](https://help.tableau.com/current/server/ko-kr/cli_pending-changes.htm#pending-changes-apply)를 참조하십시오.

## 사이트에 대해 사용자 지정 OAuth 구성

사이트에 대해 사용자 지정 Dropbox OAuth를 구성할 수 있습니다.

1) 서버에 구성된 OAuth 클라이언트를 재정의하거나 2) 고유한 OAuth 클라이언트가 필요한 데이터에 대한 안전한 연결을 지원하려면 사용자 지정 OAuth 클라이언트를 구성하는 것이 좋습니다.

사용자 지정 OAuth 클라이언트를 구성하면 사이트 수준 구성이 서버 측 구성보다 우선하며 생성된 모든 새로운 OAuth 자격 증명에 사이트 수준 OAuth 클라이언트가 기본적으로 사용됩니다. Tableau Server를 다시 시작하지 않아도 구성이 적용됩니다.

**중요:** 사용자 지정 기존 OAuth 클라이언트를 구성하기 전에 설정된 OAuth 자격 증명은 임시로 사용 가능하지만 중단 없는 데이터 액세스를 보장하려면 서버 관리자와 사용자 모두가 저장된 자격 증명을 업데이트해야 합니다.

### 1: OAuth 클라이언트 ID value, 클라이언트 암호 값 및 리디렉션 URL 준비

사용자 지정 OAuth 클라이언트를 구성하려면 아래에 나열된 정보가 필요합니다. 이 정보를 준비한 후 사이트에 대한 사용자 지정 OAuth 클라이언트를 등록할 수 있습니다.

- **OAuth 클라이언트 ID 및 클라이언트 암호 값:** 먼저 OAuth 클라이언트를 데이터 공급자(커넥터)에 등록하여 Tableau Server용으로 생성된 클라이언트 ID와 암호 값을 검색합니다.
- **리디렉션 URL:** 올바른 리디렉션 URL을 기록합니다. 아래 **2단계**의 등록 프로세스 중에 필요합니다.
    
    https://<your\_server\_name>.com/auth/add\_oauth\_token
    
    예: https://example.com/auth/add\_oauth\_token

### 2: OAuth 클라이언트 ID 및 클라이언트 암호 등록

아래에 설명된 절차에 따라 사용자 지정 OAuth 클라이언트를 사이트에 등록합니다.

1. 관리자 자격 증명을 사용하여 Tableau Server 사이트에 로그인하고 설정 페이지로 이동합니다.
2. OAuth 클라이언트 레지스트리에서 OAuth 클라이언트 추가 단추를 클릭합니다.
3. 위의 **1단계**의 정보를 포함하여 필요한 정보를 입력합니다.
    
    1. 연결 유형의 경우 사용자 지정 OAuth 클라이언트를 구성하려는 커넥터를 선택합니다.
    2. OAuth 인스턴스 URL은 여러 OAuth 클라이언트가 등록되는 경우에 필요합니다. 그 외에는 선택 사항입니다.
    3. 클라이언트 ID, 클라이언트 암호 및 리디렉션 URL의 경우 위의 **1단계**에서 준비한 정보를 입력합니다.
    4. OAuth 클라이언트 추가 단추를 클릭하여 등록 프로세스를 완료합니다.
    
    ![OAuth 클라이언트를 생성하기 위한 양식이며, 연결 유형, OAuth 인스턴스 URL, 클라이언트 ID, 클라이언트 암호, 리디렉션 URL에 대한 필드가 포함되어 있습니다.](/tableau/current/ko-kr/server/ko-kr/Img/oauth_custom.png)
4. (선택 사항) 지원되는 모든 커넥터에 대해 3단계를 반복합니다.
5. 설정 페이지의 맨 아래 또는 맨 위에 있는 저장 단추를 클릭하여 변경 내용을 저장합니다.

### 3: 저장된 자격 증명의 유효성 검사 및 업데이트

중단 없는 데이터 액세스를 보장하려면 관리자(및 사이트 사용자)가 이전에 저장된 자격 증명을 삭제하고 다시 추가하여 사이트에 사용자 지정 OAuth 클라이언트를 사용해야 합니다.

1. 내 계정 설정 페이지로 이동합니다.
2. 데이터 원본의 저장된 자격 증명에서 다음을 수행합니다.
    
    1. 위의 **2단계**에서 구성한 사용자 지정 OAuth 클라이언트의 커넥터에 대한 기존의 저장된 자격 증명 옆에서 삭제를 클릭합니다.
    2. 커넥터 이름 옆에서 추가를 클릭하고 표시되는 메시지에 따라 1) 위의 **2단계**에서 구성한 사용자 지정 OAuth 클라이언트에 연결하고 2) 최신 자격 증명을 저장합니다.

### 4: 사용자에게 저장된 자격 증명을 업데이트하도록 알림

위의 **2단계**에서 구성한 사용자 지정 OAuth 클라이언트의 커넥터에 대한 저장된 자격 증명을 업데이트하도록 사이트 사용자에게 알립니다. 사이트 사용자는 [저장된 자격 증명 업데이트](https://help.tableau.com/current/server/ko-kr/manage_stored_credentials.htm#oauth_update_credentials)에 설명된 절차를 사용하여 저장된 자격 증명을 업데이트할 수 있습니다.

## OAuth 인증에 대한 정방향 프록시

Tableau Server의 OAuth 인증으로 정방향 프록시를 설정하는 방법(Windows만 해당)에 대한 자세한 내용은 Tableau 도움말에서 [OAuth 인증에 대한 정방향 프록시 구성](https://help.tableau.com/current/pro/desktop/ko-kr/config_proxy_oauth.htm#server)을 참조하십시오.
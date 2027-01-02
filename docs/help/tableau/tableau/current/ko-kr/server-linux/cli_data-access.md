---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01ef70af95a9095c449a13b9c770d5fee9c27b5ec8fbdfa4f1e91f7701b8fe07
title: tsm data-access
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_data-access.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_data-access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 816cb34e0581a5358587ece7bfaaac53c0c50695feeabd7524a1a5a9b477bdf4
description: Reference for tsm data-access commands to configure caching, repository access, SAML, and WDCs.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm data-access

`tsm data-access` 명령을 사용하여 데이터 캐싱을 구성하고, 데이터 리포지토리 액세스를 사용하거나 사용하지 않도록 설정하고, SSO(Single Sign-On)에 SAML을 사용하도록 설정하고, WDC(웹 데이터 커넥터)에 대한 설정을 구성할 수 있습니다.

- caching
    - [data-access caching list](#caching-list)
    - [data-access caching set](#caching-set)
- repository
    - [repository-access disable](#repository-access-disable)
    - [repository-access enable](#repository-access-enable)
    - [repository-access list](#repository-access-list)
- set-saml-delegation
    - [set-saml-delegation configure](#set-saml-config)
    - [set-saml-delegation disable](#set-saml-disable)
    - [set-saml-delegation enable](#set-saml-enable)
- web-data-connectors
    - [web-data-connectors add](#web-data-connectors-add)
    - [web-data-connectors allow](#web-data-connectors-allow)
    - [web-data-connectors delete](#web-data-connectors-delete)
    - [web-data-connectors list](#web-data-connectors-list)

## tsm data-access caching list

데이터 연결 캐싱 설정을 표시합니다. 데이터 연결 캐싱 설정에 대한 자세한 내용은 [데이터 캐시 구성](https://help.tableau.com/current/server-linux/ko-kr/config_cache.htm)을 참조하십시오.

### 개요

`tsm data-access caching list [global options]`

## tsm data-access caching set

데이터 연결 캐싱 설정을 구성합니다. 데이터 연결 캐싱 설정에 대한 자세한 내용은 [데이터 캐시 구성](https://help.tableau.com/current/server-linux/ko-kr/config_cache.htm)을 참조하십시오.

### 개요

`tsm data-access caching set [options] [global options]`

### 옵션

\-r, --refresh-frequency

선택 사항입니다.

캐시된 데이터를 기초 데이터 원본에 대한 새 쿼리로 새로 고치는 빈도를 설정합니다. 데이터를 캐싱할 최대 기간(분)을 정의하는 숫자를 지정할 수 있습니다. 또한 **low**를 지정하여 데이터를 캐싱한 후 최대한 오래 재사용하거나 **always**(**0**과 동일)를 지정하여 페이지를 로드할 때마다 데이터를 새로 고칠 수 있습니다. 이 옵션을 지정하지 않은 경우 기본값은 **low**입니다.

## tsm data-access repository-access disable

Tableau PostgreSQL 데이터베이스에 대한 기본 원격 사용자의 외부 액세스를 사용하지 않도록 설정합니다. 이 옵션은 localhost의 액세스를 제한하지 않습니다.

### 개요

`tsm data-access repository-access disable [options] [global options]`

### 옵션

\--repository-username <username>

필수 항목입니다.

데이터 리포지토리에 액세스할 수 있는 사용자 이름(**tableau** 또는 **readonly**)입니다.

\--request-timeout <timeout in seconds>

선택 사항입니다.

명령이 완료될 수 있도록 지정된 시간 동안 기다립니다. 기본값은 1500(25분)입니다.

\--ignore-prompt

선택 사항입니다.

다시 시작 메시지를 표시하지 않고 Tableau Server를 다시 시작합니다.

## tsm data-access repository-access enable

Tableau PostgreSQL 데이터베이스에 대한 액세스를 설정합니다.

기본적으로 PostgreSQL 트래픽은 포트 8060(TCP)을 사용합니다. 로컬 방화벽을 실행하는 경우 이 포트에 대한 트래픽을 허용해야 합니다. PostgreSQL 포트를 변경하려면 [동적으로 매핑되지 않는 포트](https://help.tableau.com/current/server-linux/ko-kr/ports.htm#PortsNotDynamic)를 참조하십시오.

### 개요

`tsm data-access repository-access enable [options] [global options]`

### 옵션

\--repository-password <password>

필수 항목입니다.

지정된 사용자 이름에 대해 데이터 리포지토리 액세스를 위한 암호를 설정(또는 변경)합니다.

\--repository-username <username>

필수 항목입니다.

데이터 리포지토리에 액세스할 수 있는 사용자 이름(**tableau** 또는 **readonly**)입니다.

\--request-timeout <timeout in seconds>

선택 사항입니다.

명령이 완료될 수 있도록 지정된 시간 동안 기다립니다. 기본값은 1500(25분)입니다.

\--ignore-prompt

선택 사항입니다.

다시 시작 메시지를 표시하지 않고 Tableau Server를 다시 시작합니다.

## tsm data-access repository-access list

Tableau PostgreSQL 데이터베이스에 액세스할 수 있는 사용자를 나열합니다.

### 개요

`tsm data-access repository-access list [global options]`

## tsm data-access set-saml-delegation configure

Tableau Server 제품이 SAP HANA 데이터에 연결하는 사용자에게 SSO(Single Sign-On)를 제공하는 IdP(ID 공급자)로 기능하도록 SAML SAP HANA에 대한 SSO(Single Sign-On)를 설정합니다.

### 개요

`tsm data-access set-saml-delegation configure [options] [global options]`

### 옵션

\-kf, --cert-key <cert-key>

선택 사항입니다.

SAML 인증서 키 파일입니다.

\-cf, --cert-file <file-path>

선택 사항입니다.

SAML 인증서 파일의 위치입니다.

\-uf, --username-format <username-format>

선택 사항입니다.

사용자 이름 형식. 유효한 형식 키는 'username', 'domain\_and\_username' 및 'email'입니다.

\-uc,--username-case <username-case>

선택 사항입니다.

사용자 이름 대/소문자. 유효한 대/소문자 키는 'lower', 'upper' 및 'preserve'입니다.

.

## tsm data-access set-saml-delegation disable

SAML SAP HANA의 SSO(Single Sign-On)를 사용하지 않도록 설정합니다.

### 개요

`tsm data-access set-saml-delegation disable [global options]`

## tsm data-access set-saml-delegation enable

SAML SAP HANA의 SSO(Single Sign-On)를 사용하도록 설정합니다.

### 개요

`tsm data-access set-saml-delegation enable [global options]`

## tsm data-access web-data-connectors add

WDC(웹 데이터 커넥터) 허용 목록에 WDC를 추가합니다.

### 개요

`tsm data-access web-data-connectors add [options] [global options]`

### 옵션

\-n, --name <name>

필수 항목입니다.

WDC의 이름으로, Tableau Server 데이터 원본 목록에 표시됩니다. 이 이름은 작은따옴표(') 또는 큰따옴표(")로 묶어야 합니다. 이름에 공백이 포함된 경우 큰따옴표(")를 사용하십시오.

\-sec, --secondary <보조-URL-1>, <보조-URL-2>

WDC가 보조 도메인을 사용하는 경우에 필요합니다.

커넥터가 요청을 하거나 데이터를 수신할 수 있는 도메인(예: 외부 JavaScript 라이브러리, REST API 또는 로컬 파일)을 나타내는 쉼표로 구분된 URL 목록입니다. URL을 따옴표로 묶지 마십시오. 이 보조 허용 목록에 전체 도메인을 추가하려면 URL 끝에 와일드카드 식 `.*`을 사용할 수 있습니다. 다음 예를 참조하십시오. `https://www.example.com/.*`

Windows에서는 와일드카드를 괄호`(.*)`로 묶을 수 있지만 반드시 그래야 하는 것은 아닙니다. Linux에서는 괄호를 사용하면 오류가 발생합니다. 와일드카드로 `.*`을 사용합니다.

WDC가 보조 도메인을 사용하는지 여부 또는 보조 도메인이 무엇인지 모르는 경우 WDC 개발자에게 문의해야 할 수 있습니다. `http://.*` 및 `https://.*` 와일드카드 URL을 사용하여 모든 도메인을 허용하도록 선택할 수도 있습니다. 그러나 보안을 강화하려면 보다 구체적인 URL을 사용하는 것이 좋습니다.

\--url <URL>

필수 항목입니다.

WDC의 URL입니다(`<scheme>://<host>:<port>/<path>` 형식, 예: `https://www.tableau.com:443/example/`). 많은 WDC에서 <port> 값은 HTTPS에 사용되는 기본 포트인 443이지만 Tableau Server 또는 Tableau Cloud에서 데이터 원본 세부 정보를 조사하여 커넥터의 값을 확인할 수 있습니다. WDC에 대한 URL의 일부로 와일드카드(`.*`)를 사용할 수 없습니다.

## tsm data-access web-data-connectors allow

WDC 새로 고침을 사용하거나 사용하지 않도록 설정합니다. 또한 Tableau Server에서 WDC를 사용하거나 사용하지 않도록 설정합니다.

### 개요

`tsm data-access web-data-connectors allow [options] [global options]`

### 옵션

한 옵션 또는 두 옵션을 모두 사용하십시오. 적어도 `--refreshes` 또는 `--type` 중 하나가 필요합니다.

\-r, --refreshes <refreshes-allowed>

`--type`이 지정된 경우 선택 사항입니다.

WDC 새로 고침을 허용하지 않으려면 `false`로 설정하고 WDC 새로 고침을 허용하려면 `true`로 설정합니다.

\-t, --type <WDC-allowed>

`--refreshes`가 지정된 경우 선택 사항입니다.

Tableau Server에서 WDC의 사용을 허용하지 않으려면(또한 백업에서 WDC를 생략하려면) `none`으로 설정하고 WDC의 사용을 허용하려면 `all`로 설정합니다.

## tsm data-access web-data-connectors delete

Tableau Server 허용 목록에서 지정된 WDC나 모든 WDC를 삭제합니다.

### 개요

`tsm data-access web-data-connectors delete [options] [global options]`

### 옵션

\--all

선택 사항입니다.

이 옵션은 모든 WDC를 삭제합니다.

\--url <URL>

선택 사항입니다.

삭제할 WDC의 URL입니다.

## tsm data-access web-data-connectors list

현재 허용 목록에 있는 모든 WDC를 나열합니다.

### 개요

`tsm data-access web-data-connectors list [options] [global options]`

### 옵션

## 전역 옵션

\-h, --help

선택 사항입니다.

명령 도움말을 보여 줍니다.

\-p, --password <password>

활성 상태인 세션이 없는 경우 필수 사항이며 `-u` 또는 `--username`과 함께 사용합니다.

`-u` 또는 `--username`에 지정된 사용자의 암호를 지정합니다.

암호에 공백 또는 특수 문자가 포함된 경우 암호를 따옴표로 묶습니다.

`--password 'my password'`

\-s, --server https://<hostname>:8850

선택 사항입니다.

Tableau 서비스 관리자에 대해 지정된 주소를 사용합니다. URL은 `https`로 시작하고 포트 8850을 포함하며 IP 주소가 아닌 서버 이름을 사용해야 합니다. 예: `https://<tsm_hostname>:8850`. 서버를 지정하지 않으면 `https://<localhost | dnsname>:8850`이 사용됩니다.

\--trust-admin-controller-cert

선택 사항입니다.

TSM 컨트롤러에서 자체 서명된 인증서를 신뢰하려면 이 플래그를 사용합니다. 인증서 신뢰 및 CLI 연결에 대한 자세한 내용은 [TSM 클라이언트 연결](https://help.tableau.com/current/server-linux/ko-kr/tsm_overview.htm#Connecti)을 참조하십시오.

\-u, --username <user>

활성 상태인 세션이 없는 경우 필수 사항이며 `-p` 또는 `--password`와 함께 사용합니다.

사용자 계정을 지정합니다. 이 옵션이 포함되어 있지 않으면 현재 로그인한 사용자의 자격 증명을 사용하여 명령이 실행됩니다.
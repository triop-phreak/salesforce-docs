---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1124e6711e90b1987405617a86ff6bbc6ab97a1fd40461ed289a54b37a37b10
title: tsm licenses
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/cli_licenses_tsm.md
canonical_url: https://help.tableau.com/current/server/ko-kr/cli_licenses_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05e06f060df03b530e073fe7bfe872152274f56ddc3f90a7536367e2c44b5fc3
description: Reference for tsm licenses commands to activate, deactivate, and manage Tableau Server product keys.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm licenses

`tsm licenses` 명령을 사용하여 Tableau Server 제품 키를 온라인 또는 오프라인에서 활성화하거나 비활성화하고, 오프라인 활성화 또는 비활성화에 사용할 관련 파일을 가져오는 등, 서버 라이선스 작업을 관리할 수 있습니다.

- [tsm licenses activate](#TSMActivate)
- [tsm licenses atr-configuration get](#TSMAtr-configuration-get)
- [tsm licenses atr-configuration set](#TSMAtr-configuration-set)
- [tsm licenses deactivate](#TSMDeactivate)
- [tsm licenses get-offline-activation-file](#TSMActivateFile)
- [tsm licenses get-offline-deactivation-file](#TSMDeactivateFile)
- [tsm licenses list](#TSMLicenseList)
- [tsm licenses refresh](#TSMLicenseRefresh)

## tsm licenses activate

Tableau Server 제품 키를 활성화합니다.

Tableau Server를 실행 중인 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 이 명령을 실행하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.

### 개요

`tsm licenses activate --license-key <product-key> [global options]`

### 옵션

\-f, --license-file <file.tlf>

오프라인 활성화를 수행하는 경우 필수 항목입니다.

오프라인 활성화에 사용되는 라이선스 파일(<file>.tlf)을 지정합니다.

\-k, --license-key <product-key>

유효한 제품 키를 활성화하는 경우 필수 항목입니다.

온라인 활성화에 사용할 제품 키를 지정합니다.

\-t, --trial

**참고:** 이 옵션은 2023.3.0 이전 버전에서만 사용할 수 있습니다. 최신 버전의 평가판 라이선스를 받으려면 계정 담당자에게 문의하십시오.

평가판 라이선스를 활성화하는 경우 필수 항목입니다.

평가판 라이선스를 활성화합니다.

## tsm licenses atr-configuration get

Server ATR(Authentication to Run) 기간을 봅니다. ATR 기간은 라이선스 갱신 전에 Tableau Server에 실행 권한이 부여되는 시간입니다.

### 개요

`tsm licenses atr-configuration get --duration [global options]`

### 옵션

\--duration

현재 ATR(Authentication to Run)을 초 단위로 표시합니다. 예: 432000(5일).

## tsm licenses atr-configuration set

Server ATR(Authentication to Run) 기간을 설정합니다. ATR 기간은 라이선스 갱신 전에 Tableau Server에 실행 권한이 부여되는 시간입니다.

### 개요

`tsm licenses atr-configuration set --duration <duration_in_seconds> [global options]`

### 옵션

\--duration <duration\_in\_seconds>

ATR(Authentication to Run) 기간(초)을 설정합니다. 예: 432000(5일).

## tsm licenses deactivate

온라인 또는 오프라인에서 Tableau Server 제품 키를 비활성화합니다.

Tableau Server를 실행 중인 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 이 명령을 실행하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.

### 개요

`tsm licenses deactivate --license-key <product-key> [global options]`

### 옵션

\-f, --license-file <return\_file.tlr>

오프라인 비활성화를 수행하는 경우 필수 항목입니다.

오프라인 비활성화에 사용되는 라이선스 파일(<file>.tlf)을 지정합니다.

\-k, --license-key <product-key>

제품 키를 비활성화하는 경우 필수 항목입니다.

온라인 비활성화에 사용할 제품 키를 지정합니다.

## tsm licenses get-offline-activation-file

오프라인에서 Tableau Server를 활성화하는 데 사용할 오프라인 활성화 파일을 생성합니다. 자세한 내용은 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server/ko-kr/activate_off.htm)를 참조하십시오.

**참고:** Server ATR을 사용하는 경우가 아니라면 한 번에 한 개의 제품 키만 활성화할 수 있습니다. Server ATR을 사용하는 경우 오프라인 활성화 파일에 쉼표로 구분된 제품 키 목록을 제공하여 여러 제품 키를 동시에 활성화할 수 있습니다.

### 개요

`tsm licenses get-offline-activation-file --license-key <product-key> --output-dir <path> [global options]`

### 옵션

\-k, --license-key <product-key>

필수 항목입니다.

오프라인 활성화에 사용할 제품 키를 지정합니다.

\-o, --output-dir <path>

필수 항목입니다.

오프라인 활성화 파일을 저장할 위치입니다. 이 위치가 존재해야 합니다.

## tsm licenses get-offline-deactivation-file

오프라인에서 Tableau Server를 비활성화하는 데 사용할 오프라인 비활성화 파일을 생성합니다. 자세한 내용은 [오프라인으로 Tableau Server 비활성화](https://help.tableau.com/current/server/ko-kr/deactivate_off.htm)를 참조하십시오.

### 개요

`tsm licenses get-offline-deactivation-file --license-key <product-key> --output-dir <path> [global options]`

### 옵션

\-k, --license-key <product-key>

필수 항목입니다.

오프라인 비활성화에 사용할 제품 키를 지정합니다.

\-o, --output-dir <path>

필수 항목입니다.

오프라인 비활성화 파일을 저장할 기존 위치입니다.

## tsm licenses list

Tableau Server 배포에서 활성화된 라이선스를 나열합니다.

예를 들어 Creator 라이선스 다섯 개, Explorer 라이선스 다섯 개, Viewer(뷰어) 라이선스 100개와 Data Management가 있는 서버의 명령 출력은 다음과 유사합니다.

![Tableau 라이선스 4개 목록과 만료 날짜에 대한 세부 정보입니다.](/tableau/current/ko-kr/server/ko-kr/Img/license_list.png)

다음 필드가 반환됩니다.

- **KEY**: 라이선스를 식별하는 전역적으로 고유한 16자의 문자열입니다.
- **TYPE**: 라이선스 유형을 설명합니다.
    - 기간: 한시적 라이선스는 구독 일정에 매핑되며 갱신해야 합니다. 만료 날짜는 LIC EXP 필드 아래에 나열됩니다.
    - 영구: 영구 라이선스는 한 번 구매하면 갱신할 필요가 없지만 MAINT EXP 또는 유지 관리 만료 날짜를 업데이트하기 위해 새로 고쳐야 합니다.
    - 코어: 코어 라이선스는 컴퓨터에서 특정 Tableau Server 서비스를 실행하는 코어 수에 매핑되는 라이선스입니다. 코어 라이선스를 사용하면 게스트 사용자가 서버에 있거나 다른 웹 서버에 내장된 뷰에 액세스할 수 있습니다. 또한 코어 라이선스에서는 Explorer 및 Viewer(뷰어) 사용자를 제한 없이 사용할 수 있습니다.
- **CREATOR**: Tableau Server 배포에 발급된 Creator 라이선스의 수입니다.
- **EXPLORER**: Tableau Server 배포에 발급된 Explorer 라이선스의 수입니다.
- **VIEWER**: Tableau Server 배포에 발급된 Viewer(뷰어) 라이선스의 수입니다.
- **DATA MANAGEMENT**:Tableau Server 라이선스에 Data Management가 포함됩니다(`True`/`False`). [Data Management 정보](https://help.tableau.com/current/server/ko-kr/dm_overview.htm)를 참조하십시오.
- **GUEST ACCESS**: Tableau Server에는 게스트 사용자에 대한 라이선스가 부여됩니다. 자세한 내용은 [게스트 사용자](https://help.tableau.com/current/server/ko-kr/users_guest.htm)를 참조하십시오. 게스트 사용자를 활용하는 기능에는 코어 라이선스가 필요합니다. TYPE 필드를 참조하십시오.
- **LIC EXP**: 라이선스가 만료되고 Tableau Server가 작동을 멈추는 날짜입니다. 한시적 라이선스는 만료됩니다. TYPE 필드를 참조하십시오. 라이선스를 새로 고치려면 Tableau [고객 포털](https://customer.tableausoftware.com/ko-kr)을 방문하십시오.
- **MAINT EXP**: 레거시 영구 라이선스(TYPE = 영구)에만 적용됩니다. 한시적 라이선스인 경우 이 필드에 `N/A`가 출력됩니다. MAINT EXP에는 Tableau Server 배포의 유지 관리 계약이 만료되는 날짜가 표시됩니다. 라이선스 유지 관리 키를 업데이트하려면 [제품 키의 만료 날짜 및 특성 새로 고침](https://help.tableau.com/current/server/ko-kr/license_refresh.htm)을 참조하십시오. 유지 관리 구매 기록을 보고 유지 관리를 추가로 구매하려면 Tableau [고객 포털](https://customer.tableausoftware.com/ko-kr)을 방문하십시오.
- **UPDATABLE**: 라이선스가 업데이트 가능한 구독 라이선스인지 여부를 지정합니다(`True`/`False`).
- **LBLM**: Tableau Server 배포에서 LBLM(로그인 기반 라이선스 관리)를 사용하도록 설정했는지 여부를 지정합니다(`True`/`False`). 사용하도록 설정한 경우 사용자가 제품 키를 입력할 필요 없이 LBLM을 통해 Tableau Server에 로그인하여 자신의 Tableau Desktop 또는 Prep 인스턴스에 라이선스를 부여할 수 있습니다. LBLM에 대한 자세한 내용은 [로그인 기반 라이선스 관리](https://help.tableau.com/current/server/ko-kr/license_lblm.htm)를 참조하십시오.
- **SERVER MANAGEMENT**: Tableau Server에 Advanced Management(이전의 Server Management Add-on)에 대한 라이선스가 부여됩니다(`True`/`False`). Advanced Management에 대한 자세한 내용은 [Tableau Server의 Tableau Advanced Management 정보](https://help.tableau.com/current/server/ko-kr/itm_intro.htm)를 참조하십시오.

### 개요

`tsm licenses list [global options]`

## tsm licenses refresh

Tableau Server에서 모든 제품 키의 유지 관리 만료 날짜를 업데이트합니다.

Tableau Server를 실행 중인 컴퓨터가 정방향 프록시를 통해 인터넷에 연결하도록 구성된 경우 이 명령을 실행하기 전에 [정방향 프록시에서 제품 키 작업 구성](https://help.tableau.com/current/server/ko-kr/activate_proxy.htm) 항목의 절차를 따릅니다.

### 개요

`tsm licenses refresh [global options]`

## 전역 옵션

\-h, --help

선택 사항입니다.

명령 도움말을 보여 줍니다.

\-p, --password <password>

활성 상태인 세션이 없는 경우 필수 사항이며 `-u` 또는 `--username`과 함께 사용합니다.

`-u` 또는 `--username`에 지정된 사용자의 암호를 지정합니다.

암호에 공백 또는 특수 문자가 포함된 경우 암호를 따옴표로 묶습니다.

`--password "my password"`

\-s, --server https://<hostname>:8850

선택 사항입니다.

Tableau 서비스 관리자에 대해 지정된 주소를 사용합니다. URL은 `https`로 시작하고 포트 8850을 포함하며 IP 주소가 아닌 서버 이름을 사용해야 합니다. 예: `https://<tsm_hostname>:8850`. 서버를 지정하지 않으면 `https://<localhost | dnsname>:8850`이 사용됩니다.

\--trust-admin-controller-cert

선택 사항입니다.

TSM 컨트롤러에서 자체 서명된 인증서를 신뢰하려면 이 플래그를 사용합니다. 인증서 신뢰 및 CLI 연결에 대한 자세한 내용은 [TSM 클라이언트 연결](https://help.tableau.com/current/server/ko-kr/tsm_overview.htm#Connecti)을 참조하십시오.

\-u, --username <user>

활성 상태인 세션이 없는 경우 필수 사항이며 `-p` 또는 `--password`와 함께 사용합니다.

사용자 계정을 지정합니다. 이 옵션이 포함되어 있지 않으면 현재 로그인한 사용자의 자격 증명을 사용하여 명령이 실행됩니다.
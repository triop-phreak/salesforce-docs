---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81ba99c8ee5552ab56783011caeda05330ac45c95149e1f7db5359a389d32bf9
title: tsm configuration
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_configuration_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_configuration_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cfa052302c432d68086f13ee6a0b49a361be9e3f9846ba60378266e269c1d7c
description: Reference for tsm configuration commands to get, set, and update Tableau Server configuration keys.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm configuration

`tsm configuration` 명령을 사용하여 구성 키 값을 가져오고, 설정하고, 업데이트할 수 있습니다.

## "알 수 없는 키" 응답

특정 구성 키가 키의 현재 값을 가져오거나 새 값을 설정하려고 하면 "알 수 없는 키" 응답을 반환합니다. 이 문제가 발생한 경우 키의 맞춤법(대/소문자 포함)이 올바른지 확인하십시오. 값을 변경하려면 `tsm configuration set` 명령에서 `--force-keys` 옵션을 사용하십시오. 변경할 수 있는 구성 키의 목록에 대해서는 [tsm configuration set 옵션](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm)을 참조하십시오.

## "Null" 값 응답

특정 구성 키에는 특정 기본값이 있지만 현재 값을 가져오려고 하면 “Null” 응답이 반환됩니다. 이러한 키는 Tableau Server 코드에서 파생되는 기본값을 사용합니다. [tsm configuration set 옵션](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm)에 특정 기본값이 있는 것으로 나열된 키에 대한 `tsm configuration get` 명령에서 현재 값에 대해 “Null”이 반환되는 경우 기본값은 Tableau Server를 실행하는 코드로 결정됩니다. `tsm configuration set`를 사용하여 키 값을 설정할 수 있지만 값을 변경하려는 경우가 아니라면 필요하지 않습니다.

- [tsm configuration get](#TSMGet)
- [tsm configuration list-dynamic-keys](#TSMListDynamicKeys)
- [tsm configuration set](#TSMSet)

## tsm configuration get

현재 서버 구성 및 토폴로지를 표시합니다.

### 개요

`tsm configuration get --key <config.key> [global options]`

### 옵션

\-k, --key

필수 항목입니다.

지정된 구성 키의 현재 값을 가져옵니다.

## tsm configuration list-dynamic-keys

Tableau Server를 다시 시작하지 않고 동적으로 구성할 수 있는 모든 구성 키를 표시합니다.

### 개요

`tsm configuration list-dynamic-keys [global options]`

## tsm configuration set

서버 구성 또는 토폴로지를 설정하거나 가져옵니다.

`<config.key>` 및 `<config_value>`를 둘러싸는 따옴표는 선택적이지만, 키 또는 값에 공백이 포함된 경우에는 반드시 따옴표를 사용해야 합니다.

**참고:** 구성 키 값을 설정한 후 `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)`를 사용하여 보류 중인 구성 변경 내용을 적용해야 합니다. 이 작업을 수행하기 전에는 새 값이 Tableau에서 사용되지 않으며 `tsm configuration get` 명령 결과에 표시되지 않습니다. 보류 중인 변경 내용은 `tsm pending-changes list`를 사용하여 확인할 수 있습니다. 자세한 내용은 [tsm pending-changes](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm)를 참조하십시오.

### 개요

`tsm configuration set --key <config.key> --value <config_value> [global options]`

### 옵션

\-k,--key <config.key>

필수 항목입니다.

구성 키입니다.

\-v,--value <config\_value>

필수 항목입니다. 3월 유지 관리 버전(버전 2021.2.10, 2021.3.9, 2021.4.5)부터 이 옵션을 포함하지 않으면 값을 입력하라는 메시지가 표시됩니다.

구성 값입니다.

\-d

선택 사항입니다.

구성 값을 기본값으로 재설정합니다.

\-frc, --force-keys

선택 사항입니다.

이전에 없었던 경우에도 키를 구성에 추가합니다.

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
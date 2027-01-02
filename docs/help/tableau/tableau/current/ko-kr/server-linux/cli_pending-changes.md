---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6dd0e277a547e15cefd2ed3e7397eff53ade34f4b04db43a0cf6b63c705db35c
title: tsm pending-changes
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_pending-changes.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a1feb9f7fbd94fac63663868dcde015b02f2f3e0d465cc0444c062ea84679ae
description: Reference for tsm pending-changes commands to apply, discard, or list pending Tableau Server changes.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm pending-changes

`tsm pending-changes` 명령을 사용하여 Tableau Server의 보류 중인 구성 및 토폴로지 변경 사항을 적용하거나 취소하거나 표시합니다.

TSM 구성 중에 입력하는 비밀 번호와 암호는 변경 사항을 저장한 후에 암호화됩니다. 암호는 보류 중인 변경 사항을 적용하기 전, 적용하는 동안, 그리고 적용한 후에 암호화된 상태로 유지됩니다. 암호 저장소에 대한 자세한 내용은 [서버 암호 관리](https://help.tableau.com/current/server-linux/ko-kr/security_secret_storage.htm#Understa)를 참조하십시오.

- [tsm pending-changes apply](#pending-changes-apply)
- [tsm pending-changes discard](#pending-changes-discard)
- [tsm pending-changes list](#pending-changes-view)

## tsm pending-changes apply

`tsm pending-changes apply` 명령을 사용하여 Tableau Server의 보류 중인 구성 및 토폴로지 변경 사항을 적용합니다.

보류 중인 변경 내용을 적용하려면 서버를 다시 시작해야 하는 경우 `pending-changes apply` 명령은 서버가 다시 시작됨을 알리는 메시지를 표시합니다. 서버가 중지된 경우에도 이 메시지가 표시되지만 이 경우 다시 시작은 없습니다. `--ignore-prompt` 옵션을 사용하여 이 메시지를 표시하지 않을 수 있지만 다시 시작 동작은 변경되지 않습니다. 변경 내용을 적용해도 다시 시작할 필요가 없는 경우 메시지 없이 변경 내용이 적용됩니다.

### 개요

`tsm pending-changes apply [global options]`

### 옵션

\-iw, --ignore-warnings

선택 사항입니다.

경고 수준의 제약을 무시합니다.

\--ignore-prompt

선택 사항입니다.

다시 시작 메시지를 표시하지 않습니다. 이 옵션은 메시지만 억제합니다. 다시 시작 동작은 변경되지 않습니다.

\--request-timeout <timeout in seconds>

선택 사항입니다.

명령이 완료될 수 있도록 지정된 시간 동안 기다립니다. 기본값은 1800(30분)입니다.

## tsm pending-changes discard

`tsm pending-changes discard` 명령을 사용하여 Tableau Server에 대해 보류 중인 구성 및 토폴로지 변경을 취소합니다.

### 개요

`tsm pending-changes discard [options] [global options]`

### 옵션

\--config-only

선택 사항입니다.

보류 중인 구성 변경만 취소합니다.

\--topology-only

선택 사항입니다.

보류 중인 토폴로지 변경만 취소합니다.

## tsm pending-changes list

보류 중인 Tableau Server의 구성 및 토폴로지 변경 내용을 나열합니다. 서버를 다시 시작할 필요가 없는 모든 변경 내용은 다시 시작할 필요가 없다고 나열됩니다. 보류 중인 변경 내용 중에 서버를 다시 시작해야 하는 변경 내용이 없는 경우 서버를 다시 시작해야 하는 변경 내용이 없다는 메시지가 표시됩니다. 목록의 변경 내용 중에 다시 시작이 필요한 변경 내용이 있는 경우 보류 중인 변경 내용의 전체 목록에 다시 시작이 필요합니다. 동적 구성 또는 토폴로지 변경에 대한 자세한 내용은 [Tableau Server 동적 토폴로지 변경](https://help.tableau.com/current/server-linux/ko-kr/server_process_hot_topo.htm)을 참조하십시오.

### 개요

`tsm pending-changes list [options] [global options]`

### 옵션

\--config-only

선택 사항입니다.

보류 중인 구성 변경만 나열합니다.

\--topology-only

선택 사항입니다.

보류 중인 토폴로지 변경만 나열합니다.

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
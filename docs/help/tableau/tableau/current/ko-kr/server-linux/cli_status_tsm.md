---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87b420641d1140e906fa59ee64a6f3b460e8c10d2914339f3b1af148a716f1ad
title: tsm status
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_status_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_status_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e695e7c48fd2a571e49dde086a815049d2908c773c9fc8ed72df71527b060a86
description: Reference for the tsm status command to display the status of Tableau Server services and nodes.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm status

`tsm status` 명령을 사용하여 Tableau Server 및 Tableau Server의 일부로 실행되는 개별 서비스(프로세스)의 상태를 표시할 수 있습니다.

### 개요

`tsm status [global options]`

### 옵션

\-v, --verbose

선택 사항입니다.

Tableau Server 클러스터의 각 노드 상태를 표시합니다.

`tsm status`는 Tableau Server 노드에 대한 다음과 같은 잠재적 상태 중 하나를 반환합니다.

- `RUNNING`: 노드가 모든 서비스 또는 프로세스에 대해 오류 상태 없이 실행되고 있습니다.
- `DEGRADED`: 노드가 리포지토리와 같은 하나 이상의 주 서비스와 함께 오류 상태로 실행되고 있습니다. 메시징 서비스의 인스턴스가 하나뿐이고 여기에 장애가 발생하면 Tableau Server는 계속 작동하지만 상태가 저하됨으로 표시되고 이벤트 메시지가 손실될 수 있습니다. 자세한 내용은 [Tableau Server 메시징 서비스](https://help.tableau.com/current/server-linux/ko-kr/server_process_messaging_service.htm)를 참조하십시오.
- `ERROR`: 노드에서 모든 주 서비스 또는 프로세스가 오류 상태에 있습니다.
- `STOPPED`: 오류 상태 없이 노드가 중지되었습니다.

`tsm status`를 `--verbose` 옵션과 함께 실행하는 경우 TSM은 각 개별 서비스(프로세스)의 상태를 반환합니다. 가능한 상태 메시지에는 다음이 포함됩니다.

- `is running`: 서비스가 실행되고 있습니다.
- `status is unavailable`: 서비스가 시작되는 때처럼 상태를 확인할 수 없습니다.
- `is in a degraded state`: 서비스가 실행 중이지만 오류를 반환합니다. 이 상태는 서비스가 올바르게 설치되지 않았거나 구성되지 않았거나 어떤 이유로 실패했음을 나타냅니다.
- `is in an error state`: 서비스가 실행 중이지만 오류를 반환합니다. 이 상태는 서비스가 올바르게 설치되지 않았거나 구성되지 않았음을 나타냅니다.
- `is synchronizing`: 파일 저장소 프로세스가 다른 파일 저장소 인스턴스와 동기화되고 있습니다.
- `is decommissioning`: 파일 저장소 프로세스가 해제되고 있습니다.
- `is running (Active Repository)`: 활성 리포지토리가 실행되고 있습니다. 이것은 예상된 상태입니다.
- `is running (Passive Repository)`: 비활성 리포지토리가 실행되고 있습니다. 이것은 두 개의 리포지토리가 구성된 경우 예상된 상태입니다.
- `is stopped`: 서비스가 중지되었습니다. 이것은 서비스가 오류 또는 문제 상태에 있음을 의미하지 않습니다. 일부 서비스는 필요할 때만 실행됩니다(예: 데이터베이스 유지 관리 서비스).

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
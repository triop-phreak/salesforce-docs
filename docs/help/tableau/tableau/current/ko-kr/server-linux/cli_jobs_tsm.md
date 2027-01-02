---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6ee1d9871e2e9251d9d4fb22d79eade229c788b9e64bcb38fffcc36c97bf861
title: tsm jobs
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7971ccb689f2de4117a5d6e9454f664d4f0d8a1b27ecf9ab7d3611c1a65a8a28
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm jobs

`tsm jobs` 명령을 사용하여 작업을 나열하고 작업에 다시 연결하고 작업을 취소할 수 있습니다.

- [cancel](#tsm)
- [list](#tsm2)
- [reconnect](#tsm3)

## tsm jobs cancel

서버에서 작업을 취소합니다. 실행이 시작되기 전에 모든 작업을 취소할 수 있습니다(큐에 대기 중인 경우). 이미 실행 중인 작업의 경우 특정 작업만 취소할 수 있습니다. 정리, 파일 저장소 해제, 백업 생성, 서버 다시 시작, 서버 시작. 작업 취소에 대한 자세한 내용은 [TSM 작업 취소](https://help.tableau.com/current/server-linux/ko-kr/tsm-jobs-cancel.htm)를 참조하십시오.

### 개요

`tsm jobs cancel --id <jobID> [global options]`

### 옵션

\-i,--id <jobID>

필수 항목입니다.

취소할 작업의 ID입니다.

## tsm jobs list

서버의 비동기 작업을 나열합니다.

### 개요

`tsm jobs list [--status <status>] [global options]`

### 옵션

\-t,--status <status>

선택 사항입니다.

지정된 상태와 일치하는 작업에 대한 필터입니다.

## tsm jobs reconnect

비동기 작업에 다시 연결하여 진행률을 표시합니다. 작업 ID가 지정되지 않은 경우 최근 작업에 다시 연결합니다.

### 개요

`tsm jobs reconnect[--id <jobID>] [global options]`

### 옵션

\-i,--id <jobID>

선택 사항입니다.

다시 연결할 작업의 ID를 지정합니다.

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
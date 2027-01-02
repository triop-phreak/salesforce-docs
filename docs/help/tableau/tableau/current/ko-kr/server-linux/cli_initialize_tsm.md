---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7949c9e060954c8ec0addc492160dc0dc3c85aac9426bfeed7c9f495db7b167a
title: tsm initialize
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4a9b79202b2910fb6d61a85b9775b57acd26507ffd6bef620c3d89a843b1be7
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm initialize

`tsm initialize` 명령을 사용하여 Tableau Server를 초기화할 수 있습니다.

**참고:** `tsm initialize` 명령을 실행하기 전에 보류 중인 변경 내용을 적용하거나 취소해야 합니다. 그렇지 않으면 초기화가 실패합니다. 보류 중인 변경 내용을 적용하려면 `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-apply)` 명령을 사용합니다. 적용하지 않으려는 보류 중인 변경 내용을 취소하려면 `[tsm pending-changes discard](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm#pending-changes-discard)` 명령을 사용합니다.

### 개요

`tsm initialize [options] [global options]`

### 옵션

\-r,--start-server

선택 사항입니다. 초기화가 완료된 후 서버를 실행 중인 상태로 유지합니다.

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
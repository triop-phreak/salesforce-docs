---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f53f33945be19c78f414e038184a135775d19ca05cffac375a847974a6c4596
title: tsm stop
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2272c62c739452b455cf3ae964df952dfec52e9bcbae58e8ce44f68f42041ad8
description: Reference for the tsm stop command to stop Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm stop

`tsm stop` 명령을 사용하여 Tableau Server를 중지할 수 있습니다. Tableau Server가 이미 중지된 상태이면 이 명령은 아무 작동도 하지 않습니다.

### 개요

`tsm stop [option] [global options]`

### 옵션

\--ignore-node-status <nodeID>

선택 사항입니다.

서버가 중지되었는지 여부를 확인할 때 지정된 하나 이상의 노드에 대한 상태를 무시합니다. 잘못된 노드를 제거하는 경우 유용합니다. 여러 노드는 쉼표로 구분합니다.

예를 들어 노드 2, 3 및 5가 올바르게 응답하지 않는 경우: `tsm stop --ignore-node-status node2,node3,node5`

**참고:** 버전 2020.1에 추가된 옵션

\--request-timeout <timeout in seconds>

선택 사항입니다.

명령이 완료될 수 있도록 지정된 시간 동안 기다립니다. 기본값은 1800(30분)입니다.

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
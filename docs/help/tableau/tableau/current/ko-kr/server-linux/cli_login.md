---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e00d00533b11577e4bbe0c16ceb006e70022710606628fe1e66c12cdfa10dce
title: tsm login
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_login.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72ff013f00dfdbae7211de4e781242914daac070150f7f9a8d1ade6f8cf53c30
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm login

`tsm login` 명령을 사용하여 원격 노드에서 Tableau 서비스 관리자에 로그인합니다.

로그인한 계정이 TSM 권한 그룹의 멤버인 경우 tsm CLI를 로컬에서 실행할 때 명령을 실행하기 위한 자격 증명을 제공할 필요가 없습니다. 자세한 내용은 [tsm CLI를 사용하여 인증](https://help.tableau.com/current/server-linux/ko-kr/tsm.htm#Authenti)을 참조하십시오.

### 개요

`tsm login [global options]`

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b826ca012165adc291ebfd32f0e7745191967218d77f7d7d9fe4ac4de65feeb7
title: tsm email
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_email.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7fadfaac713588d515e677d0848f7238d4ac0e7d15a55ae5a20ea147590c3db
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm email

SMTP 구성을 보고 테스트하려면 `tsm email` 명령을 사용합니다.

SMTP 구성에 대한 자세한 내용은 [SMTP 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_smtp.htm)을 참조하십시오.

## tsm email test-smtp-connection

이 명령을 실행하여 STMP 연결을 테스트합니다. 실행하면 TSM이 Tableau Server에 대해 구성된 SMTP 서버와 연결을 설정하려고 시도합니다. 또한 TSM은 연결 상태와 SMTP 구성 세부 정보를 반환합니다.

일부 경우 명령이 가양성 상태를 반환할 수 있습니다. 예를 들어 Postfix SMTP 서버는 TLS를 요구하도록 설정되어 있지만 Tableau Server에는 TLS가 구성되어 있지 않은 경우 연결이 설정되고 TSM이 성공 상태의 연결을 보고합니다. 하지만 이 시나리오에서 Postfix는 실제로 TSM이 연결된 후 이메일 메시지를 거부합니다.

### 개요

`tsm email test-smtp-connection [global options]`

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
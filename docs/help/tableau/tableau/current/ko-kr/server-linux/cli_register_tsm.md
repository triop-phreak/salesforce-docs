---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51d7ccf413bdc1a126a290a915ee95dd9705b7c2202204a4d529b333d7924fb9
title: tsm register
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f96ae9da318984f7ecd5fd84bfbf3609ca9fd8206b3ec5850a1dd0b792669662
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm register

`tsm register` 명령을 사용하여 Tableau Server를 등록할 수 있습니다. 이 명령을 사용하면 등록 파일 템플릿을 표시(`--template` 옵션 사용)하거나 완료된 등록 파일의 경로를 제공(`--file` 옵션 사용)할 수 있습니다. `tsm register` 명령을 호출할 때는 이 두 옵션 중 하나를 사용해야 합니다.

### 개요

`tsm register --template | --file <registration-filename> [global options]`

### 옵션

\--file <registration-filename>

필수 항목입니다.

등록 데이터를 포함하는 파일의 경로입니다.

\--template

필수 항목입니다.

등록 파일 템플릿을 표시합니다.

### 등록 필드

등록 파일에는 다음 필드가 포함됩니다.

`first_name`

Tableau Server을 등록하는 사람의 이름입니다.

`last_name`

Tableau Server을 등록하는 사람의 성입니다.

`phone`

이 등록 담당자의 전화 번호입니다.

`email`

이 등록 담당자의 이메일 주소입니다.

`company`

Tableau Server을 등록하는 조직의 이름입니다.

`industry`

조직의 업종입니다.

`company_employees`

조직의 직원 수입니다.

`department`

조직 내에 Tableau Server을 등록한 사람의 부서입니다.

`title`

Tableau Server을 등록하는 사람의 직함입니다.

`city`

조직 또는 등록하는 개인이 위치한 시(도시)입니다.

`state`

조직 또는 등록하는 개인이 위치한 주/시/도입니다.

`zip`

조직 또는 등록하는 개인이 위치한 지역의 우편 번호입니다.

`country`

조직 또는 등록하는 개인이 위치한 국가입니다.

`opt_in`

Tableau의 마케팅 정보 수신에 대한 기본 설정을 나타냅니다. 대부분의 국가에서 기본값은 `false`입니다. 국가별 법률이 이 필드의 기본값에 영향을 줄 수 있습니다. 자세한 내용은 Salesforce 웹 사이트에서 [개인정보 취급방침(영문)](https://www.salesforce.com/ap/company/privacy/)을 참조하십시오.

`eula`

EULA(최종 사용자 사용권 계약)에 동의함을 확인합니다. 기본값은 `accept`입니다. Tableau Server를 사용하려면 EULA에 동의해야 합니다. 동의하지 않으면 Tableau Server를 실행할 수 없습니다.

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
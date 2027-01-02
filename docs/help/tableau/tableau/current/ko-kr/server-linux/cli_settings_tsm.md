---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acd9ba8d1bc4a869dfb473496097145cc7b03b1926187890342714922d82a8ae
title: tsm settings
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_settings_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_settings_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e5085235e1cf0e24062a777ce06fad04097e0fa339ea45ab01122ac3a4f1d0c
description: Reference for tsm settings commands to export and import Tableau Server configuration values.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm settings

`tsm settings` 명령을 사용하여 (설정된) 구성 값을 내보내고(얻고) 가져올 수 있습니다.

- [tsm settings clone](#TSMSettingsClone)
- [tsm settings export](#TSMExport)
- [tsm settings import](#TSMSet)

**중요**: 이 항목에서 참조하는 서버 구성 파일에는 구성 암호를 암호화하는 데 사용되는 마스터 키 저장소 파일의 복사본이 포함되어 있습니다. [가져오기 및 내보내기 작업을 위한 암호 보호](https://help.tableau.com/current/server-linux/ko-kr/security_secret_storage.htm#Securing)에 설명된 메커니즘을 사용하여 노드 구성 파일을 보호하기 위한 추가 조치를 취하는 것이 좋습니다.

## tsm settings clone

Tableau Server 설치의 구성과 토폴로지(외부 서비스 및 포트 포함)로 구성된 "클론 페이로드"를 만듭니다. 이 페이로드를 사용하여 Server 설치의 정확한 복제본을 다시 만들 수 있습니다. 이 명령은 외부 리포지토리와 외부 파일 저장소를 포함하는 Server 설치에서 가장 잘 작동하도록 설계되었습니다. 클론 페이로드를 사용하여 설치 복제본을 생성하는 방법에 대한 자세한 내용은 [Tableau Server 복제](https://help.tableau.com/current/server-linux/ko-kr/server_clone.htm)를 참조하십시오.

### 개요

`tsm settings clone --output-directory <output-directory> [global options]`

### 옵션

\-d, --output-directory <output-directory>

필수 항목입니다.

클론 페이로드가 기록될 위치를 지정합니다.

## tsm settings export

현재 서버 구성 및 토폴로지를 파일로 내보냅니다.

다음 파일은 `tsm settings import` 또는 `tsm settings export` 명령으로 내보내거나 가져오지 않습니다. 이러한 파일은 수동으로 관리해야 합니다.

- SAML 인증서 파일
- SAML 키 파일
- SAML IdP 메타데이터 파일
- OpenID.static.file
- Kerberos.keytab 파일
- LDAP Kerberos keytab 파일
- LDAP Kerberos conf 파일
- 상호 SSL 인증서 파일
- 상호 SSL 해지 파일
- 사용자 지정 머리글 로고 파일
- 사용자 지정 로그인 로고 파일
- 사용자 지정 압축 로고 파일

### 개요

`tsm settings export --output-config-file <path/to/output_file.json> [global options]`

### 옵션

\-f, --output-config-file <file>

필수 항목입니다.

이 작업에서 생성되는 파일의 위치 및 이름을 지정합니다.

## tsm settings import

서버 구성 또는 토폴로지를 가져옵니다.

다음 파일은 `tsm settings export` 또는 `tsm settings import` 명령으로 내보내거나 가져오지 않습니다. 이러한 파일은 수동으로 관리해야 합니다.

- SAML 인증서 파일
- SAML 키 파일
- SAML IdP 메타데이터 파일
- OpenID.static.file
- Kerberos.keytab 파일
- LDAP Kerberos keytab 파일
- LDAP Kerberos conf 파일
- 상호 SSL 인증서 파일
- 상호 SSL 해지 파일
- 사용자 지정 머리글 로고 파일
- 사용자 지정 로그인 로고 파일
- 사용자 지정 압축 로고 파일

### 개요

`tsm settings import --import-config-file <path/to/import_file.json> [global options]`

### 옵션

\-f,--import-config-file <FILE>

필수 항목입니다.

입력 파일의 경로입니다.

\--config-only

선택 사항입니다.

\--topology-only

선택 사항입니다.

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
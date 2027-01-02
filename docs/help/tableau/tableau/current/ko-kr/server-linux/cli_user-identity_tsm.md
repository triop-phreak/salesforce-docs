---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a85c86200537a0a40198a322d4d5b85c33a1327102a91ffeda4e3ca8765b983c
title: tsm user-identity-store
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/cli_user-identity_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/cli_user-identity_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f47ee5b001f0bc44c60743f482a5d03fea597070462fa96f9c1625bae61ea71
description: Reference for tsm user-identity-store commands to modify identity store settings after install.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# tsm user-identity-store

초기 구성 후 `tsm user-identity-store` 명령을 사용하여 Tableau Server용 ID 저장소의 설정을 수정할 수 있습니다.

ID 저장소의 초기 구성은 설치 프로세스의 일부입니다. 자세한 내용은 [초기 노드 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm)을 참조하십시오.

ID 저장소 개념에 대한 소개는 [ID 저장소](https://help.tableau.com/current/server-linux/ko-kr/plan_identity_store.htm)를 참조하십시오.

LDAP/Active Directory 구성 참조 테이블에 대해서는 [외부 ID 저장소 구성 참조](https://help.tableau.com/current/server-linux/ko-kr/ldap_config.htm)를 참조하십시오.

- [get-group-mappings](#TSMGroupMap)
- [get-user-mappings](#TSMUserMap)
- [list](#TSMUIList)
- [set-connection](#TSMSetConnection)
- [set-group-mappings](#TSMSetGroupMap)
- [set-user-mappings](#TSMSetUserMap)
- [verify-group-mappings](#TSMverify-group-mappings)
- [verify-user-mappings](#TSMIDverify-user-mappings__[options])

## tsm user-identity-store get-group-mappings \[options\]

ID 저장소 그룹 매핑을 표시합니다.

### 개요

tsm user-identity-store get-group-mappings \[global options\]

## tsm user-identity-store get-user-mappings \[options\]

ID 저장소 사용자 매핑을 표시합니다.

### 개요

tsm user-identity-store get-user-mappings \[global options\]

## tsm user-identity-store list \[options\]

사용자 ID 구성을 나열합니다.

### 개요

tsm user-identity-store list \[options\] \[global options\]

### 옵션

\-v, --verbose

선택 사항입니다.

모든 구성 매개 변수를 나열합니다.

## tsm user-identity-store set-connection \[options\]

ID 저장소 연결 매개 변수를 설정합니다.

### 개요

tsm user-identity-store set-connection --kerbkeytab <kerbkeytab> \[options\] \[global options\]

### 옵션

\-b,--bind <username and password | Kerberos>

선택 사항입니다.

LDAP 바인딩 유형을 설정합니다.

\-d,--domain <domain>

선택 사항입니다.

도메인 이름입니다.

\-hn,--hostname <hostname>

선택 사항입니다.

LDAP 서버의 호스트 이름입니다. 이 값에 호스트 이름 또는 IP 주소를 입력할 수 있습니다. 여기에서 지정하는 호스트는 주 도메인의 사용자/그룹 쿼리에 사용됩니다. 사용자/그룹 쿼리가 다른 도메인에 속하는 경우 Tableau Server는 DNS를 쿼리하여 적절한 도메인 컨트롤러를 식별합니다.

\-kc,--kerbconfig <kerbconfig>

선택 사항입니다.

Kerberos 구성 파일 경로입니다.

\-kp,--kerbprincipal <kerbprincipal>

선택 사항입니다.

Kerberos 사용자입니다.

\-kt,--kerbkeytab <kerbkeytab>

필수 항목입니다.

Kerberos Keytab 파일 경로입니다.

\-l,--port <port>

선택 사항입니다.

LDAP 포트 값을 설정합니다.

\-lp,--ldappassword <ldappassword>

선택 사항입니다.

LDAP 암호입니다.

\-lu,--ldapusername <ldapusername>

선택 사항입니다.

LDAP 사용자 이름 값을 설정합니다.

\-n,--nickname <nickname>

선택 사항입니다.

NetBIOS 이름(애칭)입니다.

## tsm user-identity-store set-group-mappings \[options\]

ID 저장소 그룹 매핑을 설정하고 임의 또는 사용자 지정 스키마를 구현하는 LDAP 디렉터리를 구성합니다.

### 개요

tsm user-identity-store set-group-mappings \[options\] \[global options\]

### 옵션

\-b,--basefilter <groupbasefilter>

선택 사항입니다.

그룹 BaseFilter 값을 설정합니다.

\-cn,--classnames <group\_classnames>

선택 사항입니다.

기본 사용자 클래스 이름 값("group" 문자열 포함)을 여기서 설정한 값으로 재정의합니다. 여러 클래스 이름을 쉼표로 구분하여 입력할 수 있습니다.

\-d,--description <description>

선택 사항입니다.

그룹 설명입니다.

\-e,--groupemail <groupemail>

선택 사항입니다.

그룹 이메일 값입니다.

\-m,--member <member>

선택 사항입니다.

그룹 멤버를 설정합니다.

\-n,--groupname <groupname>

선택 사항입니다.

그룹의 이름입니다.

## tsm user-identity-store set-user-mappings \[options\]

ID 저장소 사용자 매핑을 설정하고 임의 또는 사용자 지정 스키마를 구현하는 LDAP 디렉터리를 구성합니다.

### 개요

tsm user-identity-store set-user-mappings --certificate <certificate> \[options\] \[global options\]

### 옵션

\-c,--certificate <certificate>

선택 사항입니다.

사용자의 인증서 파일 위치입니다.

\-cn,--classnames <user\_classnames>

선택 사항입니다.

기본 사용자 클래스 이름 값("user" 및 "inetOrgPerson")을 여기서 설정한 값으로 재정의합니다. 여러 클래스 이름을 쉼표로 구분하여 입력할 수 있습니다.

\-dn,--displayname <displayname>

선택 사항입니다.

사용자의 표시 이름입니다.

\-e,--email <email>

선택 사항입니다.

사용자의 이메일 주소입니다.

\-jp,--jpegphoto <jpegfile>

선택 사항입니다.

사용자의 JPEG 이미지 위치입니다.

\-m,--memberof <groupname>

선택 사항입니다.

사용자가 속한 그룹입니다.

\-t,--thumbnail <thumbnail>

선택 사항입니다.

사용자의 축소판 위치입니다.

\-ub,--basefilter <userbasefilter>

선택 사항입니다.

사용자의 BaseFilter입니다.

\-uu,--ldapusername <ldapusername>

선택 사항입니다.

사용자 이름입니다.

## tsm user-identity-store verify-group-mappings \[options\]

LDAP 그룹 매핑 구성의 유효성을 확인합니다.

**참고:** 이 명령에서는 `[wgserver.domain.password](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#wgserver-domain-password)` 및 `[wgserver.domain.username](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#wgserver-domain-username)`에 저장되어 있는 자격 증명을 사용합니다. 이러한 키가 구성되어 있지 않으면 Tableau Server가 Active Directory에 성공적으로 연결되었더라도 명령이 실패합니다.

### 개요

tsm user-identity-store verify-group-mappings --verify <group\_name> \[global options\]

### 옵션

\-v,--verify <group\_name>

선택 사항입니다.

검색할 그룹의 이름입니다.

## tsm user-identity-store verify-user-mappings \[options\]

LDAP 사용자 매핑 구성의 유효성을 확인합니다.

**참고:** 이 명령에서는 `[wgserver.domain.password](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#wgserver-domain-password)` 및 `[wgserver.domain.username](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#wgserver-domain-username)`에 저장되어 있는 자격 증명을 사용합니다. 이러한 키가 구성되어 있지 않으면 Tableau Server가 Active Directory에 성공적으로 연결되었더라도 명령이 실패합니다.

### 개요

tsm user-identity-store verify-user-mappings --verify <user\_name> \[global options\]

### 옵션

\-v,--verify <user\_name>

선택 사항입니다.

검색할 사용자의 이름입니다.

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
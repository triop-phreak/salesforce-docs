---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a2e5c03bb7bfc75aff541a4800f05832d7b78f63d047c3e53b3df7e95118382
title: RMT 서버 초기화 스크립트 옵션
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/rmt-install-init-server-opts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/rmt-install-init-server-opts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9283093f5f27758a7602022acadf6ce1700131ccd301b87fb3e8fe92866355b
description: Reference for RMT Server initialization script options.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# RMT 서버 초기화 스크립트 옵션

RMT 서버를 설치한 후 서버를 초기화해야 합니다. 기본적으로 초기화 스크립트를 실행할 때 포함해야 하는 유일한 필수 플래그는 `--accepteula`입니다. 다른 옵션은 환경과 기업의 보안 요구 사항에 따라 설치를 사용자 지정하는 데 유연성을 제공하기 위한 것입니다.

\--accepteula

필수 항목입니다.

EULA(최종 사용자 사용권 계약)의 조건을 읽고 이에 동의했는지 나타냅니다.

\-a <username>

선택 사항입니다.

제공된 사용자 이름을 초기화 스크립트를 실행하는 사용자 대신 해당하는 그룹에 추가합니다. 그러면 그룹이 소유한 리소스에 대한 액세스 권한이 사용자에게 부여됩니다. 이것은 '서비스 계정' 사용자 계정과 다릅니다.

기본값: 초기화 스크립트를 실행하는 사용자

\-f

선택 사항입니다.

경고 메시지 또는 배포 버전 확인을 우회합니다.

\-h | -?

선택 사항입니다.

스크립트의 도움말 텍스트를 표시합니다.

\-q

선택 사항입니다.

오류 및 경고를 제외한 출력을 표시하지 않고 억제합니다.

\--debug

선택 사항입니다.

디버깅 목적으로 실행되는 각 명령을 인쇄합니다. 생성되는 출력이 방대합니다.

\--default-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

Tableau RMT 에이전트에 대한 액세스 권한을 부여할 수 있는 그룹의 이름입니다. 지정하는 경우 `--unprivileged-user`도 지정해야 합니다.

\---disable-account-creation

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

존재하지 않는 계정/그룹을 만들지 않습니다. 지정하는 경우 `--unprivileged-user` 매개 변수와 `--default-group` 및/또는 다른 `--rmt-<...>-group` 매개 변수의 조합도 지정해야 합니다. 이러한 매개 변수가 참조하는 사용자 ID 및 그룹이 이미 있어야 합니다.

\--enable-fips

**버전:** 버전 2025.3.0에 추가되었습니다. RHEL 8 Linux만 해당합니다. 자세한 내용은 [Tableau Resource Monitoring Tool의 FIPS 규정 준수](https://help.tableau.com/v0.0/server-linux/ko-kr/rmt-fips-compliance.htm)를 참조하십시오.

선택 사항입니다.

RHEL 8 컴퓨터에 설치할 때 RMT에서 FIPS 모드를 사용하도록 설정합니다.

\--rmt-authorized-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

설치 기반 설치 디렉터리 및 `install_dir/prerequisites` 폴더를 소유한 그룹의 이름입니다. 지정하는 경우 `--unprivileged-user`도 지정해야 합니다.

기본값: "`rmtmasterapp`" 또는 `--default-group` 값

\--rmt-config-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

`install_dir/master/config` 디렉터리를 소유한 그룹의 이름입니다. 지정하는 경우 `--unprivileged-user`도 지정해야 합니다.

기본값: "`rmtmasterconfig`" 또는 `--default-group` 값

\--rmt-logs-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

`install_dir/master/logs` 디렉터리를 소유한 그룹의 이름입니다. 지정하는 경우 `--unprivileged-user`도 지정해야 합니다.

기본값: "`rmtmasterlogs`" 또는 `--default-group` 값

\--rmt-openssl-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

`install_dir/prerequisites/openssl` 디렉터리를 소유한 그룹의 이름입니다.

기본값: "`rmtopenssl`" 또는 `--default-group` 값

\--rmt-postgres-app-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

`install_dir/prerequisites/postgresql13` 디렉터리를 소유한 그룹의 이름입니다.

기본값: "`rmtpostgresapp`" 또는 `--default-group` 값

\--rmt-postgres-data-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

install\_dir/master/logs 디렉터리를 소유한 그룹의 이름입니다. 지정하는 경우 `--unprivileged-user`도 지정해야 합니다.

기본값: "`rmtmasterlogs`" 또는 `--default-group` 값

\--rmt-rabbitmq-app-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

`install_dir/prerequisites/rabbitmq` 디렉터리를 소유한 그룹의 이름입니다.

기본값: "`rmtrabbitmqapp`" 또는 `--default-group` 값

\--rmt-rabbitmq-data-group=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

`install_dir/data/rabbitmq` 디렉터리를 소유한 그룹의 이름입니다.

기본값: "`rmtrabbitmqdata`" 또는 `--default-group` 값

\--unprivileged-user=<value>

**버전:** 버전 2023.1.0에 추가되었습니다.

선택 사항입니다.

Tableau RMT 마스터를 실행할 권한이 없는 사용자 계정의 이름입니다. RMT를 초기화한 후에는 계정을 변경할 수 없습니다.

기본값: "`tabrmt-master`"
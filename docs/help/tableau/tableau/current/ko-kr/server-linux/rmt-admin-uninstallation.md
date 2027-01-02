---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 995267d04516cd1cde8d18d61fc6dd8e8a03ac668c7eaa0f7fc02bf69befb22b
title: Resource Monitoring Tool 제거
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49944441c7a56703e908fd1de096db1f4f41b679fc1dc4bfcb71e4ba7e8df223
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Resource Monitoring Tool 제거

Resource Monitoring Tool가 지원하는 두 가지 기본 "제거" 시나리오가 있습니다.

- **Resource Monitoring Tool 제거:** 명령을 실행 중인 컴퓨터에서 각 Tableau Resource Monitoring Tool 서비스를 제거하는 `remove` 명령을 사용하여 Resource Monitoring Tool를 제거할 수 있습니다. 또한 데이터, Resource Monitoring Tool 사용자 계정 및 그룹을 제거합니다. 그러나 구성 파일, 로그 및 백업 파일은 `/opt/tableau/tabrmt/data` 폴더 아래의 임시 디렉터리로 이동하여 보존합니다.
- **Resource Monitoring Tool 삭제:** 컴퓨터에서 Resource Monitoring Tool를 완전히 제거하려는 경우 Tableau가 제공하는 스크립트를 사용하여 Resource Monitoring Tool 및 모든 관련 파일을 제거할 수 있습니다. _이 단계는 모든 데이터와 Resource Monitoring Tool 구성 요소를 제거하므로 컴퓨터를 이전 Tableau 상태로 재설정하려는 경우에만 수행해야 합니다._ 기술 지원에서 설치 문제 해결을 위해 이 단계를 권장하는 경우에도 이 단계를 수행해야 할 수 있습니다. 다른 버전을 먼저 제거하지 않고 Resource Monitoring Tool를 완전히 제거합니다. 스크립트를 실행하면 컴퓨터에 있는 모든 기존 버전이 제거됩니다. 기존 버전을 이미 제거했고 Tableau를 완전히 제거하려는 경우 이를 위한 스크립트를 임시 위치에서 찾을 수 있습니다.

## `remove`를 사용하여 Resource Monitoring Tool 제거:

- CentOS를 포함한 RHEL 호환 배포판의 경우:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- Ubuntu 배포의 경우:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## `tableau-rmt-obliterate` 스크립트를 사용하여 Resource Monitoring Tool 삭제:

`remove` 명령을 사용하여 제거할 때 문제가 발생하면 Tableau가 제공하는 obliterate 스크립트를 사용하여 컴퓨터에서 모든 설치 파일을 제거할 수 있습니다. 기본적으로 obliterate 스크립트의 위치는 RMT 서버 컴퓨터에서 `/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate`이고, 에이전트 컴퓨터에서 `/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate`입니다.

이미 `remove` 명령을 사용하여 Resource Monitoring Tool 제거를 시도한 경우 obliterate 스크립트가 `/var/tmp/tableau-rmt-obliterate` 위치에 자동으로 복사됩니다.

이 스크립트를 실행하기 위한 정보는 아래에 설명되어 있습니다.

1. 루트 사용자로 RMT 서버 컴퓨터에서 다음 명령을 실행하여 RMT 서버를 완전히 제거합니다.
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. 각 에이전트 컴퓨터에서 루트 사용자로 다음 명령을 실행하여 에이전트를 완전히 제거합니다.
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

다음 매개 변수를 사용하여 로그 및 백업을 포함한 모든 파일을 강제로 제거할 수 있습니다.

`-y`

필수 항목입니다.

이 컴퓨터에서 Resource Monitoring Tool를 제거합니다. 확인하려면 세 번(`-y-y-y`) 지정해야 합니다.

`-m`

RMT 서버를 제거하려면 필수 항목입니다.

RMT 서버를 제거합니다.

`-a`

에이전트를 제거하려면 필수 항목입니다.

Resource Monitoring Tool 에이전트가 설치된 경우 제거합니다.

`-k`

선택 사항입니다.

`logs-temp` 디렉터리에 백업을 복사하지 않습니다.

`-g`

선택 사항입니다.

`logs-temp` 디렉터리에 로그를 복사하지 않습니다.

## 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 제거하려면 다음이 모두 필요합니다.

- Resource Monitoring Tool를 설치하는 컴퓨터에 대한 관리자 사용 권한
- Tableau Server 관리자 사이트 역할
- Resource Monitoring Tool 관리자 계정
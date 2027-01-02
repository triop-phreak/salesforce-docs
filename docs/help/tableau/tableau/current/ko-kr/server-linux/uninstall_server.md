---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f13de0748a39e05316dec5816a1b66c4169ba498b3fe8345a4550a0ecba10db4
title: Tableau Server 제거
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/uninstall_server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92fa9723ef831b062ffa33fa880c5d9d29d15a8cf24b4dacaad15784e85190ee
description: Uninstall a version of Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 제거

업그레이드하기 전에 Tableau를 제거하지 마십시오. 업그레이드에 대한 자세한 내용은 [Tableau Server 업그레이드(Linux)](https://help.tableau.com/current/server-linux/ko-kr/sug_plan.htm)를 참조하십시오.

이제 여러 버전의 Tableau Server를 동시에 설치한 상태로 유지할 수 있습니다. 이렇게 하면 기존 버전을 실행하면서 대부분의 업그레이드를 실행할 수 있으며 가동 중단 시간과 사용자에게 미치는 영향을 줄일 수 있습니다. 업그레이드한 후 이전 버전을 제거할 수 있습니다. 이렇게 하면 디스크 공간을 확보할 수 있지만 이전 버전을 제거하지 않아도 됩니다.

이 문서에서는 최신 버전으로 업그레이드한 후 이전 버전을 제거하는 방법에 대해 설명합니다.

## Tableau Server 설치 제거 및 완전히 제거

Linux 기반 Tableau Server는 다음과 같은 두 가지 주요 “설치 제거” 시나리오를 지원합니다.

- **Tableau Server 설치 제거**: 최신 버전의 Tableau Server로 _업그레이드한 후_ 이전 버전을 제거하여 디스크 공간을 확보할 수 있습니다. 계속해서 Tableau 제거와 관련된 정보를 읽어보십시오.
- **Tableau Server 제거:** 컴퓨터에서 Tableau Server를 완전히 제거하려는 경우 Tableau가 제공하는 스크립트를 사용하여 Tableau Server 및 모든 관련 파일을 제거할 수 있습니다. _이 단계는 모든 데이터와 서버 구성 요소를 제거하므로 컴퓨터를 이전 Tableau 상태로 재설정하려는 경우에만 수행해야 합니다._ 기술 지원에서 설치 문제 해결을 위해 이 단계를 권장하는 경우에도 이 단계를 수행해야 할 수 있습니다. Tableau를 제거하기 전에 데이터 백업을 만드는 것이 좋습니다. 백업 파일을 Tableau 설치와 관련이 없는 컴퓨터의 안전한 위치에 저장하십시오. 다른 버전을 먼저 제거하지 않고 Tableau Server를 완전히 제거합니다. 스크립트를 실행하면 컴퓨터에 있는 모든 기존 버전이 제거됩니다. 기존 버전을 이미 제거했고 Tableau를 완전히 제거하려는 경우 이를 위한 스크립트를 임시 위치에서 찾을 수 있습니다. 자세한 내용은 [컴퓨터에서 Tableau Server 제거](https://help.tableau.com/current/server-linux/ko-kr/remove_tableau.htm)를 참조하십시오.

## Tableau Server 패키지 제거

최신 버전의 Tableau Server로 업그레이드한 후 이전 Tableau Server 버전용 패키지를 제거하여 디스크 공간을 확보하려면 이 절차를 따릅니다.

1. environment.bash 파일을 통해 현재 사용 중인 Tableau Server 버전을 확인합니다. 명령 프롬프트에서 다음을 입력합니다.
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. 컴퓨터에 설치된 Tableau Server 패키지의 버전을 확인합니다.
    
    - CentOS를 포함한 RHEL 유사 배포에서 다음 명령을 실행합니다.
        
        yum list installed tableau-server"\*"
    - Ubuntu에서는 다음 명령을 실행합니다.
        
        apt list --installed tableau-server"\*"
3. 패키지 관리자로 Tableau Server 패키지를 제거합니다.
    
    - CentOS를 포함한 RHEL 유사 배포에서 다음 명령을 실행합니다.
        
        sudo yum remove tableau-server-<version>.x86\_64
    - Ubuntu에서는 다음 명령을 실행합니다.
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```

### 실수로 제거된 Tableau Server 패키지 다시 설치

Tableau Server의 현재 실행 중인 버전에 대한 패키지를 제거하지 _마십시오_. 제거하면 서버를 사용할 수 없게 됩니다. Tableau Server 및 해당 모든 파일을 완전히 제거하려면 [컴퓨터에서 Tableau Server 제거](https://help.tableau.com/current/server-linux/ko-kr/remove_tableau.htm)를 참조하십시오.

Tableau Server의 현재 인스턴스에 대한 Tableau Server 패키지를 제거하는 경우 다음 작업이 실행됩니다.

- /opt/tableau/tableau\_server의 모든 파일이 제거됩니다. 이러한 파일은 수정되지 않은 설치 파일입니다.
- Tableau Server 서비스가 중지되고 사용되지 않도록 설정됩니다.
- 모든 Tableau Server 서비스에 대한 서비스 파일은 유지됩니다.
- 데이터 파일은 그대로 유지됩니다.

실수로 현재 실행 중인 Tableau Server 버전의 패키지를 제거한 경우 이 절차에 따라 상황을 해결하십시오.

실행 중인 Tableau Server 인스턴스를 제거한 후 다시 설치하려면

1. 실수로 제거한 버전의 패키지를 다시 설치합니다.
2. `initialize-tsm`을 실행합니다.

## 이 섹션의 다른 문서
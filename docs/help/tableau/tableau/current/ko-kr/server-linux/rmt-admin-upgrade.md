---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6eb41f338c9e7e6fc3e8aa20a61db3a5df99c9d789b38a06d1b7b12a9fdaab7d
title: Resource Monitoring Tool 업그레이드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-admin-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d339b4871225a7d5e45dc43f036e025927e6f394843fd79e6d0c5e11e16ffba9
description: Upgrade an existing installation of the Tableau Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Resource Monitoring Tool 업그레이드

다음 지침은 기존 Tableau Resource Monitoring Tool 설치의 업그레이드에 대한 것입니다.

회사 가치인 평등에 맞추려는 노력의 일환으로 가능한 경우 비포용적인 용어를 변경했습니다. 특정 위치에서 용어를 변경하면 해당 변경이 너무 큰 영향을 미칠 수 있으므로 기존 용어를 유지합니다. 따라서 CLI 명령 및 옵션, 설치 폴더, 구성 파일 및 기타 인스턴스에는 계속해서 이러한 용어가 표시될 수 있습니다. 자세한 내용은 [Tableau 도움말 정보](https://help.tableau.com/current/tableau/ko-kr/about-tableau-help.htm)를 참조하십시오.

**참고:** Resource Monitoring Tool은 현재 설치를 최신 버전으로 업그레이드하는 현재 위치 업그레이드를 수행합니다. 업그레이드하기 **전에** 기존 설치를 제거하지 마십시오.

## 업그레이드 참고 사항

**업그레이드를 시작하기 전에 다음 사항을 고려하십시오.**

1. 2025.3.6 릴리스부터 Tableau RMT(Resource Monitoring Tool) 설치 프로그램에 업그레이드 전후에 환경의 유효성을 자동으로 검사하는 상태 확인 스크립트가 포함되어 있습니다. 이러한 스크립트를 자동으로 실행하기 위한 추가 설정이나 권한이 필요하지 않습니다. 수동으로 실행하도록 선택할 수도 있습니다. 자세한 내용은 [RMT 업그레이드 상태 확인 스크립트](https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-upgrade-health-scripts.htm)를 참조하십시오.
2. 외부 리포지토리(PostgreSQL) 또는 외부 메시지 큐 서비스(RabbitMQ)를 이동하여 사용하려면 다음 항목의 업그레이드 모범 사례 섹션을 검토하십시오.
    - [업그레이드 모범 사례](https://help.tableau.com/current/server-linux/ko-kr/rmt-external-repo.htm#upgrade-external-repo)
    - 외부 메시지 큐에 대한 [업그레이드 모범 사례](https://help.tableau.com/current/server-linux/ko-kr/rmt-external-messagequeue.htm#upgrade-messagequeue)
3. 버전 2022.3부터 Tableau Resource Monitoring Tool에는 RMT 서버와 에이전트 간에 암호화된 통신이 내장되어 있습니다. 그러나 TLS를 사용하도록 설정하려면 모든 에이전트에서 `rmtadmin rotate-mq-certificates`를 실행해야 합니다. 이는 RMT 서버와 동일한 컴퓨터에 로컬로 구성된 RabbitMQ에 적용됩니다. 자세한 방법은 아래의 **RabbitMQ에서 TLS를 사용할 때의 업그레이드 단계**를 참조하십시오.
4. 업그레이드 중에 컴퓨터를 다시 부팅해야 할 수 있습니다. 이는 일반적으로 파일이 잠겨 있어 설치 프로그램에서 업데이트할 수 없는 경우에 발생합니다. 필요한 경우 설치 프로그램의 메시지가 표시됩니다. 따라서 업무 시간이 아닐 때 업그레이드를 수행하는 것이 좋을 수 있습니다.
5. 경우에 따라 Resource Monitoring Tool가 데이터베이스를 수정하며, 그와 같은 경우 업그레이드 프로세스에 데이터베이스 마이그레이션이 포함됩니다. 데이터베이스 마이그레이션의 경우 RMT 서버 웹 페이지 상단에 프로세스 완료 예상 시간과 함께 메시지 배너가 표시됩니다. 아래에 예제 스크린샷이 표시되어 있습니다.
    
    ![마이그레이션이 42% 완료되었음을 보여주는 Tableau Resource Monitoring Tool 데이터베이스입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-upgrade-db-migration-collapsed.png)
    
    배너를 확장하면 업그레이드 영향의 세부 정보를 검토할 수 있습니다. 변경 사항은 릴리스별로 고유하며 표시되는 세부 정보는 릴리스와 관련됩니다.
    
    ![세부 정보가 확장되어 마이그레이션이 42% 완료되었음을 보여주는 Tableau Resource Monitoring Tool 데이터베이스입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-upgrade-db-migration-details.png)
6. Resource Monitoring Tool은 Tableau Server 버전의 하위 버전과는 호환되지만 상위 버전과는 호환되지 않습니다. 즉, Resource Monitoring Tool 버전은 모니터링하려는 Tableau Server 버전과 같거나 보다 커야 합니다.
    
    호환성 이유로 Resource Monitoring Tool을 먼저 업그레이드한 다음 Tableau Server 업그레이드를 수행하는 것이 좋습니다. 자세한 내용은 [Tableau Server와의 제품 호환성](https://help.tableau.com/current/server-linux/ko-kr/rmt-getting-started.htm#compat_table)을 참조하십시오.

## Resource Monitoring Tool 업그레이드 방법

Resource Monitoring Tool의 현재 위치 업그레이드를 수행하는 것이 좋습니다. Resource Monitoring Tool를 제거하고 데이터베이스의 새 버전을 설치하면 데이터가 손상될 수 있으며 이전 버전을 다시 설치하고 업그레이드 프로세스를 다시 수행하라는 메시지가 표시됩니다.

1. 업그레이드를 시작하기 전에 브라우저에서 Resource Monitoring Tool에 로그인하고 작동 중인지 확인합니다.
2. RMT 서버 컴퓨터에 RMT 서버 패키지의 새 버전을 복사합니다.
3. RMT 에이전트가 설치된 컴퓨터에 RMT 에이전트 패키지의 새 버전을 복사합니다. RMT 에이전트는 모니터링 중인 Tableau Server 노드에 설치됩니다.
4. RMT 에이전트 서비스를 실행하는 각 Tableau Server 노드에서 tabrmt-agent 사용자로 전환하고 RMT 에이전트 서비스를 중지합니다.
    
    sudo su --login tabrmt-agent
    rmtadmin stop
    exit
5. 다음 명령을 사용하여 RMT 서버에서 tabrmt-master 사용자로 전환하고 RMT 서버 서비스를 중지합니다.
    
    sudo su --login tabrmt-master
    rmtadmin stop
    exit
6. 이름에 tabrmt가 포함된 프로세스가 실행되지 않을 때까지 기다린 후 다음 단계로 계속합니다.
    
    서비스가 중지되면 서비스 중지 후 tabrmt-agent 또는 tabrmt-master를 통해 실행되는 Resource Monitoring Tool 프로세스가 없는지 확인하는 것이 좋습니다. 여기에 PostgreSQL 또는 RabbitMQ는 포함되지 않습니다. 다음 명령을 사용하여 상태를 확인할 수 있습니다.
    
    `rmtadmin status`
7. RMT 서버에서 업그레이드 명령을 실행합니다. 그러면 기존 버전이 새 버전으로 업그레이드됩니다.
    
    **CentOS를 포함한 RHEL 호환 배포판의 경우:**
    
    `sudo yum install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    **Ubuntu 배포의 경우:**
    
    `sudo apt install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
8. RMT 서버가 업그레이드되면 다음 명령을 실행하여 모든 RMT 에이전트를 업그레이드합니다.
    
    **CentOS를 포함한 RHEL 호환 배포판의 경우:**
    
    `sudo yum install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
    
    **Ubuntu 배포의 경우:**
    
    `sudo apt install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
9. RMT 서버 및 에이전트가 실행되고 있는지 확인합니다. 업그레이드가 완료된 후 자동으로 다시 시작되지 않는 경우 RMT 서버 및 에이전트를 시작합니다.
10. RMT 에이전트가 업그레이드되었는지 확인하려면 브라우저에서 Resource Monitoring Tool에 로그인하여 **Admin** 메뉴로 이동하고 **Environments**를 선택한 다음 **Edit Environment** 아이콘을 클릭하여 환경 세부 정보를 표시합니다. **Servers** 탭에서 RMT 에이전트 버전을 볼 수 있습니다. 이 기능은 다중 노드 Tableau Server 클러스터를 사용하는 경우 어떤 RMT 에이전트가 업그레이드되었는지 확인할 때 유용합니다.

### RabbitMQ에서 TLS를 사용할 때의 업그레이드 단계

2022.3 이전 버전의 에이전트는 암호화되지 않은 연결을 사용하여 RabbitMQ 메시지 큐 서비스와 통신하기 때문에 버전 2022.3 이상으로 업그레이드할 때 새로운 보안 연결 세부 정보를 사용하도록 이러한 에이전트를 업데이트해야 합니다. 이 작업을 수행하기 위한 단계는 다음과 같습니다.

1. 위의 섹션에 설명된 업그레이드 단계를 완료한 후 다음 명령을 실행하여 모든 에이전트를 중지합니다.
    
    `rmtadmin stop --agent`
2. 다음 명령을 실행하여 환경의 부트스트랩 파일을 다운로드합니다.
    
    `rmtadmin bootstrap-file --env<myenvironment> --filename <The absolute or relative path including the file name>`
3. 에이전트가 설치된 각 컴퓨터에서 다음 명령을 실행합니다.
    
    `rmtadmin rotate-mq-certificate <BOOTSTRAP_FILE> --username=<RMT Server Username> --password-file=<RMT Server Password file name>`
4. `rmtadmin rotate-mq-certificate` 명령을 실행한 후 각 에이전트 컴퓨터를 다시 시작합니다.

### 이 작업을 수행할 수 있는 사용자

Resource Monitoring Tool를 업그레이드하려면 다음과 같은 사용 권한이 있어야 합니다.

- 전체 sudo 액세스 권한이 있는 사용자 계정
- Tableau Server 관리자
- Resource Monitoring Tool 관리자

## 이 섹션의 다른 문서
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b443433f07a946ad39ce3420e699c7e51cf439a2b365e6b945f5e745d5124586
title: Linux 컨테이너용 Bridge 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_linux_install.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_linux_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 252816944c77b73583ef6273e5f4e4be95c3fed51a250a29cbd0135cedcb9ca9
description: Install Tableau Bridge for Linux in a Docker container.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Linux 컨테이너용 Bridge 설치

Linux용 Bridge는 컨테이너형 워크로드의 확장성과 간소화된 관리 기능을 제공합니다.다음 지침에서는 사용자가 Docker에 대한 기본 지식과 Linux 에코시스템에서 사용되는 주요 용어를 알고 있다는 전제하에 Linux용 Bridge를 실행하는 간단한 방법을 설명합니다.

## Docker 컨테이너에서 Bridge 설치 및 실행

Linux에서 Bridge를 사용하려면 사용자 지정된 Docker 이미지를 만들고 RPM 패키지를 설치한 다음 컨테이너 이미지 내부에서 Bridge를 실행해야 합니다.

설치 참고 사항:

- 단일 컴퓨터에 여러 Linux 기반 Bridge 컨테이너를 배포할 수 있습니다.
- 동적 IP를 사용하는 서버리스 솔루션은 지원되지 않습니다.
- Bridge 레거시 일정은 지원되지 않습니다.자세한 내용은 [Bridge(레거시) 일정을 Online 일정으로 마이그레이션](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm)을 참조하십시오.

### 필수 요건

- Docker 엔진 설치.Docker 컨테이너의 기본 이미지의 경우 Linux 기반 Bridge는 다음에서 지원됩니다.
    
    - Amazon Linux 2023
    - Red Hat Enterprise Linux 8
    - Red Hat Enterpirse Linux 9
    
    **참고**: CentOS는 지원되지 않습니다.
- 최신 Tableau Bridge RPM 패키지(Tableau 웹 사이트의 [다운로드](https://www.tableau.com/ko-kr/support/releases/bridge) 페이지).
- Linux 운영 체제에 대한 경험.
- 기본 셸 스크립팅.
- Docker에 대한 경험.
- Tableau 사이트 관리자 [PAT(개인용 액세스 토큰)](https://help.tableau.com/current/online/ko-kr/security_personal_access_tokens.htm) 또는 [UAT(통합 액세스 토큰)](https://help.tableau.com/current/api/cloud-manager/ko-kr/docs/unified_access_tokens.html).각 Bridge 클라이언트에 대해 전용 PAT 또는 UAT를 사용해야 합니다.Tableau는 사용자당 104개의 PAT 토큰을 지원합니다.
- Bridge 호스트가 원격 공유에 연결하는 경우 Docker 파일에 UNC 매핑을 위한 섹션을 만들어야 합니다.[플랫 파일 및 파일 기반 추출에 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm#remote-share)을 참조하십시오.
- Linux용 Bridge는 Bridge(레거시 일정)를 지원하지 않습니다.[Bridge(레거시) 일정을 Online 일정으로 마이그레이션](https://help.tableau.com/current/online/ko-kr/%3Chttps://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#Migrate from Bridge \(legacy\) to Online schedules>)을 참조하십시오.

### 1단계: Bridge 컨테이너 이미지 만들기

다음 단계는 Linux 기본 이미지에서 Bridge를 구축하기 위한 기본 지침입니다.자세한 내용은 [Docker 개요(영문)](https://docs.docker.com/get-started/overview/)를 참조하십시오.[](https://docs.docker.com/get-started/overview/)

Docker가 설치되면 명령을 실행할 권한이 있는 유일한 사용자는 루트 사용자입니다.`sudo` 권한으로 Docker 명령을 실행하거나 Docker 그룹에 속한 사용자가 수행할 수 있습니다.

**중요** 기본 이미지는 다양한 드라이버와 플랫폼에 따라 달라집니다.다음 예제는 기본 이미지를 작성하는 프로세스를 설명하기 위한 것입니다.사용자의 특정 환경에 맞게 작성 프로세스를 조정해야 합니다.

1. Tableau 웹 사이트의 [다운로드](https://www.tableau.com/ko-kr/support/releases/bridge) 페이지에서 Bridge `.rpm` 패키지를 다운로드합니다.
2. (선택 사항) 구성 설정을 편집하여 클라이언트 실행 방법을 변경할 수 있습니다.자세한 내용은 [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm)을 참조하십시오.
3. 작업 디렉터리를 생성하고 `.rpm` 패키지를 해당 디렉터리로 이동합니다.
    
    `cd ~`
    
    `$ mkdir Docker`
    
    `$ cd Docker`
    
    `$ mv <RPM_location>.rpm .`
4. 작업 디렉터리에 Docker 파일을 만듭니다.예를 들면 다음과 같습니다.
    
    `$ touch Dockerfile`
5. Docker 파일을 편집하고 다음을 실행할 명령을 추가합니다. `yum update.`
    
    **Red Hat 예**
    
    Red Hat 8의 경우:
    
    `FROM registry.access.redhat.com/ubi8/ubi:latest`
    
    `RUN yum -y update`
6. Docker 파일을 편집한 다음 명령을 입력하여 이미지에서 Bridge RPM 패키지를 복사, 설치 및 제거합니다.
    
    - **옵션 1**: `--mount`를 사용합니다. 예:
        
        FROM registry.access.redhat.com/ubi8/ubi:latest
        RUN --mount=type=bind,source=<your\_bridge\_rpm>.rpm,target=/tmp/bridge.rpm \\
         set -eux; \\
         yum -y update; \\
         ACCEPT\_EULA=y yum install -y /tmp/bridge.rpm; \\
         yum -y clean all; \\
         rm -rf /var/cache/yum
    - **옵션 2**: rpm을 직접 다운로드합니다. 예:
        
        FROM registry.access.redhat.com/ubi8/ubi:latest
        RUN set -eux; \\
         yum -y update; \\
         curl -fsSL https://repo.example.com/bridge.rpm -o /tmp/bridge.rpm; \\
         ACCEPT\_EULA=y yum install -y /tmp/bridge.rpm; \\
         rm -f /tmp/bridge.rpm; \\
         yum -y clean all; \\
         rm -rf /var/cache/yum
7. `docker` build 명령을 사용하여 새 컨테이너 이미지를 작성합니다.
    
    예를 들어 다음 명령은 현재 디렉터리에 이미지를 만들고`​"bridge_base"`라는 단어로 태그를 지정합니다.
    
    `docker buildx build --platform=linux/amd64 -t bridge_base .`
8. 생성한 기본 이미지가 이미지 목록에 표시되는지 확인합니다.
    
    `docker images | grep bridge`

### 2단계: 드라이버 설치

Bridge 클라이언트에는 사설망 데이터와 Tableau Cloud 간의 연결을 촉진하기 위한 드라이버가 필요합니다.드라이버를 받으려면 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers)로 이동하여 데이터 원본을 선택한 다음 운영 체제로 Linux를 선택합니다.

1. 기본 이미지가 시작된 후 대화형으로 설치를 수행하거나, 기본 이미지 위에 별도의 계층으로 Dockerfile을 작성할 수 있습니다.
    
    **예**
    
    MySQL 드라이버 RPM을 디렉터리에 복사하면 다음 Dockerfile을 사용하여 MySQL 드라이버 계층화를 위한 별도의 작업 디렉터리를 생성할 수 있습니다.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `COPY mysql-connector-odbc-8.0.26-1.el8.x86_64.rpm`
    
    `RUN yum install -y mysql-connector-odbc-8.0.26-1.el8.x86_64.rpm`
    
    **참고:** MySQL 및 Amazon Aurora MySQL 드라이버를 사용하려면 이미지에서 로캘을 구성하고 언어 팩을 설치해야 합니다.  
    예:  
    `RUN yum install -y glibc-langpack-en`  
    `ENV LANG=en_US.UTF-8 LANGUAGE=en_US:en LC_ALL=en_US.UTF-8`
    
    **예**
    
    Postgres JDBC 드라이버를 설치합니다.이는 별도의 Dockerfile에서도 수행할 수 있습니다.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `COPY postgresql-42.3.3.jar /opt/tableau/tableau_driver/jdbc/`
    
    **예**
    
    Amazon Redshift 드라이버를 설치합니다.
    
    `# Using previously built bridge_base image`
    
    `FROM bridge_base`
    
    `yum install -y unixODBC`
    
    `yum --nogpgcheck localinstall -y`
    
    `AmazonRedshiftODBC-64-bit-2.1.7.0.x86_64.rpm`
    
    `odbcinst -i -d -f /opt/amazon/redshiftodbcx64/odbcinst.ini`
2. 새 이미지를 만듭니다.

`docker image build -t bridge_final .`

`bridge_final` 이미지는 이전 단계의 캐시된 이미지를 사용하고 모든 Bridge 인스턴스에 대한 드라이버 설치를 자동화합니다.이미지 리포지토리가 있는 경우 이미지를 리포지토리에 게시하고 Bridge를 실행하려는 모든 컴퓨터에 이미지를 배포할 수 있습니다.

### 3단계: Docker에서 언어 팩 설치 및 로캘 설정

1. Docker 컨테이너에 언어 팩을 설치합니다.
    
    `RUN yum install -y glibc-langpack-en`
2. `ENV LC_ALL en_US.UTF-8`을 사용하여 Docker에서 로캘을 설정합니다.`/etc/profile` 파일에 다음을 추가하여 로캘을 설정할 수도 있습니다.
    
    `export LANG="en_US.utf8"`
    
    `export LANGUAGE="en_US.utf8"`
    
    `export LC_ALL="en_US.utf8"`

**참고**: Bridge 호스트가 파일 기반 추출(Excel, CSV)을 위해 원격 네트워크 공유에 연결하는 경우 [공유 파일의 파일 기반 추출 새로 고침 구성(선택 사항)](#Configur)을 참조하십시오.

### 4단계: Bridge 컨테이너 실행

이제 기본 이미지가 구축되었으므로 다양한 방법을 사용하여 배포할 수 있습니다.기본 단계는 다음과 같습니다.

1. 토큰 만들기
2. Bridge 컨테이너의 인스턴스를 시작합니다.
3. 에이전트를 풀에 할당합니다.

#### 토큰 만들기

컨테이너 배포를 시작하기 전에 [PAT(개인용 액세스 토큰)](https://help.tableau.com/current/online/ko-kr/security_personal_access_tokens.htm) 또는 [UAT(통합 액세스 토큰)](https://help.tableau.com/current/api/cloud-manager/ko-kr/docs/unified_access_tokens.html)를 만듭니다.Agent에 로그인하려면 PAT 또는 UAT가 필요합니다.

**고려 사항 및 요구 사항**:

- Tableau Cloud는 사용자당 104개의 PAT를 지원합니다.클라이언트당 하나의 PAT 또는 UAT를 사용할 것을 권장합니다.
- 다음 토큰 이름이 일치해야 합니다. 토큰: `patTokenId` 또는 `jwTokenFile`(`run-bridge.sh` 명령 실행 시 사용됨), JSON 파일의 토큰 이름 및 토큰 생성 시 지정한 토큰.
- UAT를 사용하는 경우 필요한 다음 Oauth 범위를 포함해야 합니다. 범위: `"tableau:remote_agents:*"`, `"tableau: jobs:read"`, `"tableau:file_uploads:*"`, `"tableau:datasources:*"`

#### 인스턴스 시작

이 절차의 대화형 방법은 작업자를 시작하는 데 필요한 단계를 보여줍니다.종료하면 컨테이너 실행이 중지됩니다.

- `root` 자격으로 컨테이너에 대한 셸 프롬프트로 이동하려면 다음 명령을 실행합니다.
    
    `docker container run -it bridge_final /bin/bash`

나머지 명령은 컨테이너의 대화형 세션 컨텍스트에서 실행됩니다.

1. JSON 형식의 플랫 파일에 PAT 또는 UAT 토큰을 추가합니다.예: `/home/jSmith/Documents/MyTokenFile.txt`
2. 토큰 구문 예:
    
    `{"MyToken" : "uLICC7e8SUS8ZNGe8RIFn4u==:lRihmYHI0XBKle7e8S4uSORXGqAkAl4"}`
3. 파일 사용 권한을 변경하여 현재 사용자의 액세스를 제한합니다.예: `chmod 600 MyTokenFile.txt`
4. `run-bridge.sh` 명령을 실행하여 Bridge 컨테이너의 인스턴스를 시작합니다.프로세스는 사용 중인 토큰 유형에 따라 달라집니다.
    
    **PAT 명령 예**
    
    /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e --patTokenId="Mytoken" --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --patTokenFile="/home/jSmith/Documents/MyTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"
    
    **UAT 명령 예**
    
    /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --jwTokenFile="jwTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"
    
    run-bridge.sh 매개 변수
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>전역 매개 변수</strong></th></tr><tr><td><code>--client</code></td><td>(필수) 작업자에게 부여할 이름입니다.</td></tr><tr><td><code>--site</code></td><td>(필수) URI에 나타나는 사이트 이름입니다.URI 경로를 포함하지 마십시오.</td></tr><tr><td><code>--userEmail</code></td><td>(필수) 토큰에 연결된 사용자 이메일입니다.</td></tr><tr><td><code>-e</code></td><td>(선택 사항) 기본적으로 Bridge 클라이언트 작업자는 백그라운드 서비스로 실행됩니다.작업자를 포그라운드에서 실행하려면 -e 인수를 포함해야 합니다.</td></tr><tr><td><code>--poolId</code></td><td>(선택 사항) 클라이언트에 할당된 풀 ID입니다.<a href="#UsingPoolID" class="xref">풀 ID 사용</a>을 참조하십시오.</td></tr></tbody></table>
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>PAT: 필수 매개 변수</strong></th></tr><tr><td><code>--patTokenId</code></td><td>PAT의 ID입니다.자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/security_personal_access_tokens.htm">개인용 액세스 토큰</a>을 참조하십시오.</td></tr><tr><td><code>--patTokenFile</code></td><td>PAT 텍스트 파일의 파일 이름 및 경로입니다.</td></tr></tbody></table>
    
    <table style="border-left-style: solid;border-left-width: 1px;border-left-color: #bbb;border-right-style: solid;border-right-width: 1px;border-right-color: #bbb;border-top-style: solid;border-top-width: 1px;border-top-color: #bbb;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #bbb;" class="simple-table"><colgroup><col style="width: 129px;"><col></colgroup><tbody><tr><th colspan="2"><strong>UAT: 필수 매개 변수</strong></th></tr><tr><td><code>--jwTokenFile</code></td><td>UAT 텍스트 파일의 파일 이름 및 경로입니다.</td></tr></tbody></table>

**참고**: Linux용 Bridge의 이전 버전을 설치하는 경우, 작업자를 시작하기 위해 다른 명령을 실행해야 합니다.2024.2 이하 버전의 경우 `TabBridgeClientWorker` 명령(`run-bridge.sh` 명령 아님)을 사용하여 작업자를 시작합니다.모든 명령 옵션은 동일합니다.

**에이전트가 시작됨**

`“Service started: ...”`는 에이전트가 시작되었음을 나타내는 메시지입니다.

**작업자 중지**

`Control-C`를 사용하여 작업자를 중지합니다.작업자를 다시 시작하는 대신 컨테이너 이미지에 대한 새 작업자를 시작할 수 있습니다.

#### 기본 풀 할당

명령 옵션 `--poolId`를 사용하여 풀을 할당하지 않은 경우 클라이언트는 기본 풀에 할당됩니다.특정 도메인 또는 VConn과 함께 클라이언트를 사용하려는 경우 UI를 사용하여 명명된 풀에 클라이언트를 할당할 수 있습니다.Tableau Cloud의 홈 \> 설정 \> Bridge에서 관련 메뉴를 확인할 수 있습니다.자세한 내용은 [Bridge 클라이언트 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)을 참조하십시오.

#### 풀 ID 사용

`run-bridge.sh` 명령으로 Bridge 작업자를 시작할 때 `poolId` 인수는 선택 사항입니다.그러나 클라이언트의 동작은 클라이언트가 사이트에 등록되었는지 여부와 클라이언트가 풀에 할당되었는지 여부에 따라 달라집니다.Tableau Bridge는 한 번에 하나의 Tableau Cloud 사이트에만 연결하거나 등록할 수 있습니다.클라이언트는 로그오프했다가 다시 로그인하면 사이트에 등록됩니다.

**풀 ID가 제공되지 않은 경우**

- Bridge 클라이언트가 등록된 경우 클라이언트 상태는 동일하게 유지됩니다.
    - 클라이언트가 풀에 할당된 경우 명명된 풀인지, 기본 풀인지에 관계없이 풀에 할당된 상태로 유지됩니다.
    - 클라이언트가 풀에 할당되지 않은 경우 할당되지 않은 상태로 유지됩니다.
- Bridge 클라이언트가 새 클라이언트인 경우(Tableau Cloud에 로그인한 적이 없는 경우) 해당 클라이언트는 기본 풀에 할당됩니다.

**풀 ID가 제공된 경우**

- 풀 ID가 제공되고 올바른 경우, Bridge 클라이언트가 명명된 풀에 할당됩니다.
- 풀 ID가 제공되었지만 올바르지 않은 경우:
    - Bridge 클라이언트가 등록되지 않은 경우 클라이언트가 기본 풀에 할당됩니다.
    - Bridge 클라이언트가 등록된 경우 명명된 풀, 기본 풀 또는 할당되지 않은 풀에 관계없이 클라이언트 상태는 동일하게 유지됩니다.

#### 풀 ID 찾기

풀 ID를 찾으려면 설정 \> Bridge 페이지에서 풀 이름을 클릭합니다.예를 들면 다음과 같습니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_pool_id.png)

## Linux용 Bridge 클라이언트 업그레이드

최신 버전의 Bridge와 동기화 상태를 유지하면 새 버전의 Bridge 클라이언트에 포함된 최신 기능 및 수정 사항을 활용할 수 있습니다.

컨테이너에 대해 현재 위치 업그레이드를 실행할 수 없습니다.대신 최신 Bridge 바이너리를 사용하여 새 컨테이너 이미지를 작성한 다음 이전 버전과 나란히 풀에 Bridge 클라이언트를 추가해야 합니다.기능의 유효성을 확인한 후 이전 Bridge 클라이언트를 제거합니다. 다음 단계를 수행합니다.

1. 위 섹션에 설명된 대로 새 Tableau Bridge 클라이언트를 설치하고 구성합니다.
2. 새 Bridge 클라이언트를 관련 풀에 추가합니다.[풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)을 참조하십시오.
3. 다음 단계로 진행하기 전에 Bridge 작업의 안정성을 확인하기 위해 Bridge 작업의 상태를 모니터링합니다.
4. 풀에서 이전 Bridge 클라이언트를 제거합니다.풀을 열고 제거할 클라이언트 컴퓨터를 식별한 후 **삭제**를 클릭합니다.
5. Bridge 클라이언트에서 추출 새로 고침 시간 초과 프로세스가 완료될 때까지 기다립니다.기본 시간 초과는 24시간입니다.자세한 내용은 [dataSourceRefreshSettings](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#dataSourceRefreshSettings)를 참조하십시오.
6. 새로 고침 시간 초과 기간이 경과한 후에는 이전 Bridge 클라이언트 인스턴스를 제거할 수 있습니다.

### 공유 파일의 파일 기반 추출 새로 고침 구성(선택 사항)

**참고**: Linux 기반 Tableau Bridge 컨테이너가 네트워크 공유에 있는 Excel 또는 CSV 파일과 같은 공유 파일 기반 데이터 원본의 추출을 새로 고쳐야 하는 경우에만 다음 단계를 완료하십시오.

이 설정은 PDS(게시된 데이터 원본) 및 EDS(내장된 데이터 원본)를 모두 처리합니다.Tableau Cloud는 PDS의 네트워크 경로(`\\fileserver\share\data.xlsx`)를 변환하는 데 UNC 매핑 파일을 사용하는 반면, Linux 컨테이너에서 EDS 새로 고침을 처리하려면 컨테이너 내부에 추가 디렉터리 심볼릭 링크가 필요합니다. EDS 경로는 컨테이너 파일 시스템에 리터럴 경로(`/fileserver/share/data.xlsx`)로 전달되기 때문입니다.

#### 1단계: 호스트 컴퓨터에 공유 위치 마운트

원격 파일 공유를 `/mnt/remotes`(Tableau 권장 상위 디렉터리) 아래에 마운트합니다.

sudo mkdir -p /mnt/remotes/<share-leaf>
sudo mount -t cifs //<fileserver>/<share> /mnt/remotes/<share-leaf> \\
-o <auth-options-appropriate-to-your-file-server>

시스템 재부팅 후 자동으로 다시 마운트되도록 이 마운트를 `/etc/fstab`에 영구 설정합니다.`ls``/mnt/remotes/<share-leaf>`를 실행하여 액세스를 확인합니다.

#### 2단계: UNC 맵 파일 만들기

`/mnt/remotes/uncmap`에 콜론으로 구분된 슬래시를 사용하여 매핑 파일을 만듭니다.정규화된 호스트 이름과 단순 호스트 이름 항목을 모두 포함하십시오.

`//<fileserver.example.com>/<share>:/mnt/remotes/<share-leaf>`

`//<fileserver>/<share>:/mnt/remotes/<share-leaf>`

#### 3단계: Bridge 컨테이너 시작

마운트 바인드 및 환경 변수를 사용하여 컨테이너를 실행합니다.

`docker run -d \`  
`--mount type=bind,source=/mnt/remotes,target=/mnt/remotes \`  
`-e TABLEAU_BRIDGE_UNC_MAP_OVERRIDE=/mnt/remotes/uncmap \`  
`... <your other Bridge flags> ... \`  
`<bridge-image>`

#### 4단계: 컨테이너 내부에 심볼릭 링크 추가

리터럴 UNC 경로가 올바르게 확인되도록 심볼릭 링크를 추가합니다.Linux에서 EDS 새로 고침을 수행하려면 이 작업이 필요합니다.다음과 같이 Bridge Dockerfile을 확장합니다.

FROM <tableau-bridge-image>:<version>

  

\# Make the literal UNC path resolvable at the filesystem level.  
\# Add one symlink per case variant your workbooks embed  
\# (Linux is case-sensitive; Windows-authored workbooks may embed either).  
RUN mkdir -p /<fileserver>/<share-parent> \\  
&& ln -sf /mnt/remotes/<share-leaf> /<fileserver>/<share-parent>/<share-leaf>  
&& ln -sf /mnt/remotes/<share-leaf> /<fileserver>/<share-parent>/<Share-Leaf-CapCase>

**참고**: 컨테이너 이미지를 다시 빌드할 수 없는 경우 컨테이너가 시작될 때마다 docker exec를 사용하여 실행 중인 컨테이너 내부에서 `mkdir` 및 `ln -sf` 명령을 실행합니다.

#### 5단계: Tableau Desktop에서 필수 게시 워크플로우 따르기

통합 문서 및 데이터 원본이 다음 게시 필수 요건을 충족하는지 확인합니다.

- UNC 경로 사용: 항상 UNC 경로를 사용하여 연결하고 게시합니다(예: `\\<fileserver>\<share>\<file>.xlsx`).매핑된 드라이브 문자(`Z:\`) 또는 로컬 경로(`C:\`)를 사용하지 마십시오.
- 외부 파일 선택 취소: 게시하기 전에 Tableau Desktop에서 외부 파일 포함 확인란을 선택 취소합니다.
- 구성된 풀에 할당: Bridge 클라이언트를 구성된 클라이언트 풀에 할당합니다.기본 풀은 내장된 데이터 원본 새로 고침을 지원하지 않습니다.풀을 파일 공유 도메인에 매핑하십시오.

#### 파일 기반 새로 고침 문제 해결

다음 테이블을 참조하여 파일 기반 새로 고침 관련 문제를 해결하십시오.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 286px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">증상</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">가능한 원인</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">권장 확인 사항</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PDS는 성공하지만 EDS는 0ms에 NOT_FOUND로 실패</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">컨테이너 파일 시스템 내에서 리터럴 UNC 경로를 확인할 수 없습니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">컨테이너 내부에 심볼릭 링크가 만들어졌는지 확인합니다(<a href="#Step" class="xref">4단계: 컨테이너 내부에 심볼릭 링크 추가</a> 참조).</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EDS가 실패하고 Bridge 클라이언트가 기본 풀에 있음</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">기본 풀은 EDS를 지원하지 않습니다.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">클라이언트를 구성된 풀로 이동하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>PDS와 EDS 모두 실패</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">호스트 마운트가 손상되었거나 마운트 사용자가 파일에 접근할 수 없음</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>호스트에서 <code> ls /mnt/remotes/&lt;share-leaf&gt;</code>를 실행하십시오.</p></td></tr></tbody></table>

## 문제 해결

### 이전 버전 설치

Linux용 Bridge의 이전 버전을 설치하는 경우, 작업자를 시작하기 위해 다른 명령을 실행해야 합니다.2024.2 이하 버전의 경우 `TabBridgeClientWorker` 명령(`run-bridge.sh` 명령 아님)을 사용하여 작업자를 시작합니다.

모든 명령 옵션은 위 [4단계: Bridge 컨테이너 실행](#runBridgeContainer)에서 설명된 것과 동일합니다.

예를 들면 다음과 같습니다. 

/opt/tableau/tableau\_bridge/bin/TabBridgeClientWorker -e --patTokenId="Mytoken" --userEmail="admin@tableau.com" --client="myBridgeAgent" --site="mySite" --patTokenFile="/home/jSmith/Documents/MyTokenFile.txt" --poolId="1091bfe4-604d-402a-b41c-29ae4b85ec94"

### 작업자 시작 오류

경우에 따라 `run-bridge.sh` 명령 실행 후 다음 오류가 표시됩니다.

`Missing log in parameters. Aborting the attempt to start service worker.`

대부분의 경우 원래 옵션 및 `-e` 옵션과 함께 명령을 다시 실행하면 문제가 해결되었습니다.`-e` 옵션은 포그라운드에서 Bridge 작업자 서비스를 실행합니다.

백그라운드 모드에서 Bridge 클라이언트를 실행 중인데 시작 오류가 표시되는 경우 모든 입력 매개 변수에 필요한 파일의 경로가 포함되어 있는지 확인합니다.예를 들어 백그라운드 모드에서는 토큰 파일 경로를 확인할 수 있는 사용자 컨텍스트가 제공되지 않습니다.

### 로그 파일 작업

로그 파일은 사용자의 `My_Tableau_Bridge_Repository/Logs` 폴더에 저장됩니다.`tmp` 폴더에 로그를 저장하려면 다음 명령을 실행합니다.

docker container run --volume /tmp/bridge\_logs:/root/Documents/My\_Tableau\_Bridge\_Repository/Logs -it bridge\_final /bin/bash

이 예에서 위치는 /tmp/bridge\_logs로 지정됩니다.docker 명령을 사용하면 로그 파일 저장이 단순해지고 Bridge 로그 파일을 수동으로 컨테이너에서 로컬 파일 시스템으로 복사할 필요가 없습니다.

### MySQL 드라이버 실패

`LC_MESSAGES`가 `UTF-8` 로캘로 설정되어 있지 않으면 읽기 및 표시 문제가 발생할 수 있습니다.`/etc/profile` 파일을 편집하거나 다음 명령을 사용하여 작업자를 다시 시작할 수 있습니다.

LC\_ALL=en\_US.UTF-8 /opt/tableau/tableau\_bridge/bin/run-bridge.sh -e

### 개인용 액세스 토큰 만료로 인해 Bridge 클라이언트가 예기치 않게 중지됨

PAT(개인용 액세스 토큰)가 만료되면 Bridge 클라이언트가 Tableau Cloud에서 연결이 끊어지고 컨테이너가 종료될 수 있습니다.Bridge 클라이언트에서 포그라운드에서 시작 명령을 실행하여 PAT가 만료되었는지 확인할 수 있습니다.PAT가 만료된 경우 다음 오류가 나타날 수 있습니다.

`The client credentials are invalid. To complete the request, reset the credentials, and sign in to the Tableau Bridge client.`

원래 PAT 소유자인 경우 Tableau Cloud에서 계정 관리 설정으로 이동하여 PAT가 만료되었는지 확인할 수도 있습니다.이 문제를 해결하려면 새 PAT를 생성하고 위의 [4단계: Bridge 컨테이너 실행](#runBridgeContainer) 단계를 따라야 합니다.

### 내장된 추출 및 내장된 라이브 연결 시간 초과 오류

Linux용 Bridge 24.3 릴리스에서는 내장된 추출 및 내장된 라이브 연결에 대한 성능이 크게 개선되었습니다.이전 릴리스에서 시간 초과 오류가 발생하는 경우 Linux에서 Bridge 24.3 이상 릴리스로 업그레이드하는 것이 좋습니다.그래도 문제가 해결되지 않으면 통합 문서와 별도로 데이터 원본을 게시하십시오.
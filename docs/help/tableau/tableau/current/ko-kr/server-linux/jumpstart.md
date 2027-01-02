---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa6734fe561cfa06f5514cc055dbb78a17acf72b4c9597d23c3f20e2e2beab11
title: 빠른 설치 시작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 405ca0617f27f0e76660e9713f80a37205bfd1353fdbd05956b01755eb8001c2
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 빠른 설치 시작

이 항목에서는 명령줄을 사용하여 Tableau Server의 기본적인 빠른 설치를 수행하는 데 필요한 모든 단계에 대해 설명합니다. 여기에 설명되어 있는 구성의 목적은 Linux의 지원되는 CentOS 또는 Ubuntu 배포판을 실행하는 컴퓨터에서 Tableau Server 설치에 대한 가장 빠르고 간단한 경로를 제공하는 것입니다. 이 절차를 실습으로 사용하여 실제 서버 배포 전에 Tableau Server 설치, 관리 및 사용자 환경을 시험해 보십시오.

**중요**: 이 절차를 Tableau Server를 프로덕션 환경에 배포하기 위한 독립 실행형 리소스로 사용하지 마십시오. Tableau Server를 프로덕션 환경에 배포하려면 [Tableau Server 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_config_top.htm)의 내용을 참조하십시오.

이 항목의 절차에서는 다음과 같은 특징을 가진 Linux용 Tableau Server 인스턴스를 설치합니다.

- 운영 체제: 지원되는 RHEL 호환 Linux 배포 또는 Ubuntu (2022년 7월 기준으로 Tableau는 Debian 배포를 더 이상 지원하지 않습니다. 자세한 내용은 [이 Tableau 커뮤니티 게시물](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life)을 참조하십시오.)
- ID 저장소: 로컬 인증
- 게이트웨이 포트: 80
- Tableau Server 관리자 계정: admin

## 시작하기 전에

[설치 전 수행할 작업...](https://help.tableau.com/current/server-linux/ko-kr/requ.htm) 항목을 검토하십시오. 아래 절차에서는 규격을 준수하는 하드웨어에 이 항목에 지정된 환경 요구 사항에 따라 Linux를 설치했다고 가정합니다.

설치를 수행할 컴퓨터는 [Tableau Server의 최소 하드웨어 요구 사항 및 권장 사항](https://help.tableau.com/current/server-linux/ko-kr/server_hardware_min.htm)에 지정된 최소 하드웨어 요구 사항을 충족해야 합니다. 설치 프로그램은 최소 하드웨어 요구 사항을 충족하지 않는 시스템에 Tableau Server를 설치하지 않습니다.

## 1단계: Tableau Server 패키지 설치 및 Tableau 서비스 관리자 시작

배포판의 패키지 관리자를 사용하여 Tableau Server를 설치한 다음 스크립트를 실행하여 TSM(Tableau 서비스 관리자)을 초기화합니다. Tableau 서비스 관리자는 Tableau 서비스를 설치, 구성 및 관리하는 데 사용되는 관리 도구 집합입니다.

초기화 스크립트는 설치된 패키지에 포함되어 있습니다. 자세한 내용은 [TSM 설치 및 초기화](https://help.tableau.com/current/server-linux/ko-kr/setup.htm)을 참조하십시오.

1. Tableau Server를 설치하려는 컴퓨터에 `sudo` 액세스 권한이 있는 사용자로 로그온합니다.
2. Tableau Server 설치 패키지를 복사한 디렉터리로 이동합니다.
3. 패키지 관리자를 사용하여 Tableau Server 패키지를 설치합니다.
    
    심볼릭 링크를 사용하는 위치 또는 NFS(네트워크 파일 시스템) 볼륨의 디렉터리에는 설치하지 마십시오.
    
    - CentOS를 포함한 RHEL 호환 배포본에서 다음 명령을 실행합니다. 여기서, `<version>`은 주-부-유지 관리 형식입니다(예: `2019-2-5`).
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **참고:** `yum` 을 사용하여 Tableau Server를 설치하는 경우 모든 종속 패키지가 자동으로 다운로드되고 설치됩니다. 이는 Tableau 설치의 기본 설정 방법입니다. 조직에서 `yum` 사용을 허용하지 않고 `rpm -i`를 사용하여 설치해야 하는 경우 모든 종속 패키지도 개별적으로 설치해야 합니다.
    - Ubuntu에서 다음 명령을 실행합니다. 여기서, `<version>`은 주-부-유지 관리 형식입니다(예: `2019-2-5`).
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. `scripts` 디렉터리로 이동합니다.
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
5. 다음 스크립트를 실행하여 TSM을 시작합니다.
    
    `sudo ./initialize-tsm --accepteula`
6. 초기화가 완료되면 터미널 세션을 닫습니다.
    
    `exit` 또는 `logout`

## 2단계: Tableau Server 활성화 및 등록

Tableau Server를 구성하려면 먼저 라이선스를 활성화하고 등록해야 합니다. 자세한 내용은 [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server-linux/ko-kr/activate.htm)을 참조하십시오.

1. Bash 세션을 열고 이전에 `initialize-tsm`을 실행하는 데 사용한 계정으로 로그인합니다.
2. Tableau Server 라이선스를 활성화합니다. 다음 명령을 실행합니다.
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/ko-kr/cli_licenses_tsm.htm) activate -k <license_key>`
3. Tableau Server를 등록합니다. 다음 명령을 실행하여 편집 가능한 템플릿을 생성합니다.
    
    `[tsm register](https://help.tableau.com/current/server-linux/ko-kr/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. 텍스트 편집 프로그램을 열고 등록 파일을 작성하여 저장한 후 다음 명령을 사용하여 전달합니다.
    
    `[tsm register](https://help.tableau.com/current/server-linux/ko-kr/cli_register_tsm.htm) --file /path/to/registration_file.json`

## 3단계: 로컬 ID 저장소 구성

ID 저장소 설정을 구성해야 합니다. 이 절차는 로컬 인증에 대한 ID 저장소를 설정하여 설치를 간소화합니다. 통합 문서 예제는 기본적으로 설치됩니다. 이러한 기본값의 사용자 지정에 대한 자세한 내용은 [초기 노드 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm)을 참조하십시오.

- 다음 명령으로 구성 파일을 전달합니다.
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/ko-kr/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## 4단계: 설치 마무리

설치의 마지막 단계는 변경 사항을 적용하고 TSM을 초기화하고 시작한 다음 관리 계정을 만드는 것입니다. 이러한 단계에 대한 자세한 내용은 [초기 노드 설정 구성](https://help.tableau.com/current/server-linux/ko-kr/config_general.htm)을 참조하십시오.

1. 이전 단계에서 만든 구성을 적용합니다. 다음 명령을 실행합니다.

`[tsm pending-changes](https://help.tableau.com/current/server-linux/ko-kr/cli_pending-changes.htm) apply`

3. Tableau Server를 초기화하고 시작합니다. 다음 명령을 실행합니다.

`[tsm initialize](https://help.tableau.com/current/server-linux/ko-kr/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. Tableau Server 관리자 계정을 만듭니다. 다음 명령을 실행합니다.
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/ko-kr/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    여기서 `'<password>'`는 강력한 암호입니다. 암호와 기타 인수는 작은따옴표로 묶습니다.

Tableau Server 관리 웹 페이지에 액세스하기 위해 만든 `admin` 계정을 사용합니다. 자세한 내용은 [Tableau Server 관리 영역에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_server_admin.htm)을 참조하십시오.

## 5단계: PostgreSQL 드라이버 설치

Tableau Server가 설치되어 올바르게 실행되고 있는지 확인하고, 기본 제공되는 관리 뷰를 검토하려면 PostgreSQL 드라이버를 설치해야 합니다.

1. [드라이버 다운로드 페이지](https://www.tableau.com/ko-kr/support/drivers)에서 PostgreSQL 드라이버를 다운로드합니다.
2. .jar 파일을 `/opt/tableau/tableau_driver/jdbc` 폴더에 복사합니다(수동으로 만들어야 할 수 있음).
3. TSM을 다시 시작합니다.
    
    `tsm restart`
4. 드라이버가 설치되었는지 확인하려면 Tableau Server에서 [관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/adminview.htm) 로 이동합니다.
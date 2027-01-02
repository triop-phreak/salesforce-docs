---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e60f6f3af1ae6d0376c00f6c9d02e69108cf7596616c80b6ff299dffeef7969
title: 단일 서버 업그레이드 -- 설치 실행
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf5e608de9cc233533ac567c1e2dff804e0381e9ee93111c6aae66d39e43dc93
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 단일 서버 업그레이드 -- 설치 실행

## 설치 실행

Tableau Server의 단일 노드 설치를 업그레이드하려면 다음 단계를 수행합니다.

1. 업그레이드하려는 컴퓨터에 sudo 액세스 권한이 있는 사용자로 로그온합니다.
2. `.rpm` 또는 `.deb`Tableau Server 패키지를 복사한 디렉터리로 이동합니다.
3. 패키지 관리자를 사용하여 Tableau Server 패키지를 설치합니다.
    
    기존 버전과 동일한 위치에 새 버전을 설치해야 합니다. 설치 위치는 모든 노드에서 동일해야 합니다. 심볼릭 링크를 사용하는 위치 또는 NFS(네트워크 파일 시스템) 볼륨의 디렉터리에는 설치하지 마십시오.
    
    - CentOS를 포함하여 RHEL 유사 배포에서는 기본 위치가 아닌 위치에 Tableau를 설치할 수 있습니다.
        
        - **기본 위치** - 기본 위치(`/opt/tableau/tableau_server`)에 설치하려면 다음을 실행합니다. 여기서, `<version>`은 주-부-유지 관리 형식입니다(예: `2025-3-5`).
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **기본이 아닌 위치** - 기본이 아닌 위치에 설치하려면 `rpm -i`를 사용해야 합니다. 또한 모든 종속 패키지를 설치해야 합니다. 아래의 참고 사항을 참조하십시오.
            
            다음 명령을 실행합니다.
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **참고:** `yum` 을 사용하여 Tableau Server를 설치하는 경우 모든 종속 패키지가 자동으로 다운로드되고 설치됩니다. 이는 Tableau 설치의 기본 설정 방법입니다. 기본이 아닌 위치에 설치하려는 경우 또는 조직에서 `yum` 사용을 허용하지 않고 `rpm -i`를 사용하여 설치해야 하는 경우 모든 종속 패키지도 개별적으로 설치해야 합니다. 종속 패키지 설치에 대한 자세한 내용은 [Linux를 실행하는 Air-Gapped 환경에 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/install_air_gapped.htm#InstallAirgap)를 참조하십시오.
    - Ubuntu에서 다음 명령을 실행합니다. 여기서, `<version>`은 주-부-유지 관리 형식입니다(예: `2019-2-5`).
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. 업그레이드 스크립트를 실행합니다.
    
    스크립트를 실행할 때 Tableau Server가 중지되어 있지 않으면 스크립트에 알림이 표시되고 서버를 중지하는 옵션이 제공됩니다. 스크립트를 실행하기 전에 `tsm stop` 명령을 사용하여 서버를 중지하도록 선택할 수 있습니다. 업그레이드를 완료하려면 Tableau Server를 중지해야 합니다.
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm --accepteula
    
    여기서, `<version_code>` 는 업그레이드하려는 새 버전의 긴 형식(예: `scripts.20183.18.1128.2033`)입니다.
    
    업그레이드 시 스크립트는 로그인한 계정을 사용하여 실행됩니다. 메시지가 나타나면 비밀번호를 입력합니다. 자세한 내용은 [변경된 기능 - 업그레이드하기 전에 알아야 할 사항](https://help.tableau.com/current/server-linux/ko-kr/upgrade_know_before.htm#NoPasswordUpgrade-19-3)를 참조하십시오. `-u` 옵션을 사용하고 초기 노드가 설치된 컴퓨터에서 관리 권한이 있는 사용자를 지정하여 관리 사용 권한이 있는 다른 사용자를 지정할 수 있습니다. 관리 사용자의 비밀번호를 묻는 메시지가 표시됩니다.
    
    `upgrade-tsm` 스크립트에서 사용할 수 있는 모든 옵션을 보려면 `-h` 옵션을 사용합니다. 예를 들면 다음과 같습니다. 
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/upgrade-tsm -h
5. 업그레이드가 완료된 후 터미널 세션을 종료하고 다시 로그인합니다. 이렇게 해야 세션이 업데이트된 TSM 버전을 사용하게 됩니다.
6. Tableau Server를 시작합니다.
    
    `tsm start`

계속해서 [Tableau Server 업그레이드 확인](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-baseline-verify-ug.htm)을 진행합니다.
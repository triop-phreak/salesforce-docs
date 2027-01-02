---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4829d0ac75cc8ef7db565aea6ee0db9f9b8762bb27526d61ff665b57ea96838e
title: 다중 노드 업그레이드 -- 설치 실행
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37805ed07e0c0bea771ce1a14b2c90475996c19de1c204c0864dccf7756a9dcf
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 다중 노드 업그레이드 -- 설치 실행

## 설치 실행

1. 클러스터의 초기 노드에 sudo 액세스 권한이 있는 사용자로 로그온합니다.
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

계속해서 [다중 노드 업그레이드 -- 각 노드에서 설치 실행](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-baseline-multinode-setup-add-nodes.htm)을 진행합니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60a66cb437d38f4a23e38f93c4056ba0fd5678cf6d6a4291973c01e8e65d9d5c
title: 업그레이드 후 정리
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee2d132fd7d9855021c7111f65be99ed89edc2928c86c5396c1fbc88028f7225
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 업그레이드 후 정리

[Tableau Server 업그레이드 작동 방식](https://help.tableau.com/v0.0/server-linux/ko-kr/server-upgrade-how-upgrade-works.htm)에서 설명한 것처럼, Tableau Server 업그레이드 프로세스는 새 버전을 기존 버전과 동시에 설치합니다. 업그레이드가 완료되고 확인된 후 이전 버전의 Tableau Server를 제거하여 디스크 공간을 확보할 수 있습니다. 이것은 선택적인 단계입니다.

## 이전 버전 제거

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
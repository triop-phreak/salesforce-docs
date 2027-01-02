---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4f06b72fa2b01b0b5cca1b39a01f6a1cfe5fd26ca18696b5c89621877d98ffe
title: 단일 서버 업그레이드 -- 설치 실행
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server-upgrade-baseline-singlenode-setup.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server-upgrade-baseline-singlenode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3338776bdc32e2f6913a5b8b20570558d61b175853d7da26f70337bb21913199
description: Run Setup to upgrade a single-node Tableau Server installation.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 단일 서버 업그레이드 -- 설치 실행

## 설치 실행

Tableau Server의 단일 노드 설치를 업그레이드하려면 다음 단계를 수행합니다.

1. 로컬 관리자 그룹의 멤버인 계정으로 컴퓨터에 로그온합니다.
    
    **참고:** Tableau Server가 인증에 Active Directory/LDAP를 사용하는 경우 사용자는 로그온 시 도메인 계정을 사용해야 합니다. 로컬 관리자 계정을 사용하면 업그레이드 스크립트를 실행할 때 오류가 발생합니다.
2. Tableau Server 설치 프로그램을 복사한 폴더로 이동하고 설치 프로그램을 실행합니다.
3. 설치 프로그램은 시스템 리소스를 검사하여 컴퓨터가 최소 요구 사항 및 추천 항목을 충족하는지 확인합니다.
4. 설치 프로그램은 기존 버전의 위치를 표시하고 새 버전을 같은 위치에 나란히 설치합니다. 이 위치를 변경할 수 있습니다.
5. 설치가 수행될 때 설치 프로그램의 마지막 페이지에서 업그레이드가 아직 완료되지 않았다는 메시지가 표시됩니다. 업그레이드 스크립트 `upgrade-tsm`을 실행하여 업그레이드를 완료해야 합니다. Tableau Server가 실행되고 있으면 스크립트에서 알려 주며 중지할 수 있는 옵션을 제공합니다. 업그레이드를 완료하려면 Tableau Server를 중지해야 합니다.
    
    **참고:** 업그레이드 스크립트가 실패하면 실패에 대한 세부 정보가 명령 창에 표시되며 스크립트로 돌아가서 업그레이드를 다시 시도할 수 있습니다. 스크립트는 실패한 지점에서 다시 시작됩니다. 따라서 업그레이드가 실패할 경우 처음에 이 단계를 수행하면 시간을 절약할 수 있습니다. 자세한 내용은 [업그레이드 실패](https://help.tableau.com/current/server/ko-kr/trouble_install_upgrade.htm#CheckpointUpgradeTroubleshooting)를 참조하십시오.
    
    다음 두 가지 방법 중 하나로 업그레이드 스크립트를 실행합니다.
    
    - 설치 프로그램 사용:
        
        1. 업그레이드 스크립트 자동 시작을 선택한 다음 확인을 클릭합니다.
            
            ![Tableau Server 업그레이드가 아직 진행 중임을 나타내는 대화 상자입니다.](/tableau/current/ko-kr/server/ko-kr/Img/tsm-installer-win_wix-tsm-to-tsm-upgrade-final-runscript.png)
        2. 스크립트를 위한 명령 창이 열립니다. 로컬 관리자 권한이 있는 사용자로 로그인했으므로 스크립트는 사용자 자격 증명을 사용하여 실행됩니다. 메시지가 나타나면 비밀번호를 입력합니다.
        
        확인을 클릭하면 설치 프로그램 대화 상자가 닫힙니다. 업그레이드 스크립트를 자동으로 시작하는 옵션을 선택 취소한 경우 명령줄에서 수동으로 스크립트를 실행해야 합니다.
    - 명령줄에서:
        
        1. 초기 노드에서 관리자 권한으로 명령 프롬프트를 엽니다.
            
            설치 프로그램이 새 설치를 위해 경로를 업데이트하므로 새 명령 창을 열어야 합니다.
        2. 새 설치의 스크립트 폴더로 이동합니다.
            
            기본적으로 다음과 같습니다.
            
            `C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`
        3. 업그레이드 스크립트를 실행합니다.
            
            `upgrade-tsm`
            
            로컬 관리자 권한이 있는 사용자로 로그인했으므로 스크립트는 사용자 자격 증명을 사용하여 실행됩니다. 메시지가 나타나면 비밀번호를 입력합니다. 스크립트를 실행할 때 `--username` 및 `--password` 옵션을 사용하여 다른 사용자 및 비밀번호를 지정할 수 있습니다.
            
            `upgrade-tsm` 스크립트의 모든 옵션을 보려면 `-h` 옵션을 사용합니다.  
            `upgrade-tsm -h`
6. Tableau Server를 시작합니다. TSM 웹 UI 또는 명령 프롬프트에서 이 작업을 수행할 수 있습니다.
    
    - TSM에서 Tableau Server가 중지됨 및 Tableau Server 시작을 클릭합니다.
        
        ![Tableau Server 시작 옵션이 선택된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server/ko-kr/Img/tsm-ui-start-server.png)
    - 명령 프롬프트에서:
        
        1. 관리자로 새 명령 프롬프트를 엽니다.
        2. 다음 명령을 입력합니다.
            
            `tsm start`
            
            명령이 인식되지 않는다는 오류가 발생하면 모든 명령 창을 닫은 다음 관리자 권한으로 명령 프롬프트를 엽니다.
7. 업그레이드 프로세스는 기존 폴더를 그대로 둡니다. 확인은 버전 코드를 사용하여 할 수 있습니다. 예를 들면 다음과 같습니다.
    
    `C:\Program Files\Tableau\Tableau Server\packages\`

계속해서 [Tableau Server 업그레이드 확인](https://help.tableau.com/current/server/ko-kr/server-upgrade-baseline-verify-ug.htm)을 진행합니다.
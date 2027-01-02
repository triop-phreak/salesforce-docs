---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1027bc561f095a718e4b61aed8f0b9e167ede3360974609663cb8df06fc6c63e
title: TSM 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/setup.md
canonical_url: https://help.tableau.com/current/server/ko-kr/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 923139eeae6f7e34165d86bbb28d8eac1bd54cca317e7ff887c13b676b97a192
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# TSM 설치

이 항목에서는 Tableau Server TSM(Tableau 서비스 관리자)을 초기화하는 과정을 안내합니다.

**중요:** 프로덕션 환경에 Tableau Server의 베타 버전을 설치하지 마십시오. 또한 베타 버전의 백업을 사용하여 프로덕션 Tableau Server 설치를 복원해서는 안 됩니다.

## 필수 요건

계속 진행하기 전에 [설치 전 수행할 작업...](https://help.tableau.com/current/server/ko-kr/requ.htm) 항목을 검토하십시오.

## 설치 실행

Tableau Server 설치 파일을 다운로드한 후 아래 지침에 따라 서버를 설치합니다.

**중요:** 프로덕션 환경에 Tableau Server의 베타 버전을 설치하지 마십시오. 또한 베타 버전의 백업을 사용하여 프로덕션 Tableau Server 설치를 복원해서는 안 됩니다.

1. Tableau Server를 설치하려는 컴퓨터에 관리자 액세스 권한이 있는 사용자로 로그인하고 설치 파일을 두 번 클릭합니다.
2. 화면상의 지침에 따라 설치를 완료하고 응용 프로그램을 설치합니다.
    
    ![파일 경로를 변경할 수 있는 설정의 이미지](/tableau/current/ko-kr/server/ko-kr/Img/tsm-install-path.png)
    
    기본 설치 경로는 `C:\Program Files\Tableau\Tableau Server\<version>`입니다. 설치 프로그램에 설치 경로가 버전 없이 표시됩니다(예: `C:\Program Files\Tableau\Tableau Server`). 새 경로를 찾아보기로 선택하거나 직접 입력하여 다른 드라이브를 비롯한 다른 위치를 선택할 수 있습니다. 위치를 찾아 선택한 경우 설치 프로그램이 경로 끝에 `\Tableau Server`를 추가한다는 것에 주의하십시오. 원하는 위치가 아닌 경우 이 부분을 제거할 수 있습니다.
    
    Tableau Server 버전 2018.1 이하에서 업그레이드하고 Tableau가 기본 위치가 아닌 위치에 설치된 경우 기존 버전의 위치를 지정해야 합니다. 업그레이드 단계는 대상 버전 및 설치 위치에 따라 달라집니다. 업그레이드 단계를 선택한 방법에 대해서는 [Tableau Server 업그레이드 개요](https://help.tableau.com/current/server/ko-kr/upgrade.htm)를 참조하십시오.
    
    **참고:** Windows Defender 방화벽 메시지가 표시되면 액세스 허용을 클릭합니다. 설치가 완료되려면 이 작업을 여러 번 수행해야 할 수 있습니다.
3. 다음을 클릭합니다.
    
    ![설치 유형을 변경할 수 있는 설정의 이미지](/tableau/current/ko-kr/server/ko-kr/Img/tsm-install-type.png)
    
    Server 설치 유형 페이지에서 Server 설치의 첫 번째 노드 설치인지, 아니면 다중 노드 설치의 추가 노드 설치인지를 지정할 수 있습니다. 다중 노드 Tableau Server를 설치하는 경우가 아니라면 이 대화 상자를 기본값(새 Tableau Server 설치 만들기)에서 바꿀 필요가 없습니다. 다중 노드 Tableau Server를 설치하는 경우 [추가 노드 설치 및 구성](https://help.tableau.com/current/server/ko-kr/install_additional_nodes.htm)을 참조하십시오.
4. 다음을 클릭합니다.
    
    **중요:** 2025.1.0 버전부터 이 화면은 더 이상 표시되지 않습니다. 기본적으로 ATR 서비스가 사용됩니다. 레거시 라이선스 서비스를 사용하려면 명령줄에서 `ACTIVATIONSERVICE` 스위치로 기본값이 아닌 옵션을 지정하여 Tableau Server를 설치해야 합니다. 자세한 내용은 [Tableau Server의 설치 스위치 및 속성](https://help.tableau.com/current/server/ko-kr/silent_installer_flags.htm)을 참조하십시오.
    
    ![설치 유형을 변경할 수 있는 설정의 이미지](/tableau/current/ko-kr/server/ko-kr/Img/tsm-install-activation-type.png)
    
    제품 활성화 유형 페이지에서 Tableau ATR(Authorization to Run) 서비스를 사용하여 Tableau Server를 활성화(기본값)할지 여부를 선택한 다음 설치를 클릭합니다. Tableau ATR(Authorization to Run) 서비스에 대한 자세한 내용은 [ATR(Authorization to Run) 서비스를 사용하여 Tableau Server 활성화](https://help.tableau.com/current/server/ko-kr/atr_service.htm)를 참조하십시오.
5. 설치가 완료된 후 마침을 클릭합니다. Tableau Server를 설치하는 컴퓨터에서 TSM 구성 웹 페이지가 열립니다.
    
    라틴어-1 집합이 아닌 문자를 지원해야 하는 경우 제어판 > 국가 및 언어 옵션을 통해 Windows 언어 팩을 설치합니다. 초기 서버는 물론 추가 노드에도 언어 팩을 설치해야 합니다.

### Tableau Server 설치

1. Tableau Server를 설치하려는 컴퓨터에 대한 관리자 액세스 권한이 있는 사용자로 명령 프롬프트를 엽니다.
2. [Tableau Server 다운로드](https://www.tableau.com/ko-kr/support/releases/server/) 페이지에서 설치 프로그램을 다운로드합니다.
3. 설치 프로그램을 복사한 디렉터리로 이동합니다.
4. `/silent flag`(UI 프롬프트 없이 자동 실행), `ACCEPTEULA`(최종 사용자 사용권 계약에 동의) 및 `ACTIVATIONSERVICE`(Server ATR을 사용하여 Tableau Server 활성화) 속성을 사용하여 명령줄에서 설치 프로그램을 실행합니다.
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **참고:** CLI 설치 중에 지정할 수 있는 다양한 설치 옵션이 있습니다. 예를 들어 설치 및 로깅 경로를 변경하거나 TSM 컨트롤러 포트를 지정할 수 있습니다. CLI 설치 중에 지정할 수 있는 전체 스위치 목록에 대해서는 [Tableau Server의 설치 스위치 및 속성](https://help.tableau.com/current/server/ko-kr/silent_installer_flags.htm)을 참조하십시오.
5. 명령 창을 닫고 새 창을 연 다음 TSM이 설치되어 실행 중인지 확인합니다.
    
    tsm status -v
    
    상태는 `STOPPED` 로 표시되지만 tsm 관련 프로세스는 실행됩니다.
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### Tableau Server에서 정방향 프록시 구성

조직에서 정방향 프록시 솔루션을 사용하여 인터넷에 액세스하는 경우 프록시 서버를 사용하도록 Tableau Server를 구성합니다. Tableau Server는 맵 데이터와 기본 라이선스 작동을 위해 인터넷에 액세스해야 합니다.

설치 프로세스의 이 시점에 Tableau Server에 정방향 프록시 솔루션을 구성하는 것이 좋습니다. 자세한 내용은 [Windows에서 정방향 프록시를 사용하도록 Tableau Server 구성](https://help.tableau.com/current/server/ko-kr/proxy.htm#Configure4-win-forward-proxy)을 참조하십시오.

## 다음 단계

- [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server/ko-kr/activate.htm)
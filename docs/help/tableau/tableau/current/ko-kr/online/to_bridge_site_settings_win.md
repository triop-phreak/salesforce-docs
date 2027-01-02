---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2f7581454ffe05dfcef57f90118dfecba2f69750e3e88ff91ad659227ba4d9c
title: Windows 클라이언트 서비스 변경
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_site_settings_win.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_site_settings_win.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de5b226027a17e991f5046123e4d926c5350d18f0e9ac20f9241bccafcce1e44
description: Configure the Tableau Bridge Windows client to run as a service.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Windows 클라이언트 서비스 변경

클라이언트가 풀에 포함될 수 있도록 클라이언트를 Windows 서비스(서비스 모드)로 실행해야 합니다. 기본적으로 클라이언트는 전용 사용자가 컴퓨터에 로그인하도록 요구하지 않고 백그라운드에서 라이브 쿼리와 새로 고침의 부하 분산을 처리할 수 있도록 Windows 서비스로 실행되도록 설정됩니다. 클라이언트가 Windows 서비스로 실행되려면 클라이언트를 실행하는 Windows 사용자 계정이 컴퓨터에서 로컬 관리자 그룹의 멤버여야 합니다.

**참고:** 데이터 원본 소유자이고 직접 클라이언트를 관리하는 경우 클라이언트가 풀에 포함되지 않습니다. 그러나 컴퓨터에 로그온하지 않은 상태에서도 백그라운드에서 Bridge(레거시) 일정을 실행하려는 경우 클라이언트를 Windows 서비스(서비스 모드)로 실행해야 합니다.

1. Windows 시스템 트레이를 열고 Bridge 아이콘을 클릭하여 클라이언트를 엽니다.
2. 모드 드롭다운 메뉴에서 서비스를 선택합니다. 로그인 창이 표시됩니다.
    
    ![Tableau Bridge를 Windows 서비스로 계속 실행합니다.](/tableau/current/ko-kr/online/ko-kr/Img/to_sync_run_as_service.png)
3. 로컬 관리자 자격 증명을 입력합니다.
    
    Windows 서비스 목록에서 Bridge는 Tableau Bridge 서비스로 나타납니다. 이는 Windows 서비스 콘솔에서 확인하거나 작업 관리자의 서비스 탭에서 확인할 수 있습니다.

### Windows 클라이언트 다시 시작

클라이언트를 다시 시작하는 방법은 클라이언트가 응용 프로그램 모드에서 실행되는지, 아니면 서비스 모드에서 실행되는지에 따라 다릅니다.

- 응용 프로그램 모드인 경우 클라이언트 메뉴에서 끝내기를 선택합니다.
- 서비스 모드인 경우 모드 드롭다운 메뉴에서 응용 프로그램을 선택하고 클라이언트 메뉴에서 끝내기를 선택합니다. 대화 상자에서 클라이언트 종료 및 작업 중지 확인란을 선택하고 닫기를 클릭합니다.
- ![Tableau Bridge 클라이언트를 닫으면 라이브 쿼리 및 예약된 새로 고침 작업이 중단된다는 경고가 있는 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_exit_service.png)

### Windows 클라이언트 연결 해제

Windows 시스템 트레이에서 Bridge 아이콘을 마우스 오른쪽 단추로 클릭하고 연결 해제를 선택합니다.

![도움말, 연결 해제, 종료 옵션이 표시되는 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/to_sync_unlink.png)

연결 해제 옵션에 대한 자세한 내용은 [Bridge를 통한 데이터 새로 고침 중지](https://help.tableau.com/current/online/ko-kr/to_sync_signout_unlink.htm#unlink-effects)를 참조하십시오.

### Bridge를 Windows 서비스로 실행하지 않음

클라이언트가 서비스로 실행되지 않게 하려면 모드를 변경합니다.

1. Windows 시스템 트레이를 열고 Bridge 아이콘을 클릭하여 클라이언트를 엽니다.
2. 모드 드롭다운 메뉴에서 응용 프로그램을 선택합니다.
    
    ![Tableau Bridge를 서비스 대신 응용 프로그램으로 실행합니다.](/tableau/current/ko-kr/online/ko-kr/Img/to_sync_revert_to_application.png)

클라이언트가 응용 프로그램 모드에서 실행되는 경우 사용자가 클라이언트를 실행한 컴퓨터에 Windows 사용자 계정으로 로그인한 경우에만 라이브 쿼리 및 예약된 새로 고침을 실행할 수 있습니다.

### 클라이언트가 연결된 사이트 전환

클라이언트를 사용하여 다른 Tableau Cloud 사이트에 게시된 콘텐츠를 새로 고치려는 경우 기존 클라이언트 연결을 해제하고 클라이언트에서 새 사이트에 인증할 수 있습니다.

1. Windows 시스템 트레이를 열고 Bridge 아이콘을 클릭하여 클라이언트를 엽니다.
2. 드롭다운 메뉴에서 연결 해제를 선택합니다.
    
    ![연결 해제를 선택하여 모든 데이터 정보를 제거하고 새로 고침을 Tableau Cloud로 보내지 않음](/tableau/current/ko-kr/online/ko-kr/Img/to_sync_unlink.png)  
    
    연결 해제는 클라이언트에서 Bridge(레거시) 일정을 사용하는 데이터 원본 목록, 일정 및 연결 정보를 제거합니다.
3. Windows 시스템 트레이를 열고 Bridge 아이콘을 클릭하여 클라이언트를 엽니다.
4. 메시지가 표시되면 사이트 관리자 자격 증명으로 새 사이트에 로그인합니다.
5. 클라이언트를 구성하려면 다음 중 하나 또는 둘 모두를 수행하십시오.
    
    - 이 클라이언트가 특정 클라이언트에 연결된 데이터 원본을 새로 고치는 경우 데이터 원본 소유자에게 데이터 원본 및 새로 고침 일정을 다시 구성하도록 요청하십시오.
    - 이 클라이언트가 Online 일정을 사용하는 라이브 연결 또는 추출 연결을 활용할 수 있게 하려면 새 클라이언트가 풀의 일부인지 확인합니다. 자세한 내용은 [풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)를 참조하십시오.

클라이언트를 연결 해제하는 경우 해당 클라이언트로 새로 고치는 데이터 원본에 대한 Bridge(레거시) 일정도 제거해야 할 수 있습니다. 다른 데이터 원본은 풀에 등록된 다른 클라이언트에 의해 데이터 새로 고침 작업이 계속 수행됩니다.

자세한 내용은 [Bridge를 통한 데이터 새로 고침 중지](https://help.tableau.com/current/online/ko-kr/to_sync_signout_unlink.htm#unlink-effects)를 참조하십시오.
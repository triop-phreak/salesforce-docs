---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42ad8a753aad07ddf6938c3d67698dc08f46bbb523f68221a33d42f116eec6d2
title: 사용자 인터페이스에서 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_download_and_install.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download_and_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 146dd39602ac7726df5d3d7a301cdb8e9a789da34d9ed50e007027137d0e4325
description: Install Tableau Desktop, Prep Builder, or Public Edition from the user interface.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 인터페이스에서 설치

이 섹션의 문서는 사용자 인터페이스에서 Tableau Desktop 또는 Tableau Prep Builder를 설치하는 방법을 설명합니다. 또한 활성화가 필요하지 않은 Tableau Desktop Public Edition 설치 지침도 포함되어 있습니다.

제품 활성화 방법에 대한 자세한 내용은 다음을 참조하십시오.

- 명령줄에서 [명령줄에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm)를 참조하십시오.
- 사용자 인터페이스에서 활성화하는 경우 [사용자 인터페이스에서 등록 및 활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_activate_license.htm)를 참조하십시오.

**참고**: 업그레이드 중인 경우 [Tableau Desktop 및 Tableau Prep Builder 업그레이드](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_upgrade.htm)에서 업그레이드 준비에 대한 정보를 확인하십시오.

설치 중에 Tableau는 표시 언어 및 리포지토리 위치에 대한 기본 설정을 구성합니다. 이러한 설정을 변경하려면 설치가 완료된 후에 이 작업을 수행하면 됩니다. 또한 Tableau에서는 사용량 보고 또는 자동 제품 업데이트(Tableau Desktop만 해당) 같은 특정 기능을 기본적으로 사용할 수 있습니다. 이러한 기능을 해제하는 방법 등에 대한 자세한 내용은 [설치 후 설치 설정 변경](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm)을 참조하십시오.

## 시작하기 전에

- **설치 프로그램**: Tableau Desktop, Tableau Desktop Public Edition, Tableau Prep Builder 및 Tableau Reader의 설치 프로그램을 찾고 다운로드하는 방법에 대한 자세한 내용은 [설치 프로그램의 위치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download.htm)를 참조하십시오.
- **서버 호환성**: Tableau 제품이 항상 동시에 릴리스되는 것은 아닙니다. 새 버전의 Tableau Desktop을 설치할 때는 Tableau Server와 호환되는지 확인해야 합니다. [호환성 문제 찾기 및 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_compatibility.htm)을 참조하십시오.
- **Tableau Desktop과 Prep을 동일한 컴퓨터에 설치**: Tableau Prep Builder는 Tableau Desktop에서 작동하도록 설계되었습니다. Tableau Desktop과 동일한 컴퓨터에 Tableau Prep Builder를 설치하는 것이 좋습니다.
- **Tableau Server를 실행하는 동일한 컴퓨터에 Tableau Prep Builder를 설치하지 말 것**: Tableau SRM(서버 리소스 관리자)은 Tableau Server 프로토콜 서버 프로세스와 Tableau Prep Builder 프로토콜 서버 프로세스를 구분하지 못합니다. 컴퓨터 리소스가 고갈되면 SRM이 복구 메커니즘이 없는 Tableau Prep Builder에 속한 프로토콜 서버 프로세스를 종료할 수 있습니다.
- **Windows 설치 프로그램 요구 사항**: Tableau Desktop 또는 Tableau Prep Builder 설치에 Windows 설치 프로그램(`.msi` 파일)이 필요한 배포 도구를 사용하는 경우 [Windows (MSI) 설치 프로그램 추출 및 실행](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#msi)의 지침에 따라 Tableau 설치 프로그램 `.exe` 파일에서 `.msi` 파일을 추출할 수 있습니다.

## Tableau Desktop 설치

1. Tableau Desktop을 설치하려는 컴퓨터에 관리자로 로그인합니다.
2. 운영 체제에 따라 다음 중 하나를 수행합니다.
    
    - **Windows**: 설치 프로그램을 실행하고 화면에 표시되는 메시지에 따릅니다.
    - **Mac**: 디스크 이미지 파일(.DMG)을 열고 설치 프로그램 패키지(.PKG)를 두 번 클릭하여 설치를 시작합니다.
    
    데이터 원본의 드라이버 대부분은 Tableau Desktop을 설치할 때 자동으로 설치되지 않습니다. 자세한 내용은 [데이터베이스 드라이버](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_intro.htm#Data_source_drivers)를 참조하십시오.
3. 사용량 보고 기능을 사용하거나 사용하지 않도록 설정하려면 다음 중에서 운영 체제에 맞는 단계를 완료하십시오.
    
    이 옵션을 사용하면 제품 개선에 사용할 사용 패턴 데이터를 수집할 수 있습니다. 이 옵션에 대한 자세한 내용과 설치 후 이 옵션을 해제하는 방법에 대해서는 [사용 현황 보고 해제](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm#usage)를 참조하십시오. 당사가 수집하는 데이터 유형에 대한 자세한 내용은 [Tableau 제품 사용량 데이터](https://www.tableau.com/ko-kr/product-usage-data)를 참조하십시오.
    
    **Windows**
    
    - 사용량 데이터를 제공하지 않도록 선택하려면 제품 사용 현황 데이터를 보내지 않음 확인란을 선택하십시오.
    
    **Mac**
    
    - 설치 유형 단계에서 설치 마법사의 왼쪽 아래에 있는 사용자 지정을 클릭합니다. 제품 사용량 데이터를 전송하지 않도록 선택하려면 제품 사용 현황 데이터를 보내지 않음 확인란을 선택하십시오.
4. (선택 사항) Windows에서 설치를 사용자 지정하려면 설치 시작 화면에서 사용자 지정을 클릭하고 다음 옵션을 변경합니다.
    
    **Windows**
    
    ![사용자 지정 설치 옵션이 표시된 Tableau 2023.2 설치 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_install_win_23_2.png)
    
    - 설치 위치: Tableau Desktop을 설치할 다른 위치를 지정합니다.
        
        **중요**: 설치 위치에 사용자 지정 디렉터리를 지정하고 이후의 릴리스를 동일한 위치에 설치할 계획이라면 설치할 버전별 하위 폴더를 지정해야 합니다. 그렇지 않은 경우 먼저 이전 버전을 제거해야 합니다. 동일한 하위 디렉터리에 여러 버전을 동시에 설치하는 것은 지원되지 않습니다.
    - **바탕 화면 바로 가기 만들기**: 자동으로 Tableau 바탕 화면 바로 가기를 만들지 않으려면 이 확인란을 선택 취소합니다.
    - **시작 메뉴 바로 가기 만들기**: 자동으로 시작 메뉴에 Tableau 바로 가기를 추가하지 않으려면 이 확인란을 선택 취소합니다.
    - Tableau 제품 업데이트 확인: 제품 업데이트 기능을 사용하지 않으려면 이 확인란을 선택 취소합니다. 이 기능은 유지 관리 업데이트를 확인하고 자동으로 설치합니다. 설치 시 이 옵션을 사용하지 않도록 설정한 경우 사용자의 메뉴 옵션도 사용하지 않도록 설정됩니다. 제품 업데이트 기능에 대한 자세한 내용은 [Tableau Desktop에 대한 제품 업데이트 제어](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_product_updates_admin.htm)를 참조하십시오.
    
    **Mac**
    
    ![Mac용 Tableau Deskop 사용자 지정 설치 패키지 옵션입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_install_mac23_2.png)
    
    - 바탕 화면 바로 가기 만들기: Tableau Prep Builder 바탕 화면 바로 가기를 자동으로 만들려면 이 확인란을 선택합니다.
    - 제품 사용 현황 데이터를 보내지 않음: 제품 사용 현황 데이터를 보내지 않으려면 이 확인란을 선택합니다.
    - 확장 프로그램 사용: 대시보드 기능을 Tableau 및 타사 개발자가 만든 웹 응용 프로그램으로 확장하는 대시보드 확장 프로그램을 사용하지 않으려면 확인란을 선택 취소합니다.
    - 네트워크 지원 확장 프로그램 사용: 네트워크 지원 대시보드 확장 프로그램을 사용하지 않으려면 확인란을 선택 취소합니다. 네트워크 지원 대시보드 확장 프로그램은 로컬 네트워크 내부 또는 외부에 위치할 수 있는 웹 서버에서 실행되는 확장 프로그램입니다.
    
    **참고**: PostgreSQL 드라이버만 자동으로 설치됩니다. 다른 데이터베이스 드라이버를 설치해야 한다면 [드라이버 다운로드](https://www.tableau.com/ko-kr/support/drivers) 페이지에서 설치할 수 있습니다. 자세한 내용은 [데이터베이스 드라이버](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_intro.htm#Data_source_drivers)를 참조하십시오.
5. 설치를 클릭하여 설치를 시작합니다. 문제가 있다면 [Tableau Desktop 또는 Tableau Prep Builder 설치 문제 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_troubleshoot.htm)을 참조하십시오.
6. Windows 환경에서 시작 메뉴 또는 바탕 화면 바로 가기를 추가하도록 선택한 경우 시작 메뉴 또는 바탕 화면에서 제품을 시작할 수 있습니다. 실행 파일에서 제품을 시작하려면 설치 디렉터리(기본값: `C:\Program Files\Tableau\Tableau <_version_>\bin`)로 이동하고 `tableau.exe`를 선택합니다.

## Tableau Prep Builder 설치

1. Tableau Prep Builder를 설치하려는 컴퓨터에 관리자로 로그인합니다.
2. 운영 체제에 따라 다음 중 하나를 수행합니다.
    
    - **Windows**: 설치 프로그램을 실행하고 화면에 표시되는 메시지에 따릅니다.
    - **Mac**: 디스크 이미지 파일(.DMG)을 연 후 설치 프로그램 패키지(.PKG)를 두 번 클릭하여 설치를 시작합니다.
3. 메시지가 나타나면 사용권 계약을 수락하여 설치를 계속합니다.
4. 사용량 보고 기능을 사용하거나 사용하지 않도록 설정하려면 다음 중에서 운영 체제에 맞는 단계를 완료하십시오.
    
    이 옵션을 사용하면 제품 개선에 사용할 사용 패턴 데이터를 수집할 수 있습니다. 이 옵션에 대한 자세한 내용과 설치 후 이 옵션을 해제하는 방법에 대해서는 [사용 현황 보고 해제](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm#usage)를 참조하십시오. 당사가 수집하는 데이터 유형에 대한 자세한 내용은 [Tableau 제품 사용량 데이터](https://www.tableau.com/ko-kr/product-usage-data)를 참조하십시오.
    
    **Windows**
    
    - 사용량 데이터를 제공하지 않도록 선택하려면 제품 사용 현황 데이터를 보내지 않음 확인란을 선택하십시오.
    
    **Mac**
    
    - 설치 유형 단계에서 설치 마법사의 왼쪽 아래에 있는 사용자 지정을 클릭합니다. 제품 사용량 데이터를 전송하지 않도록 선택하려면 제품 사용 현황 데이터를 보내지 않음 확인란을 선택하십시오.
5. (선택 사항) 설치를 사용자 지정하려면 Windows의 설치 시작 화면이나 Mac의 설치 유형 단계에서 사용자 지정을 클릭하고 다음 옵션을 변경합니다.
    
    **Windows**
    
    ![설치를 사용자 지정하기 위한 옵션을 표시하는 Tableau Prep Builder 설치 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_install_prep_mac_23_2.png)
    
    - 설치 위치: Tableau Prep Builder를 설치할 다른 위치를 지정합니다.
    - 바탕 화면 바로 가기 만들기: 자동으로 Tableau Prep Builder 바탕 화면 바로 가기를 만들지 않으려면 이 확인란을 선택 취소합니다.
    - 시작 메뉴 바로 가기 만들기: 자동으로 시작 메뉴에 Tableau Prep Builder 바로 가기를 추가하지 않으려면 이 확인란을 선택 취소합니다.
    - 오류 보고 사용: Tableau Prep Builder에 문제가 발생하여 예기치 않게 종료된 경우 충돌 덤프 파일 및 로그가 생성되어 내 Tableau Prep Builder 리포지토리 > 로그 및 내 Tableau Prep Builder 리포지토리 > 로그 > crashdumps 파일에 배치됩니다.
        
        설치 중에 이 옵션을 해제하려면 설치 중에 이 확인란을 선택 취소합니다. 설치한 후 이 옵션을 해제하려면 [오류 보고 해제](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm#error_off)를 참조하십시오.
    - > [!IMPORTANT]
        > 
        > **중요:** Tableau Prep Builder는 64비트에서만 사용할 수 있으며 이미 32비트 드라이버를 설치한 경우 Tableau Prep Builder에 데이터를 연결하려면 해당 드라이버의 64비트 버전을 설치해야 합니다.
    
    **Mac**
    
    ![Mac용 Tableau Prep Builder 사용자 지정 설치 패키지 옵션입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_install_prep_23_2.png)
    
    - 바탕 화면 바로 가기 만들기: Tableau Prep Builder 바탕 화면 바로 가기를 자동으로 만들려면 이 확인란을 선택합니다.
    - 제품 사용 현황 데이터를 보내지 않음: 제품 사용 현황 데이터를 보내지 않으려면 이 확인란을 선택합니다.
    - 장애 복구 사용: 파일 복구 기능을 해제하려면 이 확인란을 선택 취소합니다. 충돌이 발생한 경우 흐름 파일이 자동으로 저장되지 않습니다. 설치 후에 이 옵션을 관리하는 방법에 대한 자세한 내용은 [파일 복구 해제](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm#autosave_off)를 참조하십시오.
6. 설치를 클릭하여 제품 설치를 시작합니다.
7. Windows 환경에서 시작 메뉴 또는 바탕 화면 바로 가기를 추가하도록 선택한 경우 시작 메뉴 또는 바탕 화면에서 제품을 시작할 수 있습니다. 실행 파일에서 제품을 시작하려면 설치 디렉터리(기본값: `C:\Program Files\Tableau\Tableau Prep Builder<_version_`\>)로 이동하고 `Tableau Prep Builder.exe`를 선택합니다.

## Tableau Desktop Public Edition 설치

1. Tableau Desktop Public Edition을 설치하려는 컴퓨터에 관리자로 로그인합니다.
2. 운영 체제에 따라 다음 중 하나를 수행합니다.
    
    - **Windows**: 설치 프로그램을 실행하고 화면에 표시되는 메시지에 따릅니다.
    - **Mac**: 디스크 이미지 파일(.DMG)을 연 후 설치 프로그램 패키지(.PKG)를 두 번 클릭하여 설치를 시작합니다.
3. 환영 화면에서 제품이 Tableau Desktop Public Edition인지 확인하고 라이선스 계약에 동의하여 설치를 계속합니다.
    
    ![라이선스 약관에 동의하라는 메시지가 표시된 Tableau Desktop Public Edition의 설치 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_install_pub.png)
4. 사용량 보고 기능을 사용하거나 사용하지 않도록 설정하려면 다음 중에서 운영 체제에 맞는 단계를 완료하십시오.
    
    이 옵션을 사용하면 제품 개선에 사용할 사용 패턴 데이터를 수집할 수 있습니다. 이 옵션에 대한 자세한 내용과 설치 후 이 옵션을 해제하는 방법에 대해서는 [사용 현황 보고 해제](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm#usage)를 참조하십시오. 당사가 수집하는 데이터 유형에 대한 자세한 내용은 [Tableau 제품 사용량 데이터](https://www.tableau.com/ko-kr/product-usage-data)를 참조하십시오.
    
    **Windows**
    
    - 사용량 데이터를 제공하지 않도록 선택하려면 제품 사용 현황 데이터를 보내지 않음 확인란을 선택하십시오.
    
    **Mac**
    
    - 설치 유형 단계에서 설치 마법사의 왼쪽 아래에 있는 사용자 지정을 클릭합니다. 제품 사용량 데이터를 전송하지 않도록 선택하려면 제품 사용 현황 데이터를 보내지 않음 확인란을 선택하십시오.
5. (선택 사항) 설치를 사용자 지정하려면 Windows의 설치 시작 화면이나 Mac의 설치 유형 단계에서 사용자 지정을 클릭하고 다음 옵션을 변경합니다.
    
    **Windows**
    
    ![설치 옵션을 표시하는 Tableau Public 2023.2 설치 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_install_pub_cust.png)
    
    - 설치 위치: Tableau Prep Builder를 설치할 다른 위치를 지정합니다.
    - 바탕 화면 바로 가기 만들기: Tableau Desktop Public Edition 바탕 화면 바로 가기를 자동으로 만들지 않으려면 이 확인란을 선택 취소합니다.
    - 시작 메뉴 바로 가기 만들기: Tableau Desktop Public Edition 시작 메뉴 바로 가기를 자동으로 만들지 않으려면 이 확인란을 선택 취소합니다.
    - Tableau 제품 업데이트 확인: 제품 업데이트 기능을 사용하지 않으려면 이 확인란을 선택 취소합니다. 이 기능은 유지 관리 업데이트를 확인하고 자동으로 설치합니다. 설치 시 이 옵션을 사용하지 않도록 설정한 경우 사용자의 메뉴 옵션도 사용하지 않도록 설정됩니다.
    
    **Mac**
    
    ![설치 옵션을 보여주는 Tableau Public 설치 화면입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_install_pub_mac_23_2.png)
    
    - 바탕 화면 바로 가기 만들기: Tableau Prep Builder 바탕 화면 바로 가기를 자동으로 만들려면 이 확인란을 선택합니다.
    - 제품 사용 현황 데이터를 보내지 않음: 제품 사용 현황 데이터를 보내지 않으려면 이 확인란을 선택합니다.
6. 설치를 클릭하여 제품 설치를 시작합니다.

## 이 섹션의 다른 문서
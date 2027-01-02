---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbe7fcbaf09f886c49fae9ac0f2dcf4f22c8b075cbba406a6b984ba623f2a9b9
title: Tableau Desktop 또는 Tableau Prep Builder 라이선스 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_troubleshoot_licensing.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_troubleshoot_licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 256b26ca9d631d854b87813b4f2790f2f06ec6780c6986e86f349b69f1cffad8
description: Troubleshoot Tableau Desktop and Prep Builder licensing and activation errors.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop 또는 Tableau Prep Builder 라이선스 문제 해결

Tableau Desktop 또는 Tableau Prep Builder를 활성화할 때 항상 정확히 계획대로 활성화되는 것은 아닙니다. 이 문서에서는 발생할 수 있는 문제를 해결하는 방법에 대한 정보와 제안 사항을 찾을 수 있습니다.

이 항목에 설명된 문제 해결 단계는 _제품 키를 사용하여 활성화한 경우_ Tableau Desktop 및 Tableau Prep Builder에만 적용됩니다.

기타 라이선스 문제 해결 시나리오:

- LBLM(로그인 기반 라이선스 관리) 활성화
    
    문제 해결 단계는 LBLM(로그인 기반 라이선스 관리) 활성화에는 적용되지 않습니다.

- Tableau Cloud의 LBLM
    
    Tableau Cloud의 LBLM에 대한 자세한 내용은 Tableau Cloud 도움말에서 [라이선스 모델 이해](https://help.tableau.com/current/online/ko-kr/license_product_keys.htm)를 참조하십시오. Tableau Cloud의 로그인 기반 라이선스 관리 문제를 해결하려면 Tableau Cloud 도움말에서 [LBLM 라이선스 문제 해결](https://help.tableau.com/current/online/ko-kr/license_lblm.htm#troubleshooting)을 참조하십시오.
- Tableau Server의 LBLM
    
    - Linux 기반 Tableau Server의 로그인 기반 라이선스 관리 문제를 해결하려면 Linux 기반 Tableau Server 도움말에서 [LBLM 라이선스 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/license_lblm.htm#troubleshooting)을 참조하십시오.
    - Windows 기반 Tableau Server의 로그인 기반 라이선스 관리 문제를 해결하려면 Windows 기반 Tableau Server 도움말에서 [LBLM 라이선스 문제 해결](https://help.tableau.com/current/server/ko-kr/license_lblm.htm#troubleshooting)을 참조하십시오.

- 가상 데스크톱 라이선스
    
    가상 데스크톱 라이선스 문제를 해결하려면 [가상 데스크톱 문제 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_license_deactivate.htm#troubleshoot_atr)을 참조하십시오.

## 지원 기술 자료 검색

기술 자료를 검색하면 질문에 대한 답을 빠르게 찾는 데 도움이 됩니다. 이 기술 자료에는 문제를 수정할 때 사용할 수 있는 문제 해결 기술이 포함되어 있고 해결된 알려진 문제가 설명되어 있으며 자주 묻는 질문에 대한 답이 나와 있습니다.

1. 문제 해결 문서를 검색하려면 [기술 자료](https://www.tableau.com/ko-kr/support/knowledgebase)로 이동합니다.
2. 제품별로 상위 리소스를 검색하거나, Agentforce에 질문을 선택하고 자연어를 사용하여 질문을 입력합니다.
    
    ![질문을 입력할 수 있는 텍스트 상자가 있는 Agentforce AI를 보여주는 웹 페이지입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_kb_agent_search.png)

## Tableau Desktop 또는 Tableau Prep Builder를 활성화하거나 열 때 발생하는 FlexNet 라이선스 오류 해결

Tableau 라이선스 서비스가 제품 키를 읽거나 액세스할 수 없는 경우 다음 오류 중 하나가 나타날 수 있습니다.

- 'TableauDesktop'용 라이선스를 찾을 수 없음
- 라이선스를 추가할 수 없음
- flxActCommonLicSpcPopulateFromTS 함수에서 50030, 71521, 0 오류가 반환됨
- FLEXNet 라이선스 서비스가 없음
- flxActAppActivationSend 함수에서 (0,0,0) 오류가 반환됨

오류를 찾고 해결하려면 이 섹션의 단계를 순서대로 시도해 보십시오.

**1\. 시스템 날짜 및 시간 확인**

컴퓨터의 날짜 및 시간이 현재 시간으로 설정되어 있는지 확인합니다. 컴퓨터의 시계가 현재 날짜보다 이전 날짜로 설정되어 있으면 Tableau를 활성화할 수 없습니다.

**2\. FlexNet Licensing Service가 설치되어 있는지 확인**

Tableau Desktop을 설치할 때 FlexNet Licensing Service가 자동으로 설치됩니다. Tableau를 실행하려면 이 서비스가 필요합니다. Mac에서 Tableau Desktop을 설치할 때 설치 프로그램에 FlexNet을 설치할 수 있는 사용 권한을 제공하기 위해 암호를 입력하라는 메시지가 표시될 수 있습니다. Windows에서는 FlexNet을 설치하는 사용 권한이 사용자 계정 설정에서 암시적으로 제공됩니다.

컴퓨터에 라이선스 서비스가 올바르게 설치되어 있는지 여부를 확인하려면 다음 단계를 수행하십시오.

**Windows**

1. 다음 폴더로 이동합니다.
    
    `C:\Program Files\Common Files\Macrovision Shared\FlexNet Publisher`
2. 폴더에 FNPLicensingService 응용 프로그램이 있는지 확인하십시오.
    
    FlexNet Licensing Service가 설치되어 있지 않은 경우 Tableau Desktop을 다시 설치하거나 사용자 계정의 사용 권한 설정을 확인합니다.

**Mac**

1. 터미널 응용 프로그램을 시작합니다.
2. 다음 명령을 입력하여 FlexNet 디렉터리의 내용을 나열합니다.
    
    `ls '/Library/Application Support/FLEXnet Publisher/Service/11.16.2/FNPLicensingService'`
    
    이 명령에서 아무 내용도 반환되지 않거나 `No such file or directory` 메시지가 반환되면 라이선스 서비스가 설치되지 않은 상태입니다. FlexNet Licensing Service를 수동으로 설치하는 방법에 대한 자세한 내용은 Salesforce 기술 자료에서 [Mac에서 활성화하는 동안 'FlexNet 라이선스 서비스가 시스템에 없습니다' 오류 발생](https://help.salesforce.com/s/articleView?id=001473989&type=1)을 참조하십시오.

**3\. FlexNet Licensing Service가 실행되고 있는지 확인**

FlexNet Licensing Service가 설치된 것을 확인한 경우 라이선스 서비스가 실행되고 있는지 확인합니다. 실행되고 있지 않다면 수동으로 서비스를 시작해야 할 수 있습니다. 서비스를 시작하려면 운영 체제에 따라 아래 단계를 완료한 다음 Tableau Desktop을 다시 시작합니다.

**Windows**

1. Windows 시작 메뉴에서 services.msc를 엽니다.
2. 서비스 대화 상자에서 FlexNet Licensing Service의 상태가 시작됨인지 확인합니다.
    
    시작 옵션이 회색으로 나타나는 경우 목록에서 FlexNet Licensing Service를 마우스 오른쪽 단추로 클릭하고 속성을 선택합니다. 일반 탭에서 시작을 클릭한 다음 확인을 클릭하여 대화 상자를 닫습니다.

**Mac**

1. 터미널 응용 프로그램을 시작합니다.
2. FlexNet 디렉터리로 이동합니다.
    
    `'/Applications/Tableau Desktop <Tableau version.app>/Contents/Frameworks/FlexNet/'custactutil -view`
    
    예: `'/Applications/Tableau Desktop 2021.3.app/Contents/Frameworks/FlexNet/'custactutil -view`
3. FlexNet Licensing Service가 실행되고 있는지 확인합니다. `Trust Flags = FULLY TRUSTED`및 `Status = ENABLED`가 표시되어야 합니다.
    
    ![신뢰 플래그가 완전히 신뢰됨이고 상태가 사용인 FLEXnet Licensing Service 정보입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/Desktop_flexnetlicense.png)
4. 다음 명령을 사용하여 출력을 바탕 화면의 파일로 저장합니다.
    
    `/Applications/Tableau\ Desktop\ <Tableau version.app>/Contents/Frameworks/FlexNet/custactutil -view > /users/$(whoami)/Desktop/licresults.txt`
    
    FlexNet 서비스가 실행되고 있지 않으면 FLEXNet 패키지가 설치되지 않았거나, Tableau Desktop을 실행하는 컴퓨터에서 읽을 수 없거나, Tableau Desktop이 기본 볼륨이 아닌 다른 볼륨에 설치되었을 수 있습니다. 다음 단계에 따라 FLEXnet 폴더를 다시 작성해 보십시오.
    
    1. Tableau Desktop의 모든 인스턴스를 닫습니다.
    2. MacOS X 바탕 화면에서 Command+Shift+G를 누릅니다.
    3. 폴더로 이동 대화 상자에서 /Library/Preferences/FLEXnet Publisher/를 입력합니다.
    4. '\_backup'을 추가하여 FLEXnet 폴더 이름을 바꿉니다.
    5. Tableau Desktop을 시작하고 제품 키를 활성화합니다.
        
        그래도 성공하지 않으면 Tableau Desktop을 다시 설치해 보십시오. 아직도 문제가 해결되지 않으면 [기술 지원](http://www.tableau.com/ko-kr/support/request) 부서에 문의하십시오.
    
    Tableau Desktop이 기본 볼륨이 아닌 볼륨이나 보조 볼륨에 설치된 경우 다음 단계를 사용하여 수동으로 FNPLicensingService를 루트 라이브러리 디렉터리로 이동합니다.
    
    1. 탐색기에서 Tableau Desktop이 설치된 동일한 볼륨의 '/Library/Application Support/FLEXnet Publisher/Service/<버전 번호>/' 폴더에 있는 FNPLicensingService 파일을 찾습니다.
    2. FNPLicensingService를 시스템 루트 라이브러리에 복사하고 필요한 폴더(/Library/Application Support/FLEXnet Publisher/Service/<버전 번호>)를 만듭니다.
    3. 파일이 올바르게 배치되면 Tableau Desktop을 시작하고 활성화합니다.

**4\. 신뢰할 수 있는 저장소 복구**

FlexNet Licensing Services가 설치되어 실행되고 있지만 여전히 오류가 나타나는 경우 Tableau 제품 키 정보에 문제가 있을 수 있습니다. 이 문제를 해결하려면 다음 단계에 따라 신뢰할 수 있는 저장소에서 찾을 수 있고 저장된 키 정보를 복구하십시오.

**참고:** 이 단계를 수행하려면 bin 폴더에 위치한 고객 활성화 유틸리티에 액세스해야 합니다. Flexera에 대한 명령이 작동하지 않으면 `LicResults.txt` 파일을 만들 수 없습니다.

**Windows**

1. 명령 창을 열고 고객 활성화 유틸리티가 있는 디렉터리로 이동합니다. 예를 들면 다음과 같습니다.
    
    `cd "C:\Program Files\Tableau\Tableau _<version>_\bin"`
    
    여기서, `_<version>_`은 설치한 Tableau 제품 버전입니다.
2. 아래 명령을 입력합니다.
    
    `custactutil –localrepair`
3. Tableau를 시작합니다.
    
    복구가 실패하는 경우 다음 명령을 입력하여 `LicResults.txt` 파일을 만듭니다.
    
    `custactutil -view >LicResults.txt`
    
    앞서 만든 `LicResults.txt` 파일을 포함시켜 [기술 지원](http://www.tableau.com/ko-kr/support/request) 팀에 문의합니다.

**Mac**

1. 터미널 응용 프로그램을 시작합니다.
2. FlexNet 디렉터리로 이동합니다.
    
    `cd /Applications/Tableau Desktop <version>.app>/Contents/Frameworks/Flexnet`
3. 다음 명령을 입력합니다.
    
    `./custactutil -localrepair`
4. Tableau를 시작합니다.

복구가 실패하는 경우 다음 명령을 입력하여 `LicResults.txt` 파일을 만듭니다.

`./custactutil -view > /users/<username>/licresults.txt`

앞서 만든 `LicResults.txt` 파일을 포함시켜 [기술 지원](http://www.tableau.com/ko-kr/support/request) 팀에 문의합니다.

**참고**: 기술 지원에 문의하기 전에 Flexera 폴더를 제거하고 Desktop을 다시 열어 이 폴더를 다시 만드십시오.

## 활성화 종료 코드를 사용하여 활성화 오류 문제 해결

Tableau를 시작하고 `-activate` 옵션을 포함시키면 활성화 프로세스가 `ERRORLEVEL` 환경 변수를 종료 코드로 설정하여 상태 정보를 반환합니다. 활성화가 성공한 경우 Tableau 응용 프로그램 종료 코드는 `0`입니다. 아래 표에 활성화 프로세스의 종료 코드와 해당 의미가 나와 있습니다.

활성화가 실패한 경우 Tableau 로그 파일에서도 오류 정보를 찾을 수 있습니다. 로그 파일은 현재 사용자의 `Documents` 폴더에 있는 `My Tableau Repository` 폴더의 `Logs` 폴더에 있습니다. 예를 들면 다음과 같습니다.

`/Users/_<user_>/Documents/My Tableau Repository/Logs`

다음 예제 스크립트에서는 Windows용 Tableau Desktop을 활성화하고 잘못된 제품 키(536871018) 같은 특정 오류와 일반 라이선스 문제(536871012)를 확인하는 방법을 보여 줍니다.

@echo off
start/wait tableau.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

| 종료 코드 | 메시지 | 값 |
| --- | --- | --- |
| `536871012` | `TABLEAU_ERROR_LICENSING_GENERAL` | 라이선스 작업 중에 알 수 없는 오류가 발생했습니다. |
| `536871013` | `TABLEAU_ERROR_LICENSING_INTERNAL` | 내부 라이선스 오류로 인해 제품을 시작할 수 없습니다. |
| `536871014` | `TABLEAU_ERROR_LICENSING_SETUP` | 내부 라이선스 오류로 인해 제품을 시작할 수 없습니다. |
| `536871015` | `TABLEAU_ERROR_LICENSING_CONNECT` | Tableau 라이선스 서버에 연결하는 동안 오류가 발생했습니다. |
| `536871017` | `TABLEAU_ERROR_LICENSING_ACTIVATION_ASR` | ASR을 활성화하는 동안 오류가 발생했습니다. |
| `536871016` | `TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL` | 활성화하지 못했습니다. 다시 시도하십시오. |
| `536871018` | `TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY` | 제품 키가 잘못되었습니다. |
| `536871019` | `TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE` | 오프라인 활성화를 완료할 수 없습니다. |
| `536871020` | `TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL` | 라이선스 서버에서 오류가 반환되었습니다. 자세한 내용은 Tableau 로그 파일을 참조하십시오. |
| `536871033` | `TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS` | 이 라이선스에 대한 활성화 제한에 도달하여 라이선스를 활성화하지 못했습니다. |
| `536871022` | `TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL` | 라이선스 해제 작업 도중 알 수 없는 오류가 발생했습니다. 제품 키를 확인하거나 지원 팀에 문의하십시오. |
| `536871023` | `TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND` | 라이선스를 찾을 수 없습니다. |
| `536871024` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED` | 만료된 제품 키만 찾았습니다. |
| `536871025` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL` | 이 버전의 평기 기간이 끝났습니다. |
| `536871026` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION` | 제품 키가 만료되었습니다. |
| `536871027` | `TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE` | 유지 관리가 만료되었습니다. |
| `536871028` | `TABLEAU_ERROR_LICENSING_RESYNC_GENERAL` | 제품 키를 동기화할 수 없습니다. |
| `536871029` | `TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL` | 제품 등록 중에 오류가 발생했습니다. |
| `536871030` | `TABLEAU_ERROR_LICENSING_SERVICE_INSTALL` | 라이선스 작업 중에 알 수 없는 오류가 발생했습니다. |
| `536871031` | `TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL` | 라이선스 작업 중에 알 수 없는 오류가 발생했습니다. |

## 라이선스 서버 액세스 문제 해결

Tableau 제품 키 활성화, 갱신 또는 비활성화를 수행하려면 먼저 `licensing.tableau.com` 또는 `atr.licensing.tableau.com`에 액세스하기 위한 특별한 구성(예: 정적 IP 허용 목록)이 필요한 모든 환경을 업데이트해야 합니다.

이 사항이 문제가 되는지 확인하려면

1. 웹 브라우저에서 다음 주소로 이동합니다.
    
    - `https://licensing.tableau.com/_status/healthz`
    - `https://atr.licensing.tableau.com/_status/healthz`
    
    페이지에 '확인' 메시지가 표시되어야 합니다.
2. 성공 페이지가 표시되지 않으면 로컬 환경을 업데이트해야 라이선스 서비스에 액세스할 수 있습니다. 자세한 내용은 [Tableau 커뮤니티](https://community.tableau.com/s/question/0D54T00000C6VDSSA3/important-tableau-licensing-server-is-moving)를 참조하십시오.

Tableau Desktop 및 Tableau Prep Builder의 인터넷 주소 요구 사항에 대한 자세한 내용은 [필요한 주소, 프록시 및 포트](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_proxy.htm)를 참조하십시오.

## 라이선스 보고 문제 해결(Tableau Desktop만 해당)

Tableau Server 및 Tableau Desktop 인스턴스가 올바르게 구성된 경우 2개의 관리 뷰, 즉 [Desktop 라이선스 사용량](https://help.tableau.com/current/server/ko-kr/adminview_desktop_license_usage.htm) 및 [Desktop 라이선스 만료](https://help.tableau.com/current/server/ko-kr/adminview_desktop_license_expiration.htm)에서 Tableau Desktop 라이선스 사용량 정보를 볼 수 있습니다. 이러한 뷰가 표시되지 않거나 뷰에 데이터가 없는 경우 라이선스 보고에 문제가 있을 수 있습니다. 아래 섹션에 문제 해결에 도움이 되는 정보가 나옵니다.

Tableau Desktop 보고 기능을 구성하는 방법에 대한 자세한 내용은 [Tableau Desktop 라이선스 사용량 관리](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm)을 참조하십시오.

### 관리 뷰를 사용할 수 없음

Desktop 라이선스 보고 관리 뷰는 Tableau Server 관리자만 사용할 수 있습니다. 서버 상태 페이지(사이트 메뉴에서 모든 사이트 관리 선택)에 Desktop 라이선스 사용량 및 Desktop 라이선스 만료 뷰에 대한 링크가 표시되지 않는 경우 다음을 확인합니다.

- Tableau Server 관리자로 로그인되어 있습니다.
- Tableau Server에 라이선스 보고 기능이 설정되어 있습니다. (이 기능은 기본적으로 해제되어 있습니다.) 자세한 내용은 이 가이드의 [Tableau Desktop 라이선스 사용량 관리](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_reporting_admin.htm) 문서에서 Tableau Server에 대한 라이선스 보고 설정의 절차를 참조하십시오.

### 관리 뷰에 예상한 콘텐츠가 포함되지 않음

예상한 데이터가 표시되지 않는 경우 이유는 다음 중 하나일 수 있습니다.

#### Tableau Desktop이 구성된 지 8시간이 지나지 않음

기본적으로 Tableau Desktop은 8시간 간격으로 라이선스 데이터를 보고합니다. Tableau Desktop 인스턴스에 보고를 구성한 후 8시간이 지나지 않은 경우 사용량 데이터가 관리 뷰에 표시되지 않을 수 있습니다. 사용자가 적절히 구성된 Tableau Desktop 인스턴스를 시작한 시점부터 Tableau Desktop은 실행되면서 시간을 계산하여 8시간마다 보고합니다.

8시간 간격에 도달했을 때 Tableau Desktop이 실행되고 있지 않으면 다음번에 Tableau Desktop을 시작할 때 보고가 전송됩니다. Tableau Desktop 인스턴스를 구성하고 최소 8시간을 기다린 후에 Desktop 라이선스 보고 뷰에서 라이선스를 확인하십시오.

올바르게 구성된 Tableau Desktop 인스턴스의 경우 다음 이벤트 시 즉시 Tableau Server로 강제 보고됩니다.

- Tableau Desktop 활성화
- Tableau Desktop 비활성화
- Tableau Desktop의 라이선스에 대한 유지 관리 갱신

#### 라이선스 보고를 구성한 후 Tableau Desktop을 다시 시작하지 않음

보고할 서버 주소를 사용하여 라이선스 보고를 구성할 때 Tableau Desktop이 실행되고 있었다면 Tableau Desktop을 다시 시작해야 합니다.

#### 라이선스 보고를 구성한 후 Tableau Desktop을 열지 않음

보고를 구성한 이후로 Tableau Desktop을 열지 않았다면 관리 뷰에 사용량 데이터가 표시되지 않을 수 있습니다. 라이선스 정보는 Tableau Desktop이 실행되고 있는 경우에만 보고됩니다.

#### Tableau Desktop의 라이선스 보고가 잘못 구성됨

Tableau Desktop의 인스턴스가 보고할 Tableau Server의 주소로 올바르게 구성되었는지 확인합니다.

Tableau Desktop 컴퓨터의 로그 파일에서 인스턴스가 올바르게 구성되었는지 여부를 확인할 수 있습니다. 로그 파일 `%Documents%\My Tableau Repository\Logs\log.txt`를 찾습니다. "`licUsageReport`"를 검색하여 라이선스 보고와 관련된 항목을 확인합니다.

#### 라이선스 보고에 대한 오류 메시지

다음 표에 라이선스 보고와 관련된 문제를 식별하는 데 도움이 되는 로그 메시지가 나열되어 있습니다.

<table class="simple-table"><thead><tr><th>로그 메시지</th><th>세부 정보 및 가능한 원인</th></tr></thead><tbody><tr><td><code>licUsageReport: Response code from server: &lt;server&gt; is: 200</code></td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>이 서버에 성공적으로 보고했습니다.</td></tr><tr><td><code>licUsageReport: Response code from server: &lt;server&gt; is: 0</code><p><code>Internet communication error: Couldn't connect to server (server_name).</code></p></td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>이 잘못된 프로토콜로 구성되었습니다. 예를 들어 서버는 HTTPS로 구성되고 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>은 HTTP를 사용하여 보고하도록 구성되었습니다.<p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>이 보고하는 서버가 존재하지 않습니다.</p><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>이 보고하는 Tableau Server 인스턴스가 실행되고 있지 않습니다.</p></td></tr><tr><td><code>licUsageReport: License reporting server config does not exist</code></td><td>레지스트리 키가 설정되지 않았거나 레지스트리(Windows) 또는 <code>.plist</code> 파일(Mac)에서 잘못된 위치에 있습니다.<p>Mac 컴퓨터에서 이 메시지는 <code>.plist</code> 파일이 잘못된 위치에 만들어졌을 때 기록될 수 있습니다. 예를 들어 .plist 파일이 <code>\Library\Preferences</code>가 아닌 <code>~\Library\Preferences</code>에 만들어졌거나 복사되었습니다.</p><p>Mac 컴퓨터에서는 <code>.plist</code> 파일이 만들어졌지만 새롭거나 변경된 서버 이름으로 업데이트되었고 Mac 컴퓨터를 다시 시작하지 않은 경우 이 메시지가 기록될 수 있습니다.</p></td></tr></tbody></table>

### 기본 보고 간격 변경

Desktop 라이선스 보고를 구성하면 Tableau Desktop이 기본적으로 8시간마다 구성된 서버에 보고합니다. Tableau Desktop 컴퓨터에서 레지스트리 또는 .plist 파일을 수정하여 이 간격을 변경할 수 있습니다. 이 작업은 문제 해결 시 특히 유용합니다.

#### Windows

Windows 컴퓨터에서 Tableau Desktop이 서버에 보고하는 빈도를 변경하려면 레지스트리를 편집하여 `ReportingServer` 키에 문자열 값을 추가합니다.

- 경로: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\ReportingServer`
- 이름: 이름이 `scheduleReportInterval`인 문자열 값을 추가합니다.
- 데이터: Tableau Desktop이 서버로 전송하는 보고서 사이의 시간(초)입니다. 기본적으로 이 값은 8시간이며 값을 입력하지 않을 경우 기본값이 사용됩니다. 문제 해결에 필요한 경우 이 값을 늘리십시오. 그러나 간격이 짧아지면 네트워크 트래픽도 증가합니다.
    
    예를 들어 다음 이미지는 Tableau Desktop이 구성된 Tableau Server에 한 시간(3600초)마다 보고하도록 구성된 레지스트리를 보여 줍니다.
    
    ![레지스트리 편집기에서 하이라이트된 Schedule Report Interval 키입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/license_reporting_server01.png)

#### Mac

Tableau Desktop이 Mac용 서버로 보고하는 빈도를 변경하려면 `/Library/Preferences`의 `com.tableau.ReportingServer.plist` 파일을 편집하고 `scheduleReportInterval` 키를 추가합니다. Tableau Desktop에서 구성된 Tableau Server로 전송하는 보고서 사이의 시간(초)으로 이 값을 설정합니다. 다음 예제에서는 `https://mytableau02:8010` 및 `http://mytableau`의 두 서버로 한 시간(3600초)마다 정보를 보내도록 구성된 `.plist` 파일의 내용을 보여 줍니다.

<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
  <plist version="1.0">
    <dict>
      <key>Server</key>
      <string>https://mytableau02:8010,http://mytableau</string> 
      <key>scheduleReportInterval</key>
      <string>3600</string>
    </dict>
</plist>
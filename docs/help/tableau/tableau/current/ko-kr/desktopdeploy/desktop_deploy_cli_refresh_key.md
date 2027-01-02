---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e6cb33826d202b21be18d5d7e366dc9aab27ca10dbd390451bac4efa2b868a3
title: 제품 키 새로 고침 또는 비활성화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_cli_refresh_key.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_cli_refresh_key.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b0bd920ecde2819b956f8a93b0ac899a326f1e586661ad33dd713850f55be33
description: Refresh or deactivate Tableau Desktop and Prep Builder product keys from the command line.
products:
  - Tableau Prep
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 제품 키 새로 고침 또는 비활성화

새 구독을 구매한 경우 제품 키를 새로 고쳐야 합니다. Tableau 제품을 다른 컴퓨터로 이동하거나 컴퓨터에서 제거하려면 제품 키를 비활성화해야 합니다.

Tableau Prep에서 지원되는 모든 명령줄 옵션 목록은 [Tableau Prep 명령줄 참조서](https://help.tableau.com/current/prep/ko-kr/prep_command_line_reference.htm)를 참조하십시오.

**참고:** 로그인 기반 라이선스 관리 또는 ATR(Authorization to Run) 서비스를 사용하여 Tableau Desktop 라이선스를 관리하는 경우 이러한 명령을 사용하여 Tableau를 갱신하거나 비활성화할 필요가 없습니다. 로그인 기반 라이선스 관리에 대한 자세한 내용은 [license\_lblm.htm](https://help.tableau.com/current/server/ko-kr/license_lblm.htm "로그인 기반 라이선스 관리")을 참조하십시오. ATR 서비스에 대한 자세한 내용은 [가상 데스크톱 지원 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_license_deactivate.htm)을 참조하십시오.

## 제품 키 새로 고침

레거시 제품 키를 보유한 상태에서 새 구독을 구매한 경우 제품 키를 새로 고쳐야 합니다. 제품 키를 새로 고치면 제품 키가 새 날짜로 업데이트되고 새 만료 날짜가 반영됩니다.

만료 날짜가 되기 전에 구독(한시적) 제품 키를 새로 고치면 제품 키는 변경되지 않지만 만료 날짜는 변경됩니다. 제품 키는 만료 날짜 당일이나 그 직후에 변경됩니다. 구독(한시적) 제품 키를 새로 고치지 않고 만료되는 경우 Tableau 작동이 중지되며 Tableau 고객 포털에서 새 제품 키를 활성화해야 합니다.

반면, 제품 키가 영구적(레거시)이고 유지 관리가 만료된 경우 Tableau는 계속 작동하지만 유지 관리를 갱신할 때까지는 업그레이드에 액세스할 수 없게 됩니다. 유지 관리를 갱신한 후 기존 제품 키를 새로 고쳐 해당 유지 관리 만료 날짜를 업데이트합니다. 제품 키는 변경되지 않습니다.

**참고:** Tableau Desktop 제품이 오프라인인 경우 제품 키를 새로 고칠 수 없습니다. 오프라인 모드에서 Tableau Desktop 제품을 활성화하는 경우 Tableau 고객 포털에서 새 키를 구해 활성화해야 합니다.

명령줄을 사용하여 Tableau 제품 키를 새로 고치려면 `-refresh` 옵션을 사용하십시오.

자동화된 스크립트를 사용하여 Tableau Server 제품 키를 새로 고치려면 Tableau Server 도움말에서 [라이선스 작업 자동화](https://help.tableau.com/current/server/ko-kr/license_automating.htm)를 참조하십시오.

### Windows

`tableau.exe`를 `-refresh` 옵션과 제품 키를 사용하여 실행합니다. 예:

`start/wait " "C:\Program Files\Tableau\Tableau <version>\bin\tableau.exe" -refresh`

### Mac

`/Applications` 경로에 있는 Tableau 개체에서 `-refresh` 옵션을 실행합니다.

`./Applications/Tableau.app/Contents/MacOS/Tableau -refresh`

## 무중단 라이선싱을 사용하여 자동으로 제품 키 갱신

Tableau 버전 2021.1부터 인터넷에 연결된 Tableau Desktop 및 Tableau Prep Builder 사용자는 더 이상 수동으로 제품 키를 갱신하지 않아도 될 수 있습니다. 사용자가 Tableau Desktop또는 Tableau Prep Builder에 로그인한 경우 구독 만료 14일 전부터 조치를 취하지 않아도 한시적 라이선스가 자동으로 갱신됩니다. 영구 제품 키는 자동으로 갱신되지 않으므로 제품 키 관리 메뉴 옵션을 사용하여 수동으로 갱신해야 합니다.

Tableau Desktop 및 Tableau Prep Builder에서는 활성 제품 키의 자동 갱신을 시도합니다. 자동 갱신이 실패할 경우 라이선스 만료 14일 전에 사용자에게 경고를 표시합니다. Tableau는 제품 키의 갱신을 3회(라이선스 만료 14일 전, 2일 전, 1일 전) 시도하여 구독 갱신의 결과로 연장된 라이선스 종료 날짜를 반영합니다. Tableau Desktop 사용자가 해당 시간 동안 Tableau Desktop에 로그인하지 않으면 제품 키가 갱신되지 않습니다. 매일 Tableau Desktop에 로그인하지 않는 사용자의 경우 제품 키 관리 메뉴 옵션을 사용하여 제품 키를 갱신해야 합니다.

## 제품 키 비활성화

> [!TIP]
> 
> **참고**: 자동화된 스크립트를 사용하여 Tableau Server 제품 키를 비활성화하려면 Tableau Server 도움말에서 [라이선스 작업 자동화](https://help.tableau.com/current/server/ko-kr/license_automating.htm)를 참조하십시오.

Tableau Desktop 또는 Tableau Prep Builder를 다른 컴퓨터로 이동하거나 컴퓨터에 제거해야 한다면 제품 키를 비활성화해야 합니다.

Tableau Desktop 또는 Tableau Prep Builder 제품 키를 개별 컴퓨터에서 수동으로 제거할 필요 없이 검색하여 비활성화하려면 명령줄에서 Tableau를 시작하고 `-return` 옵션을 사용합니다. 이 옵션의 매개 변수는 제품 키 하나입니다.

ATR(Authorization to Run) 서비스를 사용하여 Tableau Desktop 라이선스를 관리하는 경우 이러한 명령을 사용하여 Tableau를 새로 고치거나 비활성화할 필요가 없습니다. ATR 서비스에 대해 자세히 알아보려면 [가상 데스크톱 지원 구성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_license_deactivate.htm)을 참조하십시오.

제거 중에 제품 키를 비활성화할 수도 있습니다(Windows 데스크톱만 해당). 자세한 내용은 [제거 중 제품 키 비활성화(Windows 데스크톱만 해당)](#deactivate_uninstall)를 참조하십시오.

### Windows

다음 예제와 같이 tableau.exe를 `-return` 옵션과 제품 키를 사용하여 실행합니다.

`start/wait " "C:\Program Files\Tableau\Tableau <version>\bin\tableau.exe" -return <product_key>`

또는

`start/wait " "C:\Program Files\Tableau\Tableau Prep Builder <version>\Tableau Prep Builder.exe" -return <product_key>`

### Mac

`/Applications` 경로에 있는 Tableau 개체에서 `-return` 옵션을 실행합니다.

`./Applications/Tableau.app/Contents/MacOS/Tableau -return <product_key>`

또는

`"./Applications/Tableau Prep Builder <version>.app/Contents/MacOS/Tableau Prep Builder" -return <product_key>`

### 제거 중 제품 키 비활성화(Windows 데스크톱만 해당)

Windows에서 `RECLAIMLICENSE=1` 설치 프로그램 옵션을 사용하여 Tableau Desktop을 제거하는 경우 명령줄에서 영구(또는 버전 2018.3 이상에서 구독) 제품 키를 비활성화할 수 있습니다.

예:

`tableauDesktop-64bit-2025-3-1.exe /uninstall /quiet /norestart ACCEPTEULA=1 RECLAIMLICENSE=1`

라이선스를 회수하면 Tableau Desktop이 라이선스가 없는 상태가 되며 관련 제품 키가 다시 사용할 수 있도록 활성화 상태로 돌아갑니다. 제거가 시작될 때 Tableau.exe가 `-return` 명령을 실행하여 모든 활성 영구 또는 한시적 제품 키를 비활성화합니다.
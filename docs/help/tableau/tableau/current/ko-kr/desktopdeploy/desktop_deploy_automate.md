---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e52cf04de38a225d90b96ffd9913b0d08d9e9477266a07a86497de744b9f8f5
title: 명령줄에서 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_automate.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 963bc1e22c81926e7027c969e26bc5c7253c16450fc58420985c436412497005
description: Install Tableau Desktop and Prep Builder from the command line, including activation.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 명령줄에서 설치

이 문서에서는 명령줄을 사용하여 Tableau Desktop, Tableau Prep Builder 및 Tableau Desktop Public Edition을 설치하고 활성화 및 등록 같은 기타 설치 동작을 수행하고 제품을 제거하는 방법에 대해 설명합니다.

설치 프로그램 및 제품 키를 찾는 방법에 대한 자세한 내용은 [설치 프로그램의 위치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download.htm) 및 [제품 키 찾기](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_product_key.htm)를 참조하십시오.

**참고**: 업그레이드 중인 경우 [Tableau Desktop 및 Tableau Prep Builder 업그레이드](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_upgrade.htm)에서 업그레이드 준비에 대한 정보를 확인하십시오.

Tableau에서는 사용량 보고 또는 자동 제품 업데이트(Tableau Desktop만 해당) 같은 특정 기능을 기본적으로 사용할 수 있습니다.이러한 기능을 해제하는 방법 등에 대한 자세한 내용은 [설치 후 설치 설정 변경](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm)을 참조하십시오.

## 시작하기 전에

- **서버 호환성**: Tableau 제품이 항상 동시에 릴리스되는 것은 아닙니다.새 버전의 Tableau Desktop을 설치할 때는 Tableau Server와 호환되는지 확인해야 합니다.[호환성 문제 찾기 및 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_compatibility.htm)을 참조하십시오.
- **Desktop과 Prep을 동일한 컴퓨터에 설치**: Tableau Prep Builder는 Tableau Desktop에서 작동하도록 설계되었습니다.Tableau Desktop과 동일한 컴퓨터에 Tableau Prep Builder를 설치하는 것이 좋습니다.
- **Tableau Server를 실행하는 동일한 컴퓨터에 Tableau Prep Builder를 설치하지 말 것**: Tableau SRM(서버 리소스 관리자)은 Tableau Server 프로토콜 서버 프로세스와 Tableau Prep Builder 프로토콜 서버 프로세스를 구분하지 못합니다.컴퓨터 리소스가 고갈되면 SRM이 복구 메커니즘이 없는 Tableau Prep Builder에 속한 프로토콜 서버 프로세스를 종료할 수 있습니다.
- **Windows 설치 프로그램 요구 사항**: Tableau Desktop 또는 Tableau Prep Builder 설치에 Windows 설치 프로그램(`.msi` 파일)이 필요한 배포 도구를 사용하는 경우 [Windows (MSI) 설치 프로그램 추출 및 실행](#msi)의 지침에 따라 Tableau 설치 프로그램 `.exe` 파일에서 `.msi` 파일을 추출할 수 있습니다.

아래에서 설치하려는 제품에 대한 탭을 클릭하여 설치 단계를 확인하십시오.

### Windows

1. 컴퓨터의 명령줄에서 관리자로 설치 프로그램 `.exe` 파일을 실행합니다.  
    .msi 파일을 추출해야 한다면 이 문서의 [Windows (MSI) 설치 프로그램 추출 및 실행](#msi) 섹션에 있는 지침을 따르십시오.
    
    명령줄에서 Tableau 설치 프로그램을 실행하는 구문은 다음과 같습니다.
    
    `tableau__<product_installer_name>_.exe /option1 /option2 PROPERTY1 PROPERTY2`
    
    - `tableau__<product_installer_name>_.exe`: 설치하려는 제품 및 버전에 대한 Tableau 설치 프로그램입니다.
    - **옵션**: 설치 프로세스의 실행 방법을 지정할 때 사용하는 옵션입니다.예를 들어 설치 중에 출력을 표시해야 하는지 여부 또는 로그 파일을 만들어야 하는지 여부를 지정합니다.사용 가능한 옵션 목록은 [설치 프로그램 옵션](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_cli_ref.htm#Installer_options)을 참조하십시오.
    - **속성**: 프로세스 중에 설치 프로그램이 수행해야 하는 구성 설정을 지정하는 설정입니다.사용 가능한 속성 목록은 [설치 프로그램 속성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_cli_ref.htm#installer_properties)을 참조하십시오.
2. `.exe` 파일이 위치한 디렉터리에서 명령을 실행하거나 컴퓨터에서 `.exe` 파일 위치에 대한 전체 경로를 지정합니다.네트워크의 공유 디렉터리에서 설치 프로그램을 실행하지 마십시오.대신 설치하려는 컴퓨터의 디렉터리에 `.exe` 파일을 다운로드합니다.
    
    **예**
    
    다음 예에서는 몇 가지 옵션과 몇 가지 속성 설정이 포함된 설치 프로그램 명령을 보여 줍니다.
    
    `tableauDesktop-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 AUTOUPDATESERVER="assets.intranet.lan" REPORTINGSERVER="http://mytableau"`
    
    이 예제의 명령은 다음을 수행합니다.
    
    - Tableau Desktop 2021.4.4의 64비트 버전을 설치합니다.
    - 설치 프로그램을 자동 모드에서 실행합니다. 즉, 설치 프로세스에서 메시지, UI 또는 라이선스 대화 상자를 표시하지 않습니다.
    - 다시 시작하지 않고 설치를 마치도록 설정합니다.
    - EULA(최종 사용자 사용권 계약)에 동의합니다.
    - 기본 제품 업데이트 서버 이외의 서버를 구성합니다.
    - 제품이 내부 Tableau Server로 라이선스 보고를 보내도록 구성합니다.

### Mac

> [!IMPORTANT]
> 
> **중요**: FlexNet 및 장치 드라이버가 올바른 위치에 설치되도록 Tableau를 루트 드라이브에만 설치하십시오.

1. Tableau Desktop DMG 파일 복사본을 네트워크 공유에 업로드한 후 사용자에게 해당 위치에서 자신의 Mac 컴퓨터로 복사본을 다운로드하도록 지시합니다.그런 다음 메시지에 따라 설치를 완료할 수 있습니다.
    
    DMG 파일을 마운트하고 Tableau를 사용자의 컴퓨터에 복사하는 `.sh` 스크립트를 작성할 수도 있습니다.다음 예에서는 다양한 버전의 Tableau Desktop에서 이 작업을 수행하는 스크립트를 보여 줍니다.
    
    **예: Tableau Desktop 버전 10.2 이상 버전**
    
    #!/usr/bin/env bash
    # mount the DMG and copy Tableau.app to a folder
    output=\`yes | hdiutil attach "_<DMG\_name>_.dmg"\`
    sleep 10
    volName=\`echo "$output" | tail -n 1 |sed 's;^.\*\\(/Volumes.\*$\\);\\1;'\`
    open "/Volumes/Tableau/Tableau Desktop.pkg"
    # dismount the Tableau DMG volume
    hdiutil detach " "${volName}" " -force
2. (선택 사항) 설치 프로그램 응용 프로그램을 실행하여 자동 설치를 수행합니다.터미널 프롬프트에서 다음 명령을 입력합니다.
    
    `sudo installer -pkg <path and name of .pkg file> -target /`
    
    관리자 암호를 묻는 메시지가 표시된 다음 거의 자동으로 설치를 수행합니다.다음과 같은 세 줄을 볼 수 있습니다. .
    
    - `installer: Package name is Tableau Desktop`
    - `installer: Upgrading at base path /`
    - `installer: The upgrade was successful.`

#### 자동으로 설치할 드라이버 선택

기본적으로 Tableau Desktop과 함께 여러 데이터 원본 드라이버가 자동으로 설치됩니다.전체 목록에 대해서는 [설치 전 수행할 작업](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_intro.htm)을 참조하십시오.

**참고**: Mac에 PostgreSQL 드라이버만 자동으로 설치됩니다.

드라이버 중 하나 또는 전부를 자동으로 설치하지 않으려면 먼저 Desktop.pkg에서 `‑showChoiceChangesXML`로 Mac 설치 응용 프로그램을 실행하여 가능한 모든 사용자 지정을 포함하는 plist 파일을 생성합니다.구문은 다음과 같습니다.

`installer -showChoiceChangesXML -pkg <path and name of .pkg file> –target / > <name of plist>`

**예**:

`installer -showChoiceChangesXML -pkg Install\ Tableau\ Desktop.pkg –target / > InstallTableauDesktopChoices.xml`

Oracle 드라이버의 경우 결과 plist 파일의 섹션은 다음과 같습니다.

<dict>
	<key>attributeSetting</key>
	<integer>1</integer>
	<key>choiceAttribute</key>
	<string>selected</string>
	<key>choiceIdentifier</key>
	<string>com.tableau.oracle</string>
</dict>

드라이버를 설치하지 않으려면 다음을 수행합니다.

1. .plist 파일에서 자동으로 설치하지 않으려는 드라이버에 대한 `<integer>` 값을 1에서 0으로 변경합니다.
2. 파일을 저장한 후 다음 명령을 사용하여 명령줄에 추가하여 설치 프로그램에 파일을 전달합니다.
    
    `-applyChoiceChangesXML <pathToXMLFile>`

필요한 변경을 한 plist 파일을 만든 후 전체 명령줄은 다음과 유사하게 나타납니다.

`sudo installer -pkg Install\ Tableau\ Desktop.pkg -applyChoiceChangesXML InstallTableauDesktopChoices.xml -pkg -target /`

Mac 설치 응용 프로그램에 대한 설명서는 [Apple Developer](https://developer.apple.com/documentation/) 설명서를 참조하십시오.

#### 바탕 화면 바로 가기 사용 안 함

Tableau 설치 프로그램이 Tableau Desktop에 대한 바탕 화면 바로 가기를 만들지 않게 하려면 이전 섹션과 마찬가지로 XML 파일을 생성하고 다음 섹션에서 정수 값을 0에서 1로 변경합니다.

<dict>
	<key>attributeSetting</key>
	<integer>0</integer>
	<key>choiceAttribute</key>
	<string>selected</string>
	<key>choiceIdentifier</key>
	<string>com.tableau.desktopShortcut</string>
</dict>

Tableau Prep에서 지원되는 모든 명령줄 옵션 목록은 [Tableau Prep 명령줄 참조서](https://help.tableau.com/current/prep/ko-kr/prep_command_line_reference.htm)를 참조하십시오.

**참고:** 이 설치 옵션은 Windows에서만 사용할 수 있습니다.

1. 컴퓨터의 명령줄에서 관리자로 설치 프로그램 `.exe` 파일을 실행합니다.
    
    명령줄에서 Tableau 설치 프로그램을 실행하는 구문은 다음과 같습니다.
    
    `tableau__<product_installer_name>_.exe /option1 /option2 PROPERTY1 PROPERTY2`
    
    - `tableau__<product_installer_name>_.exe`: 설치하려는 제품 및 버전에 대한 Tableau 설치 프로그램입니다.
    
    - **옵션**: 설치 프로세스의 실행 방법을 지정할 때 사용하는 옵션입니다.예를 들어 설치 중에 출력을 표시해야 하는지 여부 또는 로그 파일을 만들어야 하는지 여부를 지정합니다.사용 가능한 옵션 목록은 [설치 프로그램 옵션](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_cli_ref.htm#Installer_options)을 참조하십시오.
    - **속성**: 프로세스 중에 설치 프로그램이 수행해야 하는 구성 설정을 지정하는 설정입니다.사용 가능한 속성 목록은 [설치 프로그램 속성](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_cli_ref.htm#installer_properties)을 참조하십시오.
2. `.exe` 파일이 위치한 디렉터리에서 명령을 실행하거나 컴퓨터에서 `.exe` 파일 위치에 대한 전체 경로를 지정합니다.네트워크의 공유 디렉터리에서 설치 프로그램을 실행하지 마십시오.대신 설치하려는 컴퓨터의 디렉터리에 `.exe` 파일을 다운로드합니다.
    
    **예**
    
    다음 예에서는 몇 가지 옵션과 몇 가지 속성 설정이 포함된 설치 프로그램 명령을 보여 줍니다.
    
    `tableauPrepBuilder-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 CRASHDUMP="0" SENDTELEMETRY="0"`
    
    이 예제의 명령은 다음을 수행합니다.
    
    - Tableau Prep Builder 2021.4.4를 설치합니다.
    - 설치 프로그램을 자동 모드에서 실행합니다. 즉, 설치 프로세스에서 메시지, UI 또는 라이선스 대화 상자를 표시하지 않습니다.
    - 다시 시작하지 않고 설치를 마치도록 설정합니다.
    - EULA(최종 사용자 사용권 계약)에 동의합니다.
    - 오류 보고를 해제로 설정합니다.
    - 사용량 보고를 해제로 설정합니다.

## Windows (MSI) 설치 프로그램 추출 및 실행

Tableau Desktop 또는 Tableau Prep Builder 설치에 Windows 설치 프로그램(`.msi` 파일)이 필요한 배포 도구를 사용하는 경우 Tableau 설치 프로그램 `.exe` 파일에서 `.msi` 파일을 추출할 수 있습니다.`.msi`파일을 추출하는 경우 설치 프로그램의 `.msi` 파일과 함께 Tableau Desktop 설치 프로세스에 포함된 각 데이터베이스 드라이버의 `.msi` 파일을 확인할 수 있습니다.

`.msi`파일을 추출하려면 WiX Toolset 같은 타사 도구를 사용할 수 있습니다.

**고지 사항:** 이 솔루션에는 타사 제품에 대한 정보가 포함되어 있습니다.Tableau는 이러한 타사 콘텐츠를 정확하게 참조하기 위해 최선을 다하지만 WiX Toolset 옵션이 사전 통지 없이 변경될 수 있습니다.최신 정보가 필요한 경우 WiX 설명서를 참조하십시오.WiX 유틸리티와 관련된 도움이 필요한 경우 WiX 사용자 메일 목록으로 문의하십시오.

1. Tableau 설치 프로그램을 다운로드한 컴퓨터에서 WiX 웹 사이트([http://wixtoolset.org/](http://wixtoolset.org/))로 이동하여 WiX Toolset의 최신 버전을 다운로드하고 설치합니다.
2. 관리자로 명령 창을 열고 WiX Toolset을 설치한 폴더의 루트로 이동합니다.
3. 다음 명령을 실행합니다.
    
    `Dark.exe _<path_to_the_Tableau_exe_installer>_ -x _<output_folder>_`
    
    예를 들어 다음 명령을 실행합니다.
    
    `Dark.exe C:\tableau-setup-std-tableau-2021-1.21.0125.1838-x64.exe -x c:\output`

출력 폴더에 `.msi` 파일이 들어 있는 `AttachedContainer` 폴더가 있습니다.

## Tableau Desktop 및 Tableau Prep Builder 활성화

Tableau Desktop 또는 Tableau Prep Builder를 설치한 후 Tableau Cloud 또는 Tableau Server에 로그인하고 로그인 기반 라이선스 관리를 사용하여 활성화할 수 있습니다.그 외에 제품을 활성화하려면 Tableau에 활성화 요청을 보내고 제품 키를 제공해야 합니다.설치하는 동안(Windows) 또는 설치한 후에(Windows 및 Mac) 명령줄에서 제품 키를 입력할 수 있습니다.

**참고:** Tableau Desktop Free Edition은 활성화할 필요는 없지만 Tableau.com에 로그인하여 등록해야 합니다.계정이 없는 경우 계정을 하나 만들 수 있습니다.

설치하는 동안 이 프로세스를 자동화하려면 설치 프로그램 옵션 ACTIVATE\_KEY "<키>"를 포함하는 명령줄 한 줄을 추가하고 제품 키를 따옴표로 묶어 입력합니다.설치 프로그램이 설치 프로세스의 일부로 제품 키를 적용합니다.

설치한 후에 이 프로세스를 자동화하려면 설치한 후에 -activate <키> 옵션을 사용하여 Tableau.exe 또는 Tableau Prep Builder.exe를 실행합니다(예: `tableau.exe -activate <my_product_key>`).

> [!TIP]
> 
> **참고**: 자동화된 스크립트를 사용하여 Tableau Server를 활성화하려면 Tableau Server 도움말에서 [라이선스 작업 자동화](https://help.tableau.com/current/server/ko-kr/license_automating.htm)를 참조하십시오.

### Windows

`tableau.exe` 또는 `Tableau Prep Builder.exe`를 `-activate` 옵션과 제품 키를 사용하여 실행합니다.

예:

**Tableau Desktop**: `"C:\Program Files\Tableau\Tableau <version>\bin\tableau.exe" -activate <product_key>`

**Tableau Prep Builder**: `"C:\Program Files\Tableau\Tableau Prep Builder <version>\Tableau Prep Builder.exe" -activate <product_key>`

### Mac

Tableau 또는 Tableau Prep Builder 실행 파일과 `-activate` 옵션을 제품 키와 함께 `/Applications` 경로에서 실행합니다.

예:

**Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS/Tableau" –activate _<product_key>_`

**Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –activate <product_key>`

라이선스가 실패했는지 확인하기 위해 가져와 평가할 수 있는 종료 코드에 대한 자세한 내용은 이 가이드의 설치 문제 해결 문서에서 [활성화 종료 코드를 사용하여 활성화 오류 문제 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_troubleshoot_licensing.htm#Troubleshoot_activation)을 참조하십시오.

## Tableau Desktop 및 Tableau Prep Builder 등록

개별 Tableau 복사본을 등록하는 작업을 자동화하여 조직 전체에서 일관된 등록을 보장할 수 있습니다.Windows에서 이 프로세스를 자동화하려면 설치 프로그램 옵션 REGISTER="1"을 포함하는 명령줄 한 줄을 추가합니다.설치 프로그램이 -register를 실행하여 제품을 등록합니다.

명령줄에서 Tableau를 등록하려면 Tableau Desktop 및 Tableau Prep Builder를 실행할 각 컴퓨터에서 레지스트리(Windows) 또는 .plist(Mac) 값을 미리 입력해야 합니다.Windows의 경우 설치 중에 이 프로세스를 트리거할 수 있습니다.Windows 및 Mac의 경우 설치 프로세스를 수행한 다음 등록 명령줄 옵션을 사용할 수 있습니다.그러면 Tableau가 시작될 때 등록 정보를 읽어 해당 사용자에 대해 Tableau를 등록합니다.

등록 정보는 Tableau가 설치되어 있는 컴퓨터에 저장됩니다.

- **Windows**: 정보가 레지스트리에 있습니다.
- **Mac**: 정보가 속성 목록(`.plist`) 파일에 있습니다.

등록 정보에는 많은 사용자에서 동일할 수 있는 위치 필드(예: `city`, `country` 및 `zip`)와 일반적으로 사용자마다 고유한 필드(email, `first_name`, `last_name`, `title`)가 포함됩니다.

> [!IMPORTANT]
> 
> Tableau Desktop의 경우 명령줄 옵션을 사용하여 제품을 등록하려면 `"opt_in"` 및 `"privac_consent"` 필드를 포함해야 합니다.

등록 정보는 다음 위치 중 하나에 저장됩니다.

- **Windows**.레지스트리: `HKEY_CURRENT_USER\Software\Tableau\Registration\Data`
- **Mac**.`.plist` 파일 위치: `/Users/<user_name>/Library/Preferences/_<.plist_file_name>_`

여러 컴퓨터에서 레지스트리 또는 속성 목록 값을 미리 입력하는 가장 쉬운 방법은 한 컴퓨터에서 Tableau를 수동으로 설치 및 등록하고 해당 프로세스를 통해 입력된 레지스트리 항목 또는 속성 목록 파일을 다른 컴퓨터의 레지스트리를 업데이트할 때 템플릿으로 사용하는 것입니다.

### Windows

**Tableau 등록 및 템플릿 만들기**

1. 컴퓨터의 관리자로, 레지스트리 파일을 변경하기 전에 백업을 만듭니다.
2. 하나 이상의 Windows 컴퓨터에서 제품을 설치하고 수동으로 등록합니다.다른 컴퓨터에서 Tableau를 설치할 때 이 등록 정보를 템플릿으로 사용할 수 있습니다.
    
    등록 정보는 Windows 레지스트리에서 다음 키 아래에 저장됩니다.
    
    `HKEY_CURRENT_USER\Software\Tableau\Registration\Data`
3. 데이터(키)를 레지스트리 텍스트 파일로 내보냅니다.
4. 다음을 수행하는 스크립트를 만듭니다.
    
    1. 템플릿 레지스트리 텍스트 파일의 복사본을 만들고 사용자에게 고유한 필드를 업데이트합니다.
    2. 업데이트된 레지스트리 텍스트 파일을 사용자의 컴퓨터에 복사합니다.
    3. 해당 컴퓨터에서 레지스트리를 업데이트합니다.
    
    업데이트하는 필드는 등록할 때 전송한 정보에 따라 다릅니다.레지스트리 업데이트 자동화 방법에 대한 자세한 내용은 Microsoft 설명서를 참조하십시오.
    
    다음은 내보낸 레지스트리 파일에 표시되는 레지스트리 값의 예를 보여줍니다.
    
    `[HKEY_CURRENT_USER\Software\Tableau\Registration\Data]   "campaign_id"="   "company"="   "country"="   "db_title"="   "department"="   "elqCustomerGUID"="   "elqFormName"="   "email"="   "first_name"="   "form_environment"="   "form_variant"="   "ga_client_id"="   "job_role"="   "last_name"="   "lead_source"="   "lead_source_detail"="   "phone"="   "product_key"="   "product_name"="   "state"="   "title"="   "zip"="   "registration_date"="   "city"="   "industry"="   "opt_in"="   "privac_consent"="`

**템플릿을 사용하여 다른 컴퓨터에서 Tableau 등록**

1. 다른 컴퓨터에서 Tableau Desktop 또는 Tableau Prep Builder를 설치합니다.
2. `tableau.exe` 또는 `Tableau Prep Builder.exe`를 `-register` 옵션을 사용하여 실행합니다.
    
    예:
    
    **Tableau Desktop**: "`Program Files\Tableau\Tableau <version>\bin\tableau.exe -register`"
    
    **Tableau Prep Builder**: "`Program Files\Tableau\Tableau Prep Builder<version>\Tableau Prep Builder.exe -register`"
    
    등록에 성공한 경우 설치 로그 파일에 다음 항목이 포함됩니다.
    
    `Current registration state: complete / not needed`
    
    등록에 성공하지 못한 경우 Tableau가 닫히고 오류 코드 `error 117`이 표시됩니다.로그 파일에서 잘못되었거나 누락된 필드에 대한 정보가 있는지 확인할 수도 있습니다.로그 파일은 다음 위치에 있습니다.
    
    문서 >내 Tableau 리포지토리 또는 내 Tableau Prep Builder 리포지토리 > 로그\> log.txt
    
    등록이 실패하는 경우 앞서 만든 자동화된 스크립트를 업데이트해야 합니다.문제 해결 팁에 대해서는 [Tableau Desktop 또는 Tableau Prep Builder 설치 문제 해결](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_troubleshoot.htm)을 참조하십시오.

### Mac

**Tableau 등록 및 템플릿 만들기**

Mac에서 Tableau Desktop 또는 Tableau Prep Builder를 등록하려면 Xcode를 사용하거나 `defaults` 명령을 사용하여 속성 목록 파일(`com.tableau.Registration.plist`)을 업데이트하면 됩니다.

OS X 속성 목록 파일 편집 방법에 대한 자세한 내용은 Apple 지원 사이트에서 확인할 수 있습니다.

1. 하나 이상의 Mac 컴퓨터에서 제품을 설치하고 수동으로 등록합니다.그러면 다른 컴퓨터에서 Tableau Desktop 또는 Tableau Prep Builder를 등록할 때 템플릿으로 사용할 수 있는 `.plist` 파일이 만들어집니다.
2. `/Users/_<user_name>_/Library/Preferences`로 이동하고 템플릿으로 사용할 `com.tableau.Registration.plist` 파일의 백업을 만듭니다.
3. 템플릿 `com.tableau.Registration.plist` 파일을 Tableau Desktop을 설치할 Mac의 `/Users/_<user_name<_/Library/Preferences` 폴더로 복사합니다.
4. 다음 명령을 실행합니다.
    
    `cd /Users/_<user_name>_/Library/Preferences`
    
    예:
    
    `cd /Users/agarcia/Library/Preferences`
5. 업데이트할 각 `.plist` 키에 대해 다음 명령을 실행합니다.
    
    `defaults write com.tableau.Registration.plist _<key_value>_`
    
    예:
    
    `defaults write com.tableau.Registration.plist Data.first_name Ashley`
    
    `defaults write com.tableau.Registration.plist Data.last_name Garcia`

**템플릿을 사용하여 다른 컴퓨터에서 Tableau 등록**

- 다른 컴퓨터에서 Tableau Desktop 또는 Tableau Prep Builder를 설치합니다.
    
    설치 중에 제품 키를 묻는 메시지가 나타난 다음 활성화 마법사가 나타납니다.활성화 또는 등록이 완료되기 전에 프로그램을 종료하거나 자동으로 설치하는 경우 터미널 응용 프로그램을 시작하고 다음 명령을 실행합니다.
    
    - Tableau Desktop 또는 Tableau Prep Builder를 활성화하려면 다음 명령을 실행합니다.
        
        **Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS/Tableau" –activate _<product_key>_`
        
        **Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –activate <product_key>`
    - Tableau Desktop 또는 Tableau Prep Builder를 등록하려면 다음 명령을 실행합니다.
        
        **Tableau Desktop**: `"Tableau Desktop <version>.app/Contents/MacOS./Tableau" –register`
        
        **Tableau Prep Builder**: `"Tableau Prep Builder <vesion>.app/Contents/MacOS./Tableau Prep Builder" –register`

## Tableau Desktop 및 Tableau Prep Builder 제거

최신 버전을 설치할 때 이전 버전의 Tableau Desktop 및 Tableau Prep Builder를 제거할 필요는 없지만 이러한 응용 프로그램이 더 이상 필요하지 않은 경우 모든 버전을 컴퓨터에서 제거할 수 있습니다.

### Windows

명령줄에서 자동으로 Tableau Desktop 또는 Tableau Prep Builder를 제거하려면 다음을 수행합니다.

1. 관리자 자격으로 명령 프롬프트를 엽니다.
2. .exe가 설치된 위치에서 다음 명령을 실행합니다.
    
    `TableauDesktop-<product_installer_name>.exe /uninstall /quiet`
    
    또는
    
    `TableauPrepBuilder-<product_installer_name>.exe /uninstall /quiet`
    
    예:
    
    `Downloads\TableauPrepBuilder-2021-1-4.exe /uninstall /quiet`

명령줄에서 여러 버전의 Tableau Desktop을 제거하려면 다음을 수행합니다.

**참고**: 이 옵션은 Tableau Prep Builder에서 사용할 수 없습니다.

1. REMOVEINSTALLEDAPP 옵션을 사용하여 최신 버전의 Tableau Desktop을 설치합니다.
    
    예: `tableauDesktop-64bit-2021-4-4.exe /quiet /norestart ACCEPTEULA=1 REMOVEINSTALLEDAPP=1`
2. 최신 버전을 제외한 모든 이전 버전이 제거되었는지 확인합니다.
3. 최신 버전을 제거합니다.예: `tableauDesktop-64bit-2021-4-4.exe /uninstall /quiet /norestart`
4. [Tableau Desktop 완전히 제거](https://kb.tableau.com/articles/howto/completely-removing-tableau-desktop?lang=ko-kr)의 단계에 따라 사용하지 않는 모든 폴더를 제거합니다.

### Mac

Mac에서 Tableau Desktop을 제거하려면 다음을 수행합니다.

1. 제품 키 비활성화 또는 반환이 필요한 경우 Tableau 개체의 `/Applications` 경로에서`-return` 옵션을 실행합니다.자세한 내용은 [제품 키 이동 또는 비활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_move_or_deactivate.htm)를 참조하십시오.[제품 키 이동 또는 비활성화](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_move_or_deactivate.htm).
2. 응용 프로그램과 바탕 화면 바로 가기(있는 경우)를 휴지통 폴더로 끌어 놓은 다음 휴지통을 비웁니다.
3. 자동으로 설치된 모든 드라이버를 제거합니다.

## 이 섹션의 다른 문서
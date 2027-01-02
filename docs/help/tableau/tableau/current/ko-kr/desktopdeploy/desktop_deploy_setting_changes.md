---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4bff3035f5ec7e3e71ba91a5acb676f8a7a78144d1fc31c8f6e2345002b74e02
title: 설치 후 설치 설정 변경
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_setting_changes.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e67fcf4f579ea57acccb04c4eadefc84f5840ad96eb9bc0213f1a95159c54bb3
description: Change Tableau Desktop installation settings after install, like language and repository location.
products:
  - Tableau Desktop
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 설치 후 설치 설정 변경

Tableau Desktop 및 Tableau Prep Builder를 설치하면 다양한 기능이 기본적으로 설정됩니다. 예를 들어 Tableau Desktop에서는 자동 제품 업데이트나 사용자 통합 문서를 자동으로 저장하는 기능이 설치의 일부로 포함됩니다. 하지만 일부 기능(예: 충돌 덤프 파일과 로그를 업로드하는 기능)은 사용자가 액세스하지 않기를 바랄 수 있습니다. 관리자는 이러한 기능을 해제할 수 있습니다.

또한 Windows의 경우 더 알아보기 패널에 표시할 사용자 지정 콘텐츠를 구성하고 기본 액셀러레이터 통합 문서를 사용자 지정 샘플 통합 문서로 바꾸고 설치 중에 일부 기능을 해제할 수 있습니다. 이러한 기능의 목록을 보려면 '명령줄에서 Tableau Desktop 및 Tableau Prep Builder 설치'에서 [명령줄에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#installer_properties)을 참조하십시오.

Mac의 경우 사용자 지정 더 알아보기 패널 콘텐츠를 구성하거나 기본 액셀러레이터 통합 문서를 사용자 지정 통합 문서로 바꾸거나 설치 후에만 일부 기능을 해제할 수 있습니다. 더 알아보기 패널에 사용할 사용자 지정 콘텐츠를 구성하거나 샘플 통합 문서를 사용자 지정 통합 문서로 바꾸거나 설치 후 설정을 변경하려면(Windows 및 Mac 모두), 레지스트리 또는 `.plist` 파일을 변경한 후 응용 프로그램을 다시 시작하여 변경 내용을 확인할 수 있습니다.

변경 내용을 원격 컴퓨터에 배포하기 위해 레지스트리(Windows) 또는 .plist(Mac) 파일에서 설정을 내보내고 해제하려는 설정을 수정한 다음 수정된 파일을 사용하여 업데이트를 Tableau Desktop이 설치된 각 컴퓨터에 푸시하는 자동화된 스크립트를 만들 수 있습니다.

> [!IMPORTANT]
> 
> **중요**: 레지스트리 파일을 변경하기 전에 항상 백업을 만드십시오. Windows 레지스트리를 잘못 편집하면 컴퓨터가 손상될 수 있습니다.

## 표시 언어 설정(선택 사항)

Tableau Desktop 또는 Tableau Prep Builder를 처음 실행하면 사용자 로캘 설정을 사용하여 컴퓨터 로캘이 인식되고, 지원되는 경우 적절한 언어가 사용됩니다. 지원되지 않는 언어를 사용하는 경우 응용 프로그램이 기본값인 영어로 설정됩니다.

Tableau Prep Builder의 경우 숫자 및 날짜의 표시 형식은 응용 프로그램이 설치되어 있는 컴퓨터의 운영 체제 로캘에 기반합니다. Tableau Desktop의 경우 통합 문서에 대한 날짜 및 숫자 형식을 구성할 수 있습니다. 자세한 내용은 Tableau 사용자 도움말에서 [언어 및 로캘](https://help.tableau.com/current/pro/desktop/ko-kr/workbook_language.htm)을 참조하십시오.

사용자 인터페이스(메뉴, 메시지 등)를 다른 언어로 표시하도록 Tableau Desktop 또는 Tableau Prep Builder를 구성하려면 다음을 수행한 다음 응용 프로그램을 다시 시작하여 변경 사항을 적용하면 됩니다.

1. 상단 메뉴에서 도움말을 선택합니다.
2. 언어 선택을 선택합니다.
3. 목록에서 언어를 선택합니다.

## 내 Tableau 리포지토리 위치 변경(선택 사항)

Tableau Desktop 및 Tableau Prep Builder를 설치하면 설치하는 동안 컴퓨터의 문서 폴더에 내 Tableau <application> 리포지토리 폴더 구조가 자동으로 만들어집니다. 로컬 컴퓨터 대신 네트워크 서버에 데이터를 유지해야 하는 경우와 같이, 이 리포지토리를 다른 위치로 이동해야 한다면 새 위치를 지정하고 Tableau Desktop 또는 Tableau Prep Builder에서 새 폴더를 가리킬 수 있습니다.

리포지토리의 새 위치를 설정할 때 다음 규칙이 적용됩니다.

- 새 폴더는 디렉터리여야 합니다.
- 새 폴더에 쓸 수 있는 사용 권한이 있어야 합니다.
- 새 폴더는 기존 내 Tableau 리포지토리 폴더 구조 내부에 위치할 수 없습니다.

**참고**: 리포지토리 위치를 변경해도 원래 리포지토리에 포함된 파일은 이동하지 않습니다. 대신 파일을 저장할 수 있는 새 리포지토리가 만들어집니다.

1. Tableau Desktop 또는 Tableau Prep Builder를 엽니다.
2. 상단 메뉴에서 파일 \>리포지토리 위치를 선택합니다.
3. 리포지토리 폴더 선택 대화 상자에서 새 리포지토리 위치로 작동할 새 폴더를 선택합니다.
4. 새 리포지토리를 사용하려면 응용 프로그램을 다시 시작하십시오.

## 사용자 지정 콘텐츠를 표시하도록 더 알아보기 패널 구성(Tableau Desktop만 해당)

기본적으로 Tableau에서는 Tableau Desktop의 더 알아보기 패널에 교육 자료, 블로그 게시물 및 공개 비주얼리제이션으로 연결되는 링크와 같은 정보를 제공하여 사용자가 Tableau을 시작할 수 있도록 돕습니다. 더 알아보기 창은 시작 시 표시되며 시작 페이지에 계속 유지되므로 사용자가 언제라도 이러한 링크와 정보를 사용할 수 있습니다.

![Tableau Discover 패널입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/custom_discover_pane1.png)

하지만 이렇게 하는 대신 더 알아보기 창을 조직과 관련된 콘텐츠를 표시하는 데 사용하고 싶을 수도 있습니다. 이렇게 하려면 https 지원 URL을 사용하여 지정하는 웹 서버에서 호스팅되는 콘텐츠가 표시될 고유한 웹 페이지를 만들고 DiscoverPane 키 및 DiscoverPaneURL 값을 사용하여 Tableau에서 제공되는 기본 콘텐츠를 사용자 지정 웹 페이지의 콘텐츠로 바꿀 수 있습니다.

**참고**: 최상의 결과를 얻으려면 javascript 또는 리디렉션이 포함된 웹 페이지를 사용하지 마십시오.

![Tableau Discover 패널입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/custom_discover_pane2.png)

이러한 작업을 빠르게 시작할 수 있도록 Tableau Desktop에서는 Tableau에서 제공하는 더 알아보기 패널과 동일한 레이아웃을 모델링하는 [템플릿](https://github.com/tableau/discover-pane-template)을 제공합니다. 템플릿을 다운로드하여 링크를 사용자 지정 콘텐츠로 바꾸기만 하면 됩니다. 이 템플릿에는 메트릭에 대한 섹션, 레이아웃 구조 및 콘텐츠에 대한 링크가 포함되어 있습니다.

### Windows

설치 중에 사용자 지정 웹 페이지를 가리키도록 더 알아보기 창을 구성하려면 명령줄을 사용하여 설치할 때 명령줄에 `DISCOVERPANEURL="<https://YourWebPage.com>"` 속성을 추가할 수 있습니다. 설치가 완료된 후 사용자 지정 콘텐츠를 사용하도록 더 알아보기 창을 구성하려면 아래 단계를 따르십시오. 응용 프로그램을 다시 시작하여 변경 내용을 확인합니다.

1. Tableau가 설치된 컴퓨터의 관리자로, 레지스트리 파일을 변경하기 전에 백업을 만듭니다.
2. 레지스트리 편집기(`regedit.exe`)를 엽니다.
3. 다음 레지스트리 경로로 이동합니다.
    
    `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>`. 예: `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2020.1`
4. Tableau 버전을 마우스 오른쪽 단추로 클릭하고 새로 만들기 > 키를 선택한 다음 이름을 DiscoverPane으로 지정합니다.
5. 새 DiscoverPane 키에 대한 오른쪽 패널에서 새로 만들기 > 문자열 값을 마우스 오른쪽 단추로 클릭하여 선택하고 DiscoverPaneURL이라는 이름을 지정합니다.
6. 새 DiscoverPaneURL 문자열 값을 마우스 오른쪽 단추로 클릭하고 수정을 선택합니다. 그런 다음 문자열 편집 대화 상자의 값 데이터 필드에 사용자 지정 웹 페이지의 URL을 입력합니다. 콘텐츠는 https 지원 URL을 사용하여 호스팅되어야 합니다. http 지원 URL을 사용하는 것은 지원되지 않습니다.
    
     예: `https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_user.htm`.
    
    ![Tableau를 포함한 다양한 소프트웨어에 대한 디렉터리와 설정을 표시하는 레지스트리 편집기입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/custom_discover_pane_Regedit.png)
7. 더 알아보기 패널을 다시 Tableau Desktop 기본 콘텐츠로 재설정하려면 DiscoverPaneURL 값을 수정하여 입력한 사용자 지정 웹 페이지 URL을 지운 다음 값 데이터 필드를 비워 둡니다. Tableau Desktop을 다시 시작하면 더 알아보기 패널에 기본 Tableau 콘텐츠가 표시됩니다.

### Mac

/Users/<local user>/Library/Preferences/com.tableau.Tableau-<version>.plist를 DiscoverPane 키 및 DiscoverPaneURL 값을 추가하여 수정합니다. 응용 프로그램을 다시 시작하여 변경 내용을 확인합니다.

1. 터미널 명령 프롬프트에서 다음 명령을 실행하여 값을 사용자 지정 URL로 설정합니다. 아래에 표시된 것과 동일하게 대/소문자를 사용합니다.
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL <https://YourWebPageURL>`
    
    예를 들어 Tableau Desktop 2020.1의 경우 다음 명령을 사용합니다.
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL https://help.tableau.com/current/desktopdeploy/en-us/desktop_deploy_user.htm`
2. 더 알아보기 창을 다시 Tableau Desktop 기본 콘텐츠로 재설정하려면 다음 명령을 실행합니다.
    
    `defaults write com.tableau.Tableau-<version> DiscoverPane.DiscoverPaneURL " "`
    
    Tableau Desktop을 다시 시작하면 더 알아보기 패널에 기본 Tableau 콘텐츠가 표시됩니다.

## 액셀러레이터 통합 문서를 사용자 지정 통합 문서로 바꾸기(Tableau Desktop만 해당)

기본적으로 Tableau는 사용자가 Tableau를 쉽게 탐색할 수 있도록 패키지형 액셀러레이터 3개를 제공합니다. (버전 2022.2 이전에서는 이 액셀러레이터를 샘플 통합 문서라고 했습니다.) 버전 2021.3부터는 특정 사용자를 대상으로 하는 패키지 통합 문서를 최대 5개까지 만들고 Tableau가 시작 페이지의 액셀러레이터 섹션에 제공하는 액셀러레이터를 사용자 지정 통합 문서로 바꿀 수 있습니다.

**참고**: Tableau Server를 설치할 때 기본 사이트에 샘플 통합 문서를 포함하도록 선택할 수 있습니다. 설치하는 동안 샘플 포함 옵션을 선택한 경우 Tableau Desktop의 사용자 지정 샘플 통합 문서를 서버의 Tableau 샘플 프로젝트에 게시할 수 있습니다.

![Tableau 액셀러레이터는 연결 페이지에서 제공됩니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_custom_samples.png)

사용자 지정 샘플 통합 문서는 다음 요구 사항을 충족해야 합니다.

- 한 번에 최대 5개의 샘플 통합 문서를 포함할 수 있습니다.
- 패키지 통합 문서(.twbx) 파일만 지원됩니다.
- 통합 문서는 Tableau와 사용자가 읽기 권한을 가진 로컬 컴퓨터의 디렉터리에 저장해야 합니다. 네트워크 디렉터리는 지원되지 않습니다.
- 통합 문서 파일 이름에는 ', ", <, > 또는 & 문자를 사용할 수 없습니다.

**참고**: 새 릴리스 버전(예: 2021.4)으로 업그레이드할 때 사용자 지정 샘플이 유지되지 않습니다. 명령줄을 통해 업그레이드를 설치하거나 레지스트리(Windows) 또는 .plist(MacOS) 사후 업그레이드를 수정할 때 사용자 지정 샘플의 파일 경로를 지정해야 합니다.

### 시작하기 전에

**Windows 및 Mac**

샘플이 저장되는 로컬 컴퓨터에 디렉터리를 만들고 샘플 패키지 통합 문서(.twbx) 파일을 최대 5개까지 추가합니다.

필요에 따라 통합 문서 파일을 바꿀 수 있지만 시작 페이지에 표시할 수 있는 최대 통합 문서 수는 5개입니다. 사용자 지정 통합 문서를 바꾸는 것에 대한 자세한 내용은 [사용자 지정 통합 문서 관리](#manage_custom_samples)를 참조하십시오.

### Windows

**명령줄에서**

명령줄에서 설치하는 동안 `CUSTOMSAMPLESDIR="path to directory"` 속성을 추가합니다.

예: `tableauDesktop-64bit-2021-3-0.exe /quiet /norestart ACCEPTEULA=1 CUSTOMSAMPLESDIR="C:\Users\mkim\Documents\My Tableau Repository\CustomSamples"`

Tableau Desktop을 시작하면 시작 페이지에 사용자 지정 샘플이 표시됩니다.

**레지스트리에서 사후 설치**

설치가 완료된 후 사용자 지정 샘플 디렉터리를 구성하려면 아래 단계를 따르십시오. 응용 프로그램을 다시 시작하여 변경 내용을 확인합니다.

1. Tableau가 설치된 컴퓨터의 관리자로, 레지스트리 파일을 변경하기 전에 백업을 만듭니다.
2. 레지스트리 편집기(`regedit.exe`)를 엽니다.
3. 다음 레지스트리 경로로 이동합니다.
    
    `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>`. 예: `Computer\HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau 2021.3`
4. Samples라는 새 폴더를 만듭니다. Tableau 버전 폴더를 마우스 오른쪽 단추로 클릭하고 새로 만들기 > 키를 선택한 다음 새 폴더의 이름을 바꿉니다.
    
    ![새 키를 만드는 옵션을 표시하는 Tableau 버전 메뉴입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_custom_samples1.png)
5. 방금 만든 Samples 폴더를 마우스 오른쪽 단추로 클릭하고 새로 만들기 > 문자열 값을 선택하고 CustomSamplesDir로 이름을 지정합니다.
    
    !['새로 만들기', '찾기...', '삭제'와 같은 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_custom_samples2.png)
6. 새 CustomSamplesDir 문자열 값을 마우스 오른쪽 단추로 클릭하고 수정을 선택합니다. 그런 다음 문자열 편집 대화 상자의 값 데이터 필드에 이전에 설정한 디렉터리의 전체 Windows 파일 경로를 입력합니다.
    
    ![폴더와 파일의 계층 구조를 표시하는 레지스트리 편집기 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_custom_samples3.png)
7. Tableau Desktop을 다시 시작하여 변경 내용을 확인합니다. 이제 이 섹션의 제목은 사용자 지정 통합 문서입니다.
    
    ![사용자 지정 통합 문서가 있는 Tableau 연결 페이지입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_custom_samples4.png)
8. Tableau Desktop 기본 콘텐츠로 재설정하려면 CustomSamplesDir 값을 수정하여 입력한 디렉터리 경로를 지운 다음 값 데이터 필드를 비워 둡니다. Tableau Desktop을 다시 시작하면 시작 페이지의 액셀러레이터 섹션에 기본 Tableau 콘텐츠가 표시됩니다.

### Mac

Samples.CustomSamplesDir 키 및 샘플 디렉터리 경로 값을 추가하여 /Users/<local user>/Library/Preferences/com.tableau.Tableau-<version>.plist를 수정합니다. 응용 프로그램을 다시 시작하여 변경 내용을 확인합니다.

1. 터미널 명령 프롬프트에서 다음 명령을 실행하여 값을 사용자 지정 샘플 디렉터리로 설정합니다. 아래에 표시된 것과 동일하게 대/소문자를 사용합니다.
    
    `defaults write com.tableau.Tableau-<version> Samples.CustomSamplesDir <your directory path>`
    
    예를 들어 Tableau Desktop 2021.3의 경우 다음 명령을 사용합니다.
    
    `defaults write com.tableau.Tableau-2021.3.0 Samples.CustomSamplesDir "/Users/mkim/Documents/My Tableau Repository/CustomSamples"`
2. Tableau Desktop 기본 콘텐츠로 재설정하려면 다음 명령을 실행합니다.
    
    `defaults write com.tableau.Tableau-<version> Samples.CustomSamplesDir " "`
    
    Tableau Desktop을 다시 시작하면 시작 페이지의 액셀러레이터 섹션에 기본 Tableau 콘텐츠가 표시됩니다.

### 사용자 지정 통합 문서 관리

사용자 지정 샘플 통합 문서를 Tableau Desktop에 추가하면 응용 프로그램을 처음 열 때 만든 사용자 지정 샘플 폴더에 custom.manifest 파일과 워크시트 축소판 이미지가 자동으로 생성됩니다.

사용자 지정 샘플 통합 문서를 새 통합 문서로 바꿀 때는 새 파일을 생성할 수 있도록 custom.manifest 파일을 삭제해야 합니다. 워크시트 축소판 이미지를 삭제하는 것은 선택 사항입니다.

![문서와 여러 개의 라인 그래프를 포함하여 파일 목록을 표시하는 창입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_custom_samples5.png)

1. 로컬 디렉터리 내의 사용자 지정 샘플 폴더로 이동합니다.
2. custom.mainfest 파일을 삭제합니다.
3. 사용자 지정 샘플 폴더에서 통합 문서와 해당 통합 문서의 워크시트 축소판 이미지(선택 사항)를 삭제하거나 이동합니다.
4. 새 패키지 통합 문서(.twbx)를 사용자 지정 샘플 폴더에 추가합니다.
5. 응용 프로그램을 다시 시작합니다.

## 제품 업데이트 해제

제품 업데이트 기능을 사용하면 사용자가 제품 업데이트를 자동으로 받거나 사용할 수 있는 유지 관리 업데이트가 있는지 확인하고 설치할 수 있습니다. Tableau Desktop을 설치한 후 제품 업데이트를 해제하려면 Tableau이 설치된 각 컴퓨터에서 레지스트리(Windows) 또는 `.plist` 파일(Mac)의 `AutoUpdateAllowed` 키를 업데이트해야 합니다.

### Windows

1. Tableau가 설치된 컴퓨터의 관리자로, 레지스트리 파일을 변경하기 전에 백업을 만듭니다.
2. 레지스트리 편집기(`regedit.exe`)를 엽니다.
3. `AutoUpdateAllowed` 레지스트리 키를 `0` 값으로 설정합니다. 다음 표에는 다양한 제품에 대한 키 위치가 나와 있습니다.

<table><tbody><tr><td style="font-weight: bold;">제품</td><td style="font-weight: bold;">위치(64비트 Tableau 및 Windows)</td></tr><tr><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr><tr><td><p><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau Public <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr><tr><td><p>Tableau Reader</p></td><td><code>HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau Reader <i>&lt;version&gt;</i>\AutoUpdate</code></td></tr></tbody></table>

제품 업데이트를 다시 사용하도록 설정하려면 동일한 절차를 따르지만 레지스트리 키를 `0`이 아니라 `1` 값으로 설정합니다.

### Mac

터미널 명령 프롬프트에서 다음 명령 중 하나를 실행합니다.

<table><thead><tr><th>제품</th><th>명령</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><code>defaults write com.tableau.Tableau-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code><p>예를 들어 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 2019.1의 경우 다음 명령을 사용합니다.</p><p><code>defaults write com.tableau.Tableau-2019.1 AutoUpdate.AutoUpdateAllowed "0"</code></p></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Public Edition</td><td><code>defaults write com.tableau.Tableau-Public-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code></td></tr><tr><td>Tableau Reader</td><td><code>defaults write com.tableau.Tableau-Reader-<em>&lt;version&gt;</em> AutoUpdate.AutoUpdateAllowed "0"</code></td></tr></tbody></table>

제품 업데이트를 다시 사용하도록 설정하려면 동일한 명령을 실행하지만 `0` 대신 `1`을 지정합니다.

## 파일 복구 해제

파일 복구 기능을 사용하면 Tableau Desktop 및 Tableau Prep Builder(버전 2020.3.3 이상)이 사용자의 통합 문서 또는 흐름 파일을 저장하기 때문에 응용 프로그램이 예기치 않게 중지되어도 사용자의 작업이 손실되지 않습니다. 사용자가 Tableau를 다시 열면 복구된 파일 목록에서 파일을 선택할 수 있는 대화 상자가 표시됩니다. 사용자는 복구된 파일을 열어 중단된 지점부터 작업을 계속하거나 필요하지 않은 모든 파일을 삭제할 수 있습니다. 파일을 삭제하는 경우 마지막으로 저장한 이후에 수행한 모든 변경 내용이 무시됩니다.

사용자가 Tableau Desktop에 대한 목록이나 Tableau Prep Builder의 복구된 흐름 폴더에서 복구된 모든 파일을 삭제하는 경우 복구된 파일이 새로 생성되지 않는 한 복구 대화 상자가 더 이상 표시되지 않습니다.

파일 복구 기능은 기본적으로 사용하도록 설정됩니다. 이 기능을 사용하지 않으려면 `AUTOSAVE` 속성(Tableau Desktop)에 대한 설정 또는 maestro.appSettings.autosave 설정(Tableau Prep Builder)을 변경할 수 있습니다. 제품에 대한 탭을 클릭하여 파일 복구를 해제하는 단계를 확인하십시오.

파일 복구 기능을 해제하면 사용자가 자동 저장 사용 메뉴 옵션을 사용할 수 없게 됩니다. 설치한 후 자동 이 기능을 다시 사용하도록 설정하려면 레지스트리(Mac의 경우 .plist) 업데이트를 배포하여 Tableau가 설치된 각 컴퓨터의 `AUTOSAVE` 속성 설정을 변경해야 합니다. 설치 중에 명령줄에서 이 설정을 제어하는 방법에 대한 자세한 내용은 [명령줄에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#installer_properties)을 참조하십시오.

Tableau Desktop을 설치한 후 파일 복구 기능을 해제하려면 Tableau이 설치된 각 컴퓨터에서 레지스트리(Windows) 또는 `.plist` 파일(Mac)의 `AutosaveAllowed` 키를 업데이트해야 합니다.

### Windows

1. Tableau Desktop이 설치된 컴퓨터의 관리자는 레지스트리 파일을 변경하기 전에 백업을 만들어야 합니다.
2. 레지스트리 편집기(`regedit.exe`)를 엽니다.
3. `AutosaveAllowed` 레지스트리 키를 `0` 값으로 설정합니다.
    
    레지스트리 키 위치: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau _<version>_\Autosave`

파일 복구 기능을 다시 사용하도록 설정하려면 동일한 절차를 따르지만 `AutosaveAllowed` 레지스트리 키를 `0`이 아니라 `1` 값으로 설정합니다.

### Mac

터미널 명령 프롬프트에서 다음 명령을 실행합니다.

`defaults write com.tableau.Tableau-_<version>_ Autosave.AutosaveAllowed "0"`

예를 들어 Tableau Desktop 2020.3의 경우 다음 명령을 사용합니다.

`defaults write com.tableau.Tableau-2020.3 Autosave.AutosaveAllowed "0"`

파일 복구 기능을 다시 사용하도록 설정하려면 동일한 명령을 실행하지만 `"0"` 대신 `Autosave.AutosaveAllowed "1"`을 지정합니다.

설치 중에 명령줄(Windows)을 사용하거나 사용자 지정 설치 섹션의 설치 유형 단계에서 장애 복구 사용 확인란을 선택 취소하여(MacOS) 파일 복구 기능을 해제할 수 있습니다. 설치 중에 파일 복구 기능을 해제하는 방법에 대한 자세한 내용은 [시작하기 전에](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download_and_install.htm#Install)를 참조하십시오.

Tableau Prep Builder를 설치한 후 파일 복구 기능을 사용하도록 설정하거나 해제하려면 Tableau Prep Builder가 설치된 각 컴퓨터에 대한 `maestro.appSettings.autosave` 설정의 속성을 변경해야 합니다.

### Windows

1. Tableau Prep Builder가 설치된 컴퓨터의 관리자로 app 폴더로 이동합니다. 예:
    
    `C:\Program Files\Tableau\Tableau Prep Builder 2020.3\resources\app`
2. app 폴더에서 `application.properties` 파일을 엽니다.
3. `maestro.appSettings.autosave=false`로 설정합니다.

파일 복구 기능을 다시 사용하도록 설정하려면 동일한 절차를 따르지만 `maestro.appSettings.autosave=true`로 설정합니다.

### Mac

1. `/Library/Application Support/Tableau Prep Builder/`으로 이동합니다.
2. 텍스트 편집기에서 `application.properties` 파일을 엽니다.
3. `maestro.appSettings.autosave=true`를 `maestro.appSettings.autosave=false`로 변경합니다.
4. 변경 내용을 저장하고 파일을 닫습니다.

파일 복구 기능을 다시 사용하도록 설정하려면 동일한 절차를 따르지만 `maestro.appSettings.autosave=false`를 `maestro.appSettings.autosave=true`로 변경합니다.

## 사용 현황 보고 해제

Tableau는 회사 제품이 사용되는 방식을 파악하여 기존 기능을 개선하고 새로운 기능을 개발할 수 있도록 관련 데이터를 수집합니다. 모든 사용 현황 데이터는 [개인정보 취급방침](https://www.salesforce.com/company/privacy/)에 따라 수집되고 처리됩니다. 이 옵션에 참여하고 싶지 않으시다면 설치 중에 또는 설치 후에 이 옵션을 취소할 수 있습니다.

당사가 수집하는 데이터 유형에 대한 자세한 내용은 [Tableau 제품 사용량 데이터](https://www.tableau.com/ko-kr/product-usage-data)를 참조하십시오.

이 옵션에 참여하지 않으려면 설치 중에 참여 취소 확인란을 선택하거나 명령줄(Windows)에서 `SENDTELEMETRY="0"` 속성을 포함하는 명령줄을 추가하여 취소할 수 있습니다.

사용자 인터페이스에서 이 옵션을 사용 해제하는 방법에 대한 자세한 내용은 [사용자 인터페이스에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_download_and_install.htm)를 참조하십시오. 명령줄에서 이 옵션을 해제하는 것에 대한 자세한 내용은 [명령줄에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#Installer_options)을 참조하십시오.

제품 사용 현황 데이터 전송을 사용하지 않도록 설정하더라도 특정 기본 제품 데이터가 Tableau로 전송됩니다. 기본 제품 데이터를 Tableau로 보내지 않으려는 경우 이 옵션을 사용하지 않도록 설정할 수도 있습니다. 자세한 내용은 [기본 제품 데이터](https://help.tableau.com/current/desktopdeploy/ko-kr/usage_data_basic_product_data.htm)를 참조하십시오.

설치 후에 이 옵션을 취소하려면 다음 중 하나를 수행하십시오.

### 제품 사용

1. Tableau Desktop을 엽니다.
2. 상단 메뉴에서 도움말 > 설정 및 성능을 선택합니다.
3. 제품 사용 현황 데이터를 보내지 않음을 클릭합니다.
    
    ![제품 사용량 데이터 공유를 거부하는 옵션을 보여주는 설정 및 성능 하위 메뉴입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_usage_data_optout.png)

### 레지스트리 사용

시스템 수준에서 사용 현황 보고를 해제하려면 운영 체제별 지침을 따르십시오.

**Windows**

명령 프롬프트를 열고 다음 명령을 실행합니다.

`REG ADD "HKLM\Software\Tableau\<Tableau Version>\Telemetry" /v TelemetryEnabled /t REG_DWORD /d 0`

또는 다음 단계에 따릅니다.

1. Tableau Desktop이 설치된 컴퓨터의 관리자는 레지스트리 파일을 변경하기 전에 백업을 만들어야 합니다.
2. 레지스트리 편집기(`regedit.exe`)를 엽니다.
3. `TelemetryEnabled` 레지스트리 키를 `0` 값으로 설정합니다.
    
    레지스트리 키 위치: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau _<version>_\Telemetry`

사용 현황 보고를 다시 사용하도록 설정하려면 동일한 절차를 따르지만 레지스트리 키를 `0`이 아니라 `1` 값으로 설정합니다.

Mac

터미널 명령 프롬프트에서 다음 명령을 실행합니다.

`defaults write com.tableau.Tableau-_<version>_ Telemetry.TelemetryEnabled "0"`

예를 들어 Tableau Desktop 2019.4의 경우 다음 명령을 사용합니다.

`defaults write com.tableau.Tableau-2019.4 Telemetry.TelemetryEnabled "0"`

사용 현황 보고를 다시 사용하도록 설정하려면 동일한 명령을 실행하지만 `0` 대신 `1`을 지정합니다.

설치 후에 이 옵션을 취소하려면 다음 중 하나를 수행하십시오.

### 제품 사용

1. 관리자로 Tableau Prep Builder를 엽니다.
    
    - **Windows**: 응용 프로그램을 마우스 오른쪽 단추로 클릭하고 관리자 권한으로 실행을 선택합니다.
    - **MacOS**: 터미널 명령 프롬프트에서 `sudo /Applications/Tableau\ Prep\ Builder\ <version>.app/Contents/MacOS/Tableau\ Prep\ Builder`를 실행합니다.
2. 상단 메뉴에서 도움말 > 설정 및 성능을 선택합니다.
3. 제품 사용 현황 데이터를 보내지 않음을 클릭합니다.
    
    **참고**: 버전 2019.3.2 이하에서는 Tableau Prep Builder 개선을 위한 사용 데이터 공유를 클릭하여 확인 표시를 지웁니다.
    
    ![제품 사용량 데이터 공유를 거부하는 옵션을 보여주는 설정 및 성능 하위 메뉴입니다.](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/prep_usage_data_optout.png)

#### 속성 파일 사용

**Windows**

1. Tableau Prep Builder가 설치된 디렉터리의 app 폴더로 이동합니다. 예: `C:\Program Files\Tableau\Tableau Prep Builder <version>\resources\app`
2. 텍스트 편집기에서 telemetryConfig.properties 파일을 엽니다.
3. `maestro.telemetry.enabled=true`를 `maestro.telemetry.enabled=false`로 변경합니다.
4. 변경 내용을 저장하고 파일을 닫습니다.

**Mac**

Mac에서는 이 설정이 사용자별로 적용됩니다. 시스템의 다른 사용자는 응용 프로그램을 다시 설치하지 않는 한 이 설정의 영향을 받지 않습니다.

1. `~/Library/Application Support/Tableau Prep Builder/`으로 이동합니다.
2. 텍스트 편집기에서 telemetryConfig.properties 파일을 엽니다.
3. `maestro.telemetry.enabled=true`를 `maestro.telemetry.enabled=false`로 변경합니다.
4. 변경 내용을 저장하고 파일을 닫습니다.

## 오류 보고 해제

Tableau Desktop 또는 Tableau Prep Builder에 문제가 있어 예기치 않게 종료되는 경우 충돌 덤프 파일 및 로그가 생성되고 내 Tableau 또는 내 Tableau Prep Builder 리포지토리의 로그 폴더에 배치됩니다. 이 옵션은 기본적으로 사용하도록 설정되어 있습니다.

이러한 파일의 데이터에는 컴퓨터 관련 정보, 충돌 시점의 메모리 콘텐츠 스냅샷(응용 프로그램 활동 세부 정보, 데이터 연결 정보, 사용자가 수행한 동작, Tableau에서 처리된 데이터 등 포함), 고객 식별 정보가 포함될 수 있습니다.

데이터 개인 정보 보호 규정을 준수해야 하는 조직에서는 이 옵션을 사용하지 않도록 설정할 수 있습니다. 이 옵션을 사용하지 않도록 설정하려면 Tableau Desktop과 Tableau Prep Builder에서 서로 다른 단계를 완료해야 합니다. 아래 탭을 클릭하여 응용 프로그램에 대한 지침을 확인하십시오.

Tableau Desktop의 경우 다음번에 사용자가 응용 프로그램을 열면 다음 작업 중 하나를 수행할 수 있는 대화 상자가 열립니다.

- 충돌 파일을 업로드합니다.
- 충돌 파일 업로드를 거부합니다.
- 충돌 파일 업로드 옵션을 영구적으로 표시하지 않도록 설정합니다.

사용자가 파일을 업로드하는 경우 엔지니어가 충돌을 발생시킨 문제를 분석하고 식별할 수 있도록 2048비트 RSA 키를 사용하여 모든 파일을 zip 형식의 암호화된 패키지로 합한 후 Tableau로 보냅니다.

암호화된 패키지에는 다음이 포함됩니다.

- 충돌 덤프 파일(.dmp)
- 충돌과 관련된 오류 로그 파일(.log)
- 충돌과 관련된 매니패스트 파일(.maifest)

조직에 데이터 개인 정보 보호 규정이 적용되는 경우 각 데스크톱에서 레지스트리를 편집(Windows)하거나 스크립트를 실행(Mac)하여 이 메시지 표시 기능을 해제하면 사용자가 충돌 덤프 파일 및 로그를 업로드하지 못하게 할 수 있습니다.

### Windows

1. Tableau가 설치된 컴퓨터의 관리자로, 레지스트리 파일을 변경하기 전에 백업을 만듭니다.
2. 레지스트리 편집기(`regedit.exe`)를 엽니다.
3. `CrashReportUpload` 레지스트리 키를 `2` 값으로 설정합니다.
    
    레지스트리 키 위치: `HKEY_CURRENT_USER\Software\Tableau\_<version>_\Prompts`

### Mac

터미널 명령 프롬프트에서 다음 명령을 실행합니다.

`defaults write com.tableau-<TABLEAU VERSION>.plist Prompts.CrashReportUpload -string 2`

예를 들어 Tableau Desktop 2019.1의 경우 다음 명령을 사용합니다.

`defaults write com.tableau.Tableau-2019.1.plist Prompts.CrashReportUpload -string 2`

Windows이 Tableau Prep Builder에서는 설치 중에 사용자 지정 대화 상자의 오류 보고 사용 확인란을 선택 취소하거나 명령줄에서 `CRASHDUMP="0"` 속성을 포함하여 오류 보고 옵션을 해제할 수 있습니다.

설치 후에 이 옵션을 해제하려면 application.properties 파일의 응용 프로그램 속성 섹션에 `maestro.enable_fault_reporting=false` 줄을 추가합니다.

이 파일은 `C:\Program Files\Tableau\<Tableau Prep Builder version>\resources\app`에 있습니다.

## 대시보드에 대한 웹 페이지 개체 해제(Tableau Desktop만 해당)

웹 페이지 개체는 대시보드 섹션에 대상 URL을 표시합니다. 설치 중에 이러한 개체에서 URL 표시를 사용하지 않도록 설정하려면 [명령줄에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#installer_properties)을 참조하십시오. 설치 후에는 아래 단계를 완료하십시오.

### Windows

1. Tableau가 설치된 컴퓨터의 관리자로, 레지스트리 파일을 변경하기 전에 백업을 만듭니다.
2. 레지스트리 편집기(`regedit.exe`)를 엽니다.
3. `WebViewToggleWebZonesEnabled` 레지스트리 키를 `0` 값으로 설정합니다.
    
    레지스트리 키 위치: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\_<version>_\Settings`

### Mac

터미널 명령 프롬프트에서 다음 명령을 실행합니다.

`defaults write /Library/Preferences/com.tableau.Tableau-<version>.plist Settings.WebViewToggleWebZonesEnabled -integer 0`

예를 들어 Tableau Desktop 2020.4의 경우 다음 명령을 사용합니다.

`defaults write /Library/Preferences/com.tableau.Tableau-2020.4.plist Settings.WebViewToggleWebZonesEnabled -integer 0`

웹 페이지 개체를 다시 사용하도록 설정하려면 동일한 명령을 실행하지만 `-integer 0` 대신 `-integer 1`을 지정합니다.

## 대시보드 및 비주얼리제이션 확장 프로그램 사용 안 함(Tableau Desktop만 해당)

대시보드 및 비주얼리제이션 확장 프로그램은 Tableau 및 타사의 개발자가 만든 웹 응용 프로그램의 도움으로 Tableau의 대시보드 및 기본 비주얼리제이션 기능을 확장합니다.

Tableau는 두 가지 확장 프로그램 표준을 지원합니다. 하나는 Tableau 웹 서버에서 실행되며 배포 전에 Tableau가 주도하는 검토를 거치는 Tableau의 신뢰할 수 있는 확장 프로그램이고, 다른 하나는 타사 웹 서버에서 실행되는 네트워크 지원 확장 프로그램입니다. 네트워크 지원 확장 프로그램은 확장 프로그램이 로컬 네트워크 내부에서 직접 호스팅되는 경우 또는 파트너 개발자가 제공하는 프로덕션 서비스와 같이 로컬 네트워크 외부에서 Tableau가 아닌 타사 서비스에서 호스팅되는 경우를 포함한 시나리오를 지원합니다. 대시보드 및 비주얼리제이션 확장 프로그램에 대한 자세한 내용은 [대시보드 확장 프로그램 사용](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#dashboard_extensions.htm) 및 [워크시트에 비주얼리제이션 확장 프로그램 추가](https://help.tableau.com/current/pro/desktop/ko-kr/viz_extensions.htm)를 참조하십시오. 배포 옵션에 대한 자세한 내용은 [확장 프로그램 보안 - 배포를 위한 최상의 방법](https://help.tableau.com/current/server/ko-kr/security_extensions.htm)을 참조하십시오.

확장 프로그램은 기본적으로 사용하도록 설정되므로, Tableau Desktop에서 Tableau의 신뢰할 수 있는 확장 프로그램 및 네트워크 지원 확장 프로그램을 사용할 수 있습니다. Tableau의 신뢰할 수 있는 확장 프로그램은 자동으로 실행되지만 네트워크 지원 확장 프로그램은 실행하기 전에 사용자의 사용 권한이 필요합니다.

설치하는 동안 확장 프로그램을 사용하지 않도록 설정하려면 다음 속성을 설정합니다. 자세한 내용은 [명령줄에서 설치](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_automate.htm#installer_properties)을 참조하십시오.

- `DISABLEEXTENSIONS="1"`: 모든 확장 프로그램 유형을 사용하지 않도록 설정합니다.
- `DISABLENETWORKEXTENSIONS`\="1": 네트워크 지원 확장 프로그램만 사용하지 않도록 설정합니다.
- `DISABLESANDBOXEXTENSIONS`\="1": Tableau에서 호스팅하는 샌드박스형 확장 프로그램만 사용하지 않도록 설정합니다.
- `DISABLETABTRUSTEDEXTENSIONS`\="1": Tableau에서 호스팅하고 Tableau에서 제작한 확장 프로그램만 사용하지 않도록 설정합니다.
- `DISABLE3PTRUSTEDEXTENSIONS`\="1": Tableau에서 호스팅하고 Tableau의 신뢰할 수 있는 파트너가 작성한 확장 프로그램만 사용하지 않도록 설정합니다.
    
    이러한 구성은 Tableau Desktop 설치 시 확장 프로그램 또는 특정 유형의 확장 프로그램을 사용하지 않도록 설정합니다. 대시보드 및 비주얼리제이션 확장 프로그램을 로드하는 옵션이 계속 사용자에게 표시되고 사용자는 Tableau Exchange에 액세스할 수 있지만, 적용된 구성에 따라 Tableau Desktop이 확장 프로그램 실행을 차단합니다.

### 설치 후 모든 확장 프로그램 사용 안 함

설치 후 모든 확장 프로그램을 사용하지 않도록 설정하려면 다음 지침에 따라 각 데스크톱에서 레지스트리(Windows)를 편집하거나 스크립트(MacOS)를 실행하십시오.

#### Windows

1. Tableau가 설치된 컴퓨터의 관리자로, 레지스트리 파일을 변경하기 전에 백업을 만듭니다.
2. 레지스트리 편집기(`regedit.exe`)를 엽니다.
3. `DisableExtensions` 레지스트리 키를 1 값으로 설정합니다.
    
    레지스트리 키 위치: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>\Settings\Extensions\DisableExtensions`

#### Mac

터미널 명령 프롬프트에서 다음 명령을 실행합니다.

`defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableExtensions "1"`

예를 들어 Tableau Desktop 2019.4의 경우 다음 명령을 사용합니다.

`defaults write com.tableau.tableau-2019.4.plist Settings.Extensions.DisableExtensions "1"`

### 설치 후 특정 유형의 확장 프로그램 사용 안 함

Tableau Desktop 2025.3부터 Desktop 관리자는 설치 후 특정 유형의 확장 프로그램을 사용하거나 사용하지 않도록 설정할 수 있습니다. 다음 지침에 따라 각 데스크톱에서 레지스트리(Windows)를 편집하거나 스크립트(MacOS)를 실행하십시오.

#### Windows

Tableau가 설치된 컴퓨터의 관리자로, 레지스트리 파일을 변경하기 전에 백업을 만듭니다.

레지스트리 편집기(regedit.exe) 열기

다음 레지스트리 키 중 하나를 1로 업데이트하면 해당 유형의 확장 프로그램이 사용하지 않도록 설정됩니다.

- `DISABLENETWORKEXTENSIONS`\="1": 네트워크 지원 확장 프로그램만 사용하지 않도록 설정합니다.
- `DISABLESANDBOXEXTENSIONS`\="1": Tableau에서 호스팅하는 샌드박스형 확장 프로그램만 사용하지 않도록 설정합니다.
- `DISABLETABTRUSTEDEXTENSIONS` \="1": Tableau에서 호스팅하고 Tableau에서 제작한 확장 프로그램만 사용하지 않도록 설정합니다.
- `DISABLE3PTRUSTEDEXTENSIONS` \="1": Tableau에서 호스팅하고 Tableau의 신뢰할 수 있는 파트너가 작성한 확장 프로그램만 사용하지 않도록 설정합니다.

레지스트리 키 위치: `HKEY_LOCAL_MACHINE\SOFTWARE\Tableau\Tableau <version>\Settings\Extensions\`

#### Mac

터미널 명령 프롬프트에서 다음 명령 중에서 하나를 실행합니다.

- 네트워크 지원 확장 프로그램만 사용하지 않도록 설정하려면:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableNetworkExtensions` "1"
- Tableau에서 호스팅하는 샌드박스형 확장 프로그램만 사용하지 않도록 설정하려면:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableSandboxExtensions` "1"
- Tableau에서 호스팅하고 Tableau에서 제작한 확장 프로그램만 사용하지 않도록 설정하려면:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.DisableTabTrustedExtensions` "1"
- Tableau에서 호스팅하고 Tableau의 신뢰할 수 있는 파트너가 작성한 확장 프로그램만 사용하지 않도록 설정하려면:
    
    `defaults write com.tableau.tableau-<TABLEAU VERSION>.plist Settings.Extensions.Disable3PTrustedExtensions` "1"

예를 들어 Mac 기반 Tableau Desktop 2025.3에서 네트워크 지원 확장 프로그램만 사용하지 않도록 설정하려면:

`defaults write com.tableau.tableau-2025.3.plist Settings.Extensions.DisableNetworkExtensions` "1"

## 로그 폴더 위치 변경

Tableau Desktop의 기본 로그 폴더 위치를 변경하려면 [Tableau Desktop의 로그 폴더 위치 변경(영문)](https://help.salesforce.com/s/articleView?id=005166930&type=1) 기술 자료를 참조하십시오.
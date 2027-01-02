---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1e8da5686ba9e0ce73a6e5b44f0fce76f25aea6731d29b89d4451e45223cf97
title: Tableau Desktop에 대한 제품 업데이트 제어
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/desktopdeploy/desktop_deploy_product_updates_admin.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_product_updates_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db7493ce8e2fb7696133dfbcbd8e51be95082c7f2f7b6644161421fa9d1e66eb
description: Control Tableau Desktop product updates for users with a TableauAutoUpdate.xml file.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop에 대한 제품 업데이트 제어

Tableau Desktop은 제품 업데이트가 있는지 확인하여 업데이트를 자동으로 설치할 수 있습니다. 사용자도 제품 업데이트 확인 기능을 사용하여 명시적으로 제품 업데이트를 확인할 수 있습니다. 이러한 기능은 자동으로 사용하도록 설정되지만 설치 프로세스 중에(Windows의 경우) 또는 설치 후에(Windows 또는 Mac의 경우) 기능을 사용하지 않도록 설정할 수 있습니다.

Tableau Desktop에서 사용자에 대한 제품 업데이트 기능을 해제하려면 `AutoUpdateAllowed` 속성 값의 설정을 수정하십시오. 이 경우 제품 업데이트 확인 기능도 해제됩니다. 이 기능을 사용하면 사용자가 최신 Tableau Desktop 유지 관리 업데이트를 확인하여 언제라도 자신의 컴퓨터에 설치할 수 있습니다.

제품 업데이트는 소수점 릴리스(유지 관리) 버전에만 적용됩니다. 버전은 다음과 같은 방식으로 표시됩니다.

**2021.3.1**

여기서 **2021.3**은 릴리스 버전이고 **1**은 소수점(유지 관리) 버전입니다. 이 경우 제품 업데이트는 2021.3.1이 출시될 때가 아니라 2021.3이 출시될 때 적용됩니다.

사용자에 대한 제품 업데이트를 제어할 수 있을 뿐만 아니라, [TableauAutoUpdate.xml](http://downloads.tableau.com/TableauAutoUpdate.xml) 파일을 수정하면 사용자가 업데이트할 Tableau Desktop의 소수점 버전을 제어할 수도 있습니다.

**참고:** Tableau Desktop Public Edition 또는 Tableau Reader의 새 릴리스 버전을 사용할 수 있게 되면 이전 버전이 더 이상 지원되지 않습니다. 사용자는 자동으로 최신 버전으로 업데이트하라는 알림을 받게 됩니다. 또한 한 번에 1개의 Tableau Desktop Public Edition 버전만 설치할 수 있습니다.

이 문서에서는 설치 중에 자동 제품 업데이트 설정을 수정하는 방법과 사용자가 업데이트할 수 있는 제품 유지 관리 버전을 제어하는 방법에 대해 설명합니다.

설치 후에 제품 업데이트 설정을 변경하는 방법에 대한 자세한 내용은 [설치 후 설치 설정 변경](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm)을 참조하십시오.

## 설치하는 동안 제품 업데이트 해제(Windows만 해당)

- Tableau Desktop의 명령줄 프로세스를 통해 설치 프로그램을 실행하는 경우 `AUTOUPDATE` 속성 값을 '0'으로 설정하여 사용자에 대한 자동 제품 업데이트를 해제할 수 있습니다. 예:

> `tableauDesktop-64bit-2021-3-1.exe AUTOUPDATE="0"`

- UI를 통해 업데이트를 해제하려면 도움말 > 설정 및 성능으로 이동한 다음 자동 제품 업데이트 사용을 해제합니다.

- ![자동 제품 업데이트, 자동 저장 및 가속화된 그래픽에 대해 사용하도록 설정된 선택 사항을 보여주는 설정 및 성능에 대한 도움말 메뉴](/tableau/current/ko-kr/desktopdeploy/ko-kr/Img/desktop_deploy_prod_update.png)

## 사용자에게 제공할 유지 관리 버전 지정

`TableauAutoUpdate.xml` 파일을 수정하여 제품 업데이트가 사용자에게 제공하는 Tableau Desktop의 유지 관리 버전을 지정할 수 있습니다. [TableauAutoUpdate.xml](http://downloads.tableau.com/TableauAutoUpdate.xml) 파일은 업데이트 프로세스에서 업데이트할 제품, 업데이트할 대상 버전 및 업데이트를 찾을 수 있는 위치(다운로드 서버의 경로)를 결정하기 위해 사용하는 데이터가 포함된 XML 스키마입니다. 먼저 `TableauAutoUpdate.xml` 파일을 복사하거나 새로 만든 다음 파일이 저장되어 있는 다운로드 서버를 가리키도록 사용자의 컴퓨터를 구성합니다.

### TableauAutoUpdate.xml 파일을 복사하여 수정

[Tableau 다운로드](http://downloads.tableau.com/TableauAutoUpdate.xml) 사이트에서 `TableauAutoUpdate.xml` 파일을 복사할 수 있으며, 환경에 맞게 수정한 다음 다운로드 서버의 루트 디렉터리에 저장할 수 있습니다.

1. `TableauAutoUpdate.xml`에 나열된 제품 버전이 사용자가 업데이트할 대상 버전인지 확인합니다.
2. 각 `version` 요소의 `latestVersionPath` 특성을 제품 업데이트를 포함하는 다운로드 서버의 폴더를 가리키도록 편집합니다.
3. (선택 사항) 필요하지 않은 모든 설치 프로그램을 제거합니다.

### 직접 TableauAutoUpdate.xml 파일 만들기

고유한 TableauAutoUpdate.xml 파일을 만들어 사용하려면 다음 단계를 완료해야 합니다.

1. 필요한 정보 수집
2. 해시 파일 생성
3. TableauAutoUpdate.xml 파일 만들기
4. 파일 위치를 가리키도록 사용자 컴퓨터 구성

#### 필요한 정보 수집

`TableauAutoUpdate.xml` 파일을 만들려면 먼저 다음과 같은 정보를 수집해야 합니다.

XML 파일의 `_version_` 항목에는 다음이 필요합니다.

- **latestVersion**: 사용자의 컴퓨터에 설치하려는 업데이트의 버전 번호입니다. 이 번호는 Tableau 정보 대화 상자에 표시됩니다. 사용자가 Tableau Desktop을 시작하면 Tableau에서 새 버전을 사용할 수 있는지 여부를 확인합니다.
- **latestVersionPath**: 다운로드 서버에서 설치 프로그램이 들어 있는 폴더의 이름입니다. 아직 없는 경우 서버에서 이 폴더를 만듭니다.
    
    **참고:** 설치 프로그램은 `Downloads/TableauAutoUpdate`에 다운로드됩니다. `Downloads` 폴더가 존재하지 않는 경우에는 `TEMP/TableauAutoUpdate` 폴더에 다운로드됩니다.
- **이름**: `release` 형식의 Tableau Desktop 버전 번호입니다. 2020.2를 예로 들 수 있습니다.
- **releaseNotesVersion**: 사용자에게 설치하도록 제공할 Tableau Desktop 버전 번호이며, `release.maintenance`(X.x.x) 형식입니다. 예를 들어 2020.1.1입니다. 이 매개 변수는 릴리스 정보로 연결되는 올바른 링크를 표시합니다.

XML 파일에서 업데이트하려는 각 제품에 대한 `installer` 요소를 만들어야 합니다.

각 제품 요소에 대해 다음 정보를 수집합니다.

- **hash:**: 설치 프로그램에 사용할 SHA-512 해시를 생성합니다. 이 문자열이 올바르지 않으면 Tableau에서 설치 프로그램을 사용할 수 없습니다. 자세한 내용은 [해시 파일 생성](#hash)을 참조하십시오.
- **name:**: 다운로드할 설치 프로그램 파일의 이름입니다.
- **size**: 바이트 단위 파일 크기입니다.
- **type**: Tableau에서 다운로드할 올바른 설치 프로그램을 찾기 위해 사용하는 미리 정의된 제품 유형입니다. `desktop64`, `desktopMac`, `reader64`, `readerMac`, `public64` 또는 `publicMac` 유형 중 하나를 사용해야 합니다.

#### 해시 파일 생성

SHA512SUM, certutil 같은 유틸리티를 사용하여 각 설치 프로그램에 대한 SHA-512 해시를 생성합니다. 일반적으로 Tableau 실행 파일을 다운로드한 후 로컬에서 해시를 생성하는 것이 더 빠릅니다.

유틸리티마다 작동 방식이 다르기 때문에 명령 프롬프트에서 유틸리티 이름 뒤에 `-h` 또는 `-?` 명령을 입력하여 유틸리티 도움말을 보는 것이 좋습니다.

예: `sha512sum -h`

#### TableauAutoUpdate.xml 파일 만들기

앞서 수집한 정보를 기반으로 `TableauAutoUpdate.xml` 파일을 만듭니다. 각 버전마다 `version` 요소 하나를 만들고, `version` 요소 내에서 업데이트하려는 각 제품에 대한 `installer` 요소 하나를 만듭니다. XML 파일을 다운로드 서버의 루트에 저장합니다.

다음 샘플 XML 파일은 Tableau Desktop 64비트 버전을 2020.2.1로 업데이트합니다. Tableau Desktop 버전 9.2.1 업데이트에 대한 예도 포함되어 있습니다. MacOS에 Tableau를 설치할 때는 .pkg 파일을 사용하십시오. .dmg 파일을 다운로드하는 경우 .dmg를 마운트한 다음 포함된 .pkg 파일을 복사하여 제품을 설치하는 데 사용해야 합니다.

**참고:** 사용 중인 버전이 현재 릴리스된 Tableau Desktop Public Edition 또는 Tableau Reader 버전인 경우(예: Tableau 2020.2) `public_supported="true" reader_supported="true"`로 설정합니다. 사용 중인 버전이 Tableau Desktop Public Edition 또는 Tableau Reader의 이전 버전인 경우(예: Tableau 9.2) `public_supported="false"` 및 `reader_supported="false`"로 설정합니다.

<?xml version="1.0" ?>
<versions xmlns="http://www.tableau.com/schemas/InstallerVersions/V1">
  <version 
        public\_supported="true" 
        reader\_supported="true" 
        showEula="false" 
        releaseNotesVersion="2020.2.1" 
        name="2020.1" 
        latestVersionPath="esdalt/2020.2.1" 
        latestVersion="20202.19.0123.2221" 
        hashAlg="sha512">
    <installer name="TableauDesktop-2020-2-1.pkg" type="desktopMac" 
               size="192202277" hash="_<128-byte\_hash>_"/>
    <installer name="TableauPublicDesktop-64bit-2020-2-1.exe" type="public64" 
               size="147025920" hash="_<128-byte\_hash>_"/>
    <installer name="TableauReader-2020-2-1.pkg" type="readerMac" 
               size="190243904" hash="_<128-byte\_hash>_"/>
    <installer name="TableauPublic-2020-2-1.pkg" type="publicMac" 
               size="186465418" hash="_<128-byte\_hash>_"/>
    <installer name="TableauReader-64bit-2020-2-1.exe" type="reader64" 
               size="167346176" hash="_<128-byte\_hash>_"/>
    <installer name="TableauDesktop-64bit-2020-2-1.exe" type="desktop64" 
               size="186908672" hash="_<128-byte\_hash>_"/>
  </version>
  <version 
        public\_supported="false" 
        reader\_supported="false" 
        showEula="false" 
        releaseNotesVersion="9.2.1" 
        name="9.2" 
        latestVersionPath="esdalt/9.2.1" 
        latestVersion="9200.16.0114.0755" 
        hashAlg="sha512">
    <installer name="TableauDesktop-9-2-1.dmg" type="desktopMac" 
               size="183617138" hash="_<128-byte\_hash>_"/>
    <installer name="TableauDesktop-64bit-9-2-1.msi" type="desktop64" 
               size="177065984" hash="_<128-byte\_hash>_"/>
  </version>
  <version 
        public\_supported="false" 
        reader\_supported="false" 
        showEula="false" 
        releaseNotesVersion="9.1.4" 
        name="9.1" 
        latestVersionPath="esdalt/9.1.4" 
        latestVersion="9100.16.0114.0755" 
        hashAlg="sha512">
    <installer name="TableauDesktop-9-1-4.dmg" type="desktopMac" 
               size="183617138" hash="_<128-byte\_hash>_"/>
    <installer name="TableauDesktop-64bit-9-1-4.msi" type="desktop64" 
               size="177065984" hash="_<128-byte\_hash>_"/>
 </version>
</versions>

### 사용자 컴퓨터 및 다운로드 서버 구성

`TableauAutoUpdate.xml` 파일 만든 후 다음 절차를 수행하여 사용자의 컴퓨터가 파일 위치를 가리키도록 구성합니다.

1. 각 사용자의 컴퓨터에서 `server` 레지스트리 항목을 다운로드 서버를 가리키도록 설정합니다.
    - **Windows:** 환경에서 사용하는 각 제품과 운영 체제 유형(64비트)에 대한 항목을 만듭니다. 다음은 64비트 Tableau Desktop에 대한 항목입니다.
        
        HKEY\_LOCAL\_MACHINE\\SOFTWARE\\Tableau\\Tableau _<version>_\\AutoUpdate
        
        Server = "_<MyDownLoadServerName>_"
        
        예:
        
        HKEY\_LOCAL\_MACHINE\\SOFTWARE\\Tableau\\Tableau 2020.2\\AutoUpdate
        
        Server = "MyCompanyDownloadServer"
    - **Mac:** 다운로드 서버를 나열하도록 각 사용자의 설정 파일을 변경합니다. `defaults` 명령을 사용합니다.
        
        `defaults write com.tableau.Tableau-_<version>_ AutoUpdate.Server "_<MyDownLoadServerName>_"`
        
        예:
        
        defaults write com.tableau.Tableau-2020.2 AutoUpdate.Server "MyCompanyDownloadServer"
2. 다운로드 서버에서 HTTPS를 사용하도록 설정했는지 확인합니다. Tableau는 다운로드 서버에 연결할 때 항상 이름 앞에 `https://` 접두사를 붙입니다.
3. `TableauAutoUpdate.xml`을 다운로드 서버의 루트에 저장합니다.
4. Tableau 설치 프로그램을 `latestVersionPath` 매개 변수에 지정된 다운로드 서버 위치에 업로드합니다.

사용자에게 제공할 새 릴리스가 있을 때마다 `TableauAutoUpdate.xml`을 업데이트합니다.
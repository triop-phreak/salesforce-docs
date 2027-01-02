---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 657b2c109add7b9040696aad4d49a7981bf022fb602eeff0672bb6d4722abe3d
title: Bridge 클라이언트 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_client.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b86d30b8adff3b00db62020d8dc31488ba69f90ba90a2219d9e892b85013605
description: Understand the Tableau Bridge client and its requirements for Windows and Linux.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge 클라이언트 정보

이 항목에서는 Bridge 클라이언트 자체와 이를 실행하고 사용하기 위한 요구 사항에 대해 설명합니다. 대부분의 경우 이 클라이언트를 설치하고 관리하는 것은 사이트 관리자의 책임입니다.

**참고**: OAuth 연결을 위한 일회용 새로 고침 토큰(일회성 새로 고침 토큰, 순환식 새로 고침 토큰 또는 새로 고침 토큰 순환이라고도 함) 지원 기능은 Tableau Cloud 2025.2(2025년 여름) 릴리스에서 추가되었으며, Tableau Server 2025.3 릴리스에서도 추가되었습니다(데이터 원본 공급자의 IDP가 토큰을 지원하는 경우). 이러한 기능은 Tableau Cloud에 대한 Tableau Bridge 연결에서는 아직 지원되지 않습니다. 연결에 외부 OAuth 구성을 사용하는 경우 자세한 내용은 GitHub에서 [OAuth 구성 및 사용 설명서(영문)](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth 구성 문서")를 참조하십시오.

## Linux 및 Windows용 클라이언트 개요

- Tableau Cloud과 사설망 데이터 간의 연결을 사용하도록 설정하려면 Bridge 클라이언트가 필요합니다.
- 연결된 클라이언트 옵션은 Tableau Bridge 클라이언트가 자동으로 실행될 수 있도록 사이트에서 사용되어야 하며, 사용하도록 설정된 경우 Tableau 인증과 함께 다단계 인증을 지원해야 합니다.
- 클라이언트 세션은 Bridge 클라이언트에서 Tableau Cloud로 로그인한 후 생성된 새로 고침 토큰으로 관리됩니다. 새로 고침 토큰은 14일 내에 사용되지 않으면 만료됩니다. 새로 고침 토큰이 만료된 후에는 Tableau Cloud에 새로 로그인해야 합니다. 새로 고침 토큰이 정기적으로 사용되면 만료 기간은 사이트가 활성화된 시점에 따라 달라집니다. 2023년 6월(Tableau 2023.2) 이후에 활성화된 사이트에서 생성된 새로 고침 토큰은 180일 후에 만료됩니다. 다른 모든 사이트에서 생성된 새로 고침 토큰은 1년 후에 만료됩니다.
- Windows의 경우 컴퓨터에 클라이언트를 하나만 설치할 수 있습니다. Linux의 경우 클러스터 내의 컨테이너당 하나의 클라이언트만 설치할 수 있습니다.
- 클라이언트가 실행되고 있는 컴퓨터에 적절한 데이터베이스 드라이버가 설치되어 있어야 합니다.
- 추출 연결의 경우 클라이언트에서 Tableau Cloud에 로그인하는 사용자에게는 Creator 또는 Explorer(게시 가능) 역할이나 두 사이트 관리자 역할 유형인 사이트 관리자 Creator 또는 사이트 관리자 Explorer 중 하나가 있어야 합니다. 사용자가 사이트 관리자가 아닌 경우에는 콘텐츠 소유자여야 합니다.
- 라이브 연결의 경우 클라이언트에서 Tableau Cloud에 로그인하는 사용자에게는 두 사이트 관리자 역할 유형인 사이트 관리자 Creator 또는 사이트 관리자 Explorer 중 하나가 있어야 합니다.
- 라이브 연결을 유지하려면 공용 인터넷에서 Tableau 콘텐츠가 연결하는 데이터베이스에 _액세스할 수 없습니다_.

### Linux Bridge 클라이언트 정보

Linux의 컨테이너 내에 Tableau Bridge 클라이언트를 배포할 수 있습니다. Linux에서 Bridge를 사용하려면 사용자 지정된 Docker 이미지를 만들고 RPM 패키지를 설치한 다음 컨테이너 이미지 내부에서 Bridge를 실행해야 합니다. [Linux 컨테이너용 Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_linux_install.htm)를 참조하십시오.

### Windows Bridge 클라이언트 정보

클라이언트가 실행되고 있는 경우 설치되어 있는 컴퓨터의 Windows 시스템 트레이에서 액세스할 수 있습니다.

![온라인 데이터 원본에 대한 Tableau Bridge 연결입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_client_overview.png)

클라이언트는 다음과 같은 부분으로 구성되어 있습니다.

1. **클라이언트 이름**: 클라이언트가 설치되어 있는 컴퓨터의 이름이기도 합니다.
2. **연결 상태**: 클라이언트가 Tableau Cloud에 연결되어 있는지 여부를 나타냅니다.
3. **사이트**: 클라이언트가 등록된 Tableau Cloud 사이트입니다.
4. **설정 메뉴**: 오류 보고서를 사용하지 않도록 설정하고 사이트에서 클라이언트 연결을 해제하는 옵션이 포함되어 있습니다.
5. **데이터 원본**: 기본적으로 이 영역에 사이트 전체에서 클라이언트에 의해 부하 분산(풀링)되는 라이브 쿼리 목록이 표시됩니다. 이 목록에는 Bridge(레거시) 일정을 사용하여 이 특정 클라이언트에 할당된 데이터 원본도 포함되어 있습니다.
    
    **참고:** 이 목록에는 Bridge 새로 고침 일정에 따라 새로 고쳐지는 데이터 원본 또는 가상 연결이 표시되지 않습니다. Bridge 새로 고침 일정을 사용하여 새로 고쳐지는 데이터 원본 또는 가상 연결을 확인하려면 작업 페이지로 이동하고 Bridge 새로 고침에 대해 필터링합니다.
6. **풀링 상태**: 데이터 원본이 클라이언트 풀의 일부인지 여부가 표시됩니다.
    - 라이브: 라이브 상태는 데이터 원본에 라이브 연결이 있으며 데이터 원본이 클라이언트 풀의 일부임을 나타냅니다. **참고:** 라이브 연결이 포함된 가상 연결은 이 목록에 표시되지 않습니다.
    - 공백: 공백 상태는 클라이언트가 풀의 일부가 아님을 나타냅니다. 이것은 데이터 원본이 Bridge(레거시) 일정을 사용하기 때문입니다.
7. **레거시 옵션**: 이러한 옵션은 연결 정보를 편집하거나 확인하고, 일정으로 이동하기 위해 마우스오버 시 표시되고 Bridge(레거시) 일정을 사용하는 데이터 원본의 경우 마우스오버 시 수동 새로 고침을 실행합니다.
8. **클라이언트 모드**: 클라이언트가 Windows 응용 프로그램 또는 서비스로 실행되고 있는지를 나타냅니다. 자세한 내용은 아래의 섹션을 참조하십시오.

### 추출 연결을 위한 Windows 요구 사항

- 추출을 새로 고치려면 클라이언트를 Windows 서비스 또는 응용 프로그램으로 실행하면 됩니다.
- 클라이언트를 응용 프로그램으로 실행되도록 설정한 경우 컴퓨터가 켜져 있고 Windows 사용자가 로그온하여 Bridge를 실행하는 동안에만 새로 고침이 완료됩니다.
    
    컴퓨터가 꺼지거나, 사용자가 Windows에서 로그오프하거나, 사용자가 클라이언트를 종료한 경우 해당 클라이언트에서 (풀을 통해 또는 수동으로) 실행되는 데이터 원본 또는 가상 연결에 대한 업데이트가 Tableau Cloud에 연결될 수 없으며 사용자가 다시 로그인하기 전에는 데이터 원본 또는 가상 연결이 새로 고쳐지지 않습니다. 이 기간 중에 콘텐츠 소유자는 Tableau Cloud에서 새로 고침 실패 알림 이메일을 받게 됩니다. 자세한 내용은 [Bridge를 통한 데이터 새로 고침 중지](https://help.tableau.com/current/online/ko-kr/to_sync_signout_unlink.htm)를 참조하십시오.
- 파일 기반 데이터 원본의 새로 고침이 문제없이 완료되게 하려면 서비스로 실행되도록 설정된 클라이언트가 원본 파일의 매핑된 드라이브 경로가 아닌 전체 UNC 경로를 참조해야 합니다. 예를 들어 “C:\\Data\\file.csv” 대신 “\\\\filesrv\\Data\\file.csv”를 사용합니다.
    
    응용 프로그램으로 실행되도록 설정된 클라이언트인 경우에도 클라이언트가 전체 UNC 경로를 참조하는 것이 좋습니다. 자세한 내용은 [데이터 원본의 파일 경로 변경](https://help.tableau.com/current/online/ko-kr/to_sync_client_settings.htm#file-path)을 참조하십시오.

### 라이브 연결을 위한 Windows 요구 사항

- 라이브 쿼리를 실행하려면 클라이언트를 Windows 서비스 또는 응용 프로그램으로 실행하면 됩니다.

- 각 Tableau Cloud 사이트에는 라이브 연결을 유지 관리하는 여러 클라이언트가 있을 수 있습니다. 또한 추출 새로 고침에도 이러한 클라이언트를 사용할 수 있습니다.
- 클라이언트를 응용 프로그램으로 실행되도록 설정한 경우 컴퓨터가 켜져 있고 Windows 사용자가 로그온하여 Bridge를 실행하는 동안에만 라이브 쿼리가 실행될 수 있습니다.
    
    컴퓨터가 꺼지거나, 사용자가 Windows에서 로그오프하거나, 사용자가 클라이언트를 종료한 경우 데이터 원본 또는 가상 연결에 대한 업데이트가 Tableau Cloud에 도달할 수 없으며 콘텐츠를 최신 상태로 유지할 수 없습니다.

### 응용 프로그램 및 서비스 모드

클라이언트는 응용 프로그램 모드와 서비스 모드 중 하나에서 작동할 수 있습니다.

클라이언트가 실행할 수 있는 모드는 클라이언트를 실행하는 데 사용된 Windows 사용자 계정, 클라이언트가 등록된 Tableau Cloud 사이트 설정 및 일반적인 데이터 새로 고침 요구 사항에 따라 달라집니다.

- **응용 프로그램:** 클라이언트가 응용 프로그램 모드로 실행되도록 설정된 경우 Windows _응용 프로그램_으로 실행됩니다.
    
    이 모드에서 클라이언트는 전용 사용자가 Windows에 로그온한 동안 사설망 데이터에 연결하는 콘텐츠에 대한 라이브 쿼리 및 예약된 새로 고침을 활용할 수 있습니다. 전용 사용자가 Windows에서 로그오프하면 클라이언트가 라이브 쿼리를 유지할 수 없고 일정에 따라 추출을 새로 고칠 수 없습니다.
- **서비스:** 클라이언트가 서비스 모드로 실행되도록 설정된 경우 Windows _서비스_로 실행됩니다.
    
    이 모드에서 클라이언트는 사용자가 Windows에서 로그아웃한 경우에도 지속적으로 실행됩니다. Windows 사용자 계정은 서비스 모드에서 클라이언트를 실행하려면 로컬 관리자 그룹의 멤버여야 합니다. 또한 계정은 사용자로 로그온하고 자격 증명을 캐시할 수 있어야 합니다. 이 모드는 라이브 쿼리 및 예약된 새로 고침의 부하를 분산하는 풀링된 클라이언트에 권장됩니다. 서비스 모드가 기본 모드입니다.

모드 지침

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">예약 새로 고침에 대한 추출 연결</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">라이브 연결</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">응용 프로그램 모드</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li colspan="2">클라이언트를 빠르게 설정하고 콘텐츠가 최신 상태로 유지되는지 확인합니다.</li><li colspan="2">클라이언트가 데이터 새로 고침 작업을 수행하는 동안 더 많은 부분을 제어할 수 있습니다.</li><li colspan="2">사용자가 컴퓨터의 로컬 관리자일 필요는 없습니다.</li><li colspan="2">사용자가 Windows에 로그온해야 합니다.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;" rowspan="2">서비스 모드</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li>클라이언트를 한 번만 설정합니다. 컴퓨터를 다시 시작해야 하는 경우 클라이언트가 자동으로 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>에 다시 연결됩니다.</li><li>Windows 사용자 계정이 컴퓨터에서 로컬 관리자 그룹의 멤버여야 합니다. 또한 파일 기반 데이터 원본을 새로 고치려면 계정에 파일 데이터가 호스팅되는 네트워크 공유 드라이브에 대한 도메인 액세스 권한이 있어야 합니다.</li><li>사용자가 Windows에 로그온하지 않아도 됩니다.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>새로 고침의 부하 분산에 권장됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm" class="xref">풀 구성</a>를 참조하십시오.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>라이브 쿼리의 부하 분산에 권장됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm" class="xref">풀 구성</a>를 참조하십시오.</p></td></tr></tbody></table>

### Windows 클라이언트 요구 사항

클라이언트를 실행하고 사용하려면 특정 요구 사항 집합이 충족되어야 할 뿐만 아니라 데이터 새로 고침 작업과 관련된 몇 가지 추가적인 요구 사항이 충족되어야 합니다.

### 핵심 요구 사항

- Microsoft Windows 10 이상, 64비트
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **참고:** Windows Server 2025는 아직 지원되지 않습니다. 자세한 내용은 제품 기술 자료 [Tableau Server가 Windows Server 2025와 호환되지 않음](https://help.salesforce.com/s/articleView?id=004811287&type=1)을 참조하십시오.
- 방화벽 뒤의 전용 컴퓨터에 Bridge 클라이언트를 설치하는 것이 좋습니다.
- 클라이언트가 실행되고 있는 컴퓨터는 동일한 Windows 도메인에 속해야 하며 데이터 원본 또는 가상 연결에 지정된 기초 데이터베이스에 액세스할 수 있어야 합니다.
- 컴퓨터와 Windows 사용자 계정 모두 데이터 원본 또는 가상 연결에 지정된 기초 데이터에 액세스할 수 있어야 합니다.
- Tableau Cloud의 _연결된 클라이언트_ 옵션은 클라이언트가 자동으로 실행될 수 있도록 계속 사용되어야 하며, 사용하도록 설정된 경우 Tableau 인증과 함께 다단계 인증을 지원해야 합니다. 연결된 클라이언트 옵션에 대한 자세한 내용은 [Tableau Bridge에 대한 연결된 클라이언트 요구 사항](https://help.tableau.com/current/online/ko-kr/to_connected_clients.htm#bridge)를 참조하십시오.

자세한 내용은 [풀링 용량](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm#Pooling)을 참조하십시오.

### 서비스 모드의 추가 요구 사항

- **서비스** 모드에서 클라이언트를 실행하려면 Bridge를 실행하는 Windows 사용자 계정이 컴퓨터에서 로컬 관리자 그룹의 멤버여야 합니다. 사용자는 Windows에 로그온되어 있지 않아도 되지만 Windows를 실행하는 컴퓨터는 켜져 있어야 합니다.
- 서비스 모드에서 클라이언트를 사용하고 네트워크 공유 드라이브에서 호스팅되는 파일 데이터에 연결하는 경우 계정에 네트워크 공유 드라이브에 대한 도메인 액세스 권한이 있어야 합니다.

## 서비스 모드로 실행되는 클라이언트 복구

가끔 콘텐츠 연결이 정상적으로 작동하지 않을 수 있습니다. 이 경우 알림이 표시되며 이 알림에는 문제의 원인을 제시하는 정보가 포함됩니다. 그러나 Tableau Cloud 알림에서 문제 해결 정보를 확인할 수 없고, Tableau Bridge를 서비스로 실행하는 경우 복구 명령을 사용하여 연결을 재설정할 수 있습니다.

서비스 모드에서 클라이언트 복구를 지원하려면 Windows 시스템 트레이에서 Bridge 아이콘을 마우스 오른쪽 단추로 클릭하고 복구를 선택합니다. 그러면 서비스가 중지된 후 다시 시작되며 이것으로 충분히 문제를 해결할 수 있습니다.

## 임시 파일

Bridge 임시 파일은 `C:\Users\<username>\AppData\Local\Temp` 폴더에 있습니다.

임시 파일은 Tableau Cloud에 연결할 때 또는 클라이언트를 닫은 후에 주기적으로 제거됩니다.

- 새로 고침 후, `TEMP_*` 파일이 제거됩니다.
- `hyper_` 파일은 Bridge 클라이언트를 닫은 후에 삭제됩니다.
- TableauTemp 폴더는 시스템 요구 사항으로 인해 제거되지 않습니다.

`cleanUpTempDirOnStartUp` 클라이언트 설정은 Bridge 클라이언트가 시작될 때 임시 파일을 제거할지 여부를 결정합니다. false로 설정하면 임시 파일이 제거되지 않습니다.
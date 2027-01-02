---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56d77c4995b3914177f0ff36e20cd94ae756b373d4f7786767261d04574efdb0
title: Bridge 배포 계획
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ecb3831060fc7a9807fc2394802a86096391e0bbcaefd64a921fb75ecd4550d
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge 배포 계획

사이트 관리자가 Tableau Bridge를 처음 설정하거나 업그레이드하는 경우 조직에 맞게 Bridge를 최적화하기 위해 따라야 하는 일련의 추천 항목, 최상의 방법 및 계획 수립 작업이 있습니다.

Bridge의 일반적인 개요에 대해서는 [Bridge를 사용하여 데이터를 최신 상태로 유지](https://help.tableau.com/current/online/ko-kr/qs_refresh_local_data.htm)를 참조하십시오.

Bridge를 배포하기 전에 사이트 관리자는 도움이 되는 다음과 같은 정보를 검토하여 Bridge의 다양한 구성 요소를 이해하고 이러한 구성 요소가 함께 작동하는 방식과 Bridge 배포에 영향을 주는 방식을 이해해야 합니다.

### Bridge 소프트웨어

Bridge는 추가 비용 없이 제공되는 독립 실행형 소프트웨어로 Tableau Cloud에서 사용할 수 있습니다.Bridge는 방화벽 뒤에 설치하여 사설망 데이터와 Tableau Cloud 간을 연결할 수 있는 씬 클라이언트입니다.

최신 보안 및 기능 업데이트를 활용하려면 항상 [다운로드](https://www.tableau.com/ko-kr/support/releases/bridge) 페이지에서 최신 버전의 Bridge 클라이언트를 설치하십시오.자세한 내용은 [Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm) 항목을 참조하십시오.

대부분의 경우 조직에서 여러 클라이언트 또는 클라이언트 풀의 설치와 관리를 담당하게 됩니다.

- 클라이언트는 한 번에 한 사이트에만 등록할 수 있습니다.
- 한 사이트에 등록할 수 있는 클라이언트 수에는 제한이 없습니다.

### 데이터베이스 드라이버

사설망 데이터와 Tableau Cloud 간의 연결을 지원하기 위해 Bridge에는 일부 데이터베이스와 통신하기 위한 드라이버가 필요합니다.일부 드라이버 소프트웨어는 클라이언트와 함께 설치됩니다.다른 드라이버 소프트웨어는 별도로 다운로드하여 설치해야 합니다.자세한 내용은 Bridge 설치 항목의 [Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm#database-drivers) 섹션을 참조하십시오.

### 풀링 용량

기본적으로 데이터 새로 고침 작업, 라이브 쿼리 및 Bridge 새로 고침 일정에 따라 새로 고쳐지는 추출 연결을 사용하는 데이터 원본 또는 가상 연결은 풀의 사용 가능한 클라이언트 간에 배포되어 부하가 분산됩니다.Tableau Cloud는 각 작업을 풀의 연결된 클라이언트 중 하나로 보냅니다.어떤 클라이언트가 작업을 실행할지는 선택할 수 없습니다.**연결 끊김**으로 표시된 클라이언트는 작업을 수신하지 않습니다.

| 데이터 새로 고침 작업 | 풀링 지원 | 동시 용량 |
| --- | --- | --- |
| 라이브 쿼리 | 예 | 클라이언트당 라이브 쿼리 16개 |
| 추출 연결 - Bridge 새로 고침 일정(게시된 데이터 원본) | 예 | 클라이언트당 새로 고침 10개([구성 가능](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#poolcapacity)) |
| 추출 연결 - Bridge 레거시 일정 | 아니요 |  클라이언트당 새로 고침 1개 |

라이브 쿼리 동시성에 대한 참고 사항:

- 클라이언트당 16개의 라이브 쿼리 용량은 기본 설정이며 고객이 구성할 수 있는 설정이 아닙니다.
- 클라이언트가 이 제한에 도달하면 추가로 들어오는 요청은 해당 클라이언트의 큐에서 대기합니다. 거부되거나 다른 클라이언트에 다시 할당 또는 이동되지 않습니다.
- Tableau Cloud는 현재 클라이언트 부하와 관계없이 풀의 연결된 클라이언트 중에서 선택합니다.
- 별도의 사이트별 제한도 배포에 동시 적용됩니다.

Bridge는 수직 및 수평 확장을 지원하도록 설계되었습니다.Bridge 배포를 구성할 때 다음 사항을 고려하십시오.

- 비교적 높은 사양의 컴퓨터에서 소규모 클라이언트 풀을 실행하는 경우 각 클라이언트를 수직 확장하여 더 많은 예약된 새로 고침 작업을 동시에 실행할 수 있습니다.
- 비교적 낮은 사양의 컴퓨터에서 대규모 클라이언트 풀을 실행하는 경우 각 클라이언트는 훨씬 적은 수의 새로 고침 작업을 동시에 실행하지만 여전히 각 클라이언트는 전체 풀에 대해 높은 처리량과 용량을 제공합니다.

Tableau 사이트 용량에 대한 자세한 내용은 [동시 작업 용량](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm#concurrent-jobs-capacity)을 참조하십시오.

### 데이터 액세스 및 인증

데이터 원본 또는 가상 연결이 연결하는 기초 데이터에는 대개 인증이 필요합니다.인증이 필요한 경우 게시자 또는 소유자가 데이터베이스 자격 증명을 가져오는 방법을 구성할 수 있습니다.

데이터 원본의 경우

데이터 원본에 대한 인증 구성 옵션은 사용자에게 확인 또는 내장된 비밀번호입니다.

데이터 원본이 사용자에게 확인으로 설정되어 있는 경우 데이터베이스 자격 증명이 연결과 함께 저장되지 않습니다.즉, 데이터 원본(또는 데이터 원본을 사용하는 통합 문서)을 여는 사용자가 고유한 데이터베이스 자격 증명을 입력하여 데이터에 액세스해야 합니다.데이터 원본이 내장된 비밀번호로 설정되어 있는 경우 데이터베이스 자격 증명이 연결과 함께 저장되고 데이터 원본(또는 데이터 원본을 사용하는 통합 문서)에 액세스하는 모든 사용자에게 사용됩니다.자세한 내용은 [게시된 데이터 액세스를 위한 자격 증명 설정](https://help.tableau.com/current/pro/desktop/ko-kr/publishing_sharing_authentication.htm)을 참조하십시오.

**가상 연결의 경우**

데이터베이스 자격 증명이 가상 연결의 연결에 저장되며 가상 연결에 액세스하는 모든 사용자가 이 자격 증명을 사용합니다.

### 콘텐츠 관리

대부분의 경우 사이트 관리자가 Bridge 클라이언트를 소유하고 관리합니다.콘텐츠 소유자는 게시부터 데이터베이스 자격 증명 및 새로 고침 일정 업데이트에 이르기까지 작업에 필요한 데이터 원본 또는 가상 연결을 직접 관리합니다.

### 시간 초과 제한

Tableau Cloud(Bridge가 아님)는 15분의 시간 제한을 적용합니다.이 제한은 라이브 쿼리 및 EDS(내장된 데이터 원본) 추출 새로 고침의 각 요청에 적용되며 Bridge 클라이언트 큐에서 대기한 시간도 포함합니다.한 사용자 세션에 여러 개별 요청이 포함될 수 있으므로 전체 세션은 더 오래 실행될 수 있습니다.이 15분 제한은 기본 시간 초과가 24시간(클라이언트에서 구성 가능)인 PDS(게시된 데이터 원본) 추출 새로 고침에는 적용되지 않습니다.

15분 제한에 도달한 경우:

- 인터페이스에 시간 초과 오류가 표시됩니다.
- Tableau Cloud가 응답 대기를 중지합니다.그러나 기초 데이터베이스에서 실행 중인 쿼리를 취소하거나 중지하지는 않습니다.
- 쿼리는 데이터베이스에서 계속 실행되며 완료될 때까지 Bridge 클라이언트 용량을 사용합니다.
- 쿼리가 최종적으로 결과를 반환하면 늦게 처리된 결과는 삭제됩니다.

자세한 내용은 [Bridge 클라이언트 설정 변경](https://help.tableau.com/current/online/ko-kr/to_sync_change_computer_site.htm#timeout)을 참조하십시오.

### 하드웨어 추천 항목

다음 표에서는 Bridge를 실행하는 가상 환경에 대한 하드웨어 지침을 보여줍니다.이러한 지침은 각 클라이언트를 병렬로 실행하는 데 필요한 동시 새로 고침 횟수를 기반으로 합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">클라이언트당 병렬로 실행되는 새로 고침 수</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16GB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32GB</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150GB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300GB</td></tr></tbody></table>

**디스크 공간 고려 사항**

필요한 여유 공간은 Bridge 클라이언트에서 병렬로 만들어지는 데이터 추출(.hyper 파일)의 총 크기에 따라 결정됩니다.이 프로세스는 Tableau Desktop에서 추출을 만드는 것과 유사하며, 추출 파일은 디스크에 임시로 저장되어야 합니다.

디스크 공간을 계획하려면 동시에 새로 고칠 것으로 예상되는 데이터 원본의 최대 크기를 계산하십시오.시스템 드라이브에 임시 파일을 저장할 수 있도록 해당 크기 이상의 여유 공간과 버퍼를 확보해야 합니다.

Windows 기반 Tableau Bridge의 경우 임시 디스크 사용량은 계획 시 중요한 고려 사항입니다.아래의 [Windows를 위한 디스크 공간 계획](#disk-windows) 섹션을 참조하십시오.

**가상 환경**

적합한 기초 Windows 운영 체제 및 최소 하드웨어 요구 사항으로 구성된 모든 Tableau 제품은 가상 환경에서 작동합니다.

- Amazon EC2
- Citrix 환경(비스트리밍)
- Google Cloud Platform
- Microsoft Azure
- Microsoft Hyper-V
- Parallels
- VMware

## Linux 배포

Linux에서 Bridge를 사용하려면 사용자 지정된 Docker 이미지를 만들고 RPM 패키지를 설치한 다음 컨테이너 이미지 내부에서 Bridge를 실행해야 합니다.Linux 기반 Bridge 프로젝트는 Red Hat 및 Amazon Linux에서 지원됩니다.자세한 내용은 [Linux 컨테이너용 Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_linux_install.htm)를 참조하십시오.

## **Windows 배포**

방화벽 뒤의 컴퓨터에 Bridge 클라이언트를 설치하는 것이 좋습니다.컴퓨터당 하나의 Bridge 클라이언트만 실행하고 서비스 모드로 구성해야 합니다.동일한 컴퓨터에서 여러 클라이언트를 실행하지 마십시오.여기에는 별도의 Windows 사용자 계정에서 로그인하거나 서로 다른 Tableau Cloud 계정을 사용하는 경우도 포함됩니다.그렇게 하면 클라이언트가 불안정해지고 예기치 않은 서비스 종료가 발생합니다.

**참고:** 서로 다른 Windows 사용자 계정에서 여러 클라이언트를 실행하면 Tableau Cloud는 컴퓨터 이름에 번호(예: MYPC\_1)를 추가하여 각 클라이언트를 별도 클라이언트로 표시하며 둘 다 연결됨으로 표시될 수 있습니다.이러한 현상이 나타나면 **서비스 모드** 배포와의 충돌을 방지하기 위해 모든 보조 사용자 계정에서 로그아웃하고 Bridge를 닫아야 합니다.

- Microsoft Windows 10 이상, 64비트
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **참고:** Windows Server 2025는 아직 지원되지 않습니다. 자세한 내용은 제품 기술 자료 [Tableau Server가 Windows Server 2025와 호환되지 않음](https://help.salesforce.com/s/articleView?id=004811287&type=1)을 참조하십시오.
- CPU는 SSE4.2 및 POPCNT 명령 집합을 지원해야 합니다.

자세한 내용은 [Windows 클라이언트 요구 사항](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#reqs)을 참조하십시오.[Windows 클라이언트 요구 사항](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#reqs)

### Windows를 위한 디스크 공간 계획

Windows에서 Tableau Bridge를 배포할 때 디스크 공간 계획에서 가장 중요한 고려 사항은 Tableau Bridge 응용 프로그램이 설치된 위치와 관계없이 시스템 드라이브(일반적으로 C:)에 충분한 여유 공간을 확보하는 것입니다.

- 기본 동작: 모든 파일을 선택한 설치 드라이브로 이동하는 Tableau Server와 달리 Tableau Bridge 클라이언트는 실행 중인 사용자의 기본 Windows 프로필 설정을 사용합니다.
- 위치별 사용률: 추출 새로 고침에 필요한 상당한 디스크 공간은 임시(TEMP/TMP) 파일과 내 Tableau Bridge 리포지토리 폴더에 사용됩니다.
- 시스템 드라이브 종속성: Windows 관리자가 사용자의 기본 프로필 설정을 명시적으로 변경하지 않은 경우, Bridge 클라이언트가 별도의 드라이브(예: D:)에 설치되어 있더라도 TEMP 디렉터리와 사용자 프로필은 시스템 드라이브(예: C:)에 저장됩니다.

시스템 드라이브(C:)는 TEMP/TMP 폴더의 기본 위치이므로 추출을 만드는 동안 생성되는 임시 파일을 처리할 수 있는 충분한 디스크 여유 공간이 있는지 항상 확인하십시오.

### Windows에 필요한 계정

Bridge 배포에 필요한 두 유형의 계정은 Windows 서비스 계정과 Tableau Cloud 계정입니다.

**Windows 서비스 계정**

Bridge 클라이언트는 응용 프로그램 모드와 서비스 모드 중 하나로 실행할 수 있습니다.클라이언트를 서비스 모드로 실행하려면 '사용자로 로그온' 권한이 있는 Windows 서비스 계정이 필요합니다.서비스 모드를 사용하면 전용 사용자가 로그온하지 않아도 클라이언트가 계속 실행됩니다.1) 사설망 데이터에 대한 라이브 연결이 있는 데이터 원본 또는 가상 연결 및 2) 클라이언트 부하 분산(풀링)을 지원하려면 서비스 모드가 권장됩니다.각 모드에 대한 자세한 내용은 [Bridge 클라이언트 정보](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm)를 참조하십시오.

**참고:** 단일 Windows 서비스 계정으로 10개 이하의 클라이언트를 실행하는 것이 좋습니다.

**Tableau Cloud 계정**

Tableau Cloud에서는 로그인하여 클라이언트를 관리하는 사용자별로 클라이언트를 인증합니다.따라서, 클라이언트와 Tableau Cloud 사이트 모두에서 풀의 클라이언트 추가나 제거와 같은 특정 관리 작업을 수행하려면 Tableau Cloud 사이트 관리자 계정이 필요합니다.

Bridge를 관리하려면 다음 사이트 역할 중 하나가 필요합니다.

- 사이트 관리자 Creator
- 사이트 관리자 Explorer

관리자가 아닌 사이트 역할, Creator 및 Explorer는 데이터 원본을 게시하고, 데이터를 새로 고치며, Bridge를 사용하여 Tableau Cloud과 사설망 데이터 간의 라이브 및 추출 연결을 촉진할 수 있습니다.가상 연결을 게시하고 Bridge로 데이터를 새로 고치려면 Creator 또는 Explorer 역할과 Data Management가 필요합니다.

#### 용량 예약

Bridge 클라이언트에서는 쉽게 연결하고 연결을 끊을 수 있으므로 예상된 데이터 새로 고침 워크로드 전에 스크립트를 활용하여 Bridge 용량(즉, 실행 중인 클라이언트 컴퓨터의 수)을 예약할 수 있습니다.

예를 들어 AWS의 가상 컴퓨터에서 Bridge 클라이언트를 실행하는 경우 다음 AWS 리소스에서 예약을 시작하는 데 도움이 되는 정보를 찾을 수 있습니다. 

- [AWS Instance Scheduler(영문)](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [AWS Instance Scheduler를 사용하여 인스턴스를 중지 및 시작하려면 어떻게 해야 합니까?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [Lambda를 사용하여 Amazon EC2 인스턴스를 정기적으로 중지하고 시작하려면 어떻게 해야 하나요?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Windows에 새 Bridge 배포

Bridge를 배포하려면 다음을 수행합니다.

1. 각 컴퓨터에서 Windows 서비스 계정을 사용하여 로그온하고 최신 클라이언트를 설치합니다.
2. 설치 후 Tableau Cloud 사이트 관리자 자격 증명을 사용하여 클라이언트에 로그인하고 클라이언트가 [서비스 모드(기본적으로 설정됨)에서 실행](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm)되고 있는지 확인합니다.
3. 브라우저를 열고 사이트 관리자 자격 증명을 사용하여 Tableau Cloud에 로그인하고 Bridge 설정 페이지로 이동하여 다음을 확인합니다.
    
    1. [설치된 클라이언트가 사이트에 적절하게 연결되어 있습니다.](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [클라이언트는 클라이언트 풀의 일부입니다.](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. Bridge와 연결된 데이터 원본 관리 뷰를 사용하여 Bridge 라이브 쿼리를 [모니터링](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks)하고 Tableau Cloud의 작업 페이지에서 작업을 새로 고칩니다.

## 기존 Bridge 배포 업그레이드

이전 릴리스와 마찬가지로 이번 릴리스의 엔터프라이즈 개선 사항은 기존 Bridge 배포를 보완하도록 설계되었습니다.다른 배포에서와 같이 아래의 단계를 수행하는 것이 좋습니다.

**참고:** 

- 기본 풀이 있는 사이트는 특정 사설망에 액세스하도록 구성될 수 없습니다.이 풀의 액세스 범위를 줄이고 고급 예약 기능을 사용하려면 새 풀을 만들고 특정 도메인에 매핑하는 것이 좋습니다.자세한 내용은 [2단계: 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#step2)를 참조하십시오.
- Bridge 풀은 특정 도메인의 데이터에 매핑되어 이러한 데이터를 새로 고치므로 여러 도메인에 대한 연결을 포함하는 추출 데이터 원본을 다음 방법 중 하나를 사용하여 업데이트하는 것이 좋습니다.
    
    - 기초 데이터 위치를 통합하여 연결을 동일한 도메인에 유지
    - 라이브 쿼리를 사용하도록 각 연결의 연결 유형을 변경
    - 각 연결을 데이터 원본으로 변환
    - 도메인 간에 트래픽을 전달하도록 프로젝트 범위 라우팅 규칙 구성.자세한 내용은 [라우팅 규칙 관리](https://help.tableau.com/current/online/ko-kr/routing_rules.htm)를 참조하십시오.
- 1) Mac에서 Tableau Desktop을 사용하는 경우, 2) Windows 네트워크 파일 공유에서 파일 기반 데이터 원본을 게시한 다음 3) Bridge 새로 고침 일정을 구성하는 경우 새로 고침이 실패합니다. 이 파일 기반 데이터 원본이 조직의 업무상 중요한 리소스인 경우 Bridge 레거시 일정을 대신 구성하는 것이 좋습니다. 자세한 내용은 [Bridge 레거시 일정 설정](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#Set)을 참조하십시오.
- Bridge 레거시 일정이 이미 구성되어 있고 특정 클라이언트에 연결되어 있는 기존 데이터 원본은 모든 파일 기반 데이터 원본을 포함하여 계속해서 예상대로 실행됩니다. **중요:** 버전 2025.2에서 Bridge 레거시 일정이 더 이상 지원되지 않을 예정입니다. 원활한 전환을 위해 Bridge 새로 고침 일정을 사용하는 것이 좋습니다. 자세한 내용은 [Bridge 레거시 일정을 Bridge 새로 고침 일정으로 마이그레이션](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#migrate)을 참조하십시오.

### 업그레이드 단계

1. 새로운 클라이언트를 추가합니다.
2. 새 풀을 만들고 도메인을 풀에 매핑한 후 버전 클라이언트를 풀에 할당합니다.
    
    [2단계: 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#step2), [3단계: 풀의 라우팅 규칙 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#step3) 및 [4단계: 클라이언트를 풀에 추가](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#step4)에 설명된 절차를 수행합니다.
3. Bridge 레거시 일정이 있는 경우 데이터 원본 소유자에게 (레거시) 일정을 변환하도록 요청합니다.[Bridge 레거시 일정을 Bridge 새로 고침 일정으로 마이그레이션](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules)을 참조하십시오.
    
    > [!IMPORTANT]
    > 
    > **중요:** 데이터 원본 소유자는 일상적인 업무에 영향이 가장 적은 추출 데이터 원본에 대한 새로 고침 일정을 변환하는 것부터 프로세스를 시작하는 것이 좋습니다.Bridge 레거시 일정을 Bridge 새로 고침 일정으로 변환하면 기존 새로 고침 일정이 즉시 삭제되기 때문입니다.
4. 기존 클라이언트를 업그레이드합니다.자세한 내용은 [Bridge 설치](https://help.tableau.com/current/online/ko-kr/to_bridge_install.htm#upgrade)를 참조하십시오.
5. 기존 클라이언트를 풀에 추가합니다.

업그레이드한 후 업그레이드된 클라이언트가 Window 서비스로 실행되고 있는지 확인한 다음 해당 클라이언트를 풀에 추가합니다.자세한 내용은 [4단계: 클라이언트를 풀에 추가](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#step4)를 참조하십시오.

## 이 섹션의 다른 문서
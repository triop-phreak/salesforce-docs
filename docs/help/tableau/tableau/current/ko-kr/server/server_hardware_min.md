---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3e8e0bb4aeacc2104b26341377ed4534a36c0cf79acfb1eff6776afad95edd8
title: Tableau Server의 최소 하드웨어 요구 사항 및 권장 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 339df8e92249a34354401d32be74dd6f7918a02ab8b51316319980b1de565d6c
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server의 최소 하드웨어 요구 사항 및 권장 사항

물리적 하드웨어와 가상 컴퓨터(VM)를 포함하여, Tableau Server를 실행하는 모든 컴퓨터에 다음과 같은 최소 하드웨어 요구 사항 및 권장 사항이 적용됩니다.

- **설치 최소 요구 사항**은 Tableau Server를 설치하기 위해 컴퓨터에 존재해야 하는 최소 하드웨어를 반영합니다. 이러한 값을 가진 서버에서는 테스트 중이라도 Tableau Server를 실행하지 않는 것이 좋습니다. 라이선스를 취득하여 현재 사용 중인 기능에 따라 성능 저하 및 비현실적인 경험을 경험하게 될 수 있습니다. 특정 경우 최소 20GB의 메모리가 없으면 Tableau Server가 시작되지 않을 수 있습니다.
    
    프로토타입 및 PoC(개념 증명) 배포의 경우 Tableau Cloud를 사용하는 것이 좋습니다. 이렇게 하면 적정 크기의 하드웨어서 Tableau Server를 경험할 기회를 얻게 됩니다.
- **프로덕션 환경의 최소 권장 사항**은 최소 설치 요구 사항보다 높으며 대부분의 프로덕션 노드에 설치할 때 사용해야 하는 최소 하드웨어 구성을 나타냅니다. 컴퓨터가 최소 설치 요구 사항을 충족하지만 최소 권장 사항을 충족하지 못하는 경우 설치 프로그램에서 경고가 나타나지만 설치를 계속할 수 있습니다. 백그라운더 또는 Prep과 같은 특정 작업 및 프로세스에 대한 전용 노드의 경우 이 최소 권장 사항을 충족하지 않는 서버를 사용할 수 있는 경우도 있습니다.
    
    여기에 나열된 최소 권장 사항은 일반적인 지침입니다. 그러나 사용자 환경에 대한 권장 사항은 다를 수 있습니다. 자세한 내용은 [권장 기준 구성](https://help.tableau.com/current/server/ko-kr/server_baseline_config.htm) 항목의 [하드웨어 권장 사항 섹션](https://help.tableau.com/current/server/ko-kr/server_baseline_config.htm#hardware-recommendations)을 참조하십시오.

또한 데이터베이스 또는 응용 프로그램 서버와 같이 리소스 사용량이 많은 응용 프로그램을 함께 실행해야 하는 물리적 컴퓨터나 공유 리소스를 사용하는 VM 인스턴스에 Tableau Server를 설치해서는 안 됩니다.

**참고**: 최소 요구 사항을 충족하지만 적어도 8개 코어와 16GB 시스템 메모리가 있지 않은 컴퓨터에 Tableau Server를 설치하면 설치되는 모든 프로세스의 기본 수가 프로세스당 하나로 줄어들며, 이것은 의도된 동작입니다. 프로세스에 대한 자세한 내용은 [서버 프로세스 제한](https://help.tableau.com/current/server/ko-kr/distrib_process.htm)을 참조하십시오.

Linux에서 Tableau Server를 사용하려고 하십니까? [Tableau Server의 최소 하드웨어 요구 사항 및 권장 사항](https://help.tableau.com/current/server-linux/ko-kr/server_hardware_min.htm "새 브라우저 탭에서 항목이 열림")을 참조하십시오.

## 최소 설치 하드웨어 요구 사항

PoC(개념 증명) 테스트 또는 프로토타입을 수행할 때는 Tableau Cloud를 사용할 것을 강력히 권장합니다. 이렇게 하면 충분한 리소스가 있는 시스템에서 작업을 수행하는 것이 보장됩니다.

Tableau Server를 설치하거나 업그레이드하려는 컴퓨터는 최소 하드웨어 설치 요구 사항을 충족해야 합니다. 설치 프로그램에서 다음 요구 사항을 충족하지 못하는 컴퓨터라고 확인되면 Tableau Server를 설치할 수 없게 됩니다. 이러한 요구 사항을 충족한다고 해서 Tableau Server 테스트 시 우수한 경험이 보장되지는 않습니다.

설치 프로그램에서 하드웨어를 확인하는 방법에 대한 자세한 내용은 [컴퓨터 하드웨어 결정](#Determin)을 참조하십시오.

**최소 하드웨어 요구 사항**

이는 Tableau Server를 설치하는 데 필요한 최소 요구 사항이므로 성공적인 테스트 또는 사용을 보장하지는 않습니다. 프로덕션 최소 권장 사항에 대해서는 [최소 프로덕션 하드웨어 권장 사항](#MinRecs)을 참조하십시오.

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 8%;"><col style="width: 10%;"><col style="width: 6%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><em>프로세서</em></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>디스크의 여유 공간</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><ul><li>64비트(x64 칩셋)</li><li>SSE4.2 및 POPCNT 명령 집합을 지원해야 함</li><li>ARM 기반 프로세서는 지원되지 않음</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>4개 코어(8 vCPU)</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>버전 2022.3 이상:</p><ul><li>64GB - 초기 노드</li><li>16GB - 추가 노드</li></ul><p>버전 2022.1 이하:</p><ul><li>16GB - 모든 노드</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>15GB</p></td></tr></tbody></table>

- 디스크 여유 공간은 Tableau Server 설치 프로그램의 압축을 푼 후 계산됩니다. 설치 프로그램은 약 1GB의 공간을 사용합니다. 추출을 사용할지 여부와 같은 다양한 요소에 따라 추가 디스크 공간을 할당해야 할 수 있습니다.
- 코어 수는 "물리적" 코어 수 기반입니다. 물리적 코어 수는 실제 서버 하드웨어나 가상 컴퓨터(VM)의 코어 수를 나타낼 수 있습니다. 코어 수 계산에서 하이퍼스레딩은 무시됩니다.

## 최소 프로덕션 하드웨어 권장 사항

프로덕션 환경에서 사용하는 경우 대부분은 Tableau Server를 설치하거나 업그레이드하는 컴퓨터는 최소 하드웨어 권장 사항을 충족하거나 초과해야 합니다. 다음은 일반적인 권장 사항입니다. Tableau Server 설치에 필요한 실제 시스템은 사용자 수, 추출의 수 및 크기를 비롯한 여러 가지 요소와 라이선스를 취득한 기능에 따라 달라질 수 있습니다. 설치 프로그램에서 다음 권장 사항을 충족하지 못하는 컴퓨터라고 확인되면 경고가 표시되지만 설치 프로세스는 계속할 수 있습니다. 자세한 내용은 [프로덕션 설치에 대한 하드웨어 추천 항목](https://help.tableau.com/current/server/ko-kr/server_baseline_config.htm#Hardware)을 참조하십시오.

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>설치 유형</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>프로세서</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>디스크의 여유 공간</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>단일 노드</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64비트(x86_64 칩셋)</li><li>SSE4.2 및 POPCNT 명령 집합을 지원해야 함</li><li>ARM 기반 프로세서는 지원되지 않음</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8개 코어(16 vCPU), 2.0GHz 이상</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>버전 2022.3 이상:</p><ul><li>128GB</li></ul><p>버전 2021.4.0에서 버전 2022.1.x로:</p><ul><li>64GB</li></ul><p>버전 2021.3.x 이상:</p><ul><li>32GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Tableau Prep Conductor를 Tableau Server 설치에 추가하는 경우 두 번째 노드를 추가하고 이 노드를 실행 중인 Tableau Server Prep Conductor에 전용으로 사용하는 것이 좋습니다. 이 노드에는 최소 4개의 코어(8개 vCPU)와 16GB RAM이 있어야 합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">권장 스왑 메모리: Windows 기본 페이지 파일 설정. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>다중 노드 및 엔터프라이즈 배포</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">기술 지원이 필요한 경우 Tableau에 문의하십시오.</p><p>노드는 다음을 제외하고 최소 하드웨어 권장 사항을 충족하거나 초과해야 합니다.</p><ul><li><p>전용 백그라운더 노드: 최대 2개의 백그라운더 인스턴스를 실행하고 4개 코어가 허용 가능.</p></li><li><p>Tableau Prep Conductor 전용 노드: 최소 4개의 코어(8개 vCPU) 및 16GB RAM.</p></li><li><p>독립 게이트웨이 전용 노드: 최소 2개 이상의 코어(4 vCPU), 8GB의 RAM 및 100GB의 디스크 여유 공간</p></li></ul></td></tr></tbody></table>

**중요:** 디스크 공간 요구 사항은 TSM을 초기화할 때까지 확인할 수 없습니다.

- 디스크 여유 공간은 Tableau Server 설치 프로그램의 압축을 푼 후 계산됩니다. 설치 프로그램은 약 1GB의 공간을 사용합니다. 추출을 사용할지 여부와 같은 다양한 요소에 따라 추가 디스크 공간을 할당해야 할 수 있습니다.
- **외부 파일 저장소에 대한 NAS(Network Attached Storage) 공간 요구 사항:** [Tableau Server에 외부 파일 저장소를 구성](https://help.tableau.com/current/server/ko-kr/server_external_filestore_storage.htm)하려는 경우 NAS(Network Attached Storage)에 할당할 저장소 공간의 양을 예측해야 합니다.
    
    저장소 크기 예측: 추출을 게시하고 새로 고치는 데 필요한 저장소 양을 고려해야 합니다. 또한 [옵션 2: 리포지토리를 개별적으로 백업](https://help.tableau.com/current/server/ko-kr/server_external_filestore_storage_backup_restore.htm#backup-repository-separately) 항목에 설명된 대로 리포지토리 백업을 별도로 수행하는 옵션을 특별히 선택하지 않는 한 리포지토리 백업 크기도 고려해야 합니다.
    
    - 추출:
        - Tableau Server에 게시될 추출의 수와 각 추출의 크기를 고려합니다. Tableau Server에 여러 추출을 게시한 다음 사용된 디스크 공간을 확인하여 요구 사항을 테스트합니다. 이 디스크 공간의 양을 사용하여 일정 기간 동안 Tableau Server에 게시되는 추출의 수와 기존 추출의 크기가 얼마나 증가하는지 파악할 수 있습니다.
        - 추출 새로 고침 중에 임시 디렉터리에 필요한 공간을 고려합니다. 새로 고침 중에 추출이 저장되는 임시 디렉터리에는 추출의 최종 파일 크기보다 최대 3배의 공간이 필요할 수 있습니다.
    - 리포지토리 백업:
        - 리포지토리 데이터의 예상 크기를 얻으려면 `<data directory>/pgsql/data/base` 디렉터리의 크기를 확인하십시오.
        - 리포지토리 데이터의 정확한 크기를 구하려면 백업 파일을 열고 `workgroup.pg_dump` 파일의 크기를 사용하십시오.
- 코어 수는 "물리적" 코어 수 기반입니다. 물리적 코어 수는 실제 서버 하드웨어나 가상 컴퓨터(VM)의 코어 수를 나타낼 수 있습니다. 코어 수 계산에서 하이퍼스레딩은 무시됩니다.
- 표시된 RAM은 단일 노드 설치에 권장되는 최소값입니다. 예를 들어 활동, 사용자 수 및 백그라운드 작업에 따라 더 많은 RAM이 있으면 설치의 성능이 향상될 수 있습니다.

추천 항목의 전체 목록을 보고 최소 요구 사항을 확인하려면 [Tableau Server의 최소 하드웨어 요구 사항 및 권장 사항](#)을 참조하십시오. Tableau가 확장성 테스트를 위해 내부적으로 사용하는 하드웨어 사양에 대해서는 [프로덕션 설치에 대한 하드웨어 추천 항목](https://help.tableau.com/current/server/ko-kr/server_baseline_config.htm#Hardware)을 참조하십시오.

클라우드의 Tableau Server에 대한 하드웨어 권장 사항은 다음을 참조하십시오.

- [AWS 인스턴스 유형 및 크기 선택](https://help.tableau.com/current/server/ko-kr/ts_aws_virtual_machine_selection.htm)
- [Google Compute Engine 가상 컴퓨터 유형 및 크기 선택](https://help.tableau.com/current/server/ko-kr/ts_gcp_virtual_machine_selection.htm)
- [Microsoft Azure 가상 컴퓨터 유형 및 크기 선택](https://help.tableau.com/current/server/ko-kr/ts_azure_virtual_machine_selection.htm)

## 컴퓨터 하드웨어 결정

Tableau Server 설치 프로그램에서는 운영 체제를 쿼리하여 컴퓨터가 보유한 물리적 코어 수를 결정합니다. 설치 프로그램이 컴퓨터에서 감지한 하드웨어 정보를 보려면 Tableau Server를 설치하는 컴퓨터의 다음 폴더에서 `app-install.log` 파일을 엽니다.

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\app-install.log

`app-install.log` 파일에서 다음과 유사한 줄을 찾습니다. 이러한 줄에는 설치 프로그램이 감지한 물리적 코어에 대한 정보가 포함되어 있으며 이 정보는 라이선스 부여에 사용되고 있는 코어 수와 감지된 시스템 메모리 양을 결정하는 데 사용됩니다.

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System processor count = 8

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System memory = 64383MB

### 수동으로 컴퓨터의 코어 수 확인

**참고:** 이 절차는 Microsoft에서 사용 중단한 WMIC를 사용하여 코어 수를 확인하는 이전 프로세스를 대체합니다.

서버에 있는 물리적 코어 수를 수동으로 확인하려면 Powershell을 사용하면 됩니다. 컴퓨터가 Tableau Server 설치를 위한 최소 하드웨어 요구 사항을 충족하는지 여부를 잘 모를 경우 이 기능을 유용하게 사용할 수 있습니다.

1. Powershell을 엽니다.
2. 논리적 프로세서와 물리적 코어 수를 나열하는 다음 명령을 입력합니다.
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![컴퓨터 CPU의 기기 ID와 코어 수가 표시된 명령 프롬프트 창입니다.](/tableau/current/ko-kr/server/ko-kr/Img/server_hardware_cores-powershell.jpg)
    
    이 위 예제에서는 서버에 총 18개의 물리적 코어가 있으므로 논리적 코어는 36개가 됩니다.
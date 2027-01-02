---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a6e84fbd3120b0d91ac4a983477ac1c2cf4c70d4db87b3ad082a95b7d6ccaa5
title: Tableau Server 외부 파일 저장소
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_external_filestore_storage.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_external_filestore_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f02fb11be0ebeb22bfe987e0d98a610aaa10896b576696a56e54e096a0c20bec
description: Overview of Tableau Server External File Store for storing extracts on a network share.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 외부 파일 저장소

이 항목에서는 Tableau Server 외부 파일 저장소에 대한 개요를 제공합니다.

Tableau Server 파일 저장소는 추출 및 통합 문서 수정 버전을 저장합니다. 일반적으로 Tableau Server 파일 저장소는 Tableau Server에서 로컬에 설치되는 기본 제공 Tableau Server 프로세스입니다. Tableau Server 2020.1부터 외부 저장소를 사용하여 파일 저장소 데이터를 저장하도록 Tableau Server를 구성할 수 있습니다. 외부 저장소는 네트워크 공유여야 합니다. 네트워크 공유는 여러 사용자와 이기종 클라이언트 장치가 중앙 집중식 디스크 용량에서 데이터를 검색할 수 있게 하는 전용 파일 저장소입니다. 이는 Windows의 경우 SMB(Server Message Block) 또는 Linux 설치의 경우 NFS(Network File System)일 수 있습니다. LAN(Local Area Network) 기반 사용자는 표준 이더넷 연결을 통해 공유 저장소에 액세스합니다.

이 새로운 기능을 사용하면 이제 Tableau Server를 두 가지 방법으로 구성할 수 있습니다.

- 파일 저장소를 로컬에 설치합니다. 즉, 파일 저장소가 Tableau Server 노드에 설치됩니다.
- 외부 파일 저장소를 사용합니다(2020.1 이상).

## 외부 파일 저장소를 사용하는 이유

파일 저장소를 로컬에 설치하는 것과 비교할 때 외부 저장소를 사용하면 다음과 같은 주요 이점이 있습니다.

- **중앙 집중식 위치:** 파일 저장소를 로컬에 설치하면 여러 파일 저장소 노드 간에서 데이터를 복제해야 하며, 이로 인해 네트워크 대역폭이 소모됩니다. 데이터를 중앙집중식 위치로 이동하면 Tableau 클러스터의 여러 노드에서 파일 저장소를 실행하고 노드 간에서 복제할 필요가 없습니다. 또한 개별 노드의 디스크 공간 요구 사항이 줄어들 뿐만 아니라 데이터가 여러 노드에서 복제되지 않기 때문에 네트워크 대역폭 사용량도 줄어듭니다.
- **백업 시간 향상:** 스냅샷 백업 기술은 효율적입니다. Tableau Data의 스냅샷 백업을 사용하면 Tableau 백업을 수행하는 데 걸리는 시간을 상당히 줄일 수 있습니다.

## 외부 파일 저장소 관리

### 라이선스 관리

외부 파일 저장소를 구성하려면 Tableau Server에 대해 Advanced Management 기능이 필요합니다. 자세한 내용은 [Tableau Server의 Tableau Advanced Management 정보](https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm)를 참조하십시오. Advanced Management 기능을 가지고 있지 않은 경우 다음과 같은 동작이 나타납니다.

- 설치 중에 외부 파일 저장소를 사용하도록 Tableau Server를 구성하려고 하면 오류 메시지가 표시되지만 설치를 계속할 수 있고 Tableau Server 파일 저장소가 로컬에 설치됩니다.
- 이미 외부 파일 저장소를 사용하고 있고 설치된 프로그램에 Advanced Management를 더 이상 사용할 수 없으면 다음 동작이 나타납니다.
    - 다시 시작하면 서버가 실패합니다.
    - 백업이 실패합니다.
    - Advanced Management 기능이 더 이상 없지만 유효한 Tableau Server 라이선스는 있는 경우 외부 파일 저장소를 로컬 파일 저장소로 마이그레이션하여 서버를 다시 가동하고 실행할 수 있습니다. 외부 리포지토리에서 로컬 리포지토리로 마이그레이션하는 방법에 대한 자세한 내용은 [파일 저장소 재구성](https://help.tableau.com/current/server-linux/ko-kr/server_external_filestore_storage_reconfigure.htm)을 참조하십시오.

### 지원되는 마이그레이션 시나리오

- Tableau Server에서 로컬에 설치된 파일 저장소를 외부에서 관리되는 저장소(NAS)로 이동합니다.
- 외부에서 관리되는 저장소에서 Tableau Server로 파일 저장소를 이동합니다.

### 백업 및 복원

외부 파일 저장소를 사용하여 Tableau Server를 백업하는 것은 파일 저장소가 로컬에 설치되어 있을 때 백업을 만드는 방법과 다릅니다. 외부 파일 저장소를 사용하여 Tableau Server를 백업 및 복원하는 방법에 대한 자세한 내용은 [외부 파일 저장소를 사용하는 백업 및 복원](https://help.tableau.com/current/server-linux/ko-kr/server_external_filestore_storage_backup_restore.htm)을 참조하십시오.

### 업그레이드 고려 사항

외부 파일 저장소가 구성된 Tableau Server를 업그레이드할 때 필요한 특별한 단계는 없습니다. 일반적인 업그레이드 프로세스를 따르면 됩니다.

### 고가용성 고려 사항

Tableau Server는 외부 파일 저장소에 대한 고가용성을 관리하거나 설정하지 않습니다. 관리되는 저장소에 중복성과 고가용성을 지원하는 솔루션이 있을 수 있습니다.

## 토폴로지

Tableau Server에 외부 파일 저장소를 구성한 경우 더 이상 로컬에서 파일 저장소를 실행할 필요가 없습니다. 서버 상태 페이지에는 파일 저장소 프로세스가 외부 노드에 있다고 표시됩니다.

파일 저장소가 Tableau Server 외부에 구성되어 있는 경우 데이터 엔진 및 파일 저장소가 더 이상 공통된 위치에 있을 필요가 없습니다. [Tableau Server 데이터 엔진](https://help.tableau.com/current/server-linux/ko-kr/data_engine2_intro.htm)에 설명된 것처럼 설치 중에 데이터 엔진은 계속 자동으로 파일 저장소를 제외한 다른 프로세스와 함께 설치됩니다. 그러나 Tableau Server에 외부 파일 저장소가 구성되어 있으면 다른 프로세스가 없는 별도의 노드에 데이터 엔진을 설치할 수 있습니다.

파일 저장소가 외부에 구성되어 있으면 데이터 엔진은 네트워크를 통해 저장소 시스템에서 파일 저장소 데이터(추출)에 액세스합니다. 전체 시스템 성능을 요구 사항에 맞추려면 네트워크 및 저장소 시스템과 관련하여 고려해야 하는 몇 가지 사항이 있습니다. 자세한 내용은 [외부 파일 저장소에 대한 성능 고려 사항](https://help.tableau.com/current/server-linux/ko-kr/server_external_filestore_performance.htm)을 참조하십시오.

**아래 다이어그램은 외부 파일 저장소가 있는 Tableau Server 토폴로지의 요약 버전입니다.**

![외부 부하 분산 장치, 다양한 서버 프로세스가 있는 세 개의 노드, 파일 저장소를 위한 외부 노드가 있는 Tableau Server 클러스터의 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tableau-server-external-filestore-topology-summary.png)

**아래 다이어그램은 외부 파일 저장소가 있는 Tableau Server 토폴로지의 상세 버전이며 각 노드에 설치된 모든 프로세스를 보여 줍니다.**

![Tableau Server 배포 아키텍처를 보여주는 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/tableau-server-external-filestore-topology-detailed.png)

## 다음

[Tableau Server에 외부 파일 저장소 설치](https://help.tableau.com/current/server-linux/ko-kr/server_external_filestore_storage_new_install.htm)

## 이 섹션의 다른 문서
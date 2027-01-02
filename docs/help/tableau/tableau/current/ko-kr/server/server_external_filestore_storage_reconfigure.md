---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9da41e3c24d4d8e4bcfa8ed0caacc8d622c42bb3e8fa6728c11aef76656f7008
title: 파일 저장소 재구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server_external_filestore_storage_reconfigure.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server_external_filestore_storage_reconfigure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de74632af020e1f2990798fc9ba2bd447081723a305f0088efab6512a0d2530f
description: Reconfigure Tableau Server to use external or local File Store.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 파일 저장소 재구성

Tableau Server에는 로컬에서 실행되는 파일 저장소나 외부 파일 저장소를 구성할 수 있습니다. 이 항목에서는 기존 Tableau Server를 다시 구성하는 데 필요한 단계에 대해 설명합니다.

- [외부 파일 저장소를 사용하도록 Tableau Server 재구성](#reconfigure-external). 이렇게 하면 파일 저장소가 네트워크 공유로 이동합니다.
- [파일 저장소를 로컬에서 실행하도록 Tableau Server 재구성](#reconfigure-local). 이렇게 하면 파일 저장소가 외부 저장소에서 Tableau Server로 이동됩니다.
- [다른 저장소를 사용하도록 Tableau Server 구성](#configure-new-storage). 예를 들어 현재 네트워크 공유가 수명 종료되어 새 네트워크 공유를 새 하드웨어에 연결해야 하는 경우가 여기에 포함됩니다.

## Tableau Server에서 외부 파일 저장소 재구성

### 필수 요건

- Tableau Server는 2020.1 이상 버전이어야 합니다.
- 외부 저장소로 사용할 네트워크 공유가 있어야 합니다.
    
    Windows 설치인 경우 SMB를 사용합니다.
    
    저장소 및 네트워크 고려 사항: 자세한 내용은 [외부 파일 저장소에 대한 성능 고려 사항](https://help.tableau.com/current/server/ko-kr/server_external_filestore_performance.htm)을 참조하십시오.
    
    저장소 크기 예측: 추출을 게시하고 새로 고치는 데 필요한 저장소 양을 고려해야 합니다. 또한 [옵션 2: 리포지토리를 개별적으로 백업](https://help.tableau.com/current/server/ko-kr/server_external_filestore_storage_backup_restore.htm#backup-repository-separately) 항목에 설명된 대로 리포지토리 백업을 별도로 수행하는 옵션을 특별히 선택하지 않는 한 리포지토리 백업 크기도 고려해야 합니다.
    
    - 추출:
        - Tableau Server에 게시될 추출의 수와 각 추출의 크기를 고려합니다. Tableau Server에 여러 추출을 게시한 다음 사용된 디스크 공간을 확인하여 요구 사항을 테스트합니다. 이 디스크 공간의 양을 사용하여 일정 기간 동안 Tableau Server에 게시되는 추출의 수와 기존 추출의 크기가 얼마나 증가하는지 파악할 수 있습니다.
        - 추출 새로 고침 중에 임시 디렉터리에 필요한 공간을 고려합니다. 새로 고침 중에 추출이 저장되는 임시 디렉터리에는 추출의 최종 파일 크기보다 최대 3배의 공간이 필요할 수 있습니다.
    - 리포지토리 백업:
        - 리포지토리 데이터의 예상 크기를 얻으려면 `<data directory>/pgsql/data/base` 디렉터리의 크기를 확인하십시오.
        - 리포지토리 데이터의 정확한 크기를 구하려면 백업 파일을 열고 `workgroup.pg_dump` 파일의 크기를 사용하십시오.
- Tableau Server에 유효하고 활성화된 Advanced Management 라이선스가 있어야 합니다.

### 1단계: Tableau Server 업그레이드

Tableau Server를 2020.1 이상으로 업그레이드: [Tableau Server 업그레이드(Windows)](https://help.tableau.com/current/server/ko-kr/sug_plan.htm)를 참조하십시오. Tableau Server가 이미 2020.1 이상 버전인 경우 이 단계를 건너뛸 수 있습니다.

### 2단계: Advanced Management 라이선스 활성화

1. [서버 라이선스 보기](https://help.tableau.com/current/server/ko-kr/view_licenses.htm)를 통해 Tableau Server에 Advanced Management 라이선스가 활성화되어 있는지 확인합니다.
2. Tableau Server에 Advanced Management이 없는 경우 다음 tsm 명령을 사용하여 라이선스를 활성화합니다. 제품 키로 Advanced Management 키를 제공합니다.
    
    `tsm licenses activate -k <product key>`

### 3단계: 외부 저장소를 사용하도록 파일 저장소 구성

업그레이드를 완료하고 라이선스를 확인한 후 Tableau Server에 외부 파일 저장소를 구성합니다. 이렇게 하면 모든 기존 데이터가 로컬 파일 저장소에서 선택한 외부 저장소로 이동됩니다.

1. 네트워크 공유를 구성합니다. 파일 서버:
    - 파일을 호스팅할 디렉터리를 만들고 공유합니다.
    - 모든 Tableau Server 노드에서 네트워크 공유를 매핑하거나 UNC 경로를 사용합니다.
2. 네트워크 공유에 tableau 디렉터리를 만들고 **네트워크 서비스** 계정에 전체 액세스 권한을 제공합니다. 디렉터리 이름은 **tableau**를 사용하는 것이 좋습니다.
    
    **참고:**  
    \- 동일한 Active Directory 도메인 내의 원격 컴퓨터에 있는 리소스에 액세스할 때 네트워크 서비스 계정을 사용할 수 있지만 이러한 시나리오에서 사용할 **서비스 계정** 서비스 계정에 대한 도메인 계정을 구성하는 것이 좋습니다. 자세한 내용은 ['서비스 계정' 서비스 계정](https://help.tableau.com/current/server/ko-kr/runas.htm)을 참조하십시오.  
    \- 네트워크 서비스 계정으로 실행되는 서비스는 _<domain\_name>\\<computer\_name>$_ 형식의 컴퓨터 계정 자격 증명을 사용하여 네트워크 리소스에 액세스합니다.  
    Active Directory를 사용하여 사용자에 대한 사용 권한 및 액세스를 관리하는 경우 네트워크 공유에 대한 사용 권한을 관리하는 권장 방법은 다음과 같습니다.  
    \- Active Directory 보안 그룹을 만듭니다.  
    \- 이 그룹에 Tableau 클러스터에 대한 컴퓨터 계정과 함께 **서비스 계정 사용자**를 추가합니다.  
    \- 네트워크 공유에 보안 그룹에 대한 액세스 권한을 부여합니다. 이 방식에서는 클러스터의 컴퓨터를 추가하거나 제거해야 하는 경우 보안 그룹만 변경하면 됩니다.
3. 다음 tsm 명령을 사용하여 네트워크 공유 기능을 사용하도록 설정합니다.
    
    tsm topology external-services storage enable --network-share \\\\hostname\\<network share>\\tableau\\
    
    설치 프로그램은 자동으로 다음과 같은 디렉터리 구조를 만들고 로컬 파일 저장소에서 외부 저장소로 데이터를 이동합니다. 로컬 파일 저장소는 이 프로세스 중에 자동으로 해제됩니다.
    
    **추출 및 통합 문서 수정 버전:**
    
    _tableau\_data tabsvc/dataengine/extracts_
    
    _tableau\_data/tabsvc/dataengine/revisions_
    
    **PostgreSQL 데이터 백업:**
    
    _tableau\_data/tabsvc/repository\_backup_
    
    **참고:** 이 디렉터리는 백업을 처음 만들 때 생성됩니다.

## 로컬 파일 저장소를 사용하도록 Tableau Server 재구성

1. 다음 명령을 실행하여 Tableau Server를 중지합니다.
    
    `tsm stop`
2. 다음 명령을 실행하여 파일 저장소 데이터를 외부 저장소에서 Tableau Server로 이동합니다.
    
    `tsm topology external-services storage disable –fsn <node1, node2>`
3. 다음 명령을 실행하여 Tableau Server를 시작합니다.
    
    `tsm start`

Tableau Server 클러스터의 경우 파일 저장소가 설치되어야 하는 노드를 지정합니다. 데이터는 명령에 지정된 첫 번째 노드에 복사된 후 다른 노드로 복제됩니다.

**참고:** 파일 저장소를 외부에서 로컬로 이동할 때 데이터 엔진 프로세스가 별도의 노드에 단독으로 설치되어 있지 않고 파일 저장소, 응용 프로그램 서버(VizPortal), VizQL 서버, 데이터 서버 및 백그라운더를 포함하는 코어 서비스 중 하나와 함께 설치되어 있는지 확인하십시오.  
  
일반적으로 Tableau Server를 설치할 때 데이터 엔진 설치가 자동으로 실행되며 하나 이상의 코어 서비스가 있는 노드에 설치됩니다. 그러나 외부 저장소를 사용하도록 Tableau Server를 구성하는 경우 코어 프로세스를 함께 설치하지 않고 노드에 단독으로 데이터 엔진을 수동으로 설치하는 기능이 제공됩니다.  
  
현재 데이터 엔진 프로세스가 별도의 노드에 설치되어 있는 경우 disable 명령을 실행하기 전에 해당 노드에 파일 저장소를 설치하거나 해당 노드에서 데이터 엔진을 제거하도록 선택할 수 있습니다. 현재 데이터 엔진이 설치되어 있지 않은 노드에 파일 저장소를 설치하면 데이터 엔진이 자동으로 추가됩니다.  
  
disable 명령을 실행할 때 데이터 엔진 전용 노드가 있는 경우 오류가 발생합니다.

## 다른 외부 저장소를 사용하도록 Tableau Server 구성

1. 새 네트워크 공유를 구성합니다. 파일 서버:
    
    1. 파일을 호스팅할 디렉터리를 만들고 공유합니다.
    2. 모든 Tableau Server 노드에서 네트워크 공유를 매핑하거나 UNC 경로를 사용합니다.
2. 네트워크 공유에 tableau 디렉터리를 만들고 **네트워크 서비스** 계정에 전체 액세스 권한을 제공합니다. 디렉터리 이름은 **tableau**를 사용하는 것이 좋습니다.
3. 다음 명령을 실행하여 Tableau Server를 중지합니다.
    
    `tsm stop`
4. 다음 명령을 실행하여 새 네트워크 공유를 사용하도록 Tableau Server를 구성합니다.
    
    tsm topology external-services storage switch-share --network-share \\\\<newshare>\\tableau
5. 다음 명령을 실행하여 Tableau Server를 시작합니다.
    
    `tsm start`

## 이 작업을 수행할 수 있는 사용자

Tableau Server 관리자는 파일 저장소 위치를 이동할 수 있습니다. 또한 외부 파일 저장소에 사용된 외부 저장소에 대한 액세스 권한이 필요합니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a33e302969bb6e99918f40ac2ff604e4eddea4c04623771416a60896687aa58
title: Bridge와의 연결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aecc53ef38b06348d7443ae669d33c640f2095118eab1af4580ed2c78c2bfa4c
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge와의 연결

데이터 원본 또는 가상 연결이 Tableau Cloud에서 직접 연결할 수 없는 사설망 데이터에 연결하는 경우 원활한 연결을 위해 Tableau Bridge가 사용됩니다.

## 연결 유형

Tableau Bridge는 온프레미스 데이터 또는 방화벽 뒤에 있는 가상 클라우드의 데이터를 지원합니다. 액세스할 수 있는 데이터는 사설망의 CSV 파일이거나 데이터 웨어하우스에 저장된 데이터일 수 있습니다.

Tableau Cloud가 직접 연결할 수 있는 클라우드 데이터의 경우 Tableau Cloud에서 직접 새로 고침 일정을 설정하는 것이 거의 항상 더 나은 선택입니다. 예를 들어 클라우드 플랫폼에서 호스팅되는 MySQL 데이터베이스에 연결할 수 있습니다. 이와 같은 시나리오에서는 Tableau Cloud에서 직접 이 유형의 데이터에 연결하는 추출에 대한 새로 고침 일정을 설정할 수 있습니다.

**추출 새로 고침**

데이터 원본 또는 가상 연결이 추출을 사용하여 사설망 데이터에 연결하는 경우 Bridge를 사용하여 예약된 추출 새로 고침을 수행할 수 있습니다. 업데이트 일정은 대부분의 경우 게시 프로세스 도중 콘텐츠 소유자가 지정할 수 있습니다. 추출 새로 고침 요구 사항은 [추출 연결을 위한 추가 요구 사항](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#conn_extract)을 참조하십시오.

**라이브 연결**

Bridge는 라이브 쿼리라는 기능을 사용하여 사설망 데이터에 대한 라이브 연결을 통해 데이터 원본 또는 가상 연결을 지원합니다. 콘텐츠 소유자가 Tableau Cloud에서 직접 연결할 수 없다고 감지하는 데이터에 대한 라이브 연결을 사용하는 데이터 원본 또는 가상 연결을 게시하면 라이브 쿼리가 자동으로 사용됩니다. 라이브 쿼리 요구 사항은 [라이브 연결을 위한 추가 요구 사항](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#conn_live)을 참조하십시오.

- Bridge는 일부 클라우드 데이터 원본에 대한 라이브 연결을 지원하지 않습니다. 여기에는 Google Cloud SQL, OData 및 Progress OpenEdge가 포함됩니다. 추출 연결을 사용하여 데이터를 최신 상태로 유지하십시오.
- Bridge는 일부 사설 클라우드 기반 데이터 원본에 대한 라이브 연결을 지원하지 않습니다. 여기에는 Google Drive, Box, OneDrive, Dropbox 및 Azure Data Lake Storage Gen2가 포함됩니다. 추출 연결을 사용하여 데이터를 최신 상태로 유지하십시오.
- CSV, 텍스트, Excel, 통계(.sas7bdat) 등의 파일 기반 데이터에 대한 라이브 연결은 지원되지 않습니다.

**가상 연결**

Bridge는 데이터에 대한 공유 가능한 중앙 액세스 지점을 제공하는 가상 연결을 지원합니다.

- Snowflake는 가상 연결에 사용되는 경우에 지원되지 않습니다.
- Tableau Bridge와 함께 사용할 경우 가상 연결을 위한 OAuth가 지원되지 않습니다.

**파일 데이터**

최신 버전의 Windows 클라이언트 및 Linux 컨테이너용 Bridge는 CSV, Excel, 텍스트, 통계(.sas7bdat), PDF 및 공간 파일을 포함한 추출 파일 데이터를 지원합니다.

- 게시된 데이터 원본 파일에 대한 추출 새로 고침은 지원됩니다. 파일 데이터 연결에는 UNC 형식을 사용하는 것이 좋습니다. 로컬 파일 경로에 연결하는 경우 기본 풀을 사용해야 합니다.
- 내장된 데이터 원본 파일에 대한 추출 새로 고침은 지원됩니다. 내장된 데이터 원본에 대해 구성된 풀을 사용해야 하며 파일 경로는 UNC 형식을 사용해야 합니다.
- 파일 공유에서 Hyper 파일의 추출 새로 고침 및 라이브 쿼리가 지원되지 않습니다.
- 통합 문서를 브라우저에서 직접 업로드할 경우, 플랫 파일에 연결된 데이터 원본에 대해서는 추출 새로 고침이 불가능합니다.
- 파일 기반 데이터에 대한 라이브 연결은 지원되지 않습니다.
- Prep Conductor 흐름에는 Bridge를 사용한 플랫 파일 데이터 새로 고침이 지원되지 않습니다. Prep Conductor 흐름 새로 고침을 성공적으로 수행하려면 플랫 파일을 Tableau Cloud에서 직접 액세스할 수 있는 위치(Google 드라이브, Box, Dropbox 등)로 이동합니다.

**큐브 기반 데이터에 대한 연결**

큐브 기반 데이터는 지원되지 않습니다.

**내장된 데이터 원본**

Tableau Bridge는 통합 문서에 내장된 데이터 원본을 지원합니다.

- CSV, 텍스트, Excel, 통계(.sas7bdat)와 같은 파일 데이터에 대한 라이브 연결은 지원되지 않습니다.
- 기본 풀은 내장된 데이터 원본을 지원하지 않습니다. 구성된 풀을 사용해야 합니다. 자세한 내용은 [Bridge 클라이언트 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)을 참조하십시오.

**게시된 데이터 원본**

게시된 데이터 원본의 예약된 추출은 여러 풀을 지원하지 않습니다.

**Tableau Prep Builder**

버전 2025.1부터 Tableau Bridge를 통한 Tableau Prep의 사설망 연결이 지원됩니다. Bridge 클라이언트 풀(기본 풀이 아님)을 사용하도록 Tableau Bridge 클라이언트를 구성해야 합니다. 자세한 내용은 [Bridge 클라이언트 풀 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)을 참조하십시오.

Tableau Bridge 클라이언트를 사용하여 Tableau Cloud의 데이터에 연결하고 데이터를 새로 고칠 수 있습니다. 자세한 내용은 [Tableau Prep Builder에서 흐름 게시](https://help.tableau.com/current/prep/ko-kr/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder)의 Tableau Cloud 섹션에서 '데이터베이스'를 참조하십시오.

버전 2026.2부터 Tableau Cloud에서 Tableau Prep 흐름을 작성할 때 Tableau Bridge를 통해 변수 및 매개 변수가 포함된 온프레미스 SAP HANA 데이터 원본에 연결할 수 있습니다. 자세한 내용은 [데이터에 연결](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types)에서 'SAP HANA 데이터에 연결'을 참조하십시오.

Bridge는 다음을 지원하지 않습니다.

- 플랫 파일에 연결된 Tableau Prep 흐름을 새로 고치기 위해 Tableau Prep Conductor를 실행하는 기능.
    
    Prep Conductor 흐름 새로 고침을 성공적으로 수행하려면 플랫 파일을 Tableau Cloud에서 직접 액세스할 수 있는 위치(Google 드라이브, Box, Dropbox 등)로 이동합니다.
- Prep Conductor 흐름에 Bridge를 사용하여 [출력 데이터를 외부 데이터베이스에 쓰는](https://help.tableau.com/current/prep/ko-kr/prep_save_share.htm#write_to_DB) 기능.

**사용자 특성 함수**

[사용자 특성 함수](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_user_attributes.html)는 Tableau Bridge 워크플로우에서 지원되지 않습니다.

## 커넥터 및 데이터 유형

Bridge는 [Tableau Desktop](https://help.tableau.com/current/pro/desktop/ko-kr/exampleconnections_overview.htm) 및 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/to_connect_live_sql.htm#connectors)에서 지원하는 커넥터 조합을 지원합니다. 지원되지 않는 커넥터 그리고 커넥터 및 데이터 유형의 제한 사항이 아래에 나열되어 있습니다.

**외부 파일 포함**

외부 파일 포함은 지원되지 않습니다. 아래에서 [플랫 파일 및 파일 기반 추출에 연결](#remote-share)을 참조하십시오,

**사설 클라우드 데이터**

대부분의 경우 Tableau Cloud는 Bridge 클라이언트를 자동으로 감지합니다. 경우에 따라 Bridge가 사용되도록 하려면 연결을 수동으로 구성해야 할 수 있습니다. 자세한 내용은 [사설 클라우드 데이터에 연결](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)을 참조하십시오.

**지원되지 않는 커넥터**

- 타사에서 구축한 커넥터 중 Tableau Exchange에 없는 커넥터는 지원되지 않습니다.
- 일부 Exchange 커넥터는 지원되지 않습니다. 아래 섹션을 참조하십시오.
- AWS S3
- Microsoft Analysis Services
- Microsoft PowerPivot
- Oracle Essbase
- SAP NetWeaver Business Warehouse

**Exchange 커넥터**

Tableau Bridge를 사용하면 [Tableau Exchange 커넥터 페이지](https://exchange.tableau.com/connectors)에서 사용 가능한 일부 커넥터를 사용하여 데이터를 쿼리할 수 있습니다. 지원되는 Exchange 커넥터는 다음과 같습니다.

- Actian JDBC
- Actian ODBC
- Altinity Connector for ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt Semantic Layer
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Guidanz BI Connector
- Incorta
- Jethro ODBC
- Looker
- MongoDB SQL Interface
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- REST API 커넥터
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- SharePoint 목록(JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector for ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow 및 SingleStoreDB JDBC.

Tableau Bridge와 함께 Exchange 커넥터를 사용하려면 대상 데이터 원본에 액세스할 풀의 각 Exchange 커넥터와 각 Bridge 클라이언트에 대해 다음 단계를 따르십시오.

1. [Tableau Exchange 커넥터 페이지](https://exchange.tableau.com/connectors)에서 .taco 파일을 다운로드합니다.
2. .taco 파일을 Tableau 리포지토리 커넥터 디렉터리에 추가합니다.
    
    - Windows의 경우: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - Linux의 경우: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Data Connect의 경우 다음 명령을 실행하여 기본 이미지에 Connector 디렉터리를 만듭니다. `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Tableau Exchange의 지침에 따라 커넥터에 필요한 드라이버를 다운로드합니다.
4. Bridge 클라이언트에 드라이버를 설치합니다.
5. Bridge 클라이언트를 다시 시작합니다.

**라이브 연결을 지원하지 않는 커넥터**

- Google Cloud SQL
- OData
- Progress OpenEdge
- 플랫 파일

**SAP HANA**

표준 구성이 지원됩니다.

**Snowflake**

Snowflake는 가상 연결에 사용되는 경우에 지원되지 않습니다.

**다중 연결 데이터 원본에 사용되는 데이터**

Tableau Bridge를 사용하여 교차 데이터베이스 조인이 수행된 데이터 원본을 새로 고칠 수 있습니다. 통합 문서 또는 데이터 원본에 정의된 데이터베이스 연결에 따라 Tableau Cloud에서 데이터를 게시하고 최신 상태로 유지하는 방법이 결정됩니다. 모든 개별 데이터 연결이 Tableau Bridge가 새로 고칠 수 있는 유형이면 교차 데이터베이스 조인이 수행된 데이터 원본도 새로 고칠 수 있습니다.

**기타 데이터베이스**

- Tableau는 기타 JDBC를 사용하는 연결에 대해 제한적인 고객 지원을 제공합니다. [Tableau의 기타 데이터베이스(JDBC) 연결 지원](https://help.tableau.com/current/pro/desktop/ko-kr/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections)을 참조하십시오.
- Tableau는 기타 ODBC를 사용하는 연결에 대해 제한적인 고객 지원을 제공합니다. [Tableau의 기타 데이터베이스(ODBC) 연결 지원](https://help.tableau.com/current/pro/desktop/ko-kr/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections)을 참조하십시오.

**웹 데이터 커넥터**

- Bridge는 Web Data Connector 3.0의 데이터에 연결할 수 없습니다. 자세한 내용은 [Web Data Connector 3.0 SDK로 작성된 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/examples_wdc_connector_sdk.htm)를 참조하십시오.
- Web Data Connector 2.0은 2023.1 릴리스를 기준으로 사용 중단되었습니다. [Web Data Connector 2.0](https://help.tableau.com/current/pro/desktop/ko-kr/examples_web_data_connector.htm)을 참조하십시오.
- Tableau는 WDC API를 사용하도록 작성된 커넥터나 기타 프로그램을 지원하지 않습니다.

## Tableau Bridge를 사용한 웹 작성

데이터 뷰를 작성하거나 Tableau Cloud 내의 웹에서 직접 작업할 때 Tableau Bridge는 다양한 데이터베이스 및 클라우드 데이터 환경에 대한 완벽한 쿼리 지원을 제공합니다.

- **명명된 커넥터**: Tableau Cloud 연결 패널에 표시되는 지원되는 모든 명명된 커넥터에 대해, 웹 작성 세션 중에 바로 새로운 데이터 연결을 설정할 수 있습니다.
- **명명되지 않은/일반 커넥터**: 이미 작동하는 기존 Bridge 기반 아키텍처를 가리키는 콘텐츠를 수정할 때 웹 작성은 명명되지 않은 특정 데이터베이스 커넥터와 완벽하게 호환됩니다. 여기에는 다음이 포함됩니다.
    
    - 명명되지 않은 일부 커넥터에는 데이터 원본 편집 옵션을 사용하지 못할 수 있습니다.
    - 작동하는 기존 클라우드 통합 문서 내에서 내장된 데이터 원본을 편집합니다.

Tableau는 모든 상황에서 웹 작성을 통해 게시된 데이터 원본을 편집하는 것을 지원하지 않습니다. 제한 사항은 다음과 같습니다.

- 명명되지 않은(일반) 커넥터를 사용하는 게시된 데이터 원본에는 **데이터 원본 편집** 옵션을 사용하지 못할 수 있습니다. 단추가 회색으로 나타납니다.
- Bridge 데이터 원본에 대한 여러 연결을 포함하는 라이브 게시된 데이터 원본을 편집하는 것은 현재 지원되지 않으며, 이 경우 오류가 발생합니다.

### Bridge 에이전트 요구 사항

웹 작성 세션이 작동하려면 활성 Bridge 클라이언트가 풀에 연결 및 할당되어야 합니다. 에이전트를 사용할 수 없는 경우 Tableau Cloud는 데이터베이스에 직접 연결을 시도할 수 있습니다.

이 대체 동작으로 인해 다음이 발생할 수 있습니다.

- 실제 원인(Bridge 에이전트가 없거나 오프라인 상태인 경우)을 모호하게 하는 일반적인 연결 오류를 트리거합니다.
- 사설망 보안을 위해 모든 트래픽을 Bridge를 통해 라우팅해야 하는 조직에 예기치 않은 오류가 발생합니다.

예기치 않은 오류를 방지하려면 웹 작성 세션을 시작하기 전에 하나 이상의 Bridge 클라이언트가 온라인 상태이고 풀에 할당되었는지 확인하십시오.

### 운영 필수 요건

원활한 웹 편집 기능을 보장하려면 사이트 관리자가 다음과 같이 기준이 되는 필수 요건을 확인해야 합니다.

- 라우팅 규칙 부합: 모든 시나리오에서 대상 데이터베이스 도메인 또는 호스트 주소는 명시적으로 정의된 Bridge 지정 풀 내에 유효하게 등록되어 있어야 합니다.
- 드라이버 가용성: 데이터베이스 편집 시나리오의 경우, 대상 인프라에 필요한 호환 데이터베이스 드라이버를 활성 Bridge 클라이언트를 실행하는 실제 호스트 컴퓨터에 직접 수동으로 설치해야 합니다.
- 프록시 및 네트워크 규칙: 특수하거나 제한된 사설 클라우드 구성에서는 데이터 원본을 게시해야 할 수도 있습니다. 자세한 내용은 [사설 클라우드 데이터에 연결](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)을 참조하십시오.
- 세션 시간 제한: 웹에서의 모든 웹 작성 작업, 데이터 쿼리 세션 및 대용량 분석 수정 작업은 2시간 처리 시간 제한을 포함하여 Tableau Cloud의 표준 운영 제한 사항이 적용됩니다.

### Bridge를 사용한 웹 작성 중 오류

웹 작성 실패 시 표시되는 오류 메시지는 Bridge 관련 문제임을 명확하게 나타내지 않을 수도 있습니다. 일반적인 시나리오는 다음과 같습니다.

- 네트워크 또는 로그인 시간 초과 오류(예: '네트워크 관련 또는 인스턴스 관련 오류가 발생했습니다' 또는 '로그인 시간 초과가 만료됨')는 Tableau Cloud가 Bridge를 통해 라우팅하지 않고 직접 연결을 시도한 것을 나타낼 수 있습니다. Bridge 클라이언트가 연결되어 있고 올바른 풀에 할당되었는지 확인하십시오.
- **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL** 오류는 사이트에 대해 구성된 명명된 풀에 할당된 Bridge 에이전트가 없음을 나타냅니다. 이 오류를 해결하려면 활성 Bridge 클라이언트를 할당하십시오.
- **데이터 원본 편집** 단추가 회색으로 표시되어 있다면, 해당 데이터 원본은 명명되지 않은 커넥터를 사용하며 이 경우 현재 웹 작성을 통해 편집하는 것은 지원되지 않습니다.

## Linux용 Bridge

Tableau Bridge는 컨테이너 워크로드용으로 설계된 Linux 기반 운영 체제를 지원합니다. 제한 사항과 차이점은 다음과 같습니다.

- Linux용 Bridge는 레거시 일정을 지원하지 않습니다.
- Linux용 Bridge는 백그라운드에서 실행되며 이는 Windows 기반 Tableau Bridge의 서비스 모드와 동일합니다.
- 로그 파일을 저장하려면 Docker 컨테이너와 로컬 파일 시스템 간에 파일이나 폴더를 복사해야 합니다.
- 현재 Linux용 Bridge는 Docker 실행 파일을 사용하여 실행 중인 컨테이너에서 명령을 실행하여 설치됩니다.
- Linux용 Bridge는 Windows 통합 인증을 지원하지 않습니다.
- Linux용 Bridge는 Linux 드라이버가 있는 Exchange 커넥터만 지원합니다.

### 플랫 파일 및 파일 기반 추출에 연결

2025년 2월 릴리스부터 Linux용 Bridge를 구성하여 원격 공유에 연결할 수 있습니다.

경우에 따라 정적 업로드로 '외부 파일 포함'을 수행할 수 있는 통합 문서와 달리, 플랫 파일에 연결된 게시된 데이터 원본의 경우 모든 새로 고침 작업에 Tableau Bridge가 필요합니다.

- Tableau Cloud는 독립 실행형 게시된 데이터 원본 내에 물리적 플랫 파일을 내장하는 것을 지원하지 않습니다.
- 게시할 때 데이터 원본이 전체 UNC 경로(예: \\\\InternalServer\\Data\\file.xlsx)를 가리키는지 확인합니다. 독립 실행형 원본을 게시할 때 '외부 파일 포함'을 선택하면 Bridge가 존재하지 않는 임시 클라우드 디렉터리에서 파일을 찾으므로 새로 고침에 실패할 수 있습니다.

Bridge 새로 고침을 위해 독립 실행형 데이터 원본을 게시할 때는 항상 '외부 파일 포함'을 선택하지 않은 상태로 두십시오.

![](/tableau/current/ko-kr/online/ko-kr/Img/to_bridge_liinux_map_drive_557x470.png "대상")

#### 원격 공유 구성

1. 원격 공유에 대한 액세스 권한을 만들고 설정합니다. 예를 들어 `SharedWB_1`입니다. 이 컴퓨터 host1에 대한 결과 UNC 경로는 `//host1/SharedWB_1`입니다.
2. Bridge 클라이언트를 실행 중인 호스트 컴퓨터에서 로컬 파일 시스템에 원격 공유를 마운트합니다. 예를 들어 `/mnt/remotes/H1_WB`입니다.
3. 텍스트 파일에서  `//<remote UNC>:/<local mount>` 형식을 사용하여 UNC 맵을 만듭니다. 예를 들어 `//host1/SharedWB_1:/mnt/remotes/H1_WB`입니다.
4. Docker 파일에 다음 내용을 포함해 Docker 컨테이너에 대한 원격 공유를 구성합니다. 아래의 원격 공유 구성 예는 위의 다이어그램에 해당합니다.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    Bridge 클라이언트는 주기적으로 UNC 맵 파일을 읽어 변경 사항을 확인합니다. 변경 후 Bridge가 다시 시작되지 않도록 하려면 마운트된 디렉터리와 UNC 맵 파일의 위치를 같은 디렉터리에 유지하십시오.
5. 다음 명령을 실행하여 구성을 마칩니다.
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## 인증

연결된 클라이언트 옵션은 Bridge 클라이언트가 자동으로 실행될 수 있도록 사이트에서 사용되어야 하며, 사용하도록 설정된 경우 Tableau 인증과 함께 다단계 인증을 지원해야 합니다. 연결된 클라이언트가 사이트에서 사용되지 않도록 설정된 경우 Bridge는 Tableau 사용자 이름 및 비밀번호 인증만 지원할 수 있습니다.

**OAuth**

- Windows용 Tableau Bridge와 Linux용 Bridge는 Azure SQL, Azure Synapse 및 Dremio에 대해 OAuth를 지원하지 않습니다.
- Google 드라이브 및 OneDrive에 대한 내장된 데이터 원본 및 게시된 데이터 원본을 사용한 OAuth는 지원됩니다.
- Amazon Athena 커넥터와 함께 자체 IdP(ID 공급자)를 사용하는 경우 OAuth 클라이언트 구성 파일을 설정해야 합니다. [Amazon Athena에서 사용자 고유의 ID 공급자 사용](https://help.tableau.com/current/pro/desktop/ko-kr/amazon_athena_idp.htm)을 참조하십시오.

**Windows 인증**

Windows 사용자 계정은 서비스 모드에서 클라이언트를 실행하려면 로컬 관리자 그룹의 멤버여야 합니다. 사용자가 로컬 관리자가 아닌 경우 응용 프로그램 모드에서 Bridge 클라이언트를 실행할 수 있지만 Windows 컴퓨터에 로그인한 상태로 있어야 합니다.

**Kerberos**

Windows에서 Bridge는 파일과 일부 데이터베이스 모두에 대해 '서비스 계정' 계정을 통해 Windows 통합 인증을 지원합니다.

**참고:**Tableau Bridge는 초기 SQL을 사용한 SQL 가장을 지원하지 않습니다.

## 이 섹션의 다른 문서
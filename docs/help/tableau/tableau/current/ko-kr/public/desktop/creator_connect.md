---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f467eeef49395c3ccc72957662a6fe255753af0096e3a2fe022ad7b7f7314f82
title: "Creator: 웹에서 데이터에 연결"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03ac269494e9822dd663ebe292ac45882ac5899dde54d46b591a18ebf3eac5b4
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Creator: 웹에서 데이터에 연결

통합 문서를 만들고 웹에서 뷰를 작성하여 웹의 데이터를 분석하려면 먼저 데이터에 연결해야 합니다.Tableau에서는 Tableau Desktop을 통해 게시된 웹의 데이터 원본 연결이나 Tableau Cloud, Tableau Server 또는 Tableau Public을 통한 직접 데이터 연결을 지원합니다.

2019.3부터 Tableau Server 및 Tableau Cloud에서 Data Management 제공의 일부로 Tableau Catalog를 사용할 수 있습니다.환경에서 Tableau Catalog를 사용하는 경우 탐색에서 데이터를 탐색하고 연결할 수 있을 뿐 아니라 Tableau Catalog에서 데이터베이스 및 테이블과 같은 더 많은 종류의 데이터를 탐색하고 연결할 수 있습니다. Tableau Catalog에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.2021.4부터 Data Management에 가상 연결(데이터에 대한 중앙 액세스 지점)이 포함됩니다.자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_vconn_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm) 도움말에서 "가상 연결 및 데이터 정책 정보"를 참조하십시오.

## 데이터에 연결 페이지 열기

웹에서 데이터에 연결 페이지를 사용하여 연결할 데이터에 액세스합니다.Tableau Server 또는 Tableau Cloud에 로그인한 후 두 가지 방법으로 이 페이지를 열 수 있습니다.

- 홈\> 새로 만들기 > 통합 문서
- 탐색 > 새로 만들기 > 통합 문서

Tableau Public에 있는 경우 작성자 프로필에서 이 페이지를 열 수 있습니다.

- 내 프로필 \> 비주얼리제이션 만들기

데이터에 연결 대화 상자에는 인기 있는 여러 콘텐츠의 스크롤 가능한 목록이 표시됩니다.Data Management 라이선스가 있는 경우 가상 연결을 사용하여 데이터에 연결할 수 있고, Data Management가 있고 Tableau Catalog를 사용하는 경우 데이터베이스, 파일 및 테이블과 같은 외부 자산에도 연결할 수 있습니다.

반응형 검색 필드에는 텍스트를 입력할 때 업데이트되는 제안 목록이 표시됩니다.필터 검색에서는 데이터 유형, 인증 상태 또는 선택한 데이터 유형에 따른 기타 필터로 결과를 필터링할 수 있습니다.예를 들어 일부 데이터 유형의 경우 태그, 연결 유형, 데이터 품질 경고 또는 기타 기준으로 필터링할 수 있습니다.이전 버전의 대화 상자와 약간 다르게 작동하지만 전반적인 기능은 유사합니다.

![데이터 원본, 가상 연결, 데이터베이스 및 파일, 테이블에 연결하는 옵션을 사용하여 Tableau Cloud의 데이터에 연결합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/connect_to_data.png)

데이터에 연결 페이지에 표시되는 탭은 사용 중인 제품에 따라 달라집니다.

Tableau Server에서는 이 사이트 기반, 파일 및 커넥터 탭 중에서 선택하여 데이터에 연결합니다.

### 이 사이트 기반 데이터에 연결

1. 게시된 데이터 원본을 찾아보거나 검색하려면 이 사이트 기반을 선택합니다.
2. 이름 아래에서 데이터 원본을 선택하고 연결 단추를 클릭합니다.

**참고:**Data Management가 있으면 데이터 원본에 연결할 수 있을 뿐 아니라 이 사이트 기반을 사용하여 가상 연결을 통해 데이터에 연결할 수 있습니다.Tableau Catalog를 사용하도록 설정한 경우 데이터베이스, 파일 및 테이블에도 연결할 수 있습니다.

### 파일에 연결

Tableau는 브라우저에서 직접 Excel, 텍스트 기반 데이터 원본(.xlsx, .csv, .tsv) 및 파일 하나만 필요한 공간 파일 형식(.kml, .geojson, .topojson, .json, Esri 모양 파일 및 .zip 형식으로 패키지된 Esri 파일 지리 데이터베이스)을 업로드하는 것을 지원합니다.데이터에 연결 패널의 파일 탭에서 파일을 필드에 끌어 놓거나 컴퓨터에서 업로드를 클릭하여 해당 파일에 연결합니다.업로드할 수 있는 최대 파일 크기는 1GB입니다.

### 커넥터 사용

커넥터 탭에서 클라우드 데이터베이스 또는 엔터프라이즈의 서버에 저장되어 있는 데이터에 연결할 수 있습니다.사용자가 자신이 만든 각 데이터 연결에 대한 연결 정보를 제공해야 합니다.예를 들어 대부분의 데이터 연결에서 서버 이름과 로그인 정보를 제공해야 합니다.

Tableau를 각 커넥터 유형에 연결하여 데이터 원본을 설정하는 방법에 대한 자세한 내용은 [지원되는 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/exampleconnections_overview.htm)를 참조하십시오.필요한 커넥터가 ‘커넥터’ 탭에 나타나지 않는 경우 Tableau Desktop을 통해 데이터에 연결하고 웹 작성을 위해 Tableau Cloud 또는 Tableau Server에 데이터 원본을 게시할 수 있습니다.Tableau Desktop에서 [데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm) 방법에 대해 자세히 알아보십시오.

Tableau가 데이터에 연결되면 분석할 데이터를 준비하고 뷰를 작성할 수 있도록 데이터 원본 페이지가 열립니다.자세히 알아보려면 [Creator: 웹에서 데이터 준비](https://help.tableau.com/current/pro/desktop/ko-kr/creator_data_prep.htm)를 참조하십시오.

#### Tableau Server 커넥터

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p><p>Dropbox‡</p><p>Esri 커넥터‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google 드라이브‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA(Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Microsoft Azure SQL Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>MongoDB&nbsp;BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP&nbsp;HANA(가상 연결 전용)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>SharePoint 목록‡</p><p>SingleStore(이전의 MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Linux 서버에서는 사용할 수 없습니다.

\*\*Google BigQuery는 웹에서 데이터 원본을 만들 때 OAuth가 필요합니다.서버 관리자가 [Google에 대한 OAuth를 설정](https://help.tableau.com/current/server/ko-kr/config_oauth_google.htm)할 수 있는 방법에 대해 알아보십시오.

\*\*\*Teradata 웹 작성은 현재 쿼리 구간 설정 기능을 지원하지 않습니다.자세한 내용은 [Teradata](https://help.tableau.com/current/pro/desktop/ko-kr/examples_teradata.htm)를 참조하십시오.

‡Data Management가 있는 경우 가상 연결을 지원합니다.자세한 내용은 Tableau Server 도움말에서 [가상 연결 및 데이터 정책 정보](https://help.tableau.com/current/server/ko-kr/dm_vconn_overview.htm)를 참조하십시오.

#### Tableau Catalog 지원되는 커넥터

Tableau Catalog는 Tableau Server가 지원하는 데이터 커넥터의 하위 집합에 대한 연결을 지원합니다.데이터 원본, 데이터베이스, 파일 또는 테이블이 회색으로 표시되는 경우 Tableau Server에서 연결할 수 없습니다.하지만 이 경우에도 올바른 사용 권한이 있다면 Tableau Desktop연결 패널에서 연결할 수 있습니다.

Tableau Cloud에서는 이 사이트 기반, 파일, 커넥터 및 대시보드 스타터 탭 중에서 선택하여 데이터에 연결합니다.

### 이 사이트 기반 데이터에 연결

1. 이 사이트 기반을 선택하여 게시된 데이터 원본을 찾아보거나 검색합니다.
2. 이름 아래에서 데이터 원본을 선택하고 연결 단추를 클릭합니다.

**참고:**Data Management가 있으면 데이터 원본에 연결할 수 있을 뿐 아니라 이 사이트 기반을 사용하여 가상 연결을 통해 데이터에 연결할 수 있습니다.Tableau Catalog를 사용하도록 설정한 경우 데이터베이스, 파일 및 테이블에도 연결할 수 있습니다.

### 파일에 연결

Tableau에서는 브라우저에서 직접 Excel 또는 텍스트 기반 데이터 원본(.xlsx, .csv, .tsv)을 업로드할 수 있습니다.데이터에 연결 패널의 파일 탭에서 Excel 또는 텍스트 파일을 필드에 끌어 놓거나 컴퓨터에서 업로드를 클릭하여 해당 파일에 연결합니다.업로드할 수 있는 최대 파일 크기는 1GB입니다.

### 커넥터 사용

커넥터 탭에서 클라우드 데이터베이스 또는 엔터프라이즈의 서버에 저장되어 있는 데이터에 연결할 수 있습니다.사용자가 자신이 만든 각 데이터 연결에 대한 연결 정보를 제공해야 합니다.예를 들어 대부분의 데이터 연결에서 서버 이름과 로그인 정보를 제공해야 합니다.

커넥터를 사용하여 Tableau를 데이터에 연결하는 방법에 대한 자세한 내용은 [지원되는 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/exampleconnections_overview.htm)를 참조하십시오.필요한 커넥터가 ‘커넥터’ 탭에 나타나지 않는 경우 Tableau Desktop을 통해 데이터에 연결하고 웹 작성을 위해 Tableau Cloud 또는 Tableau Server에 데이터 원본을 게시할 수 있습니다.Tableau Desktop에서 [데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm) 방법에 대해 자세히 알아보십시오.

**참고**: Tableau Cloud에서 데이터에 연결할 수 없는 경우 데이터베이스에 공개적으로 액세스할 수 있는지 확인하십시오.Tableau Cloud는 공개 인터넷에서 액세스할 수 있는 데이터에만 연결할 수 있습니다.데이터가 사설망 뒤에 있는 경우 Tableau Bridge를 사용하여 연결할 수 있습니다.자세히 알아보려면 [게시자: Tableau Bridge를 사용하여 Tableau Cloud 데이터를 최신 상태로 유지](https://help.tableau.com/current/online/ko-kr/qs_refresh_local_data.htm)를 참조하십시오.

#### Tableau Cloud 커넥터

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics(SQL Server 호환)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri 커넥터‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL(MySQL 호환)‡§</p><p>Google 드라이브‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA(가상 연결 전용)‡</p><p>SharePoint 목록‡</p><p>SingleStore(이전의 MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Tableau Cloud에서 Google BigQuery, OneDrive 및 Dropbox 연결에 대해 OAuth 2.0 표준을 사용하는 방법에 대한 자세한 내용은 [OAuth 연결](https://help.tableau.com/current/online/ko-kr/protected_auth.htm)을 참조하십시오.

\*\*Teradata 웹 작성은 현재 쿼리 구간 설정 기능을 지원하지 않습니다. 자세한 내용은 [Teradata](https://help.tableau.com/current/pro/desktop/ko-kr/examples_teradata.htm)를 참조하십시오.

‡Data Management가 있는 경우 가상 연결을 지원합니다. 자세한 내용은 Tableau Cloud 도움말에서 [가상 연결 및 데이터 정책 정보](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm)를 참조하십시오.

§Tableau Cloud는 Google Cloud SQL을 사용한 SSL을 지원하지 않습니다.

#### Tableau Catalog 지원되는 커넥터

Tableau Catalog는 Tableau Cloud가 지원하는 데이터 커넥터의 하위 집합에 대한 연결을 지원합니다.데이터 원본, 데이터베이스, 파일 또는 테이블이 회색으로 표시되는 경우 Tableau Cloud에서 연결할 수 없습니다.하지만 이 경우에도 올바른 사용 권한이 있다면 Tableau Desktop연결 패널에서 연결할 수 있습니다.

### 대시보드 스타터 사용

Tableau Cloud에서 대시보드 스타터를 사용하여 LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM 및 QuickBooks Online의 데이터를 작성하고 분석할 수 있습니다.대시보드 스타터 탭의 미리 작성된 디자인 목록에서 옵션을 선택하고 대시보드 사용을 클릭합니다.자세한 내용은 [클라우드 기반 데이터 원본을 위한 대시보드 스타터](https://help.tableau.com/current/pro/desktop/ko-kr/starters.htm)를 참조하십시오.

### Tableau Bridge를 사용한 웹 작성

데이터 뷰를 작성하거나 Tableau Cloud 내의 웹에서 직접 작업할 때 Tableau Bridge는 다양한 데이터베이스 및 클라우드 데이터 환경에 대한 완벽한 쿼리 지원을 제공합니다.

- **명명된 커넥터**: Tableau Cloud 연결 패널에 표시되는 지원되는 모든 명명된 커넥터에 대해, 웹 작성 세션 중에 바로 새로운 데이터 연결을 설정할 수 있습니다.
- **명명되지 않은/일반 커넥터**: 이미 작동하는 기존 Bridge 기반 아키텍처를 가리키는 콘텐츠를 수정할 때 웹 작성은 명명되지 않은 특정 데이터베이스 커넥터와 완벽하게 호환됩니다. 여기에는 다음이 포함됩니다.
    
    - 명명되지 않은 일부 커넥터에는 데이터 원본 편집 옵션을 사용하지 못할 수 있습니다.
    - 작동하는 기존 클라우드 통합 문서 내에서 내장된 데이터 원본을 편집합니다.

Tableau는 모든 상황에서 웹 작성을 통해 게시된 데이터 원본을 편집하는 것을 지원하지 않습니다. 제한 사항은 다음과 같습니다.

- 명명되지 않은(일반) 커넥터를 사용하는 게시된 데이터 원본에는 **데이터 원본 편집** 옵션을 사용하지 못할 수 있습니다. 단추가 회색으로 나타납니다.
- Bridge 데이터 원본에 대한 여러 연결을 포함하는 라이브 게시된 데이터 원본을 편집하는 것은 현재 지원되지 않으며, 이 경우 오류가 발생합니다.

자세한 내용은 [Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

데이터에 연결하려면 'Tableau Public 기반', '파일' 및 '커넥터' 탭 중에서 선택합니다.

### Tableau Public의 데이터에 연결

1. Tableau Public 기반을 선택하여 게시된 데이터 원본을 찾아보거나 검색합니다.
2. 데이터 원본에서 연결 단추를 클릭합니다.

### 파일에 연결

Tableau에서는 브라우저에서 직접 Excel 또는 텍스트 기반 데이터 원본(.xlsx, .csv, .tsv)을 업로드할 수 있습니다.데이터에 연결 패널의 파일 탭에서 Excel 또는 텍스트 파일을 필드에 끌어 놓거나 컴퓨터에서 업로드를 클릭하여 해당 파일에 연결합니다.업로드할 수 있는 최대 파일 크기는 1GB입니다.

데이터 집합이 없는 경우 Tableau Public 웹 사이트의 무료 [샘플 데이터 집합](https://public.tableau.com/ko-kr/s/resources?qt-overview_resources=1#qt-overview_resources)을 확인하십시오.

### 커넥터 사용

커넥터 탭에서 클라우드 데이터베이스에 저장되어 있는 데이터에 연결할 수 있습니다.사용자가 자신이 만든 각 데이터 연결에 대한 연결 정보를 제공해야 합니다.예를 들어 대부분의 데이터 연결에서 로그인 정보를 제공해야 합니다.

커넥터를 사용하여 Tableau를 데이터에 연결하는 방법에 대한 자세한 내용은 [지원되는 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/exampleconnections_overview.htm)를 참조하십시오.필요한 커넥터가 '커넥터' 탭에 나타나지 않는 경우 Tableau Desktop을 통해 데이터에 연결하고 데이터 추출을 만들 수 있습니다.

**참고**: Tableau Public에서 데이터에 연결할 수 없는 경우 데이터베이스에 공개적으로 액세스할 수 있는지 확인하십시오.Tableau Public은 공개 인터넷에서 액세스할 수 있는 데이터에만 연결할 수 있습니다.

#### Tableau Public 커넥터

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google 드라이브</p><p>OData</p></td></tr></tbody></table>

## 연결한 후

Tableau가 데이터에 연결되면 분석할 데이터를 준비하고 뷰를 작성할 수 있도록 데이터 원본 페이지가 열립니다.자세히 알아보려면 [Creator: 웹에서 데이터 준비](https://help.tableau.com/current/pro/desktop/ko-kr/creator_data_prep.htm)를 참조하십시오.

## 웹 작성에서 데이터를 최신으로 유지

**Tableau Cloud 또는 Tableau Server에서 업로드된 파일 업데이트**: 웹 작성을 위해 수동으로 파일(Excel 또는 텍스트)을 업로드하는 경우 Tableau가 자동으로 파일을 새로 고칠 수 없습니다.데이터를 업데이트하려면 “연결 편집”을 선택하여 파일의 새 버전을 업로드하십시오.

Tableau Public에서 비주얼리제이션으로 이동하고 업데이트 요청을 클릭합니다.Tableau Desktop Public Edition에서 'Keep this data in sync(이 데이터를 동기화 상태로 유지)'를 선택하여 데이터를 자동으로 최신 상태로 유지할 수도 있습니다.

**Tableau Cloud에서 파일 기반의 게시된 데이터 원본 업데이트**: Tableau Cloud에 파일 기반 데이터를 사용하는 게시된 데이터 원본(Tableau Desktop을 통해 게시됨)이 있는 경우 Tableau Bridge를 사용하여 데이터를 최신 상태로 유지할 수 있습니다.자세한 내용은 [Tableau Bridge를 사용하여 데이터 새로 고침 옵션 확장](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

웹 작성을 통해 게시된 데이터 원본을 편집하는 것은 모든 시나리오에서 지원되는 것은 아닙니다.제한 사항은 다음과 같습니다.

- 명명되지 않은(일반) 커넥터를 사용하는 게시된 데이터 원본에는 데이터 원본 편집 옵션을 사용할 수 없습니다.단추가 회색으로 나타날 수 있습니다.
- 웹 작성을 통해 생성되었는지, 아니면 Tableau Desktop에서 게시되었는지와 관계없이 라이브 PDS를 편집하면 연결 오류가 발생할 수 있습니다.Tableau Cloud가 Bridge를 통해 라우팅하는 대신 데이터베이스에 대한 직접 연결을 시도하여 요청이 실패할 수 있습니다.
- Bridge 데이터 원본에 대한 여러 연결을 포함하는 라이브 PDS를 편집하는 것은 현재 지원되지 않으며, 이 경우 오류가 발생합니다.

Bridge로 웹 작성 중 발생하는 오류 이해

웹 작성 실패 시 표시되는 오류 메시지는 Bridge 관련 문제임을 명확하게 나타내지 않을 수도 있습니다.일반적인 시나리오 및 그 의미:

- 네트워크 또는 로그인 시간 초과 오류(예: '네트워크 관련 또는 인스턴스 관련 오류가 발생했습니다' 또는 '로그인 시간 초과가 만료됨')는 Tableau Cloud가 Bridge를 통해 라우팅하지 않고 직접 연결을 시도한 것을 나타낼 수 있습니다.Bridge 클라이언트가 연결되어 있고 올바른 풀에 할당되었는지 확인하십시오.
- NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL 오류는 사이트에 대해 구성된 명명된 풀에 할당된 Bridge 에이전트가 없음을 나타냅니다.이 오류를 해결하려면 활성 Bridge 클라이언트를 할당하십시오.
- 데이터 원본 편집 단추가 회색으로 표시되어 있다면, 해당 데이터 원본은 명명되지 않은 커넥터를 사용하며 이 경우 현재 웹 작성을 통해 편집하는 것은 지원되지 않습니다.
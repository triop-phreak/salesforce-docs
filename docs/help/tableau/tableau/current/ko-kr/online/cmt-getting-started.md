---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb4692514d2e573b5182f8cb849127caf19ca2b9c835bf0337396dcfd4044119
title: Tableau Content Migration Tool 시작하기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/ko-kr/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aab82fa3c84b3f7adaeede839ffecac3e9544e8f94d9caece4a0f935adf4d9a3
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Content Migration Tool 시작하기

이 문서는 Tableau Content Migration Tool를 시작하는 데 유용한 정보를 제공합니다. 또한 Content Migration Tool 설치 전에 준비해야 하는 정보와 관련된 다른 문서와 마이그레이션 계획을 설계하고 기존 설치를 업그레이드하는 단계에 대한 링크가 포함되어 있습니다.

## 설치 전

### 설치 요구 사항

Content Migration Tool는 Windows 운영 체제에만 설치할 수 있습니다. 설치하기 전에 Content Migration Tool이 설치된 컴퓨터에서 Tableau 원본 사이트(마이그레이션 원본 사이트)와 대상 사이트(마이그레이션 대상 사이트)에 연결할 수 있어야 합니다. 원본 및 대상 사이트 모두에 유효한 [Advanced Management](https://help.tableau.com/current/online/ko-kr/itm_intro.htm) 라이선스가 있어야 합니다. Content Migration Tool 설치 및 업그레이드에 대한 자세한 내용은 [Tableau Content Migration Tool 설치](https://help.tableau.com/current/online/ko-kr/cmt-install.htm)를 참조하십시오.

### Tableau Cloud 호환성

Content Migration Tool 버전 2022.2.1 이상은 모든 Tableau Cloud 배포의 콘텐츠 마이그레이션을 지원합니다. [Tableau Advanced Management](https://www.tableau.com/ko-kr/support/releases/advanced-management) 다운로드 페이지에서 최신 버전을 설치하여 최신 기능과 수정 사항을 활용하는 것이 좋습니다.

### Tableau Server 호환성

Content Migration Tool은 Tableau Server 버전 2019.3 이상에 대한 콘텐츠 마이그레이션을 지원합니다.

이 표에는 설치된 Content Migration Tool 버전을 기준으로 호환되는 Tableau Server 버전이 나와 있습니다.

| CMT 버전 | Tableau Server 버전 |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**참고:** Tableau Server 배포가 있는 경우 Tableau Server 설치 및 Tableau Cloud 사이트의 프로젝트 간에 콘텐츠를 마이그레이션할 수 있습니다. 두 사이트 모두에 유효한 Advanced Management 라이선스가 있어야 합니다.

### Tableau 콘텐츠 호환성

Content Migration Tool는 Tableau 최신 버전부터 8개 버전에서 저장된 통합 문서 및 게시된 데이터 원본의 마이그레이션을 지원합니다. 기존 데이터 원본을 마이그레이션할 수 있지만 아래 표의 연결 유형을 사용하는 데이터 원본만 마이그레이션 중에 변경하고 수정할 수 있습니다. 데이터 원본 변환에 대한 자세한 내용은 [마이그레이션 계획: 통합 문서](https://help.tableau.com/current/online/ko-kr/cmt-plan_workbooks.htm) 및 [마이그레이션 계획: 게시된 데이터 원본](https://help.tableau.com/current/online/ko-kr/cmt-plan_datasources.htm)을 참조하십시오.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>구분 기호로 분리된 텍스트 파일</p><p>EXASOL</p><p>Firebird</p><p>Google 애널리틱스</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google 드라이브</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>통계 파일</p><p>Tableau 추출</p><p>Tableau 게시된 데이터 원본</p><p>Teradata</p><p>텍스트 파일</p><p>웹 데이터 커넥터</p><p>기타 데이터베이스(ODBC)</p></td></tr></tbody></table>

## 설치 후

### 콘텐츠 마이그레이션 시 제한

시작하기 전에 Content Migration Tool를 사용하는 콘텐츠 마이그레이션 시의 제한 사항을 이해했는지 확인하십시오. 자세한 내용은 [마이그레이션 제한](https://help.tableau.com/current/online/ko-kr/cmt-migration_limitations.htm)을 참조하십시오.

### 마이그레이션 계획 만들기

Content Migration Tool는 단일 사이트의 프로젝트 간에서 콘텐츠를 마이그레이션하고, 동일한 Tableau Server 인스턴스의 새 사이트로 콘텐츠를 마이그레이션하고, 다른 Tableau Server 인스턴스에 존재하는 사이트로 콘텐츠를 마이그레이션하는 단계를 안내합니다. 작성한 계획은 저장하여 향후 마이그레이션에서 다시 사용할 수 있습니다. 자세한 내용은 [마이그레이션 계획 개요](https://help.tableau.com/current/online/ko-kr/cmt-depl_plan_overview.htm)를 참조하십시오.
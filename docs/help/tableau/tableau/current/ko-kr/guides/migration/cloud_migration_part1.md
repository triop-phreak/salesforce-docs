---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b29d37dbb2a2cdb9ace92ae1ec51afd7bf4a2a7f5fd972ce4e69820fe5c844b4
title: 마이그레이션 계획
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d80e0bcdc8a99a16532670d3ad229dfa12a376e0569556bc4c2eb09f6a23b37
description: 본 문서는 Tableau Cloud 수동 마이그레이션 가이드입니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마이그레이션 계획

본 문서는 [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)입니다. 이 가이드에서는 사용자가 100명 미만인 Tableau Server 배포를 Tableau Cloud로 수동으로 마이그레이션하는 방법을 설명합니다.

이 항목에서는 마이그레이션하기 전에 완료해야 하는 두 가지 중요한 계획 작업인 데이터 연결 전략 및 인증 메커니즘 설정을 안내합니다. Tableau Server 도움말 항목 _Tableau Server에서 Tableau Cloud로 마이그레이션 시 기술 고려 사항_([Windows](https://help.tableau.com/current/server/ko-kr/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/migrate_server_to_cloud_overview.htm))에서 기능 차이에 대한 요약 목록을 찾을 수 있습니다. [Tableau Cloud 마이그레이션 기술 준비 상태 평가](https://exchange.tableau.com/ko-kr/products/921)를 실행하여 Tableau Cloud로 마이그레이션하기 전에 조정해야 할 사용 사례가 있는지 파악합니다.

## Tableau Cloud에 대해 알아보기

Tableau Cloud를 처음 사용하는 경우 [온라인 자가 주도 학습 과정](https://www.tableau.com/ko-kr/learn/training/elearning)에 등록하여 플랫폼에 대해 자세히 알아보는 것이 좋습니다. 이러한 과정은 Tableau Cloud를 소개하며 마이그레이션을 계획할 때 몇 가지 컨텍스트를 제공합니다.

현재 Tableau Server를 관리하는 데 익숙하다면 Tableau Cloud에서 대부분의 작업이 동일하다는 것을 알게 될 것입니다. 그러나 Tableau Cloud로 이동하면서 소프트웨어 배포 및 관리와 관련된 작업은 Tableau에서 관리형 서비스로 처리됩니다. 업그레이드는 자동으로 수행됩니다. 자세한 내용은 [내 분석 데이터를 Tableau Cloud로 옮겨야 합니까?(영문)](https://www.tableau.com/ko-kr/blog/should-i-move-my-analytics-cloud) 블로그 게시물을 참조하십시오. Tableau Cloud를 사용하면 원활한 데이터 연결을 보장하고 사용자에게 모범 사례를 제공하며 분석 커뮤니티를 개발하는 데 더 많은 에너지를 집중할 수 있습니다. Tableau Cloud 사이트 관리와 관련된 내용 및 관리자로서 시작하는 데 도움이 되는 다양한 리소스에 대한 자세한 내용은 [Tableau Cloud 사이트 관리자](https://www.tableau.com/ko-kr/learn/get-started/online-admin) 페이지를 참조하십시오.

## Tableau Cloud의 데이터 전략 계획

Tableau Cloud는 수십 개의 데이터 원본에 연결할 수 있지만 마이그레이션을 시작하기 전에 데이터 연결 계획을 개발해야 합니다. 이 섹션에서는 이를 수행하는 가장 좋은 방법을 안내하고 Tableau Cloud가 데이터에 연결하는 두 가지 방법을 설명합니다.

여기서의 목표는 Tableau Cloud로 마이그레이션한 후 현재 데이터 요구 사항을 지원할 수 있는지 확인하는 것입니다.

### 대대적 정리: 오래된 콘텐츠를 보유하고 계십니까?

다양한 데이터 유형과 모든 데이터 원본, 통합 문서 및 프로젝트를 Tableau Cloud로 마이그레이션하는 방법을 평가하기 전에 이번 마이그레이션을 대대적으로 정리할 기회로 삼는 것이 좋습니다. Tableau Server를 실행하는 대부분의 조직에서는 1년 또는 2년 이상 동안 통합 문서, 데이터 원본, 프로젝트 및 흐름과 같은 일부 오래된 콘텐츠를 수집합니다. 마이그레이션하기 전에 다음 단계를 수행하는 것이 좋습니다.

- Tableau Server의 _오래된 콘텐츠_([Windows](https://help.tableau.com/current/server/ko-kr/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/adminview-stale-content.htm)) 관리자 뷰를 사용하여 더 이상 사용하지 않는 콘텐츠를 식별할 수 있습니다. 일반적으로 오랫동안 보관된 콘텐츠를 Tableau Cloud로 이동하는 것은 아무 의미가 없습니다. 그냥 내버려 두는 것이 좋습니다!
- 오랜 기간 동안 Tableau Server를 실행해 온 대부분의 조직과 마찬가지로 콘텐츠 계층 구조와 사용 권한 구조가 유기적으로 "진화"했을 수 있으며 다소 복잡할 수도 있습니다. 마이그레이션을 계획할 때 새 Tableau Cloud 사이트에서 프로젝트, 그룹 및 사용 권한 구조를 최적화할 전략을 개발하십시오.
- Tableau Data Management 고객인 경우 도구를 사용하여 보류 중인 이동을 위한 데이터 정리, 결합 및 처리를 관리하십시오.

### 대시보드 성능 최적화

성능과 관련하여, 대시보드가 Tableau Server에서 느리면 Tableau Cloud에서도 느릴 가능성이 높다는 것이 일반적인 법칙입니다. 마이그레이션하기 전에 [통합 문서 성능 최적화](https://help.tableau.com/current/pro/desktop/ko-kr/performance_tips.htm)의 단계에 따라 대시보드 성능 문제를 해결하십시오. 마이그레이션 전에 조정하면 Tableau Cloud에서 동일하게 향상된 성능을 누릴 수 있습니다.

### 목록 작성 및 데이터 원본 전략 만들기

기존 콘텐츠를 정리한 후에는 데이터 원본의 목록을 작성할 차례입니다. 이 연습의 목표는 현재 사용 중인 데이터 원본으로 조직의 사용자를 지원하는 방법을 결정하는 것입니다.

각 데이터 원본에 대해 다음을 수행합니다.

- 다음 섹션의 Tableau Cloud 커넥터 테이블과 교차 확인합니다. 지원되는 경우 이후 진행할 방식이 있습니다. 테이블에 없는 경우...
- Tableau Bridge에서 데이터 유형이 지원되는지 확인하려면 [Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)에서 교차 확인하십시오.
- 데이터 원본이 정적 파일인 경우 Tableau Cloud는 브라우저 또는 Tableau Desktop에서 직접 Excel 또는 텍스트 기반 데이터 원본(.xlsx, .csv, .tsv) 업로드를 지원합니다. 업로드할 수 있는 최대 파일 크기는 1GB입니다. 아마도 사용자는 공유된 공통 디렉터리에서 이러한 유형의 파일에 연결하고 있을 것입니다. 그러한 경우 해당 파일을 Google Drive, Dropbox 또는 OneDrive와 같은 공용 클라우드 공간에 업로드할 수 있습니다. 또는 Bridge를 사용할 수 있습니다. 그런 다음 관리자 또는 사용자는 라이브 데이터 연결을 위해 이러한 공간에 연결하도록 Tableau Cloud를 구성할 수 있습니다.
- [Tableau Cloud 마이그레이션 기술 준비 상태 평가](https://exchange.tableau.com/ko-kr/products/921)를 실행하여 Tableau Cloud로 마이그레이션하기 전에 조정해야 할 사용 사례가 있는지 파악합니다.

#### 지원되는 Tableau Cloud 커넥터

Tableau Cloud에서 다음 커넥터가 지원됩니다.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics(SQL Server 호환)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri 커넥터‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL(MySQL 호환)‡§</p><p>Google 드라이브‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA(가상 연결 전용)‡</p><p>SharePoint 목록‡</p><p>SingleStore(이전의 MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Tableau Cloud에서 Google BigQuery, OneDrive 및 Dropbox 연결에 대해 OAuth 2.0 표준을 사용하는 방법에 대한 자세한 내용은 [OAuth 연결](https://help.tableau.com/current/online/ko-kr/protected_auth.htm)을 참조하십시오.

\*\*Teradata 웹 작성은 현재 쿼리 구간 설정 기능을 지원하지 않습니다. 자세한 내용은 [Teradata](https://help.tableau.com/current/pro/desktop/ko-kr/examples_teradata.htm)를 참조하십시오.

‡Data Management가 있는 경우 가상 연결을 지원합니다. 자세한 내용은 Tableau Cloud 도움말에서 [가상 연결 및 데이터 정책 정보](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm)를 참조하십시오.

§Tableau Cloud는 Google Cloud SQL을 사용한 SSL을 지원하지 않습니다.

## 사용자 계정 및 인증

두 번째 필수 계획 단계는 Tableau Cloud 사용자를 위해 사용할 인증 메커니즘을 식별하는 것입니다.

Tableau Cloud의 기본 사용자 계정은 TableauID라고 합니다. TableauID는 Tableau Cloud에 대한 보안 액세스를 보장하기 위해 MFA(다단계 인증)를 요구합니다. Tableau Cloud 설명서에서 [다단계 인증 및 Tableau Cloud 정보](https://help.tableau.com/current/online/ko-kr/security_auth.htm#mfa_requirement)를 참조하십시오.

조직에서 IdP(ID 공급자)를 사용하여 인증하는 경우 Tableau Cloud에 사용할 수도 있습니다. 기본적으로 Salesforce 인증 및 Google OpenID를 지원합니다. Azure, Okta, OneLogin, AD FS, PingOne 또는 표준 SAML 2.0 인증을 지원하는 모든 IdP에 대해 SAML을 구성할 수도 있습니다.

계속하기 전에 Tableau Cloud [인증](https://help.tableau.com/current/online/ko-kr/security_auth.htm) 옵션을 검토하여 계획을 수립하십시오.

조직에서 Azure AD, Okta 또는 OneLogin을 사용하여 ID를 관리하는 경우 Tableau Cloud에서 사용자 및 그룹을 자동으로 프로비저닝할 수도 있습니다. [외부 ID 공급자를 통해 사용자 프로비저닝 및 그룹 동기화 자동화](https://help.tableau.com/current/online/ko-kr/scim_config_online.htm)를 참조하십시오.

## 마이그레이션 워크플로우

이 가이드는 Tableau Cloud로 마이그레이션하기 위한 단계별 프로세스에 따라 구성되어 있습니다.

1. **현재 위치**: 마이그레이션 계획
2. [Tableau Cloud 사이트 만들기 및 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2.htm)
3. [가상 연결 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part2-5.htm)
4. [데이터 원본, 통합 문서 및 Prep 흐름을 Tableau Cloud로 마이그레이션](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part3.htm)
5. [Tableau Cloud용 새로 고침 일정 다시 만들기](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part4.htm)
6. [마이그레이션된 사용자에 대한 사용 권한 및 콘텐츠 액세스 구성](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part5.htm)
7. [Tableau Cloud에 나머지 사용자 추가](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part6.htm)
8. [최종 사용자 마이그레이션 검사 목록](https://help.tableau.com/current/guides/migration/ko-kr/cloud_migration_part7.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80b9d9ffb1f9c1b8de071e33d6805e7974d932d246264f12ae667b87c32801e3
title: Tableau Server에서 Tableau Cloud로 마이그레이션 시 기술 고려 사항
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0eabde4d5903450a5e76d370a2e5e7afb98ef0633e97757e28c5607f15e343e5
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에서 Tableau Cloud로 마이그레이션 시 기술 고려 사항

이 항목에서는 Tableau Server에서 Tableau Cloud로 마이그레이션할 때 발생할 수 있는 대부분의 기술적 고려 사항을 다룹니다. 현재 Tableau Server를 관리하고 있으며 Tableau Cloud로의 마이그레이션을 고려 중인 관리자를 대상으로 합니다. 마이그레이션 계획의 기본 단계로 이 항목을 검토하는 것이 좋습니다. 또한 고객 팀과 협력하여 마이그레이션이 조직에 적합한지 파악하십시오.

이 항목의 내용은 Tableau Server 2023.3의 제품 기능을 반영합니다.

추가 정보를 확인하고 Tableau Cloud로의 마이그레이션을 시작하려면 Tableau.com에서 [Tableau Cloud 마이그레이션](https://www.tableau.com/ko-kr/solutions/tableau-migration) 사이트를 방문하십시오.

## 요약 개요

이 항목은 Tableau 관리자에게 익숙한 네 가지 주요 영역으로 구성되어 있습니다. 다음 표에는 각 주요 영역 내에서 Tableau Cloud와 Tableau Server 간의 기능 비교가 요약되어 있습니다. 해당 기능에 대한 자세한 내용은 이 항목 뒷부분의 관련 섹션을 참조하십시오.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">보안, 관리 및 거버넌스</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>규정 준수</td><td><a href="https://compliance.salesforce.com/en" target="_blank">Salesforce Compliance</a> 포털을 참조하십시오. 이 사이트에 액세스하려면 계정 관리자의 허가가 필요할 수 있습니다.</td><td>고객이 관리함</td></tr><tr><td>호스팅 및 업그레이드</td><td>Tableau에서 관리함</td><td>고객이 관리함</td></tr><tr><td>사이트 수준 관리</td><td>단일 사이트 기본값</td><td>고객이 관리함</td></tr><tr><td>원격 분석 데이터</td><td>제한적</td><td>고객이 관리함</td></tr><tr><td>관측 가능성 데이터</td><td><a href="https://help.tableau.com/current/online/ko-kr/adminview_insights.htm" target="_blank">관리자 인사이트</a> 및 <a href="https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm" target="_blank">작업 로그</a></td><td>리포지토리 액세스 권한과 <a href="https://help.tableau.com/current/server/ko-kr/activity_log_overview.htm" target="_blank">작업 로그</a>로 고객이 관리함</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">데이터 연결</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>파일</td><td>지원</td><td>지원</td></tr><tr><td>응용 프로그램 및 데이터베이스</td><td>지원됨(데이터베이스별 제한 있음)</td><td>지원</td></tr><tr><td>사용자 지정 연결</td><td>제한적 지원</td><td>지원</td></tr><tr><td>큐브 데이터 원본</td><td>지원 안 함</td><td>지원</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">사용자 관리 및 라이선스</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>라이선스</td><td><p>내부: 역할 기반</p><p>외부: 역할 및 사용량 기반</p></td><td><p>내부: 역할 및 코어 기반</p><p>외부: 역할 및 코어 기반</p></td></tr><tr><td>SSO</td><td>지원</td><td>지원</td></tr><tr><td>Active Directory, Kerberos, LDAP 디렉터리</td><td>지원 안 함</td><td>지원</td></tr><tr><td>자동화된 사용자 및 그룹 관리</td><td>Okta, OneLogin, Azure AD 및 <a href="https://github.com/tableau/TabProvision" target="_blank">사용자 지정 도구</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">확장성 및 외부 통합</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>API를 통해 자동화된 도구</td><td>지원</td><td>지원</td></tr><tr><td>R 및 Python 통합</td><td>지원</td><td>지원</td></tr><tr><td>내장</td><td>지원</td><td>지원</td></tr><tr><td>사용자 지정</td><td>제한적 지원</td><td>지원</td></tr></tbody></table>

## 보안, 관리 및 거버넌스

### 보안 및 규정 준수

Tableau Cloud 보안 인증이 조직의 요구 사항을 충족하는지 확인하십시오. Tableau Cloud는 ISO 27001/27017/27018 및 SOC 2/3을 준수하고 GDPR에 명시된 바와 같이 데이터 개인 정보 보호 요구 사항을 준수합니다. 최신 인증의 전체 목록을 보려면 [Salesforce Compliance](https://compliance.salesforce.com/en) 포털로 이동하십시오. 이 사이트에 액세스하려면 계정 관리자의 허가가 필요할 수 있습니다.

또한 Tableau Cloud와 Salesforce는 지역별 데이터 보안 및 개인 정보 보호에 대해 가장 엄격한 표준을 준수합니다. 고객 데이터는 호스팅된 지역을 벗어나지 않습니다. Salesforce는 공동 책임 모델을 채택합니다. 이 모델에서는 Salesforce와 귀하의 조직에서 모든 적절한 보안 및 규정 준수 제어가 사용되도록 귀하와 협력합니다.

### 호스팅 및 업그레이드

Tableau는 고객을 대신해 Tableau Cloud를 호스팅하고 관리합니다. Tableau Cloud는 항상 최신 버전의 Tableau를 실행합니다. 주요 업그레이드는 다운타임 없이 완료됩니다. 업그레이드, 백업, 성능 튜닝 등의 일상적인 유지 관리 작업을 수행하여 가동 중단을 최소화합니다. 가동 중단이 필요한 경우 사전에 통지된 기간 동안 유지 관리가 수행됩니다. Tableau 유지 관리 일정 및 Tableau Trust에서 유지 관리 알림을 등록하는 방법에 대한 자세한 내용은 [Tableau Cloud 시스템 유지 관리](https://help.tableau.com/current/online/ko-kr/to_maintenance_schedule.htm)를 참조하십시오.

Tableau Cloud는 Amazon Web Services에서 실행됩니다. [여기에](https://help.tableau.com/current/pro/desktop/ko-kr/publish_tableau_online_ip_authorization.htm) 나열된 AWS 리전 중 하나에 사이트를 배포하도록 선택할 수 있습니다.

Tableau는 재해 복구를 위해 환경을 매일 백업합니다. 하지만 이러한 백업은 시스템 전체를 복원하기 위한 목적으로 수행됩니다. Tableau Cloud에서 제거되거나 삭제된 파일을 복구할 목적으로 백업을 유지 관리할 책임은 고객에게 있습니다.

### 사이트 수준 관리

기본적으로 Tableau Cloud 배포는 사용자가 Tableau를 배포할 수 있도록 단일 사이트를 제공합니다. 단일 사이트 모델은 환경 관리를 단순화하는 동시에 [Blueprint](https://help.tableau.com/current/blueprint/ko-kr/bp_governance_in_tableau.htm#content-governance-in-tableau)에서 권장하는 대로 포괄적인 거버넌스 시나리오를 허용합니다.

플랫폼 전체에서 일관된 성능을 보장하기 위해 Tableau Cloud는 사이트 용량 한계를 지정해 사이트를 제한합니다. 용량 유형 및 관련 허용량 목록은 [Tableau Cloud 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm)을 참조하십시오. 용량 제한에는 전체 저장소에 대한 제한과 사이트에서 수행할 수 있는 작업에 대한 제한이 있습니다. Tableau Server 리포지토리에 연결하고 사용량을 사이트 용량 제한과 비교하여 현재 사용 사례가 이러한 제한의 영향을 받는지 평가할 수 있습니다. 리포지토리 연결에 대한 자세한 내용은 [Tableau Server 리포지토리를 사용한 데이터 수집](https://help.tableau.com/current/server-linux/ko-kr/perf_collect_server_repo.htm)을 참조하십시오.

### 관측 가능성 데이터

Tableau Cloud에서는 Tableau Server 리포지토리 데이터베이스에 직접 연결할 수 없습니다. 대신 사이트 관리자가 사전 구축된 관측 가능성 대시보드 및 데이터 원본이 포함된 관리자 인사이트라는 프로젝트에 액세스할 수 있습니다. [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오. 관리자 인사이트는 사용량, 성능, 라이선스, 사용자 관리 등을 이해하는 데 도움이 됩니다. 또한 제공된 데이터 원본을 사용하여 사용자 지정 보고서를 작성하거나 이러한 데이터를 기반으로 구축된 액셀러레이터를 활용할 수도 있습니다. 관련 예는 [대시보드 로드 시간 액셀러레이터](https://exchange.tableau.com/products/834)를 참조하십시오. 관리자 인사이트의 기본 데이터 보존 기간은 90일입니다. Advanced Management를 사용하면 보존 기간이 365일로 연장되고 [작업 로그](https://help.tableau.com/current/online/ko-kr/activity_log_overview.htm)에 액세스하여 더 자세한 관측 가능성 데이터를 확인할 수 있습니다.

### 뷰 로드 성능

서버 환경 구성 및 리소스 가용성의 차이로 인해 Tableau Cloud와 Tableau Server 간의 뷰 로드 성능이 다를 수 있습니다. 이 성능은 다음과 같은 여러 요인의 영향을 받습니다.

- **다중 테넌트:** Tableau Cloud는 포드의 모든 사이트 간에 리소스가 공유되는 다중 테넌트 환경입니다.
- **최적화된 서버 구성:** Tableau Server 인프라 및 구성은 콘텐츠 성능에 맞게 조정할 수 있지만 Tableau Cloud 설정은 대부분 사전 설정됩니다.
- **리소스 용량:** 사용 가능한 CPU, RAM 및 저장소 읽기/쓰기 속도는 구문 분석, 쿼리 및 렌더링 시간에 영향을 미칩니다.
- **뷰에 대한 트래픽:** 요청의 양은 뷰 로드와 관련된 프로세스의 리소스 활용도와 부하에 직접적인 영향을 미칩니다.
- **피어 사용자 작업:** 동일한 포드에서 다른 사용자가 실행하는 리소스 집약적인 작업은 성능에 영향을 줄 수 있습니다.

## 데이터 연결

데이터가 있는 위치에 따라 Tableau Cloud에서 사용하는 두 가지 연결 옵션이 결정됩니다.

- Tableau Cloud는 아래 나열된 클라우드 데이터 원본에 직접 연결할 수 있습니다. 직접 연결의 경우 일부 데이터베이스에서는 연결하기 전에 이러한 데이터 원본에 액세스할 수 있도록 Tableau Cloud에 권한을 부여해야 합니다. [Tableau Cloud에 게시된 클라우드 데이터에 대한 액세스 권한 부여](https://help.tableau.com/current/pro/desktop/ko-kr/publish_tableau_online_ip_authorization.htm)를 참조하십시오.
    
    지원되는 Tableau Cloud 커넥터
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics(SQL Server 호환)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri 커넥터‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL(MySQL 호환)‡§</p><p>Google 드라이브‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA(가상 연결 전용)‡</p><p>SharePoint 목록‡</p><p>SingleStore(이전의 MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \*Tableau Cloud에서 Google BigQuery, OneDrive 및 Dropbox 연결에 대해 OAuth 2.0 표준을 사용하는 방법에 대한 자세한 내용은 [OAuth 연결](https://help.tableau.com/current/online/ko-kr/protected_auth.htm)을 참조하십시오.
    
    \*\*Teradata 웹 작성은 현재 쿼리 구간 설정 기능을 지원하지 않습니다. 자세한 내용은 [Teradata](https://help.tableau.com/current/pro/desktop/ko-kr/examples_teradata.htm)를 참조하십시오.
    
    ‡Data Management가 있는 경우 가상 연결을 지원합니다. 자세한 내용은 Tableau Cloud 도움말에서 [가상 연결 및 데이터 정책 정보](https://help.tableau.com/current/online/ko-kr/dm_vconn_overview.htm)를 참조하십시오.
    
    §Tableau Cloud는 Google Cloud SQL을 사용한 SSL을 지원하지 않습니다.
- 온프레미스 또는 사설 클라우드 네트워크에 저장된 데이터의 경우 Tableau Bridge를 배포할 수 있습니다. Tableau Bridge가 지원 또는 지원하지 않는 커넥터의 전체 목록을 보려면 [Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

통합 문서에 새로 고치는 데 10분 넘게 걸리는 내장된 데이터 원본 추출이 포함된 경우 각 데이터 원본을 통합 문서와 별도로 게시한 다음 개별적으로 새로 고치는 것이 좋습니다. 이 방법을 사용하면 장기 실행 쿼리에 대한 시간 초과가 발생하지 않습니다. 자세한 내용은 [Bridge 새로 고침 성능 최적화](https://help.tableau.com/current/online/ko-kr/to_bridge_eds_performance.htm) 및 [데이터 원본 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources.htm)를 참조하십시오.

### 파일

Tableau Cloud는 다양한 파일 유형을 지원합니다. Google Drive, Dropbox, Box 및 S3와 같은 클라우드 플랫폼에 호스팅된 파일은 Tableau Cloud 직접 커넥터를 사용하여 라이브 연결과 추출 연결을 모두 지원할 수 있습니다. Tableau Bridge는 추출에 대한 파일 기반 데이터 연결을 지원하지만 파일 기반 데이터에 대한 라이브 연결은 지원하지 않습니다.

### 응용 프로그램 및 데이터베이스

Tableau Cloud는 Tableau Server가 지원하는 것과 동일한 대부분의 커넥터를 지원하지만 몇 가지 차이점이 있습니다. 일부 데이터베이스의 경우 Tableau Cloud 직접 연결을 사용하려면 특정 구성이 필요합니다. [클라우드 플랫폼에서 호스팅되는 데이터에 대한 직접 연결 허용](https://help.tableau.com/current/online/ko-kr/to_connect_live_sql.htm)을 참조하십시오.

Tableau Cloud 및 Tableau Bridge는 Kerberos를 사용하는 데이터베이스에 대한 인증을 지원하지 않습니다.

### 사용자 지정 연결

Tableau Cloud는 모든 Tableau Cloud 고객에 대해 동일한 데이터베이스 커넥터를 사용하도록 설계되었으므로 고객별 연결 솔루션을 지원하지 않습니다. 두 가지 중요한 예외가 있는데, 연결을 확장하거나 사용자 지정하는 데 사용할 수 있는 Hyper API와 Tableau Bridge입니다. Hyper API는 Tableau Cloud에 게시할 수 있는 추출을 만들 수 있습니다. Tableau Bridge를 사용하면 ODBC, JDBC 및 웹 데이터 커넥터와 같은 일부 연결 옵션을 확장할 수 있습니다. [Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

Tableau Cloud 기반 커넥터 SDK(.taco) 또는 Tableau Bridge와의 연결을 사용자 지정할 수 없습니다.

Data Management 기능의 일부로 가상 연결을 사용하는 경우 원하는 커넥터에 따라 차이가 있을 수 있습니다. Tableau Cloud 또는 Tableau Bridge가 해당 시나리오를 지원하는지 확인하십시오.

### 큐브 데이터 원본

Tableau Cloud는 큐브 데이터 원본을 지원하지 않습니다. 대신, 분석의 유연성을 높이기 위해 큐브가 구축된 기초 데이터베이스에 직접 연결하는 것이 좋습니다.

### 데이터 준비

Tableau Bridge는 Prep Conductor를 사용한 Tableau Prep 흐름 실행을 지원하지 않습니다. 대신, KB 문서 [Tableau Cloud에서 온프레미스 데이터로 Tableau Prep Conductor 흐름을 실행하는 방법](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=ko-kr)의 프로세스에 따라 데이터 준비를 자동화하십시오.

## 라이선스 및 사용자 관리

### 라이선스

Tableau Cloud는 구독 역할 기반 요금제의 라이선스를 지원합니다. 자세한 내용은 [Tableau 가격](https://www.tableau.com/ko-kr/pricing/teams-orgs) 페이지에서 확인하십시오. 주요 관리 작업을 없애기 위해 Tableau Cloud는 기본적으로 로그인 기반 라이선스 관리([LBLM](https://help.tableau.com/current/online/ko-kr/license_lblm.htm))를 통해 사용자에게 라이선스를 지정합니다. 기존 영구 라이선스 및 서버 코어 기반 라이선스는 지원되지 않습니다.

Tableau Cloud는 "게스트" 사용자를 제공하지 않습니다. 그러나 연결된 응용 프로그램을 사용하면 조직 내에서 더 광범위하게 사용할 수 있는 콘텐츠를 제공할 수 있습니다. [Tableau의 연결된 앱을 사용하여 응용 프로그램 통합](https://help.tableau.com/current/online/ko-kr/connected_apps.htm)을 참조하십시오.

조직 외부 사용자를 위해 Tableau Cloud 라이선스를 부여하는 경우 해당 외부 사용 사례에 사용량 기반 라이선스를 사용할 수 있습니다. [Tableau 내장된 분석 기능을 위한 사용량 기반 라이선스로 수익 증대 및 비용 절감](https://www.tableau.com/ko-kr/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility)을 참조하십시오.

### SSO(Single Sign-On)

Tableau Cloud는 SAML과 OIDC 모두를 통해 SSO(Single Sign-On)를 지원합니다. Okta, Azure AD, One Login, Salesforce, PingOne 등과의 직접 통합이 지원됩니다.

Tableau Cloud에 액세스하는 모든 사용자는 MFA(다단계 인증)를 활용하여 Tableau Cloud에 인증해야 합니다.

SSO 공급자를 사용하지 않는 경우 Tableau Cloud의 기본 제공 인증 유형인 MFA 기반 TableauID를 사용할 수 있습니다. SAML로 사용자 지정 솔루션을 만들거나 [연결된 응용 프로그램](https://help.tableau.com/current/online/ko-kr/connected_apps.htm)을 내장된 솔루션에 사용할 수도 있습니다.

자세한 내용은 Tableau Cloud 도움말에서 [인증](https://help.tableau.com/current/online/ko-kr/security_auth.htm) 섹션을 참조하십시오.

### Active Directory, Kerberos 및 LDAP

Tableau Cloud는 Active Directory와의 직접 통합을 지원하지 않습니다. 그러나 [Azure AD로 SAML을 구성](https://help.tableau.com/current/online/ko-kr/saml_config_azure_ad.htm)하여 Tableau Cloud와 통합할 수 있습니다.

또한 대부분의 IdP에는 Active Directory 통합 기능이 있으며, 이것으로도 Tableau Cloud와의 인증에 충분합니다. 관련 예는 Okta의 [Active Directory 통합(영문)](https://help.okta.com/ko-kr/Content/Topics/Directory/ad-agent-main.htm)을 참조하십시오.

Tableau Cloud는 Kerberos 인증을 지원하지 않거나 LDAP를 ID 저장소로 사용하는 것을 지원하지 않습니다.

### 자동화된 사용자 및 그룹 관리

Tableau Cloud는 사용자 ID 정보의 교환을 자동화하기 위해 SCIM(System for Cross-domain Identity Management) 표준을 사용합니다. Tableau Cloud에서는 여러 가지 IdP별 구성을 사용할 수 있습니다. [외부 ID 공급자를 통해 사용자 프로비저닝 및 그룹 동기화 자동화](https://help.tableau.com/current/online/ko-kr/scim_config_online.htm)를 참조하십시오.

[Tableau REST API](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api.htm) 및 [tabcmd 2.0](https://help.tableau.com/current/online/ko-kr/tabcmd.htm)은 여러 사용자 및 그룹 자동화 작업을 지원합니다.

Tableau Cloud는 사용자 또는 그룹 프로비저닝을 위해 Active Directory와의 직접 통합을 지원하지 않습니다.

## 확장성 및 외부 통합

### 자동화된 도구

Tableau Cloud는 인증된 사용자를 위해 REST API, Javascript API, 메타데이터 API, 대시보드 API, 웹 후크 및 HTML 페이지 내장을 지원합니다. 자세한 내용은.[Tableau 개발자 도구](https://www.tableau.com/ko-kr/developer/tools)를 참조하십시오.

마이그레이션하기 전에 관련 사용 사례를 확인하는 것이 좋습니다.

Tableau Cloud에 대한 자동화된 도구 전략을 계획할 때 알아야 할 몇 가지 차이점이 있습니다.

- Tableau Server는 서버 수준 관리를 위해 REST API를 지원합니다. Tableau Cloud는 사이트 수준 관리를 지원합니다.
- Tableau Server는 전체 목록의 웹 데이터 커넥터를 지원합니다. Tableau Cloud에서 웹 데이터 커넥터에 대한 추출 새로 고침을 실행하려면 Bridge를 사용해야 합니다.
- Tableau Exchange의 커넥터는 Tableau Server에서만 지원됩니다.

Tableau Cloud에서 지원하는 API는 Tableau PAT(개인용 액세스 토큰)를 사용한 인증에 최적화되어 있습니다. Tableau Cloud로 마이그레이션하는 과정에서 PAT 인증을 사용하도록 도구를 리팩터링해 보십시오. 자세한 내용은 [개인용 액세스 토큰](https://help.tableau.com/current/online/ko-kr/security_personal_access_tokens.htm)을 참조하십시오.

### 확장성

Tableau Cloud는 R 및 Python 모두를 사용하여 분석 확장 프로그램을 지원합니다. [분석 확장 프로그램에 대한 연결 구성](https://help.tableau.com/current/online/ko-kr/config_r_tabpy.htm)을 참조하십시오. 그러나 Tableau Bridge는 분석 확장 프로그램을 지원하지 않으므로 이러한 확장 프로그램은 Tableau Bridge가 필요하지 않은 데이터 원본과만 호환됩니다.

Tableau Cloud는 Tableau Cloud에 게시되거나 작성된 [R 또는 Python 스크립트 단계를 Prep 흐름](https://help.tableau.com/current/prep/ko-kr/prep_scripts.htm)에서 지원하지 않습니다.

### 내장

Tableau Cloud는 Tableau를 다른 응용 프로그램에 내장하는 것을 지원합니다. 사용자 및 콘텐츠 관리를 위해 내장 API, 다양한 SSO 옵션, Tableau REST API를 지원합니다.

내장과 관련하여 Tableau Cloud와 Tableau Server에는 두 가지 주요 차이점이 있습니다.

- Tableau Cloud는 내장 시나리오에 대해 구독 역할 기반 라이선스 모델과 사용량 기반 라이선스 모델을 모두 지원합니다.
- Tableau Cloud는 단일 테넌트 모델을 사용합니다. 확실한 데이터 분리를 위해 다양한 방법을 사용할 수 있습니다. 사용하는 데이터 분리 전략은 비즈니스 요구 사항과 내장 솔루션에 따라 결정됩니다. 자세한 정보는 다음 Tableau Cloud 도움말 항목을 참조하십시오.
    - [프로젝트를 사용하여 콘텐츠 액세스 관리](https://help.tableau.com/current/online/ko-kr/projects.htm)
    - [Tableau의 연결된 앱을 사용하여 응용 프로그램 통합](https://help.tableau.com/current/online/ko-kr/connected_apps.htm)
    - [사이트 사용자 표시 유형 관리](https://help.tableau.com/current/online/ko-kr/user_visibility.htm)
    - [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm)

### 사용자 지정

Tableau Cloud를 사용하면 언어, 로캘, 사용자 지정 로고, 사용자 지정 프로젝트 이미지 등 사용자 환경의 일부 측면을 사용자 지정할 수 있습니다. 사이트 및 콘텐츠 설정 사용자 지정을 참조하십시오.

Tableau Cloud는 사용자 지정 URL, 사용자 지정 글꼴 또는 사용자 지정 시작 배너를 지원하지 않습니다.
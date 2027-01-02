---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05ec3298b8928bed4238bba8666ad05f21b7726df6688e04f46ab49bf2b54302
title: Microsoft Azure에 Tableau Server 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46ec5acd44e2aa2bf1d67e7b0ffdf692d9bd530120fc487821d8ce8a7ff1e0a0
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft Azure에 Tableau Server 설치

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

Microsoft Azure VM(가상 컴퓨터)에 Tableau Server를 설치하면 로컬 환경에서도 Tableau Server의 고급 기능을 사용할 수 있습니다. 고가의 서버를 여러 대 구입하고 유지 관리할 필요 없이 스케일업 및 스케일아웃을 수행할 수 있는 유연성이 필요한 경우 Microsoft Azure VM에서 Tableau Server를 실행하는 것이 탁월한 선택입니다. 예를 들어 Tableau Server를 고가용성으로 구성하고, 다수의 조직에서 사용되는 모든 공통 엔터프라이즈 응용 프로그램(예: Active Directory)을 통합할 수 있습니다.

Windows에서 Tableau Server를 사용하려고 하십니까? [Microsoft Azure에 Tableau Server 설치](https://help.tableau.com/current/server/ko-kr/ts_azure_welcome.htm "새 브라우저 탭에서 항목이 열림")를 참조하십시오.

Tableau Server는 다수의 기본 Azure 기능을 활용할 수 있습니다.

- [Azure SQL Database](https://docs.microsoft.com/ko-kr/azure/sql-database/): Microsoft SQL Server 엔진을 사용하는 관계형 DBaaS(Database-as-a-Service)입니다.
- [Azure Synapse Analytics](https://docs.microsoft.com/ko-kr/azure/sql-data-warehouse/): (이전 명칭: Azure SQL Data Warehouse) MPP(대규모 병렬 처리) 클라우드 기반 분산 데이터베이스 시스템입니다.
- [Azure HDInsight의 Apache Spark](https://docs.microsoft.com/ko-kr/azure/hdinsight/hdinsight-apache-spark-overview): 빅 데이터 분석 응용 프로그램을 위한 오픈 소스 병렬 처리 프레임워크입니다.
- [Azure Active Directory](https://docs.microsoft.com/ko-kr/azure/active-directory/): 클라우드 기반 디렉터리 및 ID 관리 서비스입니다.

또한 다음과 같은 Microsoft 기능을 사용하여 Tableau Server에서 사용할 데이터를 저장할 수 있습니다. Tableau는 다음과 같은 Microsoft 데이터 원본에 데이터를 연결할 수 있게 해 주는 기본 데이터 [커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#exampleconnections_overview.htm)를 제공합니다.

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/ko-kr/examples_azure_sql_dw.htm): 엔터프라이즈용 클라우드 데이터 웨어하우스입니다.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/ko-kr/examples_excel.htm): Microsoft Office에 포함된 스프레드시트입니다.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/ko-kr/examples_sqlserver.htm): SQL(구조적 쿼리 언어)을 사용하는 관계형 데이터베이스 관리 시스템입니다.

## 이 섹션의 다른 문서
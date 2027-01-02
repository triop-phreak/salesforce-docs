---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21952e34699d78ba309987a1c1dada6a0beb21c119699d86cfa14995d638cf8d
title: Alibaba Cloud에 Tableau Server 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bf7bfda9cb6bb5195e7f3da92f099b6523be5cb139e5f3355519e660ecef6dc
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Alibaba Cloud에 Tableau Server 설치

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

Alibaba Cloud Elastic Compute Service(ECS) 인스턴스에 Tableau Server를 설치하면 로컬 환경에서도 Tableau Server의 고급 기능을 사용할 수 있습니다. 고가의 서버를 여러 대 구입하고 유지 관리할 필요 없이 스케일업 및 스케일아웃을 수행할 수 있는 유연성이 필요한 경우 ECS 인스턴스에서 Tableau Server를 실행하는 것이 탁월한 선택입니다. 예를 들어 Tableau Server를 고가용성으로 구성하고, 다수의 조직에서 사용되는 모든 공통 엔터프라이즈 응용 프로그램(예: Active Directory)을 통합할 수 있습니다.

Windows에서 Tableau Server를 사용하려고 하십니까? [Alibaba Cloud에 Tableau Server 설치](https://help.tableau.com/current/server/ko-kr/ts_alibaba_welcome.htm "새 브라우저 탭에서 항목이 열림")를 참조하십시오.

다음과 같은 Alibaba 데이터베이스에 Tableau Server에서 사용할 데이터를 저장할 수 있습니다.

- [Apsara DB RDS for Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): Microsoft SQL Server용 온디맨드 데이터베이스 호스팅 서비스
- [Apsara DB RDS for MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): MySQL용 온디맨드 데이터베이스 호스팅 서비스
- [Apsara DB RDS for PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): PostgreSQL용 온디맨드 데이터베이스 호스팅 서비스

다음과 같은 기본 데이터 [커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#exampleconnections_overview.htm)를 사용하여 Alibaba Cloud의 데이터에 연결할 수 있습니다.

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/ko-kr/examples_sqlserver.htm): Microsoft SQL Server 데이터베이스에 연결합니다.
- [MySQL](https://help.tableau.com/current/pro/desktop/ko-kr/examples_mysql.htm): MySQL 데이터베이스에 연결합니다.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/ko-kr/examples_postgresql.htm): PostgreSQL 데이터베이스에 연결합니다.
- [기타 데이터베이스(JDBC)](https://help.tableau.com/current/pro/desktop/ko-kr/examples_otherdatabases_jdbc.htm): JDBC(Java Database Connectivity) 표준을 사용하는 데이터베이스에 연결합니다.
- [기타 데이터베이스(ODBC)](https://help.tableau.com/current/pro/desktop/ko-kr/examples_otherdatabases.htm): ODBC(Open Database Connectivity) 표준을 사용하는 데이터베이스에 연결합니다.

## 이 섹션의 다른 문서
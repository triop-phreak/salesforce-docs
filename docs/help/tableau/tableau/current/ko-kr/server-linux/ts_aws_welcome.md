---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cafc55a95193237ea1685c62ee93addbf0f254d5c3dfc5694158c676cb5d3ef
title: Amazon Web Services에 Tableau Server 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 356090159df8ff977d28a78d5bc409a4a623fb61d9a237af5f6897cba0fdc12a
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Amazon Web Services에 Tableau Server 설치

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

Amazon Web Services(AWS) VM(가상 컴퓨터)에 Tableau Server를 설치하면 로컬 환경에서도 Tableau Server의 고급 기능을 사용할 수 있습니다. 고가의 서버를 여러 대 구입하고 유지 관리할 필요 없이 스케일업 및 스케일아웃을 수행할 수 있는 유연성이 필요한 경우 AWS VM에서 Tableau Server를 실행하는 것이 탁월한 선택입니다. 예를 들어 Tableau Server를 고가용성으로 구성하고, 다수의 조직에서 사용되는 모든 공통 엔터프라이즈 응용 프로그램(예: Active Directory)을 통합할 수 있습니다.

Windows에서 Tableau Server를 사용하려고 하십니까? [Amazon Web Services에 Tableau Server 설치](https://help.tableau.com/current/server/ko-kr/ts_aws_welcome.htm "새 브라우저 탭에서 항목이 열림")를 참조하십시오.

Tableau Server는 다수의 기본 AWS 서비스를 활용할 수 있습니다.

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): AWS 기반 솔루션의 구성 요소를 모니터링합니다.
- [Amazon Route53](https://aws.amazon.com/route53): 사용자 요청을 AWS 인프라에 연결하기 위한 DNS 웹 서비스입니다.
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): AWS에서 사용할 SSL 및 TLS 인증서를 쉽게 배포할 수 있습니다.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): 미리 정의된 템플릿을 사용하여 통제된 방식으로 관련 AWS 리소스를 만들고 관리할 수 있도록 도와 줍니다.
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing): Elastic Load Balancing을 사용하여 Tableau 요청을 여러 Tableau 게이트웨이에 분산시킬 수 있습니다.

또한 다음과 같은 AWS 기능을 사용하여 Tableau Server에서 사용할 데이터를 저장할 수 있습니다. Tableau는 다음과 같은 AWS 데이터 원본에 데이터를 연결할 수 있게 해 주는 네이티브 데이터 [커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#exampleconnections_overview.htm)를 제공합니다.

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/ko-kr/examples_amazonathena.htm): Amazon S3에서 SQL을 사용하여 데이터를 분석하는 데 사용할 수 있는 대화형 쿼리 서비스입니다.
- [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/ko-kr/examples_amazonaurora.htm): 고성능 MySQL 호환 데이터베이스입니다.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/ko-kr/examples_amazonemr.htm): 대량의 데이터를 처리하기 위한 관리되는 Hadoop 프레임워크입니다.
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/ko-kr/examples_amazonredshift.htm): 대량의 데이터에 대한 저장과 마이닝을 위한 데이터 웨어하우징 솔루션입니다.
- Amazon RDS(Amazon Relational Database Service): [Amazon Aurora for MySQL](https://help.tableau.com/current/pro/desktop/ko-kr/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/ko-kr/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/ko-kr/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/ko-kr/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/ko-kr/examples_oracle.htm) 및 [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/ko-kr/examples_sqlserver.htm)를 지원하는 관계형 데이터베이스 솔루션입니다.
- Amazon S3(Amazon Simple Storage Service): 클라우드 기반 저장소 솔루션입니다.

## 이 섹션의 다른 문서
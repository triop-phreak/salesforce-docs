---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf84d10f56a3940818f92b444afa3f0a83c1067452058fd8c6ca52b8ff613b6a
title: Google Cloud Platform에 Tableau Server 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ad4bfbf07f8d6c117fabfa2835c59374e41bff12fba77208c791607bd02e8c0
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Google Cloud Platform에 Tableau Server 설치

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

GCE(Google Compute Engine) VM(가상 컴퓨터)에 Tableau Server를 설치하면 로컬 환경에서도 Tableau Server의 고급 기능을 사용할 수 있습니다. 고가의 서버를 여러 대 구입하고 유지 관리할 필요 없이 스케일업 및 스케일아웃을 수행할 수 있는 유연성이 필요한 경우 GCE VM에서 Tableau Server를 실행하는 것이 탁월한 선택입니다. 예를 들어 Tableau Server를 고가용성으로 구성하고, 다수의 조직에서 사용되는 모든 공통 엔터프라이즈 응용 프로그램(예: Active Directory)을 통합할 수 있습니다.

Windows에서 Tableau Server를 사용하려고 하십니까? [Google Cloud Platform에 Tableau Server 설치](https://help.tableau.com/current/server/ko-kr/ts_gcp_welcome.htm "새 브라우저 탭에서 항목이 열림")를 참조하십시오.

Tableau Server는 다수의 기본 Google 클라우드 서비스를 활용할 수 있습니다.

- [Google Persistent Disk](https://cloud.google.com/persistent-disk/): VM(가상 컴퓨터)을 위한 클라우드 기반 블록 저장소입니다.
- [Google Cloud Storage](https://cloud.google.com/storage/): 데이터 아카이브를 위한 클라우드 기반 통합 개체 저장소입니다.
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/): 스트림 및 일괄 데이터 처리를 위한 클라우드 기반 서비스입니다.
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): Spark 및 Hadoop 클러스터 실행을 위한 클라우드 기반 서비스입니다.

또한 다음과 같은 Google 클라우드 서비스를 사용하여 Tableau Server에서 사용할 데이터를 저장할 수 있습니다. Tableau는 다음과 같은 Google 데이터 원본에 데이터를 연결할 수 있게 해 주는 기본 데이터 [커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#exampleconnections_overview.htm)를 제공합니다.

- [Google Analytics](https://help.tableau.com/current/pro/desktop/ko-kr/examples_googleanalytics.htm): 웹 사이트 트래픽을 추적하고 보고하는 웹 분석 도구입니다.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/ko-kr/examples_googlebigquery.htm): 분석을 위한 관리되는 엔터프라이즈 데이터 웨어하우스입니다.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/ko-kr/examples_googlecloudsql.htm): 관리되는 SQL 데이터베이스 서비스입니다.
- [Google 스프레드시트](https://help.tableau.com/current/pro/desktop/ko-kr/examples_googlesheets.htm): Google Docs에 포함된 스프레드시트입니다.

## 이 섹션의 다른 문서
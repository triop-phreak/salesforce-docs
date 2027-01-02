---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d294a57b1cdb51f293aedfd0f01773bbf9271220f7544454e8619546552c821
title: Tableau 플랫폼 아키텍처
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3a9e3e36a4473daf484463e4c00bbbb281070abc1fb65aed3d91501c42166ab
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 플랫폼 아키텍처

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

## Tableau Server

Tableau Server는 사용자에게 완전한 최신 분석 플랫폼을 제공합니다. Tableau 아키텍처는 유연하기 때문에 어디에서나 플랫폼을 실행할 수 있습니다. Tableau Server를 온프레미스, 프라이빗 클라우드 또는 데이터 센터에, Amazon EC2, Google Cloud Platform, MS Azure 또는 Alibaba Cloud에 설치할 수 있습니다. Tableau Server를 가상화 플랫폼에서 실행할 수도 있습니다.

여러 서버 프로세스가 함께 작동하여 다양한 계층에서 서비스를 제공합니다. 프로세스가 함께 작동하는 방식을 알아보려면 Tableau Public에서 [Tableau Server 프로세스](https://public.tableau.com/ko-kr/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes)를 참조하십시오. Tableau Server는 많은 IT 인프라 구성 요소와 통합되므로, Tableau Server와 조직 IT 인프라와의 통합 방식을 이해하는 것이 중요합니다. 프로세스에 대한 자세한 내용은 Tableau Server 프로세스([Windows](https://help.tableau.com/current/server/ko-kr/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/ko-kr/processes.htm))를 참조하십시오. 엔터프라이즈에 적합한 최소 Tableau Server 배포로서 참조 아키텍처에 배포되는 Tableau Server 프로세스에 대해 자세히 알아보려면 Tableau Server 배포 가이드의 2부에서 [2부 - Tableau Server 배포 참조 아키텍처 이해](https://help.tableau.com/current/guides/enterprise-deployment/ko-kr/edg_part2.htm)를 참조하십시오.

## Tableau Cloud

Tableau Cloud는 멀티 테넌트(공유 컴퓨터) 환경 내에서 지리적으로 분산된 수천의 사용자가 있는 수천 개의 사이트를 지원하도록 확장할 수 있게 구축된 SaaS(Software-as-a-Service) 배포입니다. Tableau Cloud는 제품 및 클라우드 아키텍처 모범 사례에서 사용 가능한 고가용성 기능을 이용해 안정적인 사용 환경을 제공합니다. Tableau Cloud는 온프레미스, 프라이빗 클라우드, 퍼블릭 클라우드를 포함하여 다양한 네트워크가 혼재하는 하이브리드 데이터 아키텍처를 지원합니다. 다음 다이어그램은 Tableau 사내 Tableau Cloud 배포를 대략적으로 보여주는 그림입니다.

![클라이언트에서 다양한 데이터베이스 및 클라우드 플랫폼을 거쳐 Tableau Cloud 서버로 전송되는 데이터 요청 경로를 보여주는 다이어그램입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_tol_architecture.png)

Tableau는 다양한 네트워크에 걸쳐 SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query, 플랫 파일을 포함한 다수의 다양한 데이터 원본을 관리합니다. 퍼블릭 클라우드 데이터 연결은 대개 직접적으로 이루어집니다. 프라이빗 연결의 경우, Tableau Bridge 풀링 서비스를 통해 라이브 온프레미스 또는 VPC 데이터베이스 쿼리 기능과 예약된 추출 새로 고침이 원활하게 이뤄집니다.

자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 확장성 백서](https://www.tableau.com/ko-kr/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [클라우드 데이터에 대한 직접 연결](https://help.tableau.com/current/online/ko-kr/to_connect_live_sql.htm)
- [Tableau Bridge로 시작하기](https://help.tableau.com/current/online/ko-kr/qs_refresh_local_data.htm)
- [Bridge 배포 계획](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm)
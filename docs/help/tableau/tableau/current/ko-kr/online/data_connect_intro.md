---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b0725744f0778e49ebd85eeff70c44bc208a568b9ce6e9acd8717dcc15c3f30
title: 사설망 데이터용 Data Connect
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/ko-kr/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9294d43b5eaa881a6f8984abb827fc67ef806ce93183954b3412c0113aefef26
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사설망 데이터용 Data Connect

2025년 9월부터 Tableau Data Connect는 더 이상 신규 배포에 사용할 수 없습니다. 기존 고객은 Data Connect 배포를 [비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_migrate_from_bridge.htm) 또는 [Tableau Bridge](https://help.tableau.com/current/online/ko-kr/data_fresh_sync_section.htm)로 마이그레이션하는 것이 좋습니다. Data Connect는 향후 사용 중지됩니다.

Data Connect는 Tableau Cloud Enterprise 및 Tableau+ 고객에게 제공되는 유료 구독 서비스입니다. Data Connect를 구매한 후 사이트 관리자는 Tableau Cloud의 설정 페이지에서 해당 서비스를 구성할 수 있습니다.

Tableau Bridge는 회사 방화벽 뒤에 있거나 가상 사설 클라우드 내부에 잠겨 있는 사설망 데이터에 액세스하는 방법을 제공합니다. Tableau Cloud와의 연결이 설정된 후 Bridge는 요청이 수신되면 로컬 데이터를 쿼리하고 비공개 결과를 Tableau Cloud로 다시 보냅니다.

Data Connect는 Tableau Bridge와 마찬가지로 사설망 데이터에 대한 액세스를 제공하지만 온프레미스 데이터에 연결할 수 있도록 원격 관리, 모니터링 및 간소화된 솔루션도 제공합니다.

![Data Connect 환경의 다양한 구성 요소와 이러한 구성 요소를 관리할 책임이 설명되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/data_connect-security_656x447.png)

Data Connect는 공동 책임 모델로 작동합니다. 이 모델을 사용하면 사용자 측에서는 사용자 환경에서 호스팅되는 Data Connect Kubernetes 클러스터로 구성된 컴퓨팅 리소스를 제공하고 Tableau 측에서는 클러스터 관리를 담당합니다. Tableau는 Kubernetes 클러스터를 원격으로 관리, 모니터링 및 유지 관리하여 관리 부담을 줄입니다. Tableau가 문제 해결 동작을 수행하여 지속적인 가용성을 보장할 수 있으므로 트래픽 및 연결 상태를 모니터링할 필요가 없습니다. 또한 Data Connect를 사용하면 성능 요구 사항을 가장 잘 충족하는 데이터 센터, 에지 위치 및 환경을 결정하여 지연 시간을 낮추고 네트워크 정체를 줄일 수 있습니다.

## 이 섹션의 다른 문서
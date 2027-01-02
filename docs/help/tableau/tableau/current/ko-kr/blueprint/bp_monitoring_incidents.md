---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d11fec297437cd397c43052e95e356067bc396a58bc14015fd60661a4217faff
title: Resource Monitoring Tool 인시던트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa7452edc3987c783d80f00f505d5460829deded2bc50c67b5a4fd295433dbdb
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Resource Monitoring Tool 인시던트

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

참고: 이 항목의 내용은 Tableau Server에만 적용됩니다.

2019.3부터 [Tableau Advanced Management](https://help.tableau.com/current/server/ko-kr/itm_intro.htm)의 일부로 라이선스가 부여되는 [Resource Monitoring Tool](https://help.tableau.com/current/server/ko-kr/rmt-intro.htm)은 Tableau Server의 모든 기능에 대한 포괄적인 상태를 웹 사용자 인터페이스를 사용하여 알려줍니다. [Resource Monitoring Tool Agent](https://help.tableau.com/current/server/ko-kr/rmt-concepts.htm#agent-service)는 Tableau 클러스터의 각 노드에서 실행되며 [Resource Monitoring Tool Master Server](https://help.tableau.com/current/server/ko-kr/rmt-concepts.htm#master-service)에서 수집한 성능 및 활동을 모니터링합니다.

Tableau Server 및 Tableau Server가 실행되고 있는 서버에서 발생하는 다양한 이벤트를 포함하여, 비정상적인 상황이 발생하는 경우를 탐지할 수 있도록 인시던트를 구성하고 사용해야 합니다. 글로벌 인시던트를 구성할 수는 있지만 환경별로 재정의될 수 있습니다. 인시던트에는 정보, 경고, 중요의 세 가지 수준이 있습니다. 자세한 내용은 [Tableau Resource Monitoring Tool - 인시던트](https://help.tableau.com/v2019.3/server/ko-kr/rmt-incidents-index-incidents.htm)를 참조하십시오.

[하드웨어 모니터링](https://help.tableau.com/current/blueprint/ko-kr/bp_hardware_monitoring.htm)에 설명된 '하드웨어 및 환경이 중단됨' 외에도, 다음과 같은 이유로 인시던트가 기록됩니다.

- [추출 실패](https://help.tableau.com/current/server/ko-kr/rmt-incidents-extract-failure.htm) - Tableau에 추출 실패가 있을 때 경고로 기록합니다.
- [쿼리 성능 저하](https://help.tableau.com/current/server/ko-kr/rmt-incidents-slow-query.htm) - 쿼리가 임계값을 초과할 경우 기록됩니다. 기본적으로 쿼리 성능 저하 인시던트는 데이터 쿼리를 실행하는 데 30초 이상 소요되는 경우 경고를 트리거합니다.
- [뷰 성능 저하](https://help.tableau.com/current/server/ko-kr/rmt-incidents-slow-view.htm) - 보기 요청이 임계값을 초과할 경우 기록됩니다. 기본적으로 뷰 성능 저하 인시던트는 뷰 요청을 로드하는 데 1분 이상 소요되는 경우 경고를 트리거합니다.
- [라이선스가 없는 에이전트](https://help.tableau.com/current/server/ko-kr/rmt-incidents-agents-unlicensed.htm) - Tableau Server가 Tableau Resource Monitoring Tool을 사용할 수 있는 적절한 라이선스를 부여받지 않은 경우 중요로 기록됩니다.
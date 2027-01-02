---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df2d88f2d7a5b6866ac6ba65f021f785056482d0341efb5201df9133a9316d69
title: Tableau Server VizData 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1dad7de06bd96a18796455324937f180a852665fe75f556c580e0bfa4d06a44
description: Understand the Tableau Server VizData Service for published data sources.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server VizData 서비스

VizData 서비스(vizdataservice)는 Tableau Server에 게시된 데이터 원본에 대한 연결을 처리하는 새로운 서비스입니다. Tableau Server에 게시된 데이터 원본에 대한 통합 문서 쿼리는 VizData 서비스에서 처리됩니다. Prep 흐름 및 데이터 카탈로그 쿼리는 데이터 서버에서 처리됩니다.

VizData 서비스의 고가용성을 보장하려면 Tableau Server 클러스터의 여러 노드에 하나 이상의 VizData 서비스 프로세스를 구성합니다.

**참고:** 2024.2.3부터 Tableau Server를 설치하려면 VizData 서비스 인스턴스가 하나 이상 필요합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> VizData Service 프로세스의 상태는 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> VizData Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

VizData 서비스에 실패하면 어떻게 됩니까? 해당 인스턴스에서 처리 중인 게시된 데이터 원본에 대한 요청은 실패하지만(통합 문서 뷰를 렌더링할 수 없음) 후속 요청은 실행 중인 다른 VizData 서비스 인스턴스로 라우팅됩니다. 실패한 VizData 서비스가 포함된 노드가 여전히 실행되고 있는 경우 실패한 프로세스는 Tableau Server가 자동으로 다시 시작해야 합니다.

`control_vizdataservice_node*.log`에는 서비스 시작 및 사용과 관련된 정보가 포함됩니다.

`vizdataservice_node*.log`에는 발생한 오류나 문제가 포함되어 있습니다.

VizData 서비스는 클라이언트가 Tableau Server에 게시된 데이터 원본에 쿼리하고 연결할 때 클라이언트 트래픽의 일부를 데이터 서버에서 VizData 서비스로 대체합니다. VizData 서비스 프로세스가 실패하면 VizData 서비스를 통해 실행되는 쿼리도 실패합니다. 통합 문서에서는 게시된 데이터 원본을 쿼리하거나 연결하는 기능이 상실됩니다.

### 권장 사항

데이터 서버와 동일한 인스턴스가 있는 노드에서 VizData 서비스 인스턴스를 구성하고 노드에서 두 서비스를 모두 사용하도록 설정하여 다양한 클라이언트에 대해 Tableau Server에 데이터 원본을 게시하기 위한 연결을 제공하고 관리하는 것이 좋습니다.

데이터 서버를 배포하는 각 노드에 VizData 서비스 인스턴스를 구성하는 것이 좋습니다. Tableau Server에 게시된 데이터 원본에 대한 연결을 서비스가 함께 제공 및 관리합니다. 다른 노드에 VizData 서비스 인스턴스를 추가하면 프로세스가 중복되고 VizData 서비스 노드에서 통합 문서가 중단될 가능성이 줄어듭니다.

결국 VizData 서비스는 Tableau Server에 게시된 데이터 원본에 연결하는 측면에서 데이터 서버를 대체하게 됩니다. 그때까지 이전 버전과의 호환성을 위해 데이터 서버 서비스와 함께 사용될 예정입니다.
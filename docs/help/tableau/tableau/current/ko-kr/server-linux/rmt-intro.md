---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c609113ab62b741eef162ab13f530be5fb195a565051a14a778aa841c947558a
title: Resource Monitoring Tool 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c02d468b3f805747e2ae0a925c2055c8d710a52919cbbde88bbe19d6bf98f33
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool 정보

이 문서에서는 Tableau Resource Monitoring Tool에 대한 개요를 제공합니다.

## Resource Monitoring Tool란?

Resource Monitoring Tool는 Tableau Server의 상태와 성능을 모니터링하는 데 사용할 수 있는 도구입니다. 이 도구는 Tableau Server에서 데이터를 수집하여 Tableau Server의 상태를 종합적으로 보여 줍니다. 이 도구를 사용하면 느린 로드 시간, 추출 실패 및 기타 중요 문제의 원인을 파악할 수 있습니다. Resource Monitoring Tool를 사용하려면 서버에서 Advanced Management을 사용하도록 설정해야 합니다. Advanced Management에 대한 자세한 내용은 [Tableau Server의 Tableau Advanced Management 정보](https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm)를 참조하십시오.

Resource Monitoring Tool에는 Resource Monitoring Tool 서버(RMT 서버)와 에이전트라는 두 가지 주요 구성 요소가 있습니다.

- RMT 서버는 웹 인터페이스를 통해 Tableau Server의 데이터가 수집되고 제공되는 위치입니다. Tableau Server의 상태 및 성능을 구성하고 모니터링하고 분석할 수 있는 위치이기도 합니다.
- 에이전트는 Tableau 클러스터의 각 노드에서 실행되어 해당 노드의 성능 및 작업을 모니터링합니다. 다음 다이어그램에서는 Tableau Server 노드와 RMT 서버 간의 상호 작용을 설명합니다.

![하드웨어 메트릭, 사용량 및 성능 메트릭과 이에 해당하는 사용자 친화적인 이름과 마스터 서버에서 노드로의 데이터 구조를 전송하는 방법을 보여주는 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/rmt-data-flows-linux.png)

## 이 섹션의 다른 문서
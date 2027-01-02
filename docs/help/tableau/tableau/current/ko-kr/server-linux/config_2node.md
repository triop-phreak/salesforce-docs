---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16803be6b1e3ed49a983d399a0b61433b07d66950d700fd40d011499196dc3aa
title: 2노드 클러스터에 Tableau Server 설치
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72912fb587b003c9d52c2100002c96ae3b23039a918240119bb1d465fb308aa8
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 2노드 클러스터에 Tableau Server 설치

2노드 클러스터에 Tableau Server를 설치할 때 두 노드 중 하나 또는 모두에 서버 프로세스를 설치할 수 있습니다. 2노드 클러스터를 사용하면 작업이 여러 컴퓨터에 분산되기 때문에 Tableau Server 성능이 향상될 수 있습니다.

2노드 클러스터와 관련하여 다음 사항에 유의하십시오.

- 2노드 클러스터는 장애 조치를 제공하거나 고가용성을 지원하지 않습니다.
- 2노드 클러스터에 두 개 이상의 리포지토리 인스턴스를 설치할 수 없으며 리포지토리는 초기 노드에 있어야 합니다.

장애 조치나 고가용성이 필요한 경우 또는 리포지토리의 두 번째 인스턴스가 필요한 경우 컴퓨터 3개 이상이 있는 클러스터에 Tableau Server를 설치해야 합니다. 세 개 이상의 노드가 포함된 클러스터에서 리포지토리의 두 인스턴스를 구성하여 클러스터 장애 조치 기능을 제공할 수 있습니다.
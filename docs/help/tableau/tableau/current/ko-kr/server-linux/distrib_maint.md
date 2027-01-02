---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 45be574e2d16f80f18623c43e16eac4ee535e74a05d78c1fc093fa16f805bac4
title: 분산 환경 유지 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7b71cd533b4347c45bccdc9b9155a0bafefac8da0154c06e0d2d8afe7895391
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 분산 환경 유지 관리

분산 설치를 위해 초기 노드와 하나 이상의 추가 노드를 설정한 후 모든 후속 구성 및 업데이트를 초기 노드에서 TSM CLI를 사용하여 수행하거나 모든 컴퓨터에서 브라우저 및 TSM 웹 인터페이스를 사용하여 수행할 수 있습니다.

추가 노드를 설치하면 컴퓨터 이름으로 노드가 추가됩니다. 노드의 컴퓨터 이름이 변경되면 노드를 제거하고 다시 설치해야 합니다. 노드 제거에 대한 자세한 내용은 [노드 제거](https://help.tableau.com/current/server-linux/ko-kr/distrib_worker_remove.htm)를 참조하십시오.

TSM 상태 페이지에서 Tableau Server 클러스터의 상태를 모니터링할 수 있습니다. 자세한 내용은 [서버 프로세스 상태 보기](https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm)를 참조하십시오.

분산 환경의 유지 관리에 필요할 수 있는 추가 작업은 다음과 같습니다.

## 이 섹션의 다른 문서
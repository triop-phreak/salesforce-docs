---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d760bbf6fd5ecfc076a4a7deffbe6f67823a939370926eb9ab39d7c1be0718a
title: 노드 추가 및 재구성 시기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/distrib_when.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/distrib_when.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 054d28bf615c6495908c13e3f3f1390b2e3858c3a3fb56a365ce453cd2e40b93
description: Guidelines for when to add nodes or reconfigure Tableau Server as needs grow.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 노드 추가 및 재구성 시기

Tableau Server는 사용자 요구 사항이 증가함에 따라 확장할 수 있습니다. 다음 지침에 따라 언제 시스템에 노드를 추가할 것인지, 서버를 재구성할 것인지 또는 둘 다를 수행할 것인지를 확인하십시오.

- **동시 사용자가 100명 이상인 경우**: 배포가 사용자 집중적인 경우(동시 Viewer(뷰어)가 100개를 초과하는 경우) 충분한 VizQL 프로세스를 갖추는 것이 중요하지만 하드웨어 용량이 처리할 수 있는 수준을 초과하면 안됩니다. 또한 Tableau Server [게스트 사용자 계정](https://help.tableau.com/current/server-linux/ko-kr/maintenance_set.htm)을 활성화하면 동시 Viewer(뷰어) 수가 일반적으로 생각하는 사용자 목록을 초과할 수 있습니다. 관리 뷰를 사용하면 이러한 상태를 가늠할 수 있습니다. 자세한 내용은 [특정 사용자의 동작](https://help.tableau.com/current/server-linux/ko-kr/adminview_user.htm)을 참조하십시오.
- **추출 사용량이 많은 경우** 및 **추출 새로 고침이 빈번한 경우**: 추출에 다량의 메모리 및 CPU 리소스가 사용될 수 있습니다. 사이트가 추출 집중적이라고 할 수 있는 한 가지 측정 기준은 없습니다. 추출의 수는 몇 개 안되지만 매우 클 경우뿐만 아니라 작은 추출이 매우 많을 경우에도 사이트를 추출 집중적이라고 할 수 있습니다. 추출을 빈번하게 새로 고치는(예: 하루 6~7회) 사이트는 새로 고침 작업을 처리하는 백그라운드 프로세스에 중점을 두면 문제가 해결되는 경우가 많습니다. [추출용 백그라운드 작업](https://help.tableau.com/current/server-linux/ko-kr/adminview_backgrnd.htm) 관리 뷰를 사용하여 현재 새로 고침 속도를 확인합니다. 추출이 많은 사이트는 백그라운더 프로세스를 자체 컴퓨터에 격리하면 유리합니다. 자세한 내용은 [권장 기준 구성](https://help.tableau.com/current/server-linux/ko-kr/server_baseline_config.htm#two-node) 항목에서 2노드 구성을 참조하십시오.
- **쿼리가 많은 환경**: 추출을 사용하는 통합 문서의 쿼리 성능이 저하되는 경우 VizQL 프로세스의 추출에 대한 쿼리를 처리하는 노드를 분리하면 성능을 개선하고 안정화할 수 있습니다. 자세한 내용은 [추출 쿼리가 많은 환경 최적화](https://help.tableau.com/current/server-linux/ko-kr/perf_tuning_long_queries_for_extracts.htm).
- **가동 중단 가능성**: 서버 시스템이 업무용으로 중요하고 고가용성 수준이 필요한 경우 추출, 리포지토리 및 게이트웨이를 처리하는 서버 프로세스의 중복성을 확보하도록 구성할 수 있습니다.
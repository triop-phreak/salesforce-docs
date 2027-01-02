---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89e522de49fef5d8a8e249d1f16f812ca86126b68c88dfbbf14b206b0ad980b5
title: Tableau Prep Conductor
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de9abe2d321d5847ab3f14044deea4955bf6c73aee6775f023860a977337fd9a
description: Understand the Tableau Prep Conductor process that runs flows.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor 프로세스는 Data Catalog에서 수집할 흐름 및 프로세스 흐름을 실행합니다. Tableau Server의 일정 예약 및 추적 기능을 활용하므로 실행 중인 흐름을 자동화하여 흐름 출력을 업데이트할 수 있습니다. 2020.4부터는 Data Management만 있으면 Tableau Server에서 실행할 흐름을 예약할 수 있습니다. 자세한 내용은 [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/ko-kr/prep_publishserver_overview.htm)를 참조하십시오.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau Prep Conductor 프로세스의 상태는 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Prep Conductor 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

Tableau Prep Conductor에서는 다음과 같은 구성 요소를 사용하여 흐름을 실행합니다.

- **백그라운더:** Tableau Prep Conductor는 백그라운더 프로세스를 사용하여 흐름을 실행합니다. 백그라운더는 단일 스레드로 처리되므로 한 노드에서 백그라운더 프로세스의 각 인스턴스는 한 번에 한 흐름만 실행할 수 있습니다. 노드에 더 많은 백그라운더를 추가하면 노드에서 병렬로 실행될 수 있는 흐름 수를 늘릴 수 있습니다. 백그라운더 프로세스의 최대 수는 해당 노드의 물리적 코어 수의 절반입니다.
- **커넥터:** Prep Conductor는 지원되는 Tableau Data 커넥터를 사용하여 데이터에 연결합니다. 지원되는 커넥터 목록은 [지원되는 커넥터](https://www.tableau.com/ko-kr/products/techspecs)를 참조하십시오.
- **데이터 엔진:** 기초 데이터 원본으로 푸시될 수 없는 흐름의 데이터 또는 변환 단계에 대한 모든 변경 사항은 데이터 엔진 프로세스를 사용하여 처리됩니다. 예를 들어 SQL Server는 정규식을 기본적으로 지원하지 않습니다. SQL Server에 연결할 때 Tableau Prep를 사용하면 정규식 계산을 작성할 수 있습니다. Tableau Prep Conductor는 데이터 엔진을 사용하여 임시로 데이터를 로드한 다음 정규식을 수행합니다.

## 성능 및 확장 권장 사항

- **흐름을 별도의 노드에 격리:** 별도의 노드에서 Tableau Prep Conductor를 실행하면 흐름 작업 흐름이 다른 Tableau 워크로드에서 격리됩니다. Prep 흐름은 CPU 및 RAM을 집중적으로 사용하기 때문에 이렇게 하는 것을 적극 권장합니다.
- **흐름 일정 관리:** 흐름 일정을 만들어 흐름 실행을 제어할 수 있습니다. 이러한 일정을 사용하여 흐름이 실행되는 시기, 실행되는 빈도, 일정의 우선 순위 및 일정의 항목을 순차적으로 또는 병렬로 실행할지 여부를 결정할 수 있습니다.
- **리소스 추가:** Tableau Prep Conductor 환경을 확장할 때 최대 4개의 백그라운더를 실행하는 노드당 최대 8개의 물리적 코어 박스를 확장하는 것이 좋습니다. 더 많은 리소스가 필요하므로 서버 환경에 더 많은 노드를 추가하는 것이 좋습니다.

관리 뷰를 사용하여 사용자 활동 및 흐름 성능을 모니터링할 수 있습니다. 자세한 내용은 [흐름 상태 및 성능 모니터링](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_monitor_flow.htm)을 참조하십시오.

## 토폴로지 및 구성

기본적으로 백그라운더가 사용하도록 설정된 노드에서 Tableau Prep Conductor가 자동으로 사용하도록 설정됩니다. 노드 역할이 흐름을 제외하도록 설정된 경우 Tableau Prep Conductor는 해당 노드에 설치되지 않습니다. 자세한 내용은 [노드 역할을 통한 워크로드 관리](https://help.tableau.com/current/server-linux/ko-kr/server_node_roles.htm)를 참조하십시오.

전용 노드에서 Tableau Prep Conductor를 사용하도록 설정하여 흐름을 실행하는 것이 좋습니다. 자세한 내용은 다음 항목을 참조하십시오.

- 새 Tableau Server 설치: [1단계(새 설치): Tableau Server와 Tableau Prep Conductor 설치](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_new_install.htm)를 참조하십시오.
- 기존 Tableau Server 설치에서 Tableau Prep Conductor를 사용하려면 [1단계(기존 설치): Tableau Prep Conductor 사용](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_add_to_existing_install.htm)을 참조하십시오.
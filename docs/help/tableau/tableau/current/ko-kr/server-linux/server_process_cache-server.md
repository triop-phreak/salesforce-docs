---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8447a2cd828a5e2baf777688fb317a5a8e0d0e6fa8ff261683a1d8e66b223bc4
title: Tableau Server 캐시 서버
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 548d852950a7131c5118fb7f2fa4b5a9d3f2521e8c39cc8373cefdb31655a942
description: Understand the Tableau Server Cache Server process for query caching.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 캐시 서버

캐시 서버는 공유 외부 쿼리 캐시를 제공합니다. 이것은 장래의 요청을 빠르게 처리할 수 있도록 이전 쿼리의 정보를 보유하는 키/값 쌍의 캐시입니다. 캐시 서버의 고가용성을 보장하려면 클러스터의 여러 노드에서 하나 이상의 캐시 서버 프로세스를 구성합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Cache Server  프로세스의 상태는 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Cache Server  프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

캐시 서버 프로세스가 중단되면 어떻게 됩니까? 결과는 비교적 해가 없습니다. Tableau Server는 계속 작동하지만 캐시된 결과가 없기 때문에 작업에 더 오랜 시간이 걸릴 수 있습니다. 쿼리가 다시 실행되면 다시 시작된 캐시 서버가 다시 채워지므로 결국 최종 사용자의 작업 속도가 빨라집니다. 실제로 캐시 서버에는 가용성 영향이 없습니다. 하지만 다양한 최종 사용자 성능 시나리오에 영향을 미칩니다.

사용자 성능에 미치는 영향을 줄이려면 이 유형의 여러 프로세스를 클러스터에서 실행하십시오. 각 노드를 2개로 제한하여 캐시 서버 인스턴스를 최대 6개까지만 설치하는 것이 좋습니다. 테스트에 따르면 Tableau Server 설치에서 캐시 서버 인스턴스를 총 6개를 초과하여 설치할 때 성능이 개선되지 않으며 성능 저하를 야기할 수 있는 것으로 나타났습니다.

실패한 캐시 서버 프로세스는 자동으로 다시 시작됩니다. 즉, 컴퓨터 자체가 정상적으로 작동하는 한 캐시 서버 프로세스가 다시 실행됩니다.
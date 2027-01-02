---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7d1f7823ca027521e37be8330337080c23ee822dd13a8f96fbdb41d2041d322
title: Tableau Server Resource Limits Manager
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f494d42c6ef9f217169135eec57b484451613ea26ca089a572e09f36ae878db3
description: Understand the Tableau Server Resource Limits Manager process.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server Resource Limits Manager

이 프로세스는 Tableau Server 2022.1에서 도입되었습니다.

Tableau Server Resource Limits Manager는 설정된 리소스 제한과 관련하여 백그라운더 리소스 사용량을 추적함으로써 리소스 제한이 올바르게 적용되는지 확인합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Resource Limits Manager의 상태는 TSM&nbsp;CLI에서만 볼 수 있습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p> Content Exploration Service에서 생성된 로그는 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>에 위치합니다.</p><ul><li>구성 로그는 백그라운더 로그에 포함됩니다.</li><li>리소스 소비 로그는 vizportal 로그에 포함됩니다.</li></ul><p>자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</p></td></tr></tbody></table>

Resource Limits Manager는 Tableau Server의 초기 노드에 기본적으로 자동 설치됩니다. 프로세스를 추가하거나 Tableau Server의 추가 노드에 구성하는 것은 권장되지 않습니다.

최대 메모리 사용량은 512MB로 설정됩니다.

**Resource Limits Manager가 실패하면 어떻게 됩니까?**

리소스 제한이 더 이상 적용되지 않습니다. 그러나 작업은 가용 백그라운더 리소스를 사용하여 계속 실행됩니다. 이 동작은 리소스 제한이 설정되지 않은 시나리오와 유사합니다.

tsm 명령 - tsm status -v를 사용하여 상태를 확인할 수 있습니다.
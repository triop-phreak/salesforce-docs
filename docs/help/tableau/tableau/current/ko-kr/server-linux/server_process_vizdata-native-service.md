---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20e3b8a6874e44aa6f2a8521b29dbd1bb9fcf579d2ba370a3c12727af2d4ade3
title: Tableau Server VizData 기본 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9328ec7366201330937700e73c12a3ffb87403dd4cce8b36cd38d3d7f7b59371
description: Understand the Tableau Server VizData Native Service.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server VizData 기본 서비스

VizData 기본 서비스는 VizData Service와 통신하고 Tableau Server에서 게시된 데이터 원본 연결 및 세션을 관리하는 핵심 서비스입니다. 이 서비스는 Tableau Server에서 내부적으로 관리되며 관리자가 구성할 수 없습니다. VizData 기본 서비스의 인스턴스는 VizData Service의 인스턴스가 있는 모든 노드에서 일대일 매핑으로 자동으로 구성됩니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> VizData Native Service 프로세스의 상태는 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> VizData Native Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

VizData 기본 서비스가 실패하면 Tableau Server가 몇 초 내에 프로세스를 자동으로 다시 시작합니다. 모든 오류 또는 문제가 `nativeapi_vizdatanativeservice_*.txt`에 기록됩니다.

`control_vizdatanativeservice_node*.log`에는 서비스 시작 및 사용과 관련된 정보가 포함됩니다.

VizData 기본 서비스의 인스턴스는 VizData 서비스의 인스턴스 수에 맞춰 각 노드에서 자동으로 확장되거나 축소되며 Tableau에서 내부적으로 관리됩니다. 서비스와 관련하여 관리자는 아무것도 구성할 수 없습니다.

게시 데이터 원본 연결이 정상적으로 이루어지도록 하려면 VizData 서비스 및 VizData 기본 서비스가 모두 정상 상태로 실행되어 요청을 처리해야 합니다. 기본적으로 두 서비스는 업데이트 또는 새로 설치한 후 데이터 서버가 설치된 노드에 추가됩니다.
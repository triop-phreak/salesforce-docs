---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 033384f8eb09b35e81819e3aaac7c20b1aa433917c4db2681d8d62b739e3ba6c
title: Tableau Server 데이터 서버
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb188fc4c409975ae73ab1b4c33857c7d5329593043bba76902534c628208803
description: Understand the Tableau Server Data Server process for published data sources.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 데이터 서버

데이터 서버는 Tableau Server에 게시된 데이터 원본에 대한 연결을 관리합니다. 데이터 서버의 고가용성을 보장하려면 클러스터의 여러 노드에서 실행되도록 하나 이상의 데이터 서버 프로세스를 구성합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Data Server 프로세스의 상태는 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Data Server 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

데이터 서버 프로세스가 실패하면 어떻게 됩니까? 데이터 서버 프로세스를 통해 실행되고 있는 쿼리가 실패하며, 뷰 렌더링, 추출 새로 고침 또는 알림이 실패합니다. 실패한 작동의 재시도를 포함하여 후속 요청은 작동하는 데이터 서버가 다시 라우팅된 요청을 허용할 수 있는 한 계속 수행됩니다.

Tableau Server는 데이터 서버에 종속되지 않고 작동하지만 실행 중인 데이터 서버가 없으면 서버의 통합 문서에서 게시된 데이터 원본을 쿼리하거나 연결하는 기능이 손실됩니다. 데이터 원본에 대해 데이터 서버를 사용하지 않는 모든 뷰는 계속 올바르게 작동합니다.
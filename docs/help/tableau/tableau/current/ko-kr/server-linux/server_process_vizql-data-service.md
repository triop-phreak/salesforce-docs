---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94e43964aa5464b6ce011c0c4efd5b565d6b5da3c910df8ea81b36431255c9dc
title: Tableau Server VizQL 데이터 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00db8f22fe5d00dd2361d23c09a861882718a4ae54c77dff4cc0e1a7bbfa8917
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server VizQL 데이터 서비스

VDS(VizQL 데이터 서비스)는 비주얼리제이션이 아닌 프로그래밍 방식 쿼리를 통해 Tableau에 게시된 데이터 원본에 액세스할 수 있는 API입니다.

VizQL 데이터 서비스의 고가용성을 보장하려면 클러스터의 여러 노드에서 실행되도록 하나 이상의 VizQL 데이터 서비스 프로세스를 구성합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">서비스를 사용하지 않도록 설정하지 않는 한 VizQL Data Service 프로세스의 상태가 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">VizQL Data Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

VizQL 데이터 서비스 프로세스가 실패하면 어떻게 됩니까? VizQL 데이터 서비스 프로세스를 통해 실행되는 쿼리가 실패하면 모든 프로그래밍 방식의 쿼리가 고객 응용 프로그램의 게시된 데이터 원본에 직접 액세스하지 못하고 워크플로우를 자동화하는 등의 작업을 수행할 수 없게 됩니다. Tableau Server UI 및 비주얼리제이션 생성의 경우 작동하는 데 VizQL 데이터 서비스를 사용하지 않습니다.

노드에서 실행되는 기본 VizQL 데이터 서비스 프로세스는 하나입니다. 고가용성을 위해서는 이중화된 VizQL 데이터 서비스와 VizData 서비스 인스턴스를 구성해야 합니다. 여러 VizQL 데이터 서비스 프로세스가 실행 중인 경우 단일 프로세스의 실패로 인해 쿼리가 실패하고 실패한 시점에 쿼리 결과가 손실됩니다. 모든 이후의 요청은 Tableau Server 클러스터에서 작동 중인 다른 VizQL 데이터 서비스 프로세스로 라우팅됩니다.
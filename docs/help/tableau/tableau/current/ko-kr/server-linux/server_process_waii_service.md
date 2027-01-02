---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ab1699b69ab300506ba3b4efa0640033bff875accd84124a3aa27940344d5cd
title: Tableau Server WAII 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b97406712faf49a2665085038253f1761eb4a5f0631bbcf1931088dfcada432f
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server WAII 서비스

WAII 서비스는 Tableau Server 2026.3.0부터 설치되며 비즈니스 사용자를 위한 대화형 분석 기능을 지원합니다.

WAII 서비스는 Server+ 라이선스가 있는 경우에 사용할 수 있습니다.

**중요:** 이 서비스에는 PostgreSQL(리포지토리)의 특정 구성이 필요하며, 해당 구성이 없으면 설치하거나 사용하도록 설정할 수 없습니다.자세한 정보는 [Tableau Server 및 PostgreSQL의 pgvector 확장 프로그램 정보](https://help.tableau.com/current/server-linux/ko-kr/server_repository_pgvector.htm)를 참조하십시오.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Tableau Server WAII Service 프로세스의 상태는 상태 페이지에서 볼 수 있으며 TSM 명령줄에서 <code>tsm status -v</code> 명령을 사용하여 볼 수 있습니다.자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code>에 위치합니다.자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## WAII 서비스 실패 시 영향

WAII 서비스가 작동을 중지하면 대시보드의 Tableau Agent에 오류가 표시되고 사용할 수 없게 됩니다.

## 토폴로지 및 구성

기본적으로 WAII 서비스는 [Hyper HBI 서비스](https://help.tableau.com/current/server-linux/ko-kr/server_process_hyper-hbi.htm)와 함께 초기 노드에 설치됩니다.이러한 서비스를 다른 노드(Tableau 관리 서비스를 호스팅하지 않는 노드)로 이동하고 두 서비스를 동일한 노드에 함께 배치하는 것이 좋습니다.

WAII 서비스는 단일 인스턴스로 제한됩니다.Tableau Server 노드의 토폴로지 구성에 대한 자세한 내용은 [노드 구성](https://help.tableau.com/current/server-linux/ko-kr/config_nodes.htm)을 참조하십시오.

## 성능 및 확장 권장 사항

WAII 서비스는 CPU와 RAM을 많이 사용할 수 있습니다.Tableau Server를 모니터링하고, 필요에 따라 WAII 및 Hyper HBI 서비스를 별도의 노드로 격리하거나 서버 리소스를 추가하여 배포를 조정하는 것이 좋습니다.대규모 클러스터의 경우 64GB RAM이 있는 노드가 권장됩니다.
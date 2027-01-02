---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcf9cb250cfecdaf4c4e340da312d70dc9400ce6ee06a184e06d3295915f2fa6
title: Tableau Server 관리 에이전트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0344bebdef9a38787ff2299eca629645553487c6d5039d1ddfeae623b00848fc
description: Understand the Tableau Server Administration Agent process.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 관리 에이전트

관리 에이전트는 조정 서비스를 모니터링하여 구성 또는 토폴로지 변경 내용을 확인하고 새로운 구성을 각 서비스(구성)에 전달하거나 새 서비스를 배포하고 이전 서비스(토폴로지)를 제거합니다. 또한 관리 에이전트는 각 서비스의 상태를 확인하고 이 정보를 다시 조정 서비스에 보고합니다. 이 프로세스는 설치 중에 클러스터의 각 노드에서 자동으로 구성됩니다. 명시적으로 구성할 필요가 없고 구성할 수도 없습니다.

관리 에이전트를 _TSM 관리 에이전트_라고도 합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Administration Agent 프로세스의 상태는 상태 페이지에 표시되지 않습니다. TSM CLI를 사용하여 상태를 확인하십시오. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Administration Agent 프로세스로 인해 생성된 로그는 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

관리 에이전트 프로세스가 실패하면 어떻게 됩니까? 같은 노드에서 실행되고 있는 다른 모든 Tableau Server 프로세스가 TSM 상태 페이지에 "사용할 수 없음"으로 표시됩니다. Tableau Server는 예상대로 계속 작동하지만 클러스터에 대한 구성/토폴로지 변경을 수행할 수 없게 됩니다. 컴퓨터 자체가 정상적으로 작동하는 한 실패한 관리 에이전트 프로세스가 자동으로 다시 시작됩니다. 관리 에이전트가 노드에서 시작되지 않으면 다음 명령을 실행하여 수동으로 서비스를 시작해 볼 수 있습니다.

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`
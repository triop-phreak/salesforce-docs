---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66ddb9d3c30949d7d000d2889108c5ec01222e3a7afaeab6b3eb84cf5d0fe37a
title: Tableau Server 메트릭 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65443afc16c7d3055274e2bcb5a2637e9c37e3d6b5ed698dfed0eff728c84135
description: Understand the retired Tableau Server Metrics Service.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 메트릭 서비스

**레거시 메트릭 기능의 사용 중지**

Tableau의 레거시 메트릭 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 2023년 10월에 Tableau는 Tableau Cloud 및 Tableau Server 버전 2023.3에서 레거시 메트릭을 내장하는 기능을 사용 중지했습니다. 대신 Tableau Pulse에서 메트릭을 추적하고 데이터에 대해 질문할 수 있는 향상된 환경을 개발했습니다. 자세한 내용은 [Tableau Pulse에서 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm)를 참조하여 새로운 환경에 대해 배우고, [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하여 사용 중지된 기능을 확인하십시오.

메트릭 서비스는 Tableau Server의 메트릭 데이터 읽기 및 쓰기를 담당합니다. 메트릭이 올바르게 작동하려면 이 서비스가 필요합니다. 메트릭 서비스의 고가용성을 보장하려면 클러스터의 여러 노드에서 하나 이상의 서비스 인스턴스를 구성합니다. 응용 프로그램 서버(VizPortal)를 실행하는 모든 노드에서 적어도 하나의 인스턴스를 구성하는 것이 좋습니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Metrics Service의 상태는 TSM 상태 페이지에서 볼 수 있으며 명령줄에서 <code>tsm status -v</code> 명령을 사용하여 볼 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Metrics Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## 메트릭 서비스가 실패하는 경우 영향

Tableau Server에서 메트릭이 올바르게 작동하려면 메트릭 서비스가 필요합니다. 문제를 최소화하려면 서버 설치 환경에 이 서비스의 여러 인스턴스를 설치합니다. Tableau Server의 단일 노드 인스턴스를 사용하는 경우 노드에 이 서비스의 인스턴스를 두 개 이상 구성합니다. 메트릭 서비스 작동이 중지되는 경우 처리 중인 모든 메트릭 요청이 실패합니다. 후속 요청은 서비스의 정상적인 인스턴스로 라우팅됩니다.

## 다중 노드 클러스터의 메트릭 서비스

Tableau Server에서 메트릭이 올바르게 작동하려면 메트릭 서비스가 필요합니다. 문제를 최소화하려면 서버 설치 환경에 이 서비스의 여러 인스턴스를 설치합니다. 다중 노드 설치 환경에서 응용 프로그램 서버(VizPortal)를 실행하는 모든 노드에서 메트릭 서비스의 인스턴스를 하나 이상 구성하는 것이 좋습니다. 이렇게 하면 중복성이 제공되고 성능이 극대화됩니다.

## 메트릭 서비스의 로그 파일

메트릭 서비스에서는 두 가지 로그 파일 집합을 만듭니다.

- `control-metrics*.log`. 이러한 로그에는 서비스 시작 및 사용과 관련된 정보가 포함됩니다.
- `metrics_*.log`. 모든 오류 또는 문제가 여기에 기록됩니다.

자세한 내용은 [로그 파일 스냅샷(로그 아카이브)](https://help.tableau.com/current/server-linux/ko-kr/logs_archive.htm)을 참조하십시오.
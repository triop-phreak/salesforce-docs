---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 944d80830d0c5d140063b024a4510eaf46bb8ae7b0b27fad04ebea6f35d51fd9
title: Hyper HBI 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_hyper-hbi.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_hyper-hbi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97fb3518fcdb9e12b678c3e3012599950b08ea38bda0e2aba1bf95a9810bb1e8
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Hyper HBI 서비스

Hyper HBI 서비스는 WAII 자연어 쿼리를 지원합니다.이 서비스는 WAII 서비스에서 도출한 AI 생성 SQL을 실행하고 Arrow Flight UDF를 통해 HBI(VizQL Data Service)를 호출하는 전용 Hyper 프로세스를 실행합니다.추출 쿼리를 처리하는 표준 Hyper 프로세스와는 별개입니다.

Server+ 라이선스가 있고 WAII 기능이 사용하도록 설정되어 있는 경우 Hyper HBI 서비스를 사용할 수 있습니다.WAII 서비스가 FIPS와 호환되지 않으므로 FIPS 모드가 사용하도록 설정된 경우에는 사용할 수 없습니다.

**중요:** 이 서비스에는 PostgreSQL(리포지토리)의 특정 구성이 필요하며, 해당 구성이 없으면 설치하거나 사용하도록 설정할 수 없습니다.자세한 정보는 [Tableau Server 및 PostgreSQL의 pgvector 확장 프로그램 정보](https://help.tableau.com/current/server-linux/ko-kr/server_repository_pgvector.htm)를 참조하십시오.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> HyperHBI Service (<code>hyperhbi</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Hyper HBI Service 프로세스의 상태는 상태 페이지에서 볼 수 있으며 TSM 명령줄에서 <code>tsm status -v</code> 명령을 사용하여 볼 수 있습니다.자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Tableau Statistical Service 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>hyperhbi</code>에 위치합니다.로그 파일에는 hyperhbi_0 접두사가 붙습니다.자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## Hyper HBI 서비스 실패 시 영향

Hyper HBI 서비스가 실패하면 TSM 서비스 관리자가 300초 후에 자동으로 다시 시작합니다.Hyper HBI가 중단된 동안에는 WAII 쿼리를 실행할 수 없습니다.표준 Hyper 및 추출 쿼리는 별도의 프로세스를 사용하므로 영향을 받지 않습니다.

## 토폴로지 및 구성

- 기본적으로 Hyper HBI는 초기 노드에 설치됩니다.
- Hyper HBI는 Tableau Server 설치에서 단일 인스턴스로 제한되므로 현재는 고가용성이 지원되지 않습니다.
- 기본 단일 노드 토폴로지와 일치하도록 Hyper HBI와 동일한 노드에서 WAII 서비스 및 VizQL 데이터 서비스를 실행하는 것이 좋습니다.
- 토폴로지 제약 조건상 Hyper HBI와 노드를 공유하지 못하는 서비스는 없습니다.
- Hyper HBI는 WAII 서비스와 일대일로 연결되며 TSM에서는 최대 하나의 인스턴스만 허용합니다.WAII 기능이 사용 설정되어 있고(기본값) 서버에 Server+ 라이선스가 있는 경우 TSM에는 인스턴스 하나가 필요합니다.인스턴스는 라이선스에 따라 토폴로지에 자동으로 추가됩니다.Hyper HBI 인스턴스가 추가되면 구성 변경을 적용해야 하며, 이 과정에서 서버가 다시 시작되고 Hyper HBI 서비스가 시작됩니다.라이선스가 있는 경우 Hyper HBI를 다른 노드로 이동할 수 있지만 서버 설치에서 완전히 제거할 수는 없습니다.

## 고가용성

기본 Hyper HBI는 초기 노드에서 실행되는 단일 인스턴스입니다.Hyper HBI는 단일 인스턴스로 제한되므로 현재는 고가용성이 지원되지 않습니다.

다중 노드 클러스터에서는 Hyper HBI, WAII 서비스 및 HBI를 초기 노드에서 전용 노드로 이동하여 AI 부하를 격리하는 것이 좋습니다.

Hyper HBI 프로세스는 하나만 실행되므로 이 프로세스가 실패하면 다시 시작될 때까지 WAII 쿼리 실행이 중지됩니다.요청이 다른 인스턴스로 다시 라우팅되지 않습니다.다른 Server 기능은 영향을 받지 않습니다.

## 성능 및 확장 권장 사항

Hyper HBI는 CPU와 RAM을 많이 사용할 수 있습니다.Tableau Server를 모니터링하고, 필요에 따라 Hyper HBI를 별도의 노드로 격리하거나 서버 리소스를 추가하여 배포를 조정하는 것이 좋습니다.

Hyper HBI는 단일 인스턴스로 제한되므로 노드 전반으로 확장하기 위해 인스턴스를 더 추가할 수 없습니다.
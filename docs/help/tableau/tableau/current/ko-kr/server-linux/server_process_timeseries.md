---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42b72a16b24bf0932ea5492c7bd4b582b95d01bf12b077576a545fac4dc77ba2
title: 시계열 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_timeseries.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_timeseries.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9feedc1732f0e93321fd237c3753bc0d5404cb8b3ade11d0b6d5d9fe603a6922
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 시계열 서비스

**버전:** 버전 2026.3.0에 추가되었습니다.

시계열 서비스는 Tableau Server의 Tableau 인사이트를 지원합니다.이 서비스는 VizQL 데이터 서비스(헤드리스 BI)를 통해 데이터를 쿼리하여 인사이트를 생성합니다.Tableau Server에서는 대시보드의 Tableau Agent 인사이트 기능에서 사용됩니다.인사이트 서비스와 함께 작동하며, 이 두 서비스는 동일한 노드에서 실행되어야 합니다.

시계열 서비스는 Server+ 라이선스가 있는 경우 사용할 수 있습니다.VizQL 데이터 서비스도 배포되어 있어야 합니다.

## 서버 구성

시계열 서비스는 초기 노드에 자동으로 설치됩니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Time Series Service (<code>timeseriesservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Time Series Service의 상태는 상태 페이지에 표시되며 TSM&nbsp;CLI를 사용하여 액세스하고 볼 수 있습니다.자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Time Series Service에서 생성된 로그는 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>timeseriesservice</code>에 위치합니다.자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.로그 파일 이름은 timeseriesservice_&lt;nodeid&gt;.log이며 100MB에서 순환하고 백업 5개를 유지합니다.</td></tr></tbody></table>

## 시계열 서비스가 실패하면 어떻게 됩니까?

서비스가 예기치 않게 중지되는 경우 Tableau Server에서 자동으로 다시 시작합니다.60초 이내에 3번 넘게 실패하면 사용 중지되고 더 이상 자동으로 다시 시작되지 않습니다.계속 실행 중이지만 응답하지 않는 프로세스는 자동으로 다시 시작되지 않습니다.서비스가 중단된 동안에는 인사이트만 사용할 수 없으며 Tableau Server의 나머지 부분은 계속 작동하지만, `tsm status`에는 시계열 서비스가 실행되고 있지 않은 것으로 표시됩니다.실패했을 때 진행 중이던 요청은 오류를 반환하며 재시도되지 않습니다.

## 토폴로지 및 구성

시계열 서비스에는 다음과 같은 토폴로지 요구 사항이 있습니다.

- 동일 노드에 필수: 시계열 서비스를 실행하는 모든 노드에서는 인사이트 서비스(insightsservice) 및 VizQL 데이터 서비스(vizqldataservice)도 실행해야 합니다.또한 VizQL 데이터 서비스를 사용하려면 해당 노드에 VizData 서비스(vizdataservice)가 필요합니다.토폴로지가 변경되면 TSM에서 이 변경 사항을 적용하며 누락된 필수 서비스를 자동으로 추가합니다.

- 권장 공동 배치: 위에서 필요한 서비스 외에는 추가 서비스가 없습니다.
- 같은 노드에서 실행하면 안 되는 서비스: 이에 대한 제한은 없습니다.
- 인스턴스 수: 기본적으로 초기 노드에서 1개의 인스턴스가 실행됩니다(업그레이드 시 VizQL 데이터 서비스를 실행하는 첫 번째 노드에 추가됨).이 서비스는 선택 사항이며 다중 인스턴스를 지원합니다. 노드당 프로세스 인스턴스 8개라는 표준 제한이 적용됩니다.

## 고가용성

기본 시계열 서비스는 초기 노드에서 실행되는 단일 인스턴스입니다.시계열 서비스를 고가용성으로 구성하려면 두 개 이상의 노드 각각에 인스턴스 1개를 구성하면 됩니다.이러한 각 노드에서는 인사이트 서비스, VizQL 데이터 서비스 및 VizData 서비스도 실행해야 합니다.

한 노드에서 여러 인스턴스를 실행하는 것보다 추가 노드에 인스턴스를 추가하는 것이 좋습니다.

여러 시계열 서비스 프로세스가 실행 중인 경우 하나의 프로세스가 실패해도 다른 인스턴스에는 영향을 주지 않으며 새 요청을 나머지 정상 인스턴스로 라우팅할 수 있습니다.실패한 인스턴스에서 진행 중이던 요청은 오류를 반환하고 재시도되지 않습니다.

## 성능 및 확장 권장 사항

시계열 서비스는 경량 서비스이며 관리자가 조정해야 하는 설정이 없습니다. 제한 요인은 시계열 서비스가 아니라 VizQL Server CPU입니다.인사이트가 느린 경우 시계열 서비스 인스턴스를 추가하기 전에 VizQL Server 및 VizQL 데이터 서비스 용량을 모니터링하고 확장하십시오.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ade7505b081fab2da06fa4a7e8f0bb20dff443a14a61e6c7943637c5e609b01
title: Tableau Resource Monitoring Tool 로 Tableau Server 성능 모니터링
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1ae18fe36f5d2989b2da440a5c2a6a25796a26972e52958263f0756bd1d7fa6
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Resource Monitoring Tool 로 Tableau Server 성능 모니터링

Tableau Resource Monitoring Tool를 사용하면 Tableau Server 환경 내의 상태 및 성능 문제를 손쉽게 감지하고 해결할 수 있습니다. Resource Monitoring Tool 의 인스턴스 1개는 관리자들이 다수의 Tableau Server를 모니터링할 수 있는 단일의 통합 인터페이스를 제공합니다.

Resource Monitoring Tool는 2가지 구성 요소로 구성됩니다.

- Tableau Server의 상호 작용에 대한 리소스 사용량 및 성능 기록을 수집하는 에이전트
- 이 성능 데이터를 집계하여 웹 인터페이스에 차트 형태로 표시하는 RMT 서버

Resource Monitoring Tool는 외부 Tableau Server 프로세스에 대한 정보를 제공하지 못할 수 있습니다.

- 외부 리포지토리: 프로세스 상태가 모니터링되지 않고 차트에 포함되지 않습니다.
- 외부 파일 저장소: 프로세스 상태가 모니터링되지 않고 추출 파일 크기 정보가 추적되지 않습니다. 추출 실패 및 완료 소요 시간은 사용할 수 있습니다.
- 외부 게이트웨이: 프로세스 상태가 모니터링되지 않고 차트에 포함되지 않습니다.

## 미리 작성된 차트

RMT 서버의 웹 인터페이스에는 성능 병목 현상 및 문제를 식별하는 데 사용할 수 있는 기본 제공 대시보드와 차트가 있습니다. 이러한 기본 제공 차트 및 메트릭은 **Performance**(성능), **Activity**(작업) 및 **Content**(콘텐츠) 페이지에서 찾을 수 있습니다. 구성된 임계값에 따라 이상값 또는 비정상 동작을 보고하도록 알림(**인시던트**라고 함)을 설정할 수도 있습니다.

Resource Monitoring Tool가 Tableau Server 모니터링을 돕기 위해 제공하는 전체 기능 목록은 다음과 같습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>기능</th><th>구성 요소</th><th>RMT&nbsp;서버에서 찾을 수 있는 위치</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-incidents-index-incidents.htm">구성 인시던트/알림</a></td><td><ul><li>Tableau Server 노드 및 프로세스 수준의 하드웨어 리소스</li><li>뷰 로드 시간</li><li>쿼리 시간</li><li>Tableau Server 노드 중단 이벤트</li></ul></td><td><p><b>Admin</b>(관리) -&gt; <b>Environments</b>(환경) -&gt;<b>Edit Environment</b>(환경 편집) -&gt; <b>Incidents</b>(인시던트) 또는 <b>Notifications</b>(알림) 탭</p><ul><li><p>인시던트 임계값을 구성하려면 <b>Incidents</b>(인시던트) 탭을 사용합니다.</p></li><li>알림 수신 시기 및 방법을 구성하려면 <b>Notifications</b>(알림) 탭을 사용합니다.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-performance-charts.htm">하드웨어 리소스</a></td><td><ul><li>CPU</li><li>메모리</li><li>디스크</li><li>네트워크</li></ul></td><td><p>개요를 보려면 <b>Performance</b>(성능) -&gt; <b>Select environment</b>(환경 선택) -&gt;<b>Environment(</b>환경)로 이동</p><p>세부 정보를 보려면 <b>Performance</b>(성능) -&gt; <b>Select environment(</b>환경 선택) -&gt;<b>Servers</b>(서버)로 이동</p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-performance-charts.htm">Tableau Server 사용량</a></td><td><ul><li>동시 사용자</li><li>서버 전체에서 집계된 뷰 로드 시간</li><li>백그라운드 작업<ul><li>실패한 작업에 대한 기간, 상태 및 자세한 오류</li><li>실패한 작업에 대한 로그 조각</li></ul></li><li>쿼리 세부 정보<ul><li>오래 실행되거나 비용이 높은 쿼리에 대한 기간, 상태 및 쿼리 텍스트</li></ul></li><li>다음에 대한 로그 정보:<ul><li>개별 뷰 로드 시간</li><li>VizQL 세션 정보</li><li>뷰 로드 중의 이벤트 기간</li><li>쿼리 텍스트, 로드 시간 및 반환된 행 수</li><li>백그라운드 작업 및 실행 시간</li></ul></li></ul></td><td><p>이 정보의 대부분은 Performance(성능) 대시보드의 <b>Environment</b>(환경) 탭에 있습니다.</p><p><b>Performance</b>(성능) -&gt; <b>Select environment</b>(환경 선택) -&gt;<b>Environment</b>(환경)</p><p>쿼리 세부 정보를 보려면 <b>Activity</b>(작업) -&gt; <b>Data Queries</b>(데이터 쿼리)로 이동하고 쿼리를 선택하여 세부 정보를 봅니다.</p><p>로그 정보를 보려면 <b>Activity</b>(작업)로 이동하고 목록에서 항목을 선택하여 세부 정보를 봅니다.</p></td></tr></tbody></table>

## 사용자 지정 차트

미리 작성된 차트를 만드는 데 사용된 데이터를 다운로드하여 Tableau에서 더 자세히 탐색할 수도 있습니다. 자세한 내용은 [Tableau 데이터 원본 파일을 사용한 모니터링 데이터 탐색](https://help.tableau.com/current/server-linux/ko-kr/rmt-tds-files.htm)을 참조하십시오.

## 이 작업을 수행할 수 있는 사용자

모든 Resource Monitoring Tool 사용자는 차트를 볼 수 있습니다.

## 이 섹션의 다른 문서
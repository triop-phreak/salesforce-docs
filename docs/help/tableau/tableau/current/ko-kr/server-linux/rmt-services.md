---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5234c83b99dc62b5d7a3c23803eda0c39beca956a0a144ce8a3a1555ed431d40
title: RMT(Resource Monitoring Tool) 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/rmt-services.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/rmt-services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5be3ce68b505be1978e84a3d5688a527c567c55a93ca34f838120e66e6e8a99
description: Understand the RMT Server and Agent services of the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# RMT(Resource Monitoring Tool) 서비스

Resource Monitoring Tool에는 Resource Monitoring Tool 마스터(RMT 서버) 및 RMT 에이전트라는 두 가지 기본 구성 요소가 있습니다.

- RMT 마스터는 웹 인터페이스를 통해 Tableau Server의 데이터가 수집되고 제공되는 위치입니다. RMT를 구성하고 Tableau Server의 상태 및 성능을 모니터링 및 분석할 수 있는 위치이기도 합니다.
- 에이전트는 Tableau Server 클러스터의 각 노드에서 실행되어 해당 노드의 성능 및 작업을 모니터링합니다.

이 항목에서는 RMT로 설치되는 서비스에 대해 설명합니다. 아래 표에는 RMT 서버 컴퓨터에 설치된 서비스와 RMT 에이전트 컴퓨터에 설치된 서비스가 나열되어 있습니다.

<table class="simple-table"><colgroup><col style="width: 14.5%;"><col style="width: 15%;"><col style="width: 25%;"><col style="width: 35.5%;"></colgroup><tbody><tr><td colspan="4"><strong>RMT 서버 서비스 </strong></td></tr><tr><td><strong>이름</strong></td><td><strong>목적</strong></td><td><strong>로그 파일 위치</strong><p>Windows: <code>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code></p><p>Linux: <code>/var/opt/tableau/tabrmt/master/logs</code></p><p><strong>참고:</strong> 로그 파일에 대한 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-logs.htm" class="xref">Tableau Resource Monitoring Tool 로그 파일</a>을 참조하십시오.</p></td><td><strong>참고</strong></td></tr><tr><td>호스트</td><td>설치 중에 사용되며 다른 프로세스가 실행 중인지 확인하는 데에도 사용됩니다.</td><td>Windows: <code>
host\YYYYMMDD.log	</code><p>Linux: <code>host/YYYMMDD.log</code></p></td><td>담당 작업:<ul><li><p>프로세스 감시자: 다른 프로세스가 실행 중인지 확인합니다.</p></li><li><p>구성 파일 감시자: 구성 파일의 변경 사항을 감지하고 대응합니다.</p></li></ul></td></tr><tr><td>백그라운더</td><td>에이전트에서 보낸 정보를 처리하고 RMT가 수집한 postgres 데이터를 유지 관리합니다. 또한 관리자 명령줄 유틸리티도 제공합니다. 처리된 정보를 기반으로 인시던트와 알림을 생성합니다.</td><td>Windows: <code>background\YYYYMMDD-pts.log
</code><p>Linux: <code>background/YYYYMMDD-pts.log</code></p></td><td>담당 작업:<ul><li><p>rmtadmin: 관리자를 위한 명령줄 기능을 제공하는 명령줄 유틸리티입니다.</p></li><li><p>에이전트 데이터 처리: 다양한 에이전트의 데이터 수집 및 처리를 담당합니다.</p></li><li><p>TS 상태 폴링: 주기적으로 TS(Tableau Server) 상태를 폴링하여 시스템이 활성 상태이고 정상인지 확인합니다.</p></li><li><p>인시던트 분석: 오류, 실패, 다양한 측정값의 임계값 도달 등 인시던트를 분석합니다.</p></li><li><p>데이터 정리: 오래된 데이터를 정리하는 업무를 담당합니다.</p></li><li><p>애드혹 그래프 정보 수집: 모니터링을 위해 필요한 데이터를 수집합니다.</p></li><li><p>알림: 알림 및 인시던트에 대한 알림 보내기를 관리합니다.</p></li><li><p>데이터 보관(사용 안 함): 리소스 확보나 규정 준수를 위해 오래된 데이터를 보관하는 것이 포함됩니다. 현재 사용하지 않도록 설정되어 있습니다.</p></li></ul></td></tr><tr><td>디렉터</td><td>일종의 조정 프로세스이며, 주요 담당 작업 중 하나는 Tableau Server에 라이선스 상태를 쿼리하고 시스템 전체 상태를 설정하는 것입니다.</td><td>Windows: <code>director\YYYYMMDD-pts.log</code><p>Linux: <code>director/YYYYMMDD-pts.log</code></p></td><td>담당 작업:<ul><li><p>클러스터 상태: 서버 클러스터의 상태를 모니터링하고 시스템 전체 상태를 설정합니다.</p></li><li><p>라이선스: Tableau Server에서 라이선스 상태를 쿼리합니다.</p></li><li><p>그래프 스크래핑: 모니터링 및 보고를 위해 데이터를 추출합니다. 서버 데이터베이스에 액세스할 가능성이 높습니다.</p></li><li><p>데이터베이스 업그레이드: 데이터베이스 스키마 또는 버전에 대한 업데이트를 처리합니다.</p></li><li><p>일일 집계 처리: 보고서나 분석을 위해 데이터를 집계하는 등 일일 처리 작업을 실행합니다.</p></li></ul></td></tr><tr><td>웹</td><td>웹 서버를 실행합니다. 사용자 인터페이스를 제공합니다. 정보 수집을 위한 에이전트를 등록합니다.</td><td>Windows: <code>web\YYYYMMDD-pts.log</code><p>Linux: <code>web/YYYYMMDD-pts.log</code></p></td><td>담당 작업:<ul><li><p>에이전트 등록: Tableau Server에서 데이터를 모니터링하거나 수집하는 에이전트의 등록을 관리합니다.</p></li><li><p>구성 UI: 다양한 시스템 설정과 매개 변수를 구성하기 위한 사용자 인터페이스를 제공합니다.</p></li><li><p>성과/작업/콘텐츠 UI: 사용자가 시스템에서 성과 메트릭, 작업 로그, 콘텐츠 관련 데이터를 볼 수 있는 UI를 제공합니다.</p></li></ul></td></tr><tr><td>PostgreSQL</td><td>로컬 데이터 리포지토리</td><td>Windows: <code>pgsql\*.log and *.csv</code><p>Linux: <code>pgsql/*.log and *.csv</code></p></td><td>&nbsp;</td></tr><tr><td>RabbitMQ</td><td>메시지 브로커</td><td>Windows: <code>\master\logs\rabbitmq\*.log</code><p>Linux: <code>master/logs/*.log</code></p></td><td>&nbsp;</td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 14.5%;"><col style="width: 15%;"><col style="width: 25%;"><col style="width: 35.5%;"></colgroup><tbody><tr><td colspan="4"><strong>RMT 에이전트 서비스 </strong></td></tr><tr><td><strong>이름</strong></td><td><strong>목적</strong></td><td><strong>로그 파일 위치</strong><p>Windows: <code>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs\</code></p><p>Linux: <code>/var/opt/tableau/tabrmt/master/logs</code></p><p><strong>참고:</strong> 로그 파일에 대한 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/rmt-admin-logs.htm" class="xref">Tableau Resource Monitoring Tool 로그 파일</a>을 참조하십시오.</p></td><td><strong>참고</strong></td></tr><tr><td>호스트</td><td>설치 중에 사용되며 다른 프로세스가 실행 중인지 확인하는 데에도 사용됩니다.</td><td>Windows:<code>
host\YYYYMMDD.log	</code><p>Linux: <code>host/YYYYMMDD.log</code></p></td><td>담당 작업:<ul><li><p>프로세스 감시자: 다른 프로세스가 실행 중인지 확인합니다.</p></li></ul><ul><li><p>구성 파일 감시자: 구성 파일의 변경 사항을 감지하고 대응합니다.</p></li></ul></td></tr><tr><td>백그라운더</td><td>에이전트에서 보낸 정보를 처리하고 RMT가 수집한 postgres 데이터를 유지 관리합니다. 관리자 명령줄 유틸리티도 제공합니다. 처리된 정보를 기반으로 인시던트와 알림을 생성합니다.</td><td>Windows: <code>background\YYYYMMDD-pts.log
</code><p>Linux: <code>background/YYYMMDD-pts.log</code></p></td><td>담당 작업:<ul><li><p>rmtadmin: 관리자를 위한 명령줄 기능을 제공하는 명령줄 유틸리티입니다.</p></li><li><p>로그 감시자: Tableau Server에서 로그로 보낸 정보를 처리합니다.</p></li></ul></td></tr><tr><td>웹</td><td>웹 서버를 실행합니다.<p>데이터 게시를 위해 마스터에 에이전트 등록을 수행합니다.</p></td><td>Windows: <code>web\YYYYMMDD-pts.log</code><p>Linux: <code>web/YYYMMDD-pts.log</code></p></td><td><p>&nbsp;</p></td></tr></tbody></table>
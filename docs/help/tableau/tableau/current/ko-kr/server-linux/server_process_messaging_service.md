---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 360274fdbb8bcfcc0fbf7bc73489f7d8384d2eeaa13e40848b7d1456f4cca897
title: Tableau Server 메시징 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab710e62670c19c3140d3edf6f29db171042d804fcd2da9607c20551568b2d4d
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 메시징 서비스

버전 2019.4부터 Tableau Server 메시징 서비스는 Apache ActiveMQ를 사용합니다. 이 서비스는 마이크로서비스를 위한 안전하고, 확장성이 뛰어나고, 고성능이며, 가용성이 높은 메시지 기반 통신을 지원하는 게시/구독 플랫폼입니다. 메시징 서비스는 Tableau Server에서 마이크로서비스 간의 통신을 지원하는 데 사용됩니다.

기본적으로 서버는 메시징 서비스의 단일 인스턴스를 실행합니다. 버전 2020.1 이상에서는 Tableau Server의 다중 노드 인스턴스가 있는 경우 메시징 서비스의 두 번째 인스턴스를 구성할 수 있습니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">메시징 서비스</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">메시징 서비스의 상태는 상태 페이지에서 볼 수 있으며 명령줄에서 <code>tsm status -v</code> 명령을 사용하여 볼 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">리포지토리로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>activemqserver</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## 메시징 서비스가 올바르게 실행되고 있지 않을 경우 발생하는 일

메시징 서비스가 중지되거나 시작되지 않으면 메시징 서비스 인스턴스가 하나 또는 두 개가 구성되어 있는지 여부에 따라 결과가 달라집니다.

### 메시징 서비스 다중 인스턴스(다중 노드, 버전 2020.1 이상)

버전 2020.1 이상인 경우 _그리고_ Tableau Server의 다중 노드 설치를 사용하는 경우 메시징 서비스의 두 인스턴스를 구성할 수 있습니다. 이 경우 한 인스턴스에 장애가 발생하면 다른 인스턴스가 모든 트래픽을 처리하며, 장애가 발생한 인스턴스를 제거하고 다시 설치할 수 있습니다.

### 메시징 서비스 단일 인스턴스

Tableau Server를 단일 노드로 설치한 경우 메시징 서비스의 단일 인스턴스로 제한됩니다. 이 경우 구성된 인스턴스에 장애가 발생하면 Tableau Server는 계속 작동하지만 상태는 '성능이 저하됨'으로 표시되며, 서비스가 다시 시작되더라도 메시징 서비스가 중단된 동안 전송된 모든 이벤트 메시지가 손실될 수 있습니다. 이벤트 메시지에는 프로젝트에 대한 사용 권한 변경이 포함됩니다.

메시징 서비스가 중지되더라도 컴퓨터 자체에 문제가 없는 한 자동으로 다시 시작됩니다.

## 다중 노드 클러스터의 메시징 서비스

다중 노드 클러스터의 메시징 서비스를 구성하는 방법은 실행 중인 Tableau Server 버전에 따라 달라집니다. 모든 경우에 메시징 서비스의 인스턴스 하나를 실행해야 합니다.

버전 2020.1부터 다중 노드 환경에서 서비스의 두 인스턴스를 실행할 수 있습니다. 중복성을 제공한다는 점에서 두 인스턴스를 실행하는 것이 좋습니다. 두 번째 인스턴스는 아직 메시징 서비스가 구성되어 있지 않은 모든 노드에 추가할 수 있습니다. 다중 노드 클러스터에서 두 개 인스턴스를 초과하여 추가할 수 없습니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54a9fd8633d8eb9769b96cf91f62c4e53bc68d40ec74a97c0a8aa2113b98957e
title: Tableau Server 모음 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d8eceed794e68d7c479538b482bdcca385e36e6b0de17107c1c8591790ddf2b0
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 모음 서비스

Tableau Server 모음 서비스가 Tableau Server 버전 2021.2에 추가되었습니다. 모음 서비스는 모음 기능을 지원합니다. 모음에 대한 정보를 제공하고 콘텐츠 탐색 서비스에 연결하여 모음 내의 모음 및 항목에 대한 메타데이터를 가져옵니다. 모음 서비스는 즐겨찾기 기능도 지원합니다.

## 서버 구성

모음 서비스는 응용 프로그램 서버(vizportal)가 설치되는 첫 번째 노드에 자동으로 설치됩니다.

### 다중 노드 구성

고가용성 및 성능 개선을 위해 응용 프로그램 서버(vizportal)를 실행하는 노드마다 모음 서비스 인스턴스를 하나씩 설치하는 것이 좋습니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Collections Service의 상태 페이지에서 볼 수 있으며 명령줄에서<code> tsm status -v</code> 명령을 사용하여 볼 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Collections Service 프로세스로 인해 생성된 로그는 <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## 모음 서비스가 올바르게 실행되고 있지 않을 경우 발생하는 일

컴퓨터 자체가 정상적으로 작동하는 한 모음 서비스가 중지되면 자동으로 다시 시작됩니다.

### 모음 서비스의 단일 인스턴스

모음 서비스의 단일 인스턴스가 구성되어 있고 해당 인스턴스가 실패하면 모음 및 즐겨찾기를 사용할 수 없게 됩니다.

### 모음 서비스의 여러 인스턴스

Tableau Server의 다중 노드 설치를 사용하고 있고 여러 노드에 모음 서비스 인스턴스를 구성한 경우 한 인스턴스가 실패하면 일부 사용자가 모음과 즐겨찾기를 사용할 수 없게 됩니다.

## 로그 파일

모음 서비스에서는 두 가지 로그 파일 집합을 만듭니다.

- `control_collections*.log`: 이러한 로그에는 서비스 시작 및 사용과 관련된 정보가 포함됩니다.
- `collections_*.log`: 모든 오류 또는 문제가 여기에 기록됩니다.

자세한 내용은 [Tableau Server 로그 및 로그 파일 위치](https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm)를 참조하십시오.
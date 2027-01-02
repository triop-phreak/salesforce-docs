---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9d0d26319a675f35396838a7dd2ffd6ccef12b20fc5ecc30875af45dc939ebe
title: Tableau Server 데이터 원본 속성 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a52936ccaff5af7cc30781ef5976f7a0b26de35ffe429dbdce04c83b3e04106e
description: Understand the Tableau Server Data Source Properties service.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 데이터 원본 속성 서비스

버전 2020.1.0에 도입된 Tableau Server 데이터 원본 속성 서비스는 응용 프로그램 서버(VizPortal)에서 데이터에 질문(Ask Data)과 같은 클라이언트 서비스로 게시된 데이터 원본에 대한 메타데이터를 제공합니다.

> [!WARNING]
> 
> **참고**: Tableau의 데이터에 질문(Ask Data) 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다.

Tableau Server의 초기 노드에 데이터 원본 속성 서비스의 한 인스턴스가 구성되어 있습니다. 초기 노드나 다중 노드 설치의 다른 노드에 여분의 인스턴스를 추가할 수 있습니다. 응용 프로그램 서버 인스턴스가 있는 노드에 데이터 원본 속성 서비스의 인스턴스를 1개 이상 구성해야 합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">데이터 원본 속성 서비스</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">데이터 원본 속성 서비스의 상태는 상태 페이지에서 볼 수 있으며 명령줄에서 <code>tsm status -v</code> 명령을 사용하여 볼 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">데이터 원본 속성 서비스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## 데이터 원본 속성 서비스의 로그 파일

데이터 원본 속성 서비스는 두 로그 파일 집합을 만듭니다.

- `control-tdsservice*.log`. 이러한 로그에는 서비스 시작 및 사용과 관련된 정보가 포함됩니다.
- `tdsservice_*.log`. 모든 오류 또는 문제가 여기에 기록됩니다.

자세한 내용은 [로그 파일 스냅샷(로그 아카이브)](https://help.tableau.com/current/server-linux/ko-kr/logs_archive.htm)을 참조하십시오.

## 다중 노드 클러스터의 데이터 원본 속성 서비스

다중 노드 클러스터에서 데이터 원본 속성 서비스를 구성하는 방법은 노드를 구성하는 방법에 따라 달라집니다. Tableau Server의 모든 설치에는 이 서비스의 인스턴스가 적어도 하나는 있어야 합니다. 또한 응용 프로그램 서버(VizPortal)가 구성되어 있는 노드에 데이터 원본 속성의 인스턴스를 1개 이상 구성해야 합니다.
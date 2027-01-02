---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b64c19e79a20f19e6d57a277f2c6b1a22632213366392e08fdd40d1a6856ff0
title: Tableau Server 내부 데이터 원본 속성 서비스
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a4dde747e691b30692eb817a0f4bd82baa7bab432a5544ddf31e14f80a48d86
description: Understand the Tableau Server Internal Data Source Properties service.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 내부 데이터 원본 속성 서비스

Tableau Server 내부 데이터 원본 속성 서비스는 2020.1.0 버전에 도입되었으며 데이터 원본 속성 서비스와 통신합니다. 이 서비스는 Tableau Server에서 내부적으로 관리되며 관리자가 구성할 수 없습니다.

데이터 원본 속성 서비스의 인스턴스가 있는 모든 노드에 내부 데이터 원본 속성의 인스턴스가 자동으로 구성됩니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">내부 데이터 원본 속성 서비스</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">내부 데이터 원본 속성 서비스의 상태는 상태 페이지에서 볼 수 있으며 명령줄에서<code> tsm status -v</code> 명령을 사용하여 볼 수 있습니다. 자세한 내용은 <a href="https://help.tableau.com/v0.0/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">내부 데이터 원본 속성 서비스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/v0.0/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## 내부 데이터 원본 속성 서비스의 로그 파일

내부 데이터 원본 속성 서비스는 두 로그 파일 집합을 만듭니다.

- `control-tdsnativeservice_*.log`. 이러한 로그에는 서비스 시작 및 사용과 관련된 정보가 포함됩니다.
- `nativeapi_tdsnativeservice_*.log`. 모든 오류 또는 문제가 여기에 기록됩니다.

자세한 내용은 [로그 파일 스냅샷(로그 아카이브)](https://help.tableau.com/v0.0/server-linux/ko-kr/logs_archive.htm)을 참조하십시오.

## 다중 노드 클러스터의 내부 데이터 원본 속성 서비스

데이터 원본 속성의 인스턴스가 구성되어 있는 모든 노드에 내부 데이터 원본 속성 서비스의 한 인스턴스가 추가됩니다. 내부 데이터 원본 속성 서비스는 Tableau에서 내부적으로 관리되기 때문에 이 서비스와 관련하여 관리자가 구성할 수 있는 항목이 없습니다.
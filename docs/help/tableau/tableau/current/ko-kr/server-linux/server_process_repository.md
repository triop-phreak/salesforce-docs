---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6027c72c82c5e23257bfd56fe8e848d011f36ab853a8dd7fdbe64965addedc52
title: Tableau Server 리포지토리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac6faf4a0d13d387c0d65a9fa601d60359a5d0ad451086621164d4d2497430df
description: Understand the Tableau Server Repository PostgreSQL database.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 리포지토리

Tableau Server 리포지토리는 서버 데이터가 저장된 데이터베이스입니다. 이 데이터에는 Tableau Server 사용자, 그룹 및 그룹 할당, 사용 권한, 프로젝트, 데이터 원본, 통합 문서, 추출 메타데이터 및 새로 고침 정보와 관련된 정보가 포함됩니다.

이 리포지토리를 _PostgreSQL_ 리포지토리 또는 데이터베이스라고도 합니다.

**중요:** 리포지토리를 직접 수정하지 마십시오. 그렇게 하면 Tableau Server가 손상될 수 있습니다. 고객이 리포지토리를 수정하면 Tableau에서 지원할 수 없게 됩니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">리포지토리</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">리포지토리 상태는 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">리포지토리로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## 기본 설정 활성 리포지토리

Tableau Server를 구성할 때 노드를 기본 설정 활성 리포지토리로 지정하는 옵션이 있습니다. Tableau Server가 리포지토리 장애 조치용으로 구성된 경우 기본 설정 활성 리포지토리 노드는 활성 리포지토리에 사용되는 노드입니다. 이 단계는 선택적이며 기본 설정 활성 리포지토리 노드를 지정하지 않으면 Tableau Server가 시작 시 활성 리포지토리 노드를 선택합니다.

기본 설정 활성 리포지토리를 구성하려면 `tsm configuration set` 명령을 사용하여 `pgsql.preferred_host` 옵션을 구성합니다.

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**참고:** `host_name`은 대/소문자를 구분하며 `tsm status -v`의 출력에 표시된 노드 이름과 일치해야 합니다.

Tableau Server가 시작 시 특정 노드를 선택하게 하려면 기본 설정 활성 리포지토리 노드를 구성합니다. 활성 리포지토리(예: 많은 디스크 공간이나 메모리가 있는 컴퓨터)로 사용하려는 특정 서버가 있거나 사용자 지정 관리 뷰를 사용하려는 경우 이 작업을 수행할 수 있습니다. 사용자 지정 관리 뷰에는 뷰를 만든 리포지토리를 나타내는 연결 정보가 내장되어 있습니다. Tableau Server 리포지토리 연결에 대한 자세한 내용은 [Tableau Server 리포지토리를 사용한 데이터 수집](https://help.tableau.com/current/server-linux/ko-kr/perf_collect_server_repo.htm)을 참조하십시오.

## failoverrepository 명령

장애 조치가 발생하고 비활성 리포지토리가 활성 리포지토리가 되는 경우 Tableau Server가 다시 시작되거나 사용자가 `tsm topology failover-repository` 명령을 사용하여 다시 전환하기 전까지 해당 리포지토리가 활성 리포지토리로 유지됩니다. 활성 리포지토리로 만들려는 리포지토리를 지정하거나 기본 설정 활성 리포지토리(구성된 경우)가 다시 활성 리포지토리가 되어야 하도록 지정합니다. 자세한 내용은 [tsm topology failover-repository](https://help.tableau.com/current/server-linux/ko-kr/cli_topology_tsm.htm#TSMFailoverRepository)를 참조하십시오.

## 이 섹션의 다른 문서
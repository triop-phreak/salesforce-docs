---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dc122b137c07089fe27a5cee1efcf1f302fd218359db91aef419c24f0f36b7d
title: Tableau Server 관리 컨트롤러
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99f1e4168e4c354fc69092e7fc71ea40a7e3b62a16c43055dd043131f38765cf
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 관리 컨트롤러

관리 컨트롤러 프로세스는 Tableau Server 배포를 구성하고 관리하기 위해 TSM REST API를 호스팅합니다. 전체 클러스터에서 관리 컨트롤러 인스턴스는 하나만 있을 수 있습니다.

이 프로세스는 설치 중에 클러스터의 초기 노드에서 자동으로 구성됩니다. 명시적으로 구성할 필요가 없습니다.

관리 컨트롤러를 _TSM 컨트롤러_ 및 _TSM 관리 컨트롤러_라고도 합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Administration Controller 프로세스의 상태는 상태 페이지에 <span class="uicontrol">TSM 컨트롤러</span>로 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Administration Controller 프로세스로 인해 생성된 로그는 <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadmincontroller</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

## 관리 컨트롤러 프로세스가 실패하면 어떻게 됩니까?

관리 컨트롤러가 실패하는 경우 Tableau Server 클러스터는 계속해서 작동하지만 tsm 명령 및 TSM 웹 UI를 사용할 수 없게 됩니다. 관리 컨트롤러가 다시 시작되어 실행될 때까지는 구성이나 토폴로지를 변경하거나 업데이트할 수 없게 됩니다. 다른 TSM 서비스와 마찬가지로 관리 컨트롤러는 중지되거나 실패한 경우 자동으로 다시 시작됩니다.

관리 컨트롤러가 노드에서 시작되지 않으면 다음 명령을 실행하여 수동으로 서비스를 시작해 볼 수 있습니다.

`sc start tabadmincontroller_0`

## 관리 컨트롤러 이동

초기 노드가 실패하는 경우 Tableau Server가 계속 작동할 수 있도록 관리 컨트롤러 및 라이선스 서비스를 다른 노드로 이동해야 합니다. 작업 수행 방법에 대한 자세한 내용은 [초기 노드 장애 복구](https://help.tableau.com/current/server/ko-kr/distrib_ha_init_node_fail.htm)를 참조하십시오.

## 관리 컨트롤러 다시 시작

TSM 관리자 컨트롤러를 다시 시작합니다.

`net stop tabadmincontroller_0`

`net start tabadmincontroller_0`

**참고:** 명령 프롬프트에서 관리자로 다음 명령을 실행해야 합니다. 컴퓨터의 구성 방식에 따라 `C:\Windows\System32` 폴더에서 명령을 실행해야 할 수 있습니다.

**참고:** tabadmincontroller를 다시 시작하는 데 몇 분 정도 걸릴 수 있습니다. 다음 단계에서 컨트롤러가 완전히 다시 시작되기 전에 보류 중인 변경 사항을 적용하려고 하면 TSM이 컨트롤러에 연결할 수 없게 됩니다. `tsm status -v` 명령을 사용하여 컨트롤러가 실행 중인지 확인할 수 있습니다. Tableau Server 관리 컨트롤러가 "is running(실행 중)"으로 표시되어야 합니다.
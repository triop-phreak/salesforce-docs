---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa3c8fe8fbd9dabbcee75b461d540ebe65c4b8aa556e6d88ae3baa43a9cb43e5
title: Tableau Server TSM 유지 관리 서비스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_tsm-maintenance.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_tsm-maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f9b9e70ece5129ceafa42d4b80f5b44eef8d2ca7ee999972b6e37ee3fa01591
description: Understand the Tableau Server TSM Maintenance Services.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server TSM 유지 관리 서비스

클러스터의 모든 노드에 설치되는 TSM 유지 관리 서비스에는 데이터베이스 유지 관리, 백업/복원 및 사이트 가져오기/내보내기의 세 가지가 있습니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Database Maintenance, Backup/Restore 및 Site Import/Export.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">TSM&nbsp;유지 관리 서비스의 상태는 상태 페이지에 표시되지 않습니다. TSM CLI를 사용하여 상태를 확인하십시오. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Service Manager 프로세스로 인해 생성된 로그는 <code> <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code></code>의 <code>databasemaintenance</code>, <code>backuprestore</code> 및 <code>siteimportexport </code>디렉터리에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

이러한 서비스는 이를 필요로 하는 특정 유지 관리 작업을 관리자가 시작하지 않는 한 중지된 상태로 유지됩니다. 이러한 서비스에는 추가적인 고가용성 구성이 필요하지 않습니다. 이러한 서비스는 백업 및 복원과 같은 유지 관리 작업에만 사용되며 최종 사용자를 위한 Tableau Server의 기능에는 영향을 주지 않습니다.
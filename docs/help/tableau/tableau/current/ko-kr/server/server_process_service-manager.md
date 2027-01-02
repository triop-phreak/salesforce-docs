---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49e5a0b3dc0af0c8e1cad3701609545467c5e743f154bedff880179fcc0b9878
title: Tableau Server 서비스 관리자
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdf3c4b7a3ca7a4a12c3f54c723caaefcf12881e11fdbfff84db23ac63ed8916
description: Understand the Tableau Server Service Manager process.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 서비스 관리자

서비스 관리자는 Tableau Server 비즈니스 프로세스의 수명 주기를 관리합니다.

- 게이트웨이
- 리포지토리 및 클러스터 컨트롤러
- 파일 저장소
- 응용 프로그램 서비스
- SAML 서비스
- 백그라운더
- 데이터 서버
- VizQL 서버
- 데이터 엔진
- 캐시 서버
- 검색 및 찾아보기

이 프로세스는 설치 중에 클러스터의 각 노드에 대해 자동으로 구성됩니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Service Manager 프로세스의 상태는 상태 페이지에 표시되지 않습니다. TSM CLI를 사용하여 상태를 확인하십시오. 자세한 내용은 <a href="https://help.tableau.com/current/server/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Service Manager 프로세스로 인해 생성된 로그는 <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

서비스 관리자 프로세스가 실패하면 어떻게 됩니까? 해당 노드의 모든 비즈니스 서비스가 함께 실패합니다. 노드에서 실행 중인 서비스에 따라 Tableau Server는 성능이 저하된 상태로 실행될 수 있습니다.

컴퓨터 자체가 정상적인 경우 서비스 관리자가 자동으로 다시 시작됩니다. 서비스 관리자가 노드에서 시작되지 않으면 다음 명령을 실행하여 수동으로 서비스를 시작해 볼 수 있습니다.

`sc start tabsvc_0`
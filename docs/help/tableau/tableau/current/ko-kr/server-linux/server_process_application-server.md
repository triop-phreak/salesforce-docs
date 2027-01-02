---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c42002e6ab3a02a75017140e83c0af551961e1622f827dfa9e0c7c7c1d55b7c
title: Tableau Server 응용 프로그램 서버
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_process_application-server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_process_application-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa7c65e1aa01494d5f48b3647b96ead560d0f20ec50432178477650f1769c572
description: Understand and troubleshoot the Tableau Server Application Server (VizPortal) process.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 응용 프로그램 서버

응용 프로그램 서버(VizPortal)는 웹 응용 프로그램 및 REST API 호출을 처리합니다. 또한 응용 프로그램 서버는 찾아보기 및 검색을 지원합니다. 응용 프로그램 서버의 고가용성을 보장하려면 Tableau Server 클러스터의 각 노드에서 인스턴스를 구성하십시오.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>프로세스</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Application Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>상태</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"> Application Server 프로세스의 상태는 상태 페이지에 표시됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/service_viewstatus.htm" class="xref">서버 프로세스 상태 보기</a>를 참조하십시오.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>로깅</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"> Application Server 프로세스로 인해 생성된 로그는 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizportal</code>에 위치합니다. 자세한 내용은 <a href="https://help.tableau.com/current/server-linux/ko-kr/logs_loc.htm" class="xref">Tableau Server 로그 및 로그 파일 위치</a>를 참조하십시오.</td></tr></tbody></table>

응용 프로그램 서버 프로세스가 실패하면 어떻게 됩니까? 해당 인스턴스가 처리하고 있는 요청은 실패하지만 후속 요청은 실행 중인 다른 응용 프로그램 서버 프로세스로 라우팅됩니다. 실패한 응용 프로그램 서버가 포함된 노드가 여전히 실행되고 있는 경우 실패한 프로세스는 몇 초 내에 자동으로 다시 시작됩니다.

## 응용 프로그램 서버 문제 해결

버전 2024.2.0부터 관리자는 ART(활동 및 리소스 추적) 데이터를 사용하여 응용 프로그램 서버의 문제를 해결할 수 있습니다. 캡처된 ART 데이터는 메모리 및 CPU 사용량에 대한 자세한 인사이트를 제공합니다. 이는 응용 프로그램 서버(VizPortal)의 기본 메모리 포화로 인해 [SRM(서버 리소스 관리자)](https://help.tableau.com/current/server-linux/ko-kr/perf_guidelines.htm#SRM)가 다시 시작되는 경우 유용할 수 있습니다.

**중요:** ART를 사용하도록 설정하면 vizportal java 및 cpp 로그에 추가 항목이 기록됩니다. 조사를 마친 후에는 ART를 사용하도록 설정한 상태로 두면 안 됩니다. 추가 디스크 공간 사용을 방지하려면 ART를 사용하지 않도록 설정해야 합니다.

### Tableau Server에서 ART 데이터 사용

ART 데이터를 사용하도록 설정하려면 다음을 수행합니다.

1. 초기 노드(TSM이 설치된 노드)에서 관리자로 명령 프롬프트를 엽니다.
2. 다음 tsm 명령을 실행합니다.
    
    1. tsm configuration set -k [vizportal.enable\_art](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#vizportal_enable_art) -v true
    2. tsm configuration set -k [vizportal.log\_art\_java](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#vizportal_lot_art_java) -v true
    3. tsm configuration set -k [vizportal.art\_skip\_list](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm#vizportal_art_skip_list) -v "/v1/reportEventUnauthenticated,/v1/getSessionInfo,/v1/hasUnseenNotifications,/v1/refreshSession,/v1/getViews,/v1/getUsers,/v1/getWorkbooks,/v1/getView,/v1/getServerSettingsUnauthenticated,/v1/getProjectAncestors,/v1/getWorkbook"
    4. tsm restart

응용 프로그램 서버 로그는 기본적으로 다음 위치에서 찾을 수 있습니다.

C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\logs\\vizportal

### ART 사용 안 함

조사를 완료한 후 ART 데이터를 사용하지 않도록 설정합니다. ART를 사용하지 않도록 설정하려면 명령 프롬프트에서 다음 명령을 실행합니다.

1. tsm configuration set -k vizportal.enable\_art -v false
2. tsm configuration set -k vizportal.log\_art\_java -v false
3. tsm configuration set -k vizportal.art\_skip\_list -v ""
4. tsm restart
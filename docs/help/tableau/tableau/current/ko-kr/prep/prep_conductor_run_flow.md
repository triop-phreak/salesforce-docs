---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 397041d9f8c6464d87caa14db3d2b23d845e7c68a0627ef6ba67dc1d4fc59697
title: 흐름 실행
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/ko-kr/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed91e0c21cfab528a16a4329d67be7fcaf2e55523db392290cc803307a712f3b
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 흐름 실행

> [!IMPORTANT]
> 
> **중요**: 버전 2020.4.1부터 웹에서 수동으로 흐름을 실행할 때 Data Management가 더 이상 필요하지 않습니다. (Tableau Prep Conductor를 사용하도록 설정한 상태에서) 일정에 따라 흐름을 실행하려는 경우에만 필요합니다.

흐름 출력을 생성하려면 흐름을 실행해야 합니다. 흐름을 실행하면 작업 중인 데이터 샘플만이 아닌 모든 데이터가 흐름 단계를 통해 실행됩니다. 모든 정리 작업이 전체 데이터 집합에 적용되고 결과로 생성되는 깔끔하게 정리된 데이터 집합을 사용하여 데이터를 분석할 수 있습니다.

**참고**: 버전 2021.4.1부터 매개 변수가 포함된 흐름을 실행할 때 매개 변수 값을 입력하라는 메시지가 표시됩니다. 필수 매개 변수 값을 입력해야 합니다. 또한 선택적 매개 변수 값을 입력하거나 매개 변수의 현재 값(기본값)을 수락할 수 있습니다. 흐름 내 매개 변수 사용에 대한 자세한 내용은 [매개 변수를 사용하여 흐름 실행](https://help.tableau.com/current/prep/ko-kr/prep_parameters.htm#run_flows)을 참조하십시오.

## 흐름 실행 옵션

명령줄에서 수동으로 흐름을 실행하거나, Tableau Server REST API 흐름 메서드를 사용하거나, 예약을 사용하여 실행합니다.

- **수동**: Tableau Prep Builder 및 웹에서 원하는 시간에 수동으로 흐름을 실행합니다. Data Management은 필요하지 않습니다. 웹에서 흐름을 실행하려면 먼저 게시해야 합니다. 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_web_auth.htm#publishing-flows) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_web_auth.htm#publishing-flows) 도움말에서 **흐름 게시**를 참조하십시오.
- **명령줄 인터페이스**: Data Management이 없는 경우 명령줄 인터페이스를 사용하여 한 번에 하나의 흐름을 실행할 수 있습니다. 자세한 내용은 [명령줄에서 흐름 출력 파일 새로 고침](https://help.tableau.com/current/prep/ko-kr/prep_run_commandline.htm)을 참조하십시오.
- **REST API**: Tableau Server에서 흐름 및 흐름 작업 REST API 메서드를 사용하여 흐름을 실행합니다. Data Management이 필요합니다. 자세한 내용은 Tableau REST API 설명서에서 [흐름 메서드(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_flow.htm)를 참조하십시오.
- **예약 사용**: Tableau Server 및 Tableau Cloud에서는 단일 흐름을 예약하여 실행하거나 연결된 작업을 사용하여 여러 흐름을 하나씩 실행할 수 있습니다. 서버에 Data Management가 있고 Tableau Prep Conductor가 사용되어야 합니다.
    
    자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_publishserver_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_conductor_online_intro.htm) 도움말에서 **Tableau Prep Conductor**를 참조하십시오. 흐름 자동 실행 예약에 대한 자세한 내용은 Tableau Server 도움말에서 [흐름 작업 예약](https://help.tableau.com/current/server/ko-kr/prep_conductor_online_schedule_flow_task.htm)을 참조하십시오.

## 수동으로 흐름 실행

흐름을 수동으로 실행할 때는 한 번에 하나의 흐름을 실행할 수 있습니다. 전체 흐름을 실행하거나 선택한 출력에 대한 흐름을 실행할 수 있습니다.

웹 작성(버전 2020.4 이상)에서 흐름을 실행하는 경우 흐름을 실행할 서버에 게시해야 하며 첫 번째 흐름이 완료될 때까지는 개별 탭에서도 다른 흐름을 실행할 수 없습니다. 자세한 내용은 [Tableau Server 또는 Tableau Cloud에 흐름 게시](https://help.tableau.com/current/prep/ko-kr/prep_conductor_publish_flow.htm)를 참조하십시오.

Tableau Cloud에서는 하루에 수행할 수 있는 흐름 실행 개수도 사이트 관리자에 의해 제한됩니다. 자세한 내용은 Tableau Cloud 도움말에서 [Tableau Cloud 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_site_capacity.htm)을 참조하십시오.

1. Tableau Prep Builder 또는 서버에서 흐름을 엽니다.
2. 다음 작업 중 하나를 수행합니다.
    - 상단 메뉴에서 실행 ![오른쪽을 향한 화살표로 표시된 흐름 실행 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_run_flow.png)을 클릭하여 전체 흐름을 실행하거나 드롭다운 화살표를 클릭하여 목록에서 흐름 출력을 선택합니다.
        
        !['지역별 연간 성과...'를 만들고 'Superstore Sales.hyper'를 만드는 옵션이 있는 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_run_flow2.png)
    - 서버의 탐색 페이지에서 ![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png)추가 동작을 마우스 오른쪽 단추 또는 Cmd 클릭(MacOS)하고 메뉴에서 지금 실행을 선택합니다. 그러면 전체 흐름이 실행됩니다.
        
        ![흐름을 실행하기 위한 지금 실행 옵션을 보여주는 흐름 축소판의 드롭다운 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_pwa_explore_runflow.png)
    - 흐름에서 출력 단계를 클릭한 다음 출력 패널에서 흐름 실행을 클릭합니다.
        
        흐름이 웹에서 열리지 않으면 흐름 편집을 클릭하여 흐름을 편집 모드에서 연 다음 게시를 클릭하여 흐름을 게시하거나 표시되는 메시지에 따라 흐름을 게시한 다음 흐름 실행을 클릭합니다.
        
        ![흐름을 실행하는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_run_flow3.png)
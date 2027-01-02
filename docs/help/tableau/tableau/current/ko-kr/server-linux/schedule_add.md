---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afca908be6674730cef9832299b81cd8108e7b1ccd65d00c636da5bd39805aeb
title: 일정에 따른 데이터 새로 고침
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a44802f88f6a2edc71bb5ad59072f7d7850dd9a1f7023fe7e56fe78627cf4434
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 일정에 따른 데이터 새로 고침

게시된 추출 데이터 원본에 대한 새로 고침 작업과 추출에 연결하는 게시된 통합 문서에 대한 새로 고침 작업을 예약할 수 있습니다.Tableau Server 관리자는 일정 페이지에서 새 일정을 만들 수 있습니다.자세한 내용은 [일정 만들기 또는 수정](https://help.tableau.com/current/server-linux/ko-kr/schedule_manage_create.htm)을 참조하십시오.

흐름 출력을 새로 고치는 방법에 대한 자세한 내용은 [](https://help.tableau.com/current/server/ko-kr/prep_conductor_schedule_flow_task.htm)[흐름 작업 일정 예약](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_schedule_flow_task.htm)을 참조하십시오.

예약된 불필요한 새로 고침을 방지하려면 사용자에게 추출을 필요에 따라 새로 고칠 수 있는 사용 권한 기능을 제공하는 것이 좋습니다.자세한 내용은 통합 문서 또는 데이터 원본의 [추출 새로 고침](https://help.tableau.com/current/server/ko-kr/permissions_capabilities.htm)을 참조하십시오.

1. Tableau Server에 로그인하고 왼쪽 탐색 패널에서 탐색을 선택한 다음 새로 고치려는 콘텐츠의 유형에 따라 드롭다운 메뉴에서 모든 통합 문서 또는 모든 데이터 원본을 선택합니다.
2. 새로 고치려는 통합 문서 또는 데이터 원본에 대한 확인란을 선택한 다음 작업 > 추출 새로 고침을 선택합니다.
3. 추출 만들기 대화 상자에서 권장 탭을 선택하고 다음 단계를 완료합니다.
    
    1. 원하는 일정을 선택합니다.
    2. 사용 가능한 경우 전체 새로 고침인지, 아니면 증분 새로 고침인지를 지정합니다.
        
        기본적으로 전체 새로 고침이 수행됩니다.증분 새로 고침은 추출을 게시하기 전에 Tableau Desktop 또는 Tableau Server의 웹 작성에서 증분 새로 고침을 구성한 경우에만 사용할 수 있습니다.자세한 내용은 Tableau 도움말에서 [추출 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_refresh.htm)을 참조하십시오.
    3. 새로 고침 일정 단추를 클릭합니다.
        
        ![추출 새로 고침 일정을 예약하기 위한 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/schedule_add1.png)
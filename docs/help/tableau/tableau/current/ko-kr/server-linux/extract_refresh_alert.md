---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d1538f46f3c7ab025de8906ae21b8825accb70b024b80fda319e9cb205f8cc2
title: 추출 새로 고침 알림 처리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/extract_refresh_alert.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/extract_refresh_alert.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aed24c6640a6d1e509b58a765fdef2a40489a2cc278fe2fd416bffa8eb509ca5
description: Handle and resolve extract refresh alerts and suspended refreshes on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 추출 새로 고침 알림 처리

Tableau Server에서 예약된 새로 고침을 완료할 수 없으면 새로 고침이 실패했다는 알림이 나타납니다. 예약된 새로 고침이 5번 연속 실패하면 Tableau Server는 새로 고침을 일시 중단합니다. 새로 고침이 일시 중단되면 Tableau Server는 사용자가 실패의 원인을 수정하기 위해 조치를 취할 때까지 새로 고침을 실행하지 않습니다.

**참고:** 새로 고침에 대한 연속적인 실패 횟수는 기본적으로 5로 설정되어 있지만 Tableau Server 관리자가 `backgrounder.failure_threshold_for_run_prevention` 옵션을 사용하여 변경할 수 있습니다. 자세한 내용은 [tsm configuration set 옵션](https://help.tableau.com/current/server-linux/ko-kr/cli_configuration-set_tsm.htm)을 참조하십시오.

![3개의 관련 있음 아이콘이 있는 알림 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/maintenance_alerts.png)

추출 새로 고침이 실패하고 사용자가 다음인 경우에만 알림 메뉴가 표시됩니다.

- 시스템 또는 사이트 관리자
- 새로 고칠 수 없는 통합 문서 또는 데이터 원본의 작성자
- 새로 고칠 수 없는 데이터 원본에 연결된 통합 문서 작성자

알림 메뉴를 열면 새로 고침 실패에 대한 자세한 내용을 볼 수 있습니다.

![오래된 데이터 원본에 대한 유지 관리 알림 세부 정보입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/maintenance_alerts_details.png)

데이터 원본이 내장됨으로 나열되면 데이터 원본 자격 증명 또는 데이터베이스 이름 등이 포함된 데이터 원본 정의가 원래 Tableau Desktop에서 만든 통합 문서 내에 내장되어 있거나 저장되어 있다는 의미입니다.

데이터 원본 이름이나 통합 문서 이름이 데이터 원본(예: 데이터 원본: sales\_data)으로 나열되면 해당 데이터 원본이 Tableau Server 데이터 원본이라는 의미입니다. 데이터 원본 정의는 Tableau Server에 저장됩니다.

Tableau Desktop의 데이터 패널에서 데이터 원본이 Tableau Server에 있는지, 아니면 로컬에 있는지를 확인할 수 있습니다. 데이터 원본이 서버에 있으면 데이터 원본 이름 옆에 데이터베이스 아이콘 대신 Tableau 아이콘이 표시됩니다.  

![Population(인구) 데이터에 대해 하이라이트된 옵션이 있는 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/data_source_ts_icon.png)

## 추출 새로 고침 문제 해결

새로 고침 문제를 해결하려면 알림에 표시된 원인에 따라 알맞은 조치를 취하면 됩니다.

- **액세스 토큰 유효성 검사 또는 사용자 자격 증명과 관련된 오류**
    
    알림에서 연결 세부 정보를 클릭하여 일부 추출 새로 고침 문제를 해결할 수 있습니다. 문제가 있는 데이터 원본 옆에 있는 확인란을 선택하고 동작 > 연결 편집을 클릭한 다음 누락된 정보를 입력합니다. 마쳤으면 저장을 클릭합니다. 연결 정보를 업데이트하면 Tableau Server는 새로 고침 일정을 다시 시작합니다.
    
    Tableau Desktop에서 통합 문서 또는 데이터 원본을 게시할 때 자격 증명 또는 기타 데이터 연결 정보를 원래 내장한 경우 통합 문서 또는 데이터 원본을 다시 게시할 수도 있습니다. 게시 과정에서 새 새로 고침 일정을 설정하도록 선택할 수 있습니다. 새 일정을 선택하지 않은 경우 Tableau Server에서 기존 일정을 다시 시작합니다.
- **데이터베이스에 연결할 수 없음을 나타내는 오류**
    
    데이터베이스가 온라인 상태이고 로그인하여 데이터에 액세스할 수 있는지 확인합니다. 알림의 다시 시도 링크를 사용하여 새로 고침 일정을 다시 시작할 수 있습니다.
- **사용자 필터 또는 가장 사용 시 오류**
    
    [Tableau 기술 자료](https://kb.tableau.com/articles/issue/extract-refresh-unsuccessful-when-using-user-filters?lang=ko-kr)를 참조하십시오.

데이터 연결을 편집하여 문제를 해결할 수 없는 경우 Tableau Desktop에서 해당 문제를 해결하고 통합 문서를 다시 게시해야 합니다.

**팁:** 관리자는 각 사이트에서 콘텐츠 탭과 데이터 연결을 클릭하여 액세스할 수 있는 데이터 연결 페이지에서 언제든지 데이터 연결을 편집할 수 있습니다.
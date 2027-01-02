---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5571cf3949607f319ad91dcc1ac7c9f0b811aca3828f0aa958546aafc07c4156
title: 가상 연결에 대한 추출 새로 고침 예약
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/online/ko-kr/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24e44e79340760a9b8bb5f05b2ef2ac37ebfd06f3f4b085a78a62db4522b4876
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 가상 연결에 대한 추출 새로 고침 예약

가상 연결의 이점 중 하나는 동일한 추출을 여러 번 재사용하여 데이터 급증을 줄이고 추출 새로 고침 작업의 중복을 방지할 수 있다는 것입니다. 가상 연결을 사용하는 모든 콘텐츠의 추출 데이터를 최신 상태로 유지하려면 연결을 게시한 후 연결의 테이블에 대한 추출 새로 고침 일정을 만들면 됩니다.

가상 연결을 사용하는 데이터 원본 및 통합 문서에 대한 추출 새로 고침을 예약할 수도 있습니다. [Tableau Cloud에서 새로 고침 예약](https://help.tableau.com/current/online/ko-kr/schedule_add.htm) 및 [일정에 따른 데이터 새로 고침](https://help.tableau.com/current/server/ko-kr/schedule_add.htm)(Tableau Server)을 참조하십시오.

## 테이블 추출

[테이블 데이터 추출](https://help.tableau.com/current/online/ko-kr/dm_vconn_create_conn.htm#vconn_extract_table_data)을 참조하십시오.

## Tableau Cloud에서 추출 새로 고침 예약

1. 가상 연결 페이지로 이동합니다. (홈 또는 탐색 페이지의 드롭다운 메뉴에서 가상 연결을 클릭한 다음 가상 연결을 선택합니다.)
2. 페이지 상단에는 데이터가 추출임과 같은 제목이 있어야 합니다. 데이터가 라이브임으로 표시되면 브라우저를 새로 고칩니다.
3. 예약된 작업 탭을 선택하고 +새 작업을 클릭합니다.
4. 예약된 작업 만들기 대화 상자가 열립니다. 예약된 작업 만들기 대화 상자는 Tableau Server와 Tableau Cloud에서 다르게 보입니다. Tableau Server를 사용하는 경우 Tableau Server 제품 도움말에서 [가상 연결에 대한 추출 새로 고침 예약](https://help.tableau.com/current/server/ko-kr/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-server)을 참조하십시오.
5. 반복, 간격 및 시간에 대한 드롭다운을 사용하여 새로 고침 빈도를 선택합니다. 날짜 아래의 단추를 사용하여 요일을 선택합니다.
6. 여러 테이블에서 추출을 사용하는 경우 종속 또는 독립을 선택합니다.
    - 종속은 하나 이상의 테이블의 추출 새로 고침 작업이 실패할 경우 추출이 전혀 업데이트되지 않음을 의미합니다.
    - 독립은 테이블 추출 작업의 성공 또는 실패가 다른 테이블의 추출 업데이트 여부에 영향을 미치지 않음을 의미합니다.
7. 새로 고침 유형을 선택합니다. 가상 연결 에디터에서 추출 유형을 구성할 수 있습니다. 자세한 내용은 [가상 연결 만들기 페이지](https://help.tableau.com/current/online/ko-kr/dm_vconn_create_conn.htm#incremental-extract)에서 증분 추출 섹션을 참조하십시오.
    - 전체는 전체 추출 새로 고침 또는 증분 추출 새로 고침으로 구성되었는지 여부에 관계없이 가상 연결의 모든 추출에 대해 전체 추출 새로 고침 작업이 실행된다는 의미입니다.
    - 증분은 가상 연결의 모든 증분 추출에 대해 증분 추출 새로 고침 작업이 실행된다는 의미입니다. 가상 연결의 다른 모든 추출에 대해서는 전체 추출 새로 고침 작업이 실행됩니다.
8. 테이블 추가 또는 편집을 선택하고 새로 고치려는 테이블을 선택합니다.
9. 확인을 선택합니다.
10. 적용을 선택합니다.
![](/tableau/current/ko-kr/online/ko-kr/Img/dm_vconn_online_extract_sched.png)

사설망 데이터에 연결하는 가상 연결은 Tableau Bridge를 사용하여 데이터를 최신 상태로 유지합니다. 자세한 내용은 [Bridge 클라이언트 풀 구성 및 관리](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm)를 참조하십시오.

## 추출 새로 고침에 대한 시간 제한

오래 실행되는 새로 고침 작업으로 인해 시스템 리소스가 모두 사용되어 사이트에서 다른 추출의 새로 고침이 실행되지 않는 일을 방지하기 위해 가상 연결의 추출 새로 고침에는 2시간의 시간 제한이 적용됩니다. 새로 고침 작업의 시간 제한에 대한 자세한 내용과 이 오류의 해결을 위한 제안 사항은 [추출 새로 고침에 대한 시간 제한](https://help.tableau.com/current/online/ko-kr/schedule_add.htm#timeout)을 참조하십시오. 참고: Tableau Cloud 2024년 6월 및 Tableau Server 2024.2부터 가상 연결은 테이블 추출에 대해 증분 새로 고침을 지원합니다. 이 릴리스 이전에는 가상 연결이 전체 새로 고침만 지원했습니다.

## 이 작업을 수행할 수 있는 사용자

가상 연결을 게시하거나 사용 권한을 설정하려면 다음 조건을 충족해야 합니다.

- 가상 연결이 연결하는 데이터베이스에 대한 자격 증명이 있어야 함
- 서버 또는 사이트 관리자이거나 Creator여야 함

## 다음 단계

가상 연결에 대한 추출 새로 고침을 예약한 후에 [가상 연결 사용](https://help.tableau.com/current/online/ko-kr/dm_vconn_use.htm)할 수 있습니다.[가상 연결 사용](https://help.tableau.com/current/online/ko-kr/dm_vconn_use.htm)
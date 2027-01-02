---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1275f7596c59e134f5cde49dbf046254cdadee45219cfc03677a0a2fe63587ec
title: 서버 업그레이드 - 예약된 작업 사용 안 함
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d74109dcd2af064d2954ea20826c72a9843387eb879e95ad277aeb2640a146c
description: Disable scheduled tasks before upgrading Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 업그레이드 - 예약된 작업 사용 안 함

**중요:** 업그레이드를 수행하기 전에 예약된 작업을 사용하지 않도록 설정하는 것이 가장 좋습니다. 여기에는 데이터 콘텐츠에 대한 모든 업데이트가 포함되며 업그레이드 전 백업을 만들기 전에 완료해야 합니다. REST API 기반 추출 새로 고침을 통해 시작되거나 tabcmd를 사용하여 시작된 작업과 같이 Tableau Server 외부에서 트리거되는 작업을 사용하지 않도록 설정하는 작업도 해당될 수 있습니다.

다음 절차에 따라 모든 예약된 추출 새로 고침, 흐름 및 구독을 사용하지 않도록 설정합니다.

1. Tableau Server 관리자로 [Tableau Server 관리 영역에 로그인](https://help.tableau.com/v0.0/server-linux/ko-kr/sign_in_server_admin.htm)합니다.
2. 서버 전체 일정 페이지로 이동합니다.
    
    - 단일(기본값) 사이트만 존재하는 Tableau Server의 경우 왼쪽 패널에서 일정을 클릭합니다.
    - 둘 이상의 사이트가 있는 Tableau Server의 경우 왼쪽 패널 상단에 있는 드롭다운 메뉴에서 모든 사이트 관리를 클릭한 다음 일정을 클릭합니다.
3. 일정 페이지에서 모두 선택을 클릭합니다.
4. 동작 메뉴에서 사용 안 함을 선택한 다음 결과 프롬프트에서 사용 안 함을 클릭합니다.

계속 진행: [단일 서버 업그레이드 -- 설치 실행](https://help.tableau.com/v0.0/server-linux/ko-kr/server-upgrade-baseline-singlenode-setup.htm) 또는 [다중 노드 업그레이드 -- 설치 실행](https://help.tableau.com/v0.0/server-linux/ko-kr/server-upgrade-baseline-multinode-setup.htm)
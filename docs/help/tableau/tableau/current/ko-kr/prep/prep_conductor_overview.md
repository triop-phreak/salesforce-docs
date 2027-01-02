---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf5983434a3bbe7893d9b0f30e23471ca5aa65bb0d91e40311ccc8aa14cbc2e1
title: 흐름 데이터를 최신 상태로 유지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/prep/prep_conductor_overview.md
canonical_url: https://help.tableau.com/current/prep/ko-kr/prep_conductor_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6c0dfc0b295ea1a710c14213c88c3b6b2c9f0fe523e3184548f5f5e1084183d
description: Overview of keeping flow data fresh by running flows on a schedule.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 흐름 데이터를 최신 상태로 유지

**참고**: 이 항목의 내용에서는 일정에 따라 흐름을 실행하는 것을 중점적으로 설명하며, 이 작업에는 Tableau Prep Conductor를 사용하도록 설정된 Data Management이 필요합니다. 버전 2020.4.1부터 Tableau Server 및 Tableau Cloud에서 흐름을 만들고 편집하거나 수동으로 흐름을 실행할 경우 Data Management이 필요하지 않습니다.

흐름을 작성하고 데이터를 정리했습니다. 이제 데이터 집합을 다른 사용자와 공유하고 이 데이터를 최신 상태로 유지하려고 합니다. Tableau Prep Builder 및 웹에서 수동으로 흐름을 실행하고 Tableau Server에 추출을 게시할 수 있지만 이보다 나은 방법이 있습니다.

Tableau Prep Conductor는 Data Management의 일부이며 Tableau Server 버전 2019.1 이상과 Tableau Cloud에서 사용할 수 있습니다. 이 옵션을 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_publishserver_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_conductor_online_intro.htm) 설치에 추가하면 Tableau Prep Conductor를 사용하여 흐름을 일정에 따라 실행하고 흐름 데이터를 최신 상태로 유지할 수 있습니다.

Tableau Prep Conductor를 구성하는 방법에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_publishserver_overview.htm) 및 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_conductor_online_intro.htm) 도움말에서 Tableau Prep Conductor 콘텐츠를 참조하십시오.

또한 버전 2021.3부터는 새로운 연결된 작업 옵션을 사용하여 일정에 따라 순서대로 최대 20개의 흐름을 실행할 수 있습니다. 연결된 작업을 사용하여 흐름을 실행하는 방법에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks) 도움말에서 **연결된 작업 예약**을 참조하십시오.

![웹의 Tableau Prep Conductor 개요 페이지입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_conductor_overview.png)

**참고**: Tableau Catalog가 설치되어 있는 경우 새 계보 탭에서 흐름 입력 데이터에 대한 데이터 품질 경고를 보고 흐름에서 필드의 업스트림 및 다운스트림 영향을 볼 수 있습니다. Tableau Catalog에 대한 자세한 내용은 Tableau Server 도움말에서 [Tableau Catalog 정보](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm)를 참조하십시오.

Tableau Prep Conductor를 사용하면 다음을 수행할 수 있습니다.

- Tableau Prep Conductor를 사용하도록 서버 또는 사이트 구성
    
    - 개별 사이트에 대해 Tableau Prep Conductor를 사용하거나 사용하지 않도록 설정
    - 필요 시 또는 예약을 사용하여 실행되는 흐름에 대한 흐름 실패 이메일 알림 설정
    - 흐름 시간 초과 설정 구성
- Tableau Prep Builder의 흐름을 Tableau Server 또는 Tableau Cloud에 게시. 버전 2020.4.1부터 웹에 흐름을 게시하기 위해 Data Management이 필요하지 않습니다.
    
    **참고**: Tableau Cloud 버전 2026.2.4부터 Creator가 사이트에 직접 흐름을 업로드할 수도 있습니다. 자세한 내용은 [흐름 관리](https://help.tableau.com/current/online/ko-kr/prep_conductor_manage_flow.htm)를 참조하십시오.
    
    - 데이터 파일을 업로드하거나 파일(Tableau Prep Builder만 해당) 또는 데이터베이스에 직접 연결. 데이터베이스에 연결하는 경우 데이터베이스 자격 증명을 포함하거나 사용자에게 메시지를 표시할 수 있습니다.
        
        **참고**: 직접 연결을 통해 데이터 파일에 연결하거나 흐름 출력을 파일 공유에 게시하는 경우 Tableau Server에서 액세스할 수 있는 위치에 파일이 있어야 합니다. 웹에서 만든 흐름에는 이 옵션을 사용할 수 없습니다. 자세한 내용은 Tableau Server 도움말에서 [4단계: 입력 및 출력 위치를 허용 목록에 추가](https://help.tableau.com/current/server/ko-kr/prep_conductor_configure_network_shares.htm)를 참조하십시오.
    - 흐름을 게시할 때 프로젝트 계층에서 선택
    - 다른 사용자가 흐름을 찾는 데 도움이 되는 태그 및 설명 입력
- 흐름 관리
    
    - 사용 권한 설정
    - 다른 프로젝트로 흐름 이동
    - 흐름 소유자 변경
    - 태그 추가 또는 편집
    - 버전 기록을 보고 목록에서 선택하여 이전 버전으로 흐름 복원
    - 흐름을 즐겨찾기로 표시하고 즐겨찾기 목록에 추가
    - 입력 연결 편집 자격 증명 업데이트
    - 흐름에서 만든 데이터 원본을 보고 데이터 원본을 이 흐름에 다시 연결
- 일정을 만들어 흐름을 실행하거나 필요 시 일정 실행
    
    - 흐름을 실행할 예약된 작업을 추가하고 업데이트할 흐름 출력 선택
    - 예약된 연결된 작업을 추가하여 여러 흐름을 순서대로 실행
- 예약 없이 필요에 따라 흐름 실행
- 흐름 모니터링
    
    - 이메일 알림 설정
    - 오류 보기
    - 일시 중단된 흐름 모니터링 및 다시 시작
    - 실행 기록 보기
    - 관리 뷰 사용

## 이 섹션의 다른 문서
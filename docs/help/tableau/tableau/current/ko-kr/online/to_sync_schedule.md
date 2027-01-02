---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59cc2a2928f0c7aeed440945019ffe05c0e8bc320fca582a13173373e21c8e04
title: 사설망 새로 고침 일정 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dfcff2f92d9592e8e5a9074c6146ded897b2e6f891bbde2550a08c0c2f85d4a
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사설망 새로 고침 일정 설정

이 항목에서는 Tableau 데이터 원본 소유자가 사설망 데이터에 연결하는 데이터 원본에 대한 새로 고침 일정을 설정하고 업데이트할 수 있는 방법을 설명합니다. 사설망 데이터에 연결하는 데이터 원본에 대한 새로 고침 일정에는 Tableau Bridge가 필요합니다. 이 항목에 설명된 작업에서는 Bridge가 설치되어 있고 사이트 관리자가 관리하고 있다고 가정합니다. 예외는 따로 언급되어 있습니다.

가상 연결에 대한 새로 고침 일정 설정은 이 항목에서 다루지 않습니다. 가상 연결에 대한 자세한 내용은 [가상 연결에 대한 추출 새로 고침 예약](https://help.tableau.com/current/online/ko-kr/dm_vconn_extract.htm)을 참조하십시오.

**참고:**

- Bridge는 통합 문서에 내장된 데이터 원본의 데이터를 최신 상태로 유지할 수 있도록 지원합니다. [내장된 데이터 원본 사용](https://help.tableau.com/current/online/ko-kr/to_bridge_eds.htm)을 참조하십시오.
- 사설 클라우드 기반 데이터 원본에 대한 새로 고침 일정을 설정하고 구성하려면 [사설 클라우드 데이터에 연결](https://help.tableau.com/current/online/ko-kr/to_bridge_vpc.htm)을 참조하십시오.

## Bridge 새로 고침 일정 및 Bridge 레거시 일정 비교

추출 연결을 사용하도록 설정된 데이터 원본의 경우 Bridge는 새로 고침 일정을 사용하여 데이터를 최신으로 유지합니다.

Bridge에서 사용하도록 구성할 수 있는 두 가지 유형의 새로 고침 일정이 있습니다. 

- Bridge 새로 고침 일정
- Bridge 레거시 일정: 고객이 레거시 일정에서 마이그레이션할 수 있는 시간을 더 확보할 수 있도록 Bridge 레거시 일정의 사용 중단이 2025.2 릴리스로 연기되었습니다. 그때까지 레거시 일정은 Tableau에서 계속 지원될 예정입니다. Bridge 새로 고침 일정으로 마이그레이션하는 방법에 대한 자세한 내용은 아래 섹션, [Bridge 레거시 일정을 Bridge 새로 고침 일정으로 마이그레이션](#migrate)을 참조하십시오.  
    **참고:** Bridge 레거시 일정은 가상 연결에 대한 새로 고침을 지원하지 않습니다.

사용하는 일정은 원래 일정을 만든 버전과 데이터 원본이 연결하는 기초 데이터의 유형을 포함한 여러 요소에 따라 달라질 수 있습니다. 요약하면, Bridge 새로 고침 일정은 클라이언트 관리 작업을 사이트 관리자에게 남겨두고 사용자는 Tableau Cloud에서 직접 모든 데이터 원본 관리 작업을 수행할 수 있도록 설계되었습니다.

#### 버전

Bridge 2021.4.3부터는 파일 기반의 게시된 데이터 원본에 대한 추출 새로 고침에 Bridge 새로 고침 일정을 사용할 수 있습니다. 파일 기반 데이터 원본에 대한 Bridge 새로 고침 일정을 사용하려면 사이트 관리자가 하나 이상의 Bridge 2021.4.3 이상 클라이언트를 설치하고 클라이언트 풀에 추가해야 합니다.

Bridge 2024.2.1부터는 파일 기반의 내장된 데이터 원본에 대한 추출 새로 고침에 Bridge 새로 고침 일정을 사용할 수 있습니다. 파일 기반의 내장된 데이터 원본에 대한 Bridge 새로 고침 일정을 사용하려면 사이트 관리자가 하나 이상의 Bridge 2024.2.1 이상 클라이언트를 설치하고 명명된 풀에 추가해야 합니다.

기본적으로 Bridge 2021.4.3 이전에 만들어진 파일 기반 데이터 원본의 일정에는 Bridge 레거시 일정이 사용됩니다. Bridge 레거시 일정을 Bridge 새로 고침 일정으로 변환할 수 있습니다.

### 일정 비교

다음 표에는 Bridge 새로 고침과 Bridge 레거시 일정 간의 주요 차이점이 설명되어 있습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Bridge 새로 고침 일정</th><th style="font-weight: bold;">Bridge 레거시 일정</th></tr><tr><td><strong>지원되는 데이터 유형</strong></td><td><p>관계형 데이터</p><p>파일 데이터</p><p>온프레미스 데이터</p><p>사설 클라우드 데이터</p></td><td><p>관계형 데이터</p><p>파일 데이터</p><p>온프레미스 데이터</p></td></tr><tr><td><strong>지원되는 쿼리 유형</strong></td><td><p>게시된 데이터 원본</p><p>라이브 및 추출</p><p>내장된 데이터 원본</p><p>가상 연결</p><p>증분 새로 고침</p></td><td><p>게시된 데이터 원본</p><p>라이브 및 추출</p></td></tr><tr><td><strong>일정 관리</strong></td><td><p>데이터 원본 페이지</p><p>통합 문서(라이브 연결만 해당)</p><p>분산 일정 관리</p><p>Tableau Cloud 일정과 통합되어 더 많은 제어 및 공유 가시성 제공</p></td><td><p>데이터 원본 페이지</p><p>Bridge 클라이언트에 로그인한 사용자만 액세스 가능</p></td></tr><tr><td><strong>추가적인 기능 지원</strong></td><td><p>작업 부하를 로드 밸런싱하기 위한 풀링 지원</p><p>모니터링 가능: <a href="https://help.tableau.com/current/online/ko-kr/server_backgrounder_job_management.htm" target="_blank">업무</a>, <a href="https://help.tableau.com/current/online/ko-kr/adminview_insights.htm" target="_blank">관리자 인사이트</a> 및 <a href="https://help.tableau.com/current/online/ko-kr/adminview_backgrnd.htm">관리자 뷰</a>.</p><p>REST API: <a href="https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">지금 추출 새로 고침 실행</a></p><p>REST API:<a href="https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref.htm#update_data_source_now" target="_blank">지금 데이터 원본 업데이트</a></p></td><td>지원 안 함</td></tr></tbody></table>

## 일정 관리

두 일정 예약 작업은 정확하게 동일하지만 사설망 데이터에 연결하는 데이터 원본에 대한 Bridge 새로 고침 일정을 설정하는 경우 두 가지 기본 진입점이 있습니다. 첫 번째 진입점은 Tableau Desktop의 데이터 원본 게시 프로세스 중간에 있습니다. 두 번째 진입점은 데이터 원본 게시 프로세스 이후의 임의 시점입니다.

### 일정 설정

대부분의 경우 Tableau Desktop에서 데이터 원본을 게시할 때 일정을 설정합니다.

**참고**: 게시된 데이터 원본의 예약된 추출은 여러 풀을 지원하지 않습니다. 둘 이상의 네트워크 위치에 있는 데이터 원본에 대한 단일 데이터 원본의 연결이 있는 경우 여러 풀이 필요할 수 있습니다.

1. Tableau Desktop에서 데이터 원본을 만듭니다.
2. 서버 > 데이터 원본 게시를 선택하여 게시 프로세스를 시작합니다. 아직 Tableau Cloud에 로그인하지 않은 경우 메시지가 표시됩니다.
3. Tableau Cloud에 데이터 원본 게시 대화 상자에서 데이터 원본에 대한 다양한 옵션을 구성한 다음 게시 단추를 클릭합니다. 그러면 브라우저 창에 Tableau Cloud가 열립니다.
    
    **참고**: 데이터 원본이 연결된 데이터 또는 데이터 원본을 구성한 방법에 따라 대화 상자는 기본적으로 추출을 게시하거나 또는 추출을 게시하는 옵션을 제공합니다. 옵션이 제공된 경우 추출을 게시하는 옵션을 선택합니다.
4. 게시 완료 대화 상자에서 추출 새로 고침 예약 단추를 클릭합니다.
    
    ![데이터가 성공적으로 게시되었음을 확인하고 추출 새로 고침을 예약하라는 메시지가 표시된 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_online_publish_done_schedule.png)
5. 추출 새로 고침 만들기 대화 상자에서 새로 고침에 대한 일정을 구성합니다. 일정을 구성하는 방법에 대한 자세한 내용은 [Tableau Cloud에서 새로 고침 예약](https://help.tableau.com/current/online/ko-kr/schedule_add.htm)을 참조하십시오.
    
    ![새로 고침 유형, 빈도 및 표준 시간대를 선택할 수 있는 옵션이 있는 추출 만들기 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_schedule_integ.png)
6. 만들기 단추를 클릭합니다.

### 일정 추가 또는 기존 일정 업데이트

어떤 이유로든 데이터 원본 게시 프로세스 중에 새로 고침을 예약할 수 없는 경우 나중에 언제라도 일정을 새로 추가하거나 업데이트할 수 있습니다.

1. Tableau Cloud에 로그인하고 데이터 원본으로 이동합니다.
2. 데이터 원본 페이지에서 추출 새로 고침 탭을 클릭합니다.
3. 다음 작업 중 하나를 수행합니다.
    
    1. 새 일정을 설정하려면 새 추출 새로 고침 단추를 클릭하고 새로 고침에 대한 일정을 구성합니다.
    2. 기존 일정을 업데이트하려면 일정 옆에 있는 확인란을 선택하고 동작 메뉴를 클릭한 다음 빈도 변경을 선택하여 새로 고침에 대한 일정을 다시 구성합니다.
4. 만들기 단추를 클릭합니다.

### 새로 고침 연결 유형 변경

게시된 데이터 원본에 퍼블릭 클라우드와 온프레미스 연결이 1개 이상 있는 경우 Tableau Cloud는 기본적으로 Bridge를 사용합니다.

연결 유형 편집 방법에 대한 자세한 내용은 [Tableau Cloud를 사용하도록 새로 고침의 연결 유형 변경](https://help.tableau.com/current/online/ko-kr/to_sync_signout_unlink.htm#use_cloud)을 참조하십시오.

## 대체 옵션: Bridge 레거시 일정 관리

필요한 경우 Bridge 레거시 일정을 사용하여 데이터를 최신으로 유지할 수 있습니다.

**참고:**

- **중요:** 버전 2025.2에서 Bridge 레거시 일정이 더 이상 지원되지 않을 예정입니다. 원활한 전환을 위해 Bridge 새로 고침 일정을 사용하는 것이 좋습니다. 자세한 내용은 [Bridge 레거시 일정을 Bridge 새로 고침 일정으로 마이그레이션](#migrate)을 참조하십시오.
- Bridge 새로 고침 일정은 유연성이 뛰어나고, 더 많은 데이터 원본 유형을 지원하며, Tableau Bridge를 훨씬 더 간편하게 관리할 수 있습니다.
- Bridge 레거시 일정은 Bridge 클라이언트를 통한 연결에 데이터베이스 자격 증명을 내장한 경우에만 성공적으로 완료될 수 있습니다. 자세한 내용은 [데이터베이스 자격 증명 내장 또는 업데이트](https://help.tableau.com/current/online/ko-kr/to_sync_client_settings.htm#embed-credentials)를 참조하십시오.
- Bridge 레거시 일정을 사용하는 경우 클라이언트에 표시되는 시간과 Tableau Cloud에 표시되는 시간은 클라이언트가 실행되고 있는 컴퓨터의 표준 시간대와 일치합니다.

### Bridge 레거시 일정을 Bridge 새로 고침 일정으로 마이그레이션

Bridge 2021.4.3 이전에 만들어진 파일 기반 데이터 원본의 새로 고침 일정에는 기본적으로 Bridge 레거시 일정이 사용됩니다. Bridge 새로 고침 일정을 사용하도록 Bridge 레거시 일정을 마이그레이션하여 데이터를 최신 상태로 유지할 수 있습니다. Bridge 새로 고침 일정은 사이트 관리자가 관리하는 Bridge 클라이언트에서 실행되며 사용 가능한 클라이언트의 풀을 활용하여 새로 고침을 수행할 수 있습니다.

1. 명명된 풀에 한 개 이상의 클라이언트가 할당되었는지 확인합니다. 풀은 데이터 새로 고침 작업을 사용 가능한 클라이언트 간에 분산(또는 로드 균형 조정)하는 데 사용됩니다. 또한 풀을 사용하면 특정 데이터를 최신 상태로 유지하고 중앙에서 보안을 유지 관리하는 클라이언트를 전용으로 지정할 수 있습니다.
2. 해당 풀에서 Tableau Cloud를 대신하여 Bridge에 액세스할 수 있게 하려는 사설망 위치의 도메인을 제공합니다. 자세한 내용은 [풀링 구성](https://help.tableau.com/current/online/ko-kr/to_enable_bridge_live_connections.htm#configure-pooling)을 참조하십시오.
3. 클라이언트가 응용 프로그램 모드가 아닌 서비스 모드에서 실행되도록 구성되었는지 확인합니다. (자세한 정보: [Linux](https://help.tableau.com/current/online/ko-kr/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/ko-kr/to_bridge_client.htm#application--versus-service-mode)).
4. 레거시 일정에서 게시된 데이터 원본으로 이동하고 추출 새로 고침 탭을 클릭하여 Bridge(레거시) 일정을 표시합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_legacy_convert.png)
5. 레거시 일정을 모두 삭제하려면 동작 메뉴를 사용합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_extract_legacy.png)
6. 연결 탭에서 연결 편집을 클릭한 다음 연결에 대한 사용자 이름 및 비밀번호를 입력합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_edit_conn_legacy.png)
7. 모든 게시된 데이터 원본의 경우 연결에 내장된 비밀번호 및 사설망을 선택해야 합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_embed_legacy.png)
8. 추출 새로 고침 탭에서 새 추출 새로 고침을 클릭하여 명명된 풀에 대한 새로 고침을 예약합니다.
    
    ![](/tableau/current/ko-kr/online/ko-kr/Img/bridge_new_legacy.png)
9. 예약된 대체 새로 고침을 추가하려면 만들기를 클릭합니다. 새 일정은 Bridge 레거시 일정이 아닌 일정으로 나열됩니다.
10. 사이트에서 실행 중인 모든 Bridge 레거시 일정에 대해 이 프로세스를 계속 진행합니다. 클라이언트 컴퓨터에서 Bridge 클라이언트에 로그인하면 현재 모든 Bridge 레거시 일정 목록을 찾을 수 있습니다. 모든 활성 Bridge 레거시 일정이 클라이언트에 표시됩니다.

### Bridge 레거시 일정 설정

**중요:** 버전 2025.2에서 Bridge 레거시 일정이 더 이상 지원되지 않을 예정입니다. 원활한 전환을 위해 Bridge 새로 고침 일정을 사용하는 것이 좋습니다. 자세한 내용은 [Bridge 레거시 일정을 Bridge 새로 고침 일정으로 마이그레이션](#migrate)을 참조하십시오.

Bridge 새로 고침 일정 워크플로우와 마찬가지로, 대부분의 경우 Tableau Desktop에서 데이터 원본을 게시할 때 Bridge 레거시 일정을 설정합니다.

1. Tableau Desktop에서 데이터 원본을 만듭니다.
2. 서버 > 데이터 원본 게시를 선택하여 게시 프로세스를 시작합니다. 아직 Tableau Cloud에 로그인하지 않은 경우 메시지가 표시됩니다.
3. Tableau Cloud에 데이터 원본 게시 대화 상자에서 데이터 원본에 대한 다양한 옵션을 구성한 다음 게시 단추를 클릭합니다. 그러면 브라우저 창에 Tableau Cloud가 열립니다.
4. 게시 완료 대화 상자에서 추출 새로 고침 예약 단추를 클릭합니다. Bridge 레거시 일정을 구성하는 추출 새로 고침 만들기 대화 상자가 표시됩니다.
5. 추출 새로 고침 만들기 대화 상자에서 각 단계에 따라 일정을 구성합니다.
    
    ![Bridge로 일정을 예약할 수 있는 옵션이 있는 Tableau Bridge 드롭다운 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_schedule_leg_moved.png)
    
    **참고:** 
    
    - **선택한 요일의 특정 기간에 새로 고치려면:** 매시간을 선택하고 시작 및 끝 드롭다운 목록을 사용하여 날짜의 시간 범위를 지정한 다음 요일을 선택합니다.
        
        서버의 성능을 최적화하기 위해서 새로 고침 작업은 지정한 시간에서 최대 5분까지 분산될 수 있습니다. 예를 들어 매시간 일정을 설정한 경우 오전 1:00에 실행되도록 설정된 일정은 오전 1:00에서 1:05 사이에 실행될 수 있습니다.
    - **전체 또는 증분 새로 고침:** 사용 가능한 경우 전체 새로 고침인지, 아니면 증분 새로 고침인지를 지정합니다. 기본적으로 Tableau Cloud는 전체 새로 고침을 실행합니다. 증분 새로 고침은 게시하기 전에 Tableau Desktop에서 증분 새로 고침에 대한 데이터 원본을 구성한 경우에만 사용할 수 있습니다. 자세한 내용은 Tableau 도움말에서 [추출 새로 고침](https://help.tableau.com/current/pro/desktop/ko-kr/extracting_refresh.htm)을 참조하십시오.
6. 만들기 단추를 클릭합니다.

### 새 Bridge 레거시 일정 추가 또는 기존 일정 업데이트

**중요:** 버전 2025.2에서 Bridge 레거시 일정이 더 이상 지원되지 않을 예정입니다. 원활한 전환을 위해 Bridge 새로 고침 일정을 사용하는 것이 좋습니다. 자세한 내용은 [Bridge 레거시 일정을 Bridge 새로 고침 일정으로 마이그레이션](#migrate)을 참조하십시오.

데이터 원본 게시 프로세스 중에 새로 고침을 예약할 수 없는 경우 나중에 언제라도 Bridge 레거시 일정을 새로 추가하거나 업데이트할 수 있습니다. 새 일정(마이그레이션되지 않은 사이트)

1. Tableau Cloud에 로그인하고 데이터 원본으로 이동합니다.
2. 데이터 원본 페이지에서 추출 새로 고침 탭을 클릭합니다.
3. 다음 작업 중 하나를 수행합니다.
    
    1. 새 Bridge 레거시 일정을 설정하려면 데이터 원본의 동작 메뉴에서 Bridge 레거시의 일정을 선택하고 일정을 구성한 다음 새로 고침 일정 단추를 클릭합니다.
        
        ![Neil이 소유한 제품에 대한 옵션이 나열된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_schedule_leg_menu.png)
    2. 기존 Bridge 레거시 일정을 업데이트하려면 기존 일정 옆에 있는 확인란을 선택하고 데이터 원본의 동작 메뉴를 클릭한 다음 일정 변경을 선택합니다. 이 워크플로우에서 새로 고침을 수행하는 클라이언트를 변경할 수 없습니다. 새로 고침을 수행하는 클라이언트를 변경해야 하는 경우 [Bridge 레거시 일정을 수행하는 클라이언트 변경](#change-computer)을 참조하십시오. 작업을 마쳤으면 일정 변경 단추를 클릭합니다.

### 기타 Bridge 레거시 일정 관리 작업

#### 클라이언트에서 새 일정 추가 또는 기존 일정 업데이트

사이트 관리자가 아니라 사용자가 '명명된' 클라이언트를 관리하는 경우 Bridge 클라이언트에서 직접 Bridge 레거시 일정을 새로 추가하거나 기존 일정을 업데이트할 수 있습니다.

1. Windows 시스템 트레이를 열고 Bridge 아이콘을 클릭하여 클라이언트를 엽니다.
2. 데이터 원본을 마우스오버하고 일정 아이콘을 클릭합니다. 그러면 브라우저 창에 Tableau Cloud의 데이터 원본 페이지가 열립니다.
3. 위 [새 Bridge 레거시 일정 추가 또는 기존 일정 업데이트](#Add) 섹션의 2~3단계를 반복하여 일정을 설정합니다.

#### 새 컴퓨터(클라이언트)를 추가하여 예약 새로 고침 수행

일정 예약 프로세스 중에 일정 예약 대화 상자에서 컴퓨터를 지정해야 합니다. 지정하는 컴퓨터는 새로 고침을 수행하는 Bridge 클라이언트입니다.

Bridge 레거시 일정은 로그인한 클라이언트를 표시합니다.

![Tableau Bridge 새로 고침 데이터 원본 드롭다운을 사용하여 네트워크에서 Bridge 클라이언트가 설치된 컴퓨터를 선택합니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_schedule_leg_client.png)

드롭다운 목록에서 선택하려는 클라이언트를 사용할 수 없는 경우 다음과 같은 이유 때문일 수 있습니다. 

- 클라이언트에 로그인하지 않았습니다.
- 클라이언트가 사이트에 적절하게 등록되거나 연결되지 않았습니다. 이동하여 클라이언트를 열고 녹색 또는 "연결됨" 상태인지 확인합니다.
- 사이트 관리자가 조직의 모든 클라이언트를 관리합니다. Bridge 레거시 일정을 사용할 경우 데이터 원본 소유자와 클라이언트에 로그인한 사용자가 동일해야 합니다. 사이트 관리자가 클라이언트에 로그인한 경우 새로 고침을 예약하려면 데이터 원본의 소유권을 자신에게 다시 할당해야 합니다.

#### 진행 중인 새로 고침 취소

경우에 따라 진행 중인 새로 고침을 취소해야 할 수 있습니다. Bridge 레거시 일정을 사용하는 데이터 원본에 대한 새로 고침만 취소할 수 있습니다.

1. Windows 시스템 트레이를 열고 Bridge 아이콘을 클릭하여 클라이언트를 엽니다.
2. 새로 고침 취소 단추를 클릭합니다. 이 동작은 진행 중인 새로 고침을 취소합니다.
    
    ![사이트, 주문 및 모드에 대한 옵션이 있는 Tableau Bridge 창입니다.](/tableau/current/ko-kr/online/ko-kr/Img/bridge_cancelrefresh.png)

**참고:** 클라이언트는 한 번에 한 Bridge 레거시 새로 고침만 수행할 수 있습니다. 둘 이상의 Bridge 레거시 새로 고침을 동시에 실행해야 한다면 다른 컴퓨터에서 추가 클라이언트를 설정하여 추출 새로 고침을 수행할 수 있도록 사이트 관리자에게 요청하십시오.

#### Bridge 레거시 일정을 수행하는 클라이언트 변경

Bridge 레거시 일정으로 작업할 때 새로 고침을 수행하는 위치 또는 컴퓨터를 변경하려면 새 새로 고침 일정을 설정해야 합니다. 새로 고침을 예약할 때 로그인한 클라이언트만 사용할 수 있습니다.

새 Bridge 레거시 일정을 설정하려면 [Bridge 레거시 일정 설정](#Set)을 참조하십시오. 새 새로 고침 일정의 설정을 마친 경우 새 일정과 동일한 이전 일정을 삭제해야 합니다.

**중요:** 데이터 원본에 기초 데이터에 액세스하기 위한 데이터베이스 자격 증명이 필요한 경우 클라이언트로 돌아가 연결 정보를 편집하여 데이터베이스 자격 증명을 다시 내장해야 합니다. 클라이언트의 연결 테스트 옵션을 사용하여 데이터 원본이 기초 데이터에 액세스할 수 있는지 여부를 확인할 수 있습니다.

#### 사이트에서 클라이언트 제거

Bridge 레거시 일정을 수행하는 클라이언트를 변경한 후 더 이상 다른 데이터 새로 고침 작업에 사용되지 않는 클라이언트를 사이트에서 영구적으로 제거하는 것이 좋습니다.

1. Tableau Cloud에 로그인합니다.
2. 브라우저 오른쪽 위에서 프로필 이미지나 이니셜을 클릭한 다음 내 계정 설정을 선택합니다.
3. 연결된 클라이언트에서 사이트에서 제거할 클라이언트 옆에 있는 삭제를 클릭합니다.

## 이전 또는 다음 새로 고침 확인

이전 새로 고침이 실행된 시간을 확인하거나 다음 새로 고침이 실행될 시간을 찾을 수 있습니다.

1. Tableau Cloud에 로그인하고 데이터 원본으로 이동합니다.
2. 데이터 원본 페이지에서 추출 새로 고침 탭을 클릭합니다.
3. 일정 옆에서 마지막 업데이트 및 다음 업데이트 열을 확인합니다.

## 새로 고침 일정 삭제

1. Tableau Cloud에 로그인하고 새로 고침 일정을 삭제하려는 데이터 원본으로 이동합니다.
2. 데이터 원본 페이지에서 추출 새로 고침 탭을 클릭합니다.
3. 삭제하려는 일정 옆에 있는 확인란을 선택하고 동작 > 삭제를 선택합니다.
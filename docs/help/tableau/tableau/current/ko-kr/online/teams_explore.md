---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f964cdd7ef9d175092c186fe003275c37b507d961121fc0e98d8110fb2cce0b
title: Microsoft 365에서 Tableau 콘텐츠 액세스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/teams_explore.md
canonical_url: https://help.tableau.com/current/online/ko-kr/teams_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2b56cae16ccdcb2779a8d1cefc23712b65cf150f21a206fcbd808ef21c9e132
description: Access and share Tableau content in Microsoft Teams, Word, and PowerPoint.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Microsoft 365에서 Tableau 콘텐츠 액세스

Microsoft 365용 Tableau 앱은 Teams, Word 및 PowerPoint에서 사용할 수 있습니다.Teams 앱으로 뷰(비주얼리제이션) 및 메트릭과 상호 작용하고 메시지, 채널 및 회의에서 이를 공유할 수 있습니다.Word 및 PowerPoint 추가 기능을 사용하면 문서 및 슬라이드에 뷰와 메트릭의 이미지 스냅샷을 추가하고 해당 스냅샷을 새로 고쳐 최신 상태로 유지할 수 있습니다.Excel 추가 기능을 사용하면 Tableau 뷰 및 게시된 데이터 원본에서 데이터를 워크시트로 내보내고, 필요에 따라 새로 고치고, Excel 데이터를 Tableau Cloud에 다시 게시할 수 있습니다.

Microsoft 365에서 Tableau 앱을 사용하려면 관리자가 앱을 배포하고 Tableau 사이트에 연결해야 합니다.관리자 권한으로 Tableau 앱을 설치하는 방법에 대한 자세한 내용은 [Microsoft 365용 Tableau 앱 설정](https://help.tableau.com/current/online/ko-kr/teams_set_up.htm)을 참조하십시오.

참고: Tableau 또는 Microsoft 365에서 언어를 영어(미국) 이외의 Tableau 지원 언어로 설정한 경우 해당 언어가 아닌 영어 텍스트가 표시될 수 있습니다.

## Teams 앱 사용

관리자가 앱을 사전 설치하지 않았지만 조직에 배포한 경우 사용자가 직접 앱을 설치할 수 있습니다.설치하는 방법에 대한 자세한 내용은 Microsoft Teams 설명서에서 [Microsoft Teams에 앱 추가](https://support.microsoft.com/en-us/office/add-an-app-to-microsoft-teams-b2217706-f7ed-4e64-8e96-c413afd02f77)를 참조하십시오.

Teams 앱에는 Tableau, Pulse 및 구성의 세 가지 탭이 있습니다.Tableau 탭에 즐겨찾기로 추가한 뷰가 표시됩니다.Pulse 탭에는 팔로우하는 메트릭과 해당 메트릭에 대한 인사이트 요약이 표시됩니다.참고로, Pulse 탭은 Tableau Cloud 사이트에만 나타납니다.구성 탭에서는 콘텐츠 검색 시 Microsoft Teams가 확인할 사이트를 설정할 수 있으며, Tableau 관리자인 경우 사이트 구성을 추가하거나 제거할 수 있습니다.

즐겨 찾는 뷰나 팔로우한 메트릭이 없으면 앱에 콘텐츠가 표시되지 않습니다.Tableau 사이트에 직접 로그인하여 뷰를 즐겨찾기로 추가하고 메트릭을 팔로우할 수 있습니다.자세한 내용은 [즐겨찾기 표시](https://help.tableau.com/current/pro/desktop/ko-kr/favorites.htm) 및 [메트릭 팔로우](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#follow-metrics)를 참조하십시오.다른 유형의 콘텐츠를 즐겨찾기로 추가할 수 있지만 뷰 외에 즐겨 찾는 콘텐츠는 Tableau 앱에 표시되지 않습니다.통합 문서의 모든 뷰를 표시하려면 각 개별 뷰를 즐겨찾기에 추가해야 합니다.

### Teams의 콘텐츠 탐색

Tableau 또는 Pulse 탭에서 뷰 또는 메트릭에 대한 카드를 클릭하여 전체 대화형 버전을 엽니다.대화형 뷰 또는 메트릭을 사용하면 데이터에 대한 세부 정보를 보고 다양한 차원 또는 시간 범위에 따라 데이터를 필터링할 수 있습니다.

#### 콘텐츠 검색

뷰 또는 메트릭의 이름을 알고 있으면 Tableau 앱에서 검색할 수 있습니다.또한 검색 표시줄에 뷰의 URL을 입력하여 특정 콘텐츠 또는 사용자 지정 뷰에 액세스할 수도 있습니다.

1. Tableau 또는 Pulse 탭에서 검색 아이콘을 선택합니다.
    
    ![Tableau 앱 검색 입력 지점](/tableau/current/ko-kr/online/ko-kr/Img/teams_app_search.png)
2. 뷰 또는 메트릭의 이름을 입력합니다.
3. 뷰 또는 메트릭 이름 옆에 있는 열기 단추를 선택하여 대화형 버전으로 이동합니다.

#### 메트릭 팔로우

각 메트릭은 고유한 필터 집합을 나타냅니다.기존 메트릭을 필터링할 때, 해당 필터로 필터링된 메트릭이 아직 존재하지 않는 경우 새 메트릭을 만듭니다.새 메트릭을 팔로우하면 Pulse 탭과 인사이트 요약에서 해당 메트릭을 볼 수 있습니다.

1. 메트릭에서 팔로우(이 메트릭 구독) 아이콘을 선택합니다.
    
    ![메트릭의 팔로우 아이콘](/tableau/current/ko-kr/online/ko-kr/Img/teams_app_follow.png)
    
    단추를 다시 선택하면 메트릭 팔로우를 취소할 수 있습니다.

#### 콘텐츠 공유

1. 뷰 또는 메트릭에서 공유 아이콘을 선택합니다.
    
    ![공유 아이콘](/tableau/current/ko-kr/online/ko-kr/Img/teams_app_share.png)
2. 공유할 사람, 그룹 채팅 또는 채널을 선택합니다.
3. 공유를 선택합니다.

#### 사이트 전환

1. Tableau 또는 Pulse 탭의 이동 경로 메뉴에서 사이트 이름을 선택합니다.둘 이상의 사이트가 Tableau 앱에 연결되어 있는 경우 사이트 목록이 표시됩니다.
    
    ![사이트 전환 옵션](/tableau/current/ko-kr/online/ko-kr/Img/teams_app_switch_site.png)
2. 전환하려는 사이트를 선택합니다.

### 채널 및 회의에 Tableau 콘텐츠 추가

#### 채널 탭에 콘텐츠 고정

1. Tableau 콘텐츠를 고정하려는 채널에서 + 아이콘을 선택하여 탭을 추가합니다.
    
    ![채널 탭 옵션 추가](/tableau/current/ko-kr/online/ko-kr/Img/teams_app_channel_tab.png)
2. 앱 목록에서 Tableau 앱을 선택합니다.
3. 고정할 콘텐츠를 선택합니다.사용자 지정 뷰를 고정하려면 검색 단추를 선택하고 뷰 URL을 입력합니다.하나의 뷰와 탭당 최대 5개의 메트릭을 고정할 수 있습니다.더 많은 Tableau 콘텐츠를 고정하려면 탭을 하나 더 추가합니다.
    
    ![고정할 Tableau 뷰 및 메트릭](/tableau/current/ko-kr/online/ko-kr/Img/teams_app_pin_content.png)
4. 저장을 선택합니다.
5. 필요한 경우 탭의 이름을 바꾸려면 탭의 드롭다운 메뉴를 선택한 다음 이름 바꾸기를 선택합니다.
    
    ![Tableau 탭의 이름 바꾸기 옵션](/tableau/current/ko-kr/online/ko-kr/Img/teams_app_rename_tab.png)

#### 회의에 Tableau 콘텐츠 추가

먼저 회의를 만든 다음 Tableau 콘텐츠를 추가해야 합니다.회의를 만드는 동안 타사 앱을 추가할 수 없습니다.

1. 일정 앱에서 Tableau 콘텐츠를 추가하려는 회의를 찾은 다음 편집을 선택합니다.
2. 기타 옵션을 선택합니다.
3. 툴바에서 앱을 선택합니다.
4. 앱 목록에서 Tableau 앱을 선택합니다.
5. 고정할 콘텐츠를 선택합니다.
6. 저장을 선택합니다.
7. 회의에 대한 변경 내용을 저장합니다.
8. 회의를 시작한 후 Tableau 탭을 선택합니다.그러면 사이드 패널에 Tableau 콘텐츠가 열리고, 이는 나만 볼 수 있습니다.
9. 사이드 패널에서 스테이지에 공유 단추를 선택합니다.그러면 회의의 다른 사용자가 콘텐츠를 볼 수 있습니다.공유하는 콘텐츠는 화면 공유와 유사하게, 본인이 보는 그대로 다른 사람들에게 표시된다는 점을 유의하십시오.데이터에 행 수준 보안이 적용된 경우 회의에 참가한 모든 사람이 나의 데이터 뷰를 볼 수 있습니다.

### 메시지에서 Tableau 콘텐츠 공유

뷰 또는 메트릭의 URL을 알고 있으면 메시지에 URL을 붙여 넣어 해당 콘텐츠를 빠르게 공유할 수 있습니다.Tableau 메시지 확장 프로그램은 링크를 카드 형태로 변환하여 콘텐츠 제목과 축소판을 표시하며, 전체 대화형 뷰 또는 메트릭을 열 수 있는 단추를 제공합니다.전송하려는 콘텐츠의 URL을 모르는 경우 공유할 콘텐츠를 검색하면 됩니다.

1. 메시지에서 +(동작 및 앱) 아이콘을 선택합니다.
2. Tableau 앱을 선택합니다.
3. Tableau 사이트에서 공유하려는 뷰 또는 메트릭을 검색합니다.
4. 뷰 또는 메트릭을 선택합니다.이 콘텐츠에 대한 카드를 생성하는 데 잠시 시간이 소요됩니다.
    
    ![Teams 메시지의 메트릭 카드](/tableau/current/ko-kr/online/ko-kr/Img/teams_app_metric.png)
5. 메시지를 보냅니다.

### Tableau Pulse 요약문 및 알림 받기

Tableau Pulse에서 메트릭을 팔로우하면 해당 메트릭에 대한 요약문과 알림을 받게 됩니다.이러한 요약문과 알림은 Tableau 앱의 채팅 메시지로 전송되며 Tableau 앱의 활동 탭에도 표시됩니다.

Tableau Pulse 요약문은 Teams 앱이 아닌 Tableau Cloud 사이트에서 구성합니다.Tableau 사이트의 구성은 요약문을 받는 모든 채널에 적용됩니다.

- 요약문의 메트릭을 정렬하려면 [홈 페이지 및 요약문 사용자 지정](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#Grouping)을 참조하십시오.
- 요약문 빈도를 조정하거나, 요약문에 즐겨 찾는 메트릭만 표시하거나, 요약문을 해제하려면 [Tableau Pulse 요약문 관리](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#manage-digest)를 참조하십시오.
- 특정 메트릭에 대한 알림을 해제하려면 [메트릭의 알림 해제](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm#turn-off)를 참조하십시오.

요약문에는 팔로우하는 메트릭이 최대 10 개까지 포함됩니다.10개보다 많은 메트릭을 팔로우하는 경우 Tableau 앱의 Pulse 탭으로 이동하여 모든 메트릭을 확인하십시오.

## Word 및 PowerPoint 추가 기능 사용

Tableau 추가 기능은 Microsoft Word 및 PowerPoint의 홈 탭에 나타납니다.추가 기능에 액세스하는 방법에 대한 자세한 내용은 Microsoft 설명서에서 [Office 추가 기능 사용 시작](https://support.microsoft.com/ko-kr/office/start-using-your-office-add-in-82e665c4-6700-4b56-a3f3-ef5441996862)을 참조하십시오.참고로, Tableau 앱을 사용하려면 Microsoft 365 관리자가 먼저 앱을 배포하고 Tableau 사이트에 연결해야 합니다.

### 문서 및 슬라이드에 비주얼리제이션 또는 메트릭 추가

Tableau 추가 기능을 사용하면 비주얼리제이션 또는 메트릭의 이미지 스냅샷을 문서와 슬라이드에 추가할 수 있습니다.참고로, Tableau Pulse 메트릭은 Tableau Cloud에만 사용할 수 있습니다.

이러한 이미지는 이미지가 추가된 시간과 추가한 사용자를 보여 주며, Tableau Cloud 또는 Tableau Server의 콘텐츠에 링크로 연결됩니다.이미지는 모든 사용자에 대해 동일하므로 데이터에 행 수준 보안이 적용된 경우, 이미지를 추가한 사용자와 관련된 데이터 뷰가 이미지에 표시됩니다.다른 사용자가 Tableau Cloud 또는 Tableau Server에서 이미지 링크를 열면 해당 사용자의 자격 증명이 적용된 대화형 뷰 또는 메트릭이 표시됩니다.

1. 홈 탭에서 Tableau 추가 기능을 선택합니다.
2. Insert Viz Image(비주얼리제이션 이미지 삽입) 또는 Insert Pulse Image(Pulse 이미지 삽입)을 선택합니다.
    
    ![Microsoft 365 추가 기능의 비주얼리제이션 또는 메트릭 삽입 옵션](/tableau/current/ko-kr/online/ko-kr/Img/microsoft_365_add_in.png)
3. 추가하려는 뷰 또는 메트릭의 이름을 검색하거나, 즐겨 찾는 뷰 또는 팔로우하는 메트릭에서 선택합니다.
4. 뷰 또는 메트릭의 미리 보기에서 Insert Image(이미지 삽입)을 선택합니다.

추가하려는 콘텐츠의 Tableau 사이트 URL이 있는 경우 Insert Content from URL(URL에서 콘텐츠 삽입)을 대신 선택할 수 있습니다.

#### 사용자 지정 뷰를 사용하여 필터링된 데이터 표시

데이터의 필터링된 뷰를 추가하려면 사용자 지정 뷰를 삽입하면 됩니다.

1. Tableau Server 또는 Tableau Cloud에서 뷰를 엽니다.
2. 뷰를 필터링하여 스냅샷에 포함할 데이터를 표시한 다음 사용자 지정 뷰를 만듭니다.자세한 내용은 [사용자 지정 뷰 사용](https://help.tableau.com/current/server/ko-kr/customview.htm)을 참조하십시오.
3. Word 또는 PowerPoint에서 Tableau 추가 기능을 엽니다.
4. Insert Content from URL(URL에서 콘텐츠 삽입)을 선택한 다음 사용자 지정 뷰의 URL에 붙여 넣습니다.

### 비주얼리제이션 또는 메트릭 새로 고침

이미지는 이미지를 추가하는 시점에 생성된 스냅샷입니다.이미지가 더 이상 최신 데이터를 나타내지 않는 경우 이미지를 새로 고쳐야 합니다.

1. 홈 탭에서 Tableau 추가 기능을 선택합니다.
2. 데이터 새로 고침을 선택합니다.Tableau 추가 기능은 문서 또는 슬라이드에 있는 모든 Tableau 이미지를 식별합니다.
3. 새로 고치려는 콘텐츠를 선택한 다음 Refresh Selected(선택 항목 새로 고침)를 선택합니다.

## Excel 추가 기능 사용

Microsoft Excel용 Tableau 추가 기능을 사용하면 Tableau와 통합 문서 간에 데이터를 이동할 수 있습니다.Tableau 뷰 및 게시된 데이터 원본에서 데이터를 워크시트로 가져오고, 필요에 따라 새로 고치고, Excel 데이터를 다시 Tableau Cloud에 게시할 수 있습니다.

추가 기능은 Microsoft Excel의 홈 탭에 나타나며, Word 및 PowerPoint 추가 기능과 동일한 방식으로 작업 패널에서 열립니다.

참고: Tableau Cloud에서는 데이터를 Excel로 가져오고 Excel 데이터를 게시하는 기능이 지원됩니다.Tableau Server에서는 Excel에서 Tableau Cloud로 게시하는 기능이 지원되지 않습니다.

시작하려면 홈 탭에서 Tableau 추가 기능을 선택하고 Tableau 사이트를 선택한 다음 Tableau에서 데이터를 가져올지 아니면 Excel 데이터를 Tableau Cloud로 내보낼지 선택합니다.

### Tableau에서 데이터 가져오기

1. Excel을 열고 홈 탭에서 Tableau 추가 기능을 선택하여 작업 패널을 엽니다.
2. Tableau 사이트를 선택합니다.
3. 데이터 원본 유형을 선택합니다.

다음 두 가지 경로를 통해 가져올 수 있습니다.

**게시된 데이터 원본 가져오기**: 필드 선택 및 집계 컨트롤이 포함된 전체 쿼리 작성기를 제공합니다.

**Tableau 뷰 및 URL 가져오기**: 추가 필터링 없이 데이터를 있는 그대로 가져옵니다.

#### 워크시트 또는 뷰에서 가져오기

1. 이름으로 검색하거나 URL을 붙여 넣습니다.
2. 데이터를 미리 봅니다.
3. 가져올 행을 선택합니다.

가져오기는 표준 Excel 워크시트 제한의 적용을 받습니다.해당 제한을 초과하는 데이터는 잘립니다.Excel 워크시트 제한에 대한 자세한 내용은 [Excel 사양 및 제한](https://support.microsoft.com/ko-kr/excel/excel-specifications-and-limits)을 참조하십시오.

행 옵션은 다음과 같습니다.

- 용량에 자동 맞춤 - 표준 Excel 워크시트 제한까지 채웁니다.
- 처음 N개 행
- 마지막 N개 행

**참고**: 대시보드는 첫 번째 시트만 가져오기에 노출합니다.특정 워크시트를 가져오려면 대신 해당 워크시트로 직접 이동해야 합니다.

#### URL에서 가져오기

1. URL을 붙여 넣고 검색을 선택합니다.
2. 데이터를 미리 본 다음 Tableau에서 데이터 가져오기를 선택합니다.
3. 확인을 선택하여 작업을 확인합니다.

#### 게시된 데이터 원본에서 가져오기

1. 원본에 `Excel` 태그가 지정되어 있는지 확인합니다.태그가 지정된 원본만 나타납니다.
2. 원본을 선택하고 새 쿼리 작성을 선택합니다.
3. 필드 선택기에서 필드를 선택합니다(모두 선택 또는 선택 안 함).
4. 선택적으로, 행 수준 세부 정보가 필요하면 데이터 집계 해제를 선택합니다.이 작업은 시간이 오래 걸리거나 시간 초과가 발생할 수 있으며, 집계를 적용하면 더 이상 집계를 해제할 수 없습니다.
5. 필요에 따라 필드 유형 및 집계를 조정합니다.
6. 가져오기 구성을 선택합니다.
7. 미리 본 다음 Tableau에서 데이터 가져오기를 선택합니다.

필드 집합이 크면 잘림 경고가 표시될 수 있습니다.이 경우 필요한 필드만 포함하는 더 작은 게시된 데이터 원본을 만듭니다.

#### 대규모 가져오기 관리

표준 Excel 제한이 광범위하게 적용되므로 제한 범위 내로 유지하려면 Tableau에서 필드를 필터링하거나, 필드를 줄이거나, 행 수준 세부 정보 대신 집계를 사용하십시오.

먼저 집계 해제를 선택하지 않는 한, 필드 선택기의 선택 항목을 기반으로 측정값에 기본 집계가 적용됩니다.

대규모 데이터 집합은 하나의 대규모 요청이 아닌 증분 세그먼트를 통해 새로 고쳐지므로 시간 초과를 방지하며, 진행 상황은 작업 패널에 표시됩니다.쿼리 실행에 30초 넘게 걸리는 경우 알림이 표시되고 프로세스는 백그라운드에서 계속 진행됩니다.

### 데이터 새로 고침

- 추가 기능 메뉴에서 데이터 업데이트를 선택합니다.
- 새로 고칠 항목을 선택합니다.
- 새로 고친 데이터를 저장할 대상을 선택합니다.새 시트에서 새로 고침을 선택하거나, 현재 시트에서 새로 고침을 선택해 데이터를 덮어쓸 수 있습니다.
- 데이터 새로 고침을 선택합니다.

각 새로 고침의 결과(사용자, 타임스탬프 및 상태)가 추가 기능 작업 패널에 표시됩니다.

### Tableau Cloud로 Excel 데이터 내보내기

Excel 데이터를 Tableau Cloud로 내보낼 때는 Tableau의 탐색 API를 사용하여 웹 작성 세션에 워크시트 데이터를 미리 로드합니다.

1. Excel에서 추가 기능을 엽니다.
2. Tableau Cloud 사이트를 선택합니다.
3. 데이터 내보내기를 선택합니다.
4. 내보낼 시트를 선택한 다음 Tableau Cloud로 내보내기를 선택합니다.
5. 내보내기 프로세스를 완료하려면 Tableau Cloud에서 데이터 보기를 선택하여 Tableau Cloud 내에서 데이터를 검토합니다.
6. Tableau Cloud에서 게시 를 선택하여 새 통합 문서를 저장합니다.

**참고**: 피벗 테이블, 병합된 셀 및 Excel의 이미지는 Tableau Cloud와 호환되지 않습니다.호환되지 않는 콘텐츠는 회색으로 표시되며 제거할 때까지 내보내기가 차단됩니다.

#### 공유 시 고려 사항

내장된 Tableau 콘텐츠가 포함된 통합 문서를 공유해도 Tableau 사용 권한은 함께 전달되지 않습니다.Tableau 이미지를 새로 고치거나 데이터를 다시 가져오려는 각 사용자에게 관련 데이터 원본 또는 뷰에 대한 적절한 사용 권한이 있어야 합니다.통합 문서의 공유 여부와 관계없이 기초가 되는 Tableau 데이터 사용 권한이 항상 적용됩니다.
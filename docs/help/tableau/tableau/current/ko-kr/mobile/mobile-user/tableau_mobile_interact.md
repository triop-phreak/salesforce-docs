---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0da086bbddf3226de1f413c53726a5b9933ac7f156d8410df20479fc94b21fa4
title: Tableau Mobile의 데이터 상호 작용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/mobile/mobile-user/tableau_mobile_interact.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4529d986030e4a205cb2d174d7844ceb036b1e8fd6db6e3774ed4dbe0f984c67
description: Tableau Mobile을 사용하면 Tableau Server 및 Tableau Cloud에 게시된 뷰 및 메트릭과 상호 작용할 수 있습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Mobile의 데이터 상호 작용

Tableau Mobile을 사용하면 Tableau Server 및 Tableau Cloud에 게시된 뷰 및 메트릭과 상호 작용할 수 있습니다.

## Tableau Pulse 메트릭에 대한 최신 정보 유지

**참고:** Tableau Pulse는 Tableau Cloud 전용으로만 제공됩니다. Tableau Pulse가 표시되지 않으면 관리자에게 요청하여 해당 사이트에 대해 Tableau Pulse를 설정하십시오. Tableau Pulse에 대한 자세한 내용은 [Tableau Pulse 정보](https://help.tableau.com/current/online/ko-kr/pulse_intro.htm)를 참조하십시오.

Tableau Mobile에서 팔로우하는 Tableau Pulse 메트릭에 액세스하여 필요할 때마다 데이터에 대한 인사이트를 확인할 수 있습니다. Tableau Pulse는 Tableau Cloud에서 사용할 수 있으며 조직 멤버가 추적할 주요 수치를 정의하는 메트릭 계층과 해당 메트릭의 추세, 이상값 및 기타 변경 사항을 알려주는 인사이트 플랫폼을 결합한 것입니다. Tableau Cloud에서 Tableau Pulse를 사용하는 방법에 대한 자세한 내용은 [Tableau Pulse로 메트릭 탐색(영어 전용)](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm) 및 [Tableau Pulse로 메트릭 만들기(영어 전용)](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm)를 참조하십시오.

Tableau Pulse를 열려면 탐색 모음에서 Pulse를 선택합니다. Tableau Pulse를 열면 메트릭에 대한 상위 인사이트 요약과 함께 팔로우하는 모든 메트릭의 피드를 볼 수 있습니다. 이 화면에 표시되는 인사이트와 메트릭은 오프라인으로 저장되므로 연결되지 않은 상태에서도 메트릭의 가장 최근 값을 볼 수 있습니다. 오프라인 미리 보기가 표시되지 않는다면 관리자가 미리 보기를 해제했을 수 있습니다.

![Tableau Pulse 홈 화면](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_home_revamp_insight_summary.png)

팔로우한 메트릭이 없으면 메트릭이 표시되지 않습니다. 팔로우할 메트릭을 찾으려면 웹 브라우저에서 Tableau Cloud에 로그인하고 Tableau Pulse를 방문하여 사이트의 모든 메트릭을 탐색합니다. 자세한 내용은 [Tableau Pulse에서 시작하기](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#get-started-with-tableau-pulse)를 참조하십시오. Creator, 사이트 관리자 Explorer 또는 Explorer(게시 가능) 사이트 역할이 있는 경우 Tableau Pulse에서 메트릭 정의를 만들 수 있습니다. 자세한 내용은 [메트릭 정의 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#create-a-metric-definition)를 참조하십시오.

### 인사이트 탐색

메트릭을 눌러서 해당 인사이트 탐색 화면을 엽니다. Slack 또는 이메일 요약문에서 선택한 모든 메트릭은 Tableau Mobile에서도 자동으로 인사이트 탐색 화면으로 열립니다. 인사이트 탐색 화면에서 현재 기간 동안의 메트릭 값을 보여주는 개요 탭과 다양한 차원이 값에 기여하는 방식을 보여주는 분석 탭 간에 전환할 수 있습니다.

![메트릭 인사이트 탐색 화면](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_metric.png)

개요 및 분석 섹션 아래에서 제안된 질문 중에서 선택하여 데이터의 변화를 주도하는 요인에 대해 자세히 알아보십시오. 데이터에 비정상적인 변경 사항이 있는 경우 Tableau Pulse는 여기에 해당 변경 사항도 표시합니다.

![인사이트 질문과 답변](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_qa.png)

### 메트릭에 대한 필터 조정

1. 필터링하려는 메트릭을 엽니다.
2. 현재 필터 옆에 있는 편집 아이콘을 선택합니다.
3. 기간을 조정하고 나열된 차원을 필터링할 필드를 선택합니다.  
    ![메트릭 필터 옵션](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_filters.png)
4. 필터 적용을 선택합니다.

Tableau Pulse의 각 메트릭은 시간 범위와 필터의 고유한 조합을 나타냅니다. 메트릭을 필터링할 때 Tableau Pulse는 아직 필터가 없는 경우 해당 필터가 적용된 새 메트릭을 만듭니다. 이전 메트릭의 팔로워는 새 메트릭으로 인계되지 않습니다. 이메일과 Slack 요약문, Tableau Pulse 탭에서 새 메트릭을 추적하려면 해당 메트릭을 팔로우하면 됩니다.

### 팔로워 관리

메트릭의 팔로워는 Tableau Pulse 홈과 Slack 및 이메일 요약문에서 해당 메트릭을 볼 수 있습니다.

#### 팔로워 추가

1. 관리하려는 메트릭에서 동작(...) 메뉴를 선택합니다.
2. 팔로워 관리를 선택합니다.
3. 추가하려는 사용자 또는 그룹 이름을 입력한 다음 추가를 선택합니다.

사용자를 그룹의 일부로 메트릭에 추가한 경우 사용자 본인만 개별적으로 제거할 수 없습니다. 팔로우하는 메트릭에 대한 제어권을 사용자에게 부여하려면 해당 사용자를 개인으로 추가해야 합니다.

#### 팔로워 제거

1. 관리하려는 메트릭에서 동작(...) 메뉴를 선택합니다.
2. 팔로워 관리를 선택합니다.
3. 제거하려는 이름을 왼쪽으로 스와이프한 다음 제거를 선택합니다.

### 메트릭 공유

메트릭에 대한 링크를 공유하려면 화면 상단에 있는 공유 아이콘을 누르면 됩니다. 이 단추를 누르면 휴대기기의 공유 옵션이 열립니다. Tableau Pulse는 현재 [콘텐츠 공유](#share)에 설명된 'Tableau를 통해 사람들과 공유' 옵션을 지원하지 않습니다.

![메트릭 공유 옵션](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_share.png)

### Pulse 탭 사용자 지정

메트릭을 정렬하고 그룹화하는 방식으로 Tableau Mobile Pulse 탭을 사용자 지정할 수 있습니다. 메트릭을 얼마나 최근에 팔로우했는지에 따라 메트릭을 정렬하거나 메트릭 정의 또는 데이터 원본을 공유하는 메트릭을 그룹화할 수 있습니다.

1. Pulse 탭에서 정렬 아이콘을 선택합니다.  
    ![정렬 화살표 아이콘](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_sort.png)
2. 예를 들어, 메트릭 정의에 따라 그룹화하고 오름차순으로 정렬하는 등 메트릭을 정렬할 방식을 선택합니다.
3. 적용을 선택하여 Tableau Mobile에서만 이 정렬 순서를 사용하거나, 기본 순서 설정을 선택하여 Tableau Pulse 웹 홈 페이지, Slack 요약문 및 이메일 요약문에도 이 정렬 순서를 적용합니다.

### 알림 확인

팔로우 중인 메트릭이 부정적 임계값 범위를 넘어서거나 새로운 부정적 추세가 있을 때 알림이 표시됩니다. 알림에 대한 자세한 내용은 [Tableau Pulse 알림 받기](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm)를 참조하십시오.

1. Pulse 탭에서 오른쪽 맨 위에 있는 알림 아이콘을 선택합니다.
    
    ![Pulse 알림 아이콘](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_alert_icon.png)
2. 모든 알림 탭에는 지난 24시간 동안의 알림이 표시됩니다. 알림을 해제한 메트릭을 보려면 알림 해제 탭을 선택합니다.

### 메트릭에 대한 알림 관리

개별 메트릭에 대해 알림을 수신할지를 제어할 수 있습니다.

#### 알림 해제

1. 모든 알림 탭에서 메트릭을 왼쪽으로 살짝 밉니다.
2. 해제를 선택합니다. 이 옵션은 해당 메트릭에 대한 모든 알림을 해제합니다.

#### 알림 설정

1. 알림 해제 탭에서 메트릭을 왼쪽으로 살짝 밉니다.
2. 설정을 선택합니다.

### 홈 화면에 메트릭을 표시하도록 Tableau 위젯 구성

Tableau 위젯에는 즐겨 찾는 Pulse 메트릭이 최대 2개까지 표시됩니다. 기기에 위젯을 추가하는 방법에 대한 자세한 내용은 iPhone 사용 설명서의 [iPhone에서 위젯 추가, 편집 및 제거하기](https://support.apple.com/guide/iphone/add-edit-and-remove-widgets-iphb8f1bf206/26/ios/26) 및 Android 도움말의 [홈 화면에 앱, 바로가기, 위젯 추가](https://support.google.com/android/answer/9450271)를 참조하십시오.

1. Tableau Mobile 탐색 패널에서 위젯 옵션을 선택합니다.
    
    ![위젯 옵션이 하이라이트된 Mobile 탐색 패널](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_options1.png)
2. 표시 순서 아래의 메트릭이 위젯에 나타납니다. 위젯 목록 아래에 있는 메트릭은 사용자가 즐겨 찾는 나머지 메트릭입니다. ≡ 아이콘을 선택하여 메트릭을 맨 위 또는 맨 아래로 이동합니다. 이 화면에 메트릭이 표시되지 않으면 메트릭에서 별 모양 아이콘을 선택하여 팔로우하는 메트릭을 즐겨찾기에 추가하십시오.
    
    ![표시 섹션에 대화 시간 및 대기 시간 메트릭을 보여주는 위젯 옵션](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_options2.png)
3. 위젯 옵션의 오른쪽 위에 있는 설정 아이콘을 선택합니다.
4. 앱 잠금을 해제하고 오프라인 미리 보기 사용을 설정합니다. Tableau 위젯을 데이터와 동기화하려면 이러한 설정을 이 방식으로 구성해야 합니다. 관리자가 이러한 설정을 사용 또는 사용하지 않도록 설정한 경우 Tableau 관리자에게 도움을 요청하십시오.
    
    ![앱 잠금 및 오프라인 미리 보기 사용을 위한 위젯별 설정 화면](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_options3.png)
5. iOS 기기가 있는 경우 추가적으로 **시스템 액세스** 설정이 나타납니다. 기기가 잠겨 있는 동안에도 Pulse 위젯과 데이터를 동기화하려면 이 설정을 켜십시오.

### Tableau Pulse 추천 항목 숨기기 및 표시

Pulse 탭의 추천 항목 섹션에는 추세 메트릭이 표시됩니다. 이 섹션을 숨기거나 표시하도록 선택할 수 있습니다.

1. 추천 항목 섹션을 숨기려면 Pulse 탭에서 '날 위한 추천 항목' 카드의 X를 선택합니다.
2. 추천 항목 섹션을 다시 표시하려면 Tableau Mobile 설정을 연 다음 Pulse 추천 항목 표시를 선택합니다.

## 오프라인 통합 문서 및 뷰와 상호 작용

Tableau Mobile은 오프라인일 때 액세스할 수 있는 통합 문서 및 뷰의 대화형 미리 보기를 저장합니다. 이렇게 하면 이동 중이어서 인터넷에 연결되어 있지 않아도 데이터를 계속 볼 수 있습니다. 이러한 미리 보기는 마지막으로 동기화된 시간을 표시하므로 최신 상태인지를 알 수 있습니다.

시작 페이지로 설정된 통합 문서 및 뷰와 즐겨찾기에 추가한 모음의 통합 문서 및 뷰에 대한 미리 보기가 생성됩니다.

미리 보기를 통해 비주얼리제이션을 스크롤, 이동 및 확대/축소할 수 있으며 데이터 도구 설명을 보고 마크를 하이라이트할 수 있습니다. 그러나 필터링, 선택된 여러 마크의 결합된 도구 설명, 도구 설명 비주얼리제이션 그리고 추세선 및 참조선과 같은 고급 분석 기능은 사용할 수 없습니다.

온라인 상태이면 최신 뷰가 로드되는 동안 이러한 미리 보기가 표시됩니다. 로드가 완료된 후 미리 보기에서 최신 뷰로 자동 전환됩니다. 미리 보기와 상호 작용하는 경우에는 해당 정보가 전환되지 않으므로 이전에 수행한 분석이 손실되지 않습니다. 최신 뷰를 볼 준비가 되면 바닥글의 화살표를 선택하여 전환합니다.

![최신 뷰를 사용할 수 있으며 마지막으로 동기화된 날짜를 보여주는 메시지가 하단에 표시된 비주얼리제이션입니다.](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_latest_view.png)

뷰를 로드할 수 없는 경우 오류 세부 정보를 볼 수 있는 옵션과 함께 오류 메시지가 나타납니다. 최신 뷰를 로드하려면 온라인으로 연결되어 있고 필요한 경우 회사 VPN에 있는지 확인하십시오.

[앱 설정](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_get_started.htm#Change)에서 대화형 미리 보기를 설정 또는 해제할 수 있습니다. 참고로 Tableau Server 관리자가 전체 조직에 대해 대화형 미리 보기를 사용하지 않도록 설정하는 경우도 있습니다. 특히 복잡한 뷰는 대화형 미리 보기가 지원되더라도 이미지로 렌더링될 수 있습니다. 관리자가 복잡성 임계값을 변경할 수 있습니다. 정적 이미지가 자주 표시되는 경우 Tableau 관리자에게 [클라이언트 쪽 렌더링 설정을 조정하도록 요청](https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_snapshots.htm#optimize-clientside-rendering-with-tableau-server)하십시오.

## 메트릭 조정 및 비교(사용 중지됨)

**레거시 메트릭 기능의 사용 중지**

Tableau의 레거시 메트릭 기능은 Tableau Cloud 2024년 2월 및 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 2023년 10월에 Tableau는 Tableau Cloud 및 Tableau Server 버전 2023.3에서 레거시 메트릭을 내장하는 기능을 사용 중지했습니다. 대신 Tableau Pulse에서 메트릭을 추적하고 데이터에 대해 질문할 수 있는 향상된 환경을 개발했습니다. 자세한 내용은 [Tableau Pulse에서 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm)를 참조하여 새로운 환경에 대해 배우고, [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하여 사용 중지된 기능을 확인하십시오.

이 섹션에서는 레거시 메트릭 기능을 설명합니다. Tableau Mobile의 Tableau Pulse 메트릭에 대한 자세한 내용은 [Tableau Pulse 메트릭에 대한 최신 정보 유지](#pulse)를 참조하십시오.

메트릭을 사용하면 주별 매출과 같은 주요 수치에 대한 데이터를 추적할 수 있습니다. 휴대기기에 최적화되어 있기 때문에 메트릭을 한 눈에 파악할 수 있습니다. 메트릭에 대한 자세한 내용은 [메트릭 만들기 및 문제 해결](https://help.tableau.com/current/pro/desktop/ko-kr/metrics_create.htm)을 참조하십시오.

메트릭에는 Tableau Mobile에서만 사용할 수 있는 기능이 있습니다. 이 기능을 사용하면 메트릭의 일정에 표시되는 날짜 범위를 조정하고 비교를 변경할 수 있습니다. 이러한 조정을 통해 가장 중요한 데이터에 집중할 수 있습니다.

1. 메트릭을 열고 조정 및 비교 단추를 선택합니다. 이 단추는 일정이 있는 메트릭에만 나타납니다.
2. 날짜 범위에서 일정에 표시할 범위를 선택합니다.
3. 비교에서 현재 값을 비교할 날짜를 선택하거나 비교 안 함을 선택합니다. 이렇게 하면 메트릭 값 아래에 표시되는 변화 값이 영향을 받습니다.
4. 메트릭 일정에 비교 라인을 표시하려면 비교 라인 표시를 설정하십시오.
5. 뒤로 단추를 선택하면 메트릭에 적용된 변경 사항을 확인할 수 있습니다.

![2년간의 메트릭 데이터 비교 차트](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_metrics_comparison.png)

### 소유자 뷰에서 메트릭 데이터 표시

메트릭을 볼 때 측정값에 대해 표시되는 숫자는 연결된 뷰에 표시되는 숫자와 다를 수 있습니다. 일부 뷰는 보고 있는 사용자의 자격 증명을 기반으로 데이터를 필터링하기 때문입니다. 메트릭에 대한 데이터를 가져올 때 소유자의 자격 증명이 사용되므로 소유자의 관점에서 데이터를 볼 수 있습니다.

## 콘텐츠 공유

Tableau를 통해 다른 사용자와 콘텐츠를 직접 공유하는 경우 해당 콘텐츠에 대한 링크가 포함된 알림이 다른 사용자에게 전송되고 나에게 공유된 항목에도 콘텐츠가 추가됩니다. 따라서 나중에 손쉽게 찾을 수 있습니다. 알림은 이메일, 인앱 알림 센터 및 Slack용 Tableau 앱(사이트가 Slack 작업 영역에 연결된 경우)으로 전송될 수 있습니다.

Tableau를 통해 직접 공유하려면:

1. 공유하려는 콘텐츠에서 공유 아이콘을 선택합니다.
2. Tableau를 통해 사람들과 공동 작업을 선택합니다. Tableau Pulse 메트릭은 'Tableau를 통해 사람들과 공유' 옵션을 지원하지 않습니다.  
    ![공유 옵션 메뉴](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_share_options.png)
3. 공유할 사용자의 이름 또는 사용자 이름을 입력한 다음 목록에서 사용자를 선택합니다. 이 사용자는 해당하는 Tableau 사이트의 계정을 갖고 있어야 합니다.
4. 보내기 화살표를 선택합니다.

기타 옵션에 나열된 공유 옵션을 사용하면 콘텐츠 링크를 복사하거나 설치된 다른 타사 앱을 통해 링크를 보낼 수 있지만 Tableau 또는 Slack 앱에서 알림을 전송하지 않으며 수신자의 나에게 공유된 항목에 콘텐츠가 표시되지 않습니다.

Tableau에서 공유할 때 공유 콘텐츠를 볼 수 있는 권한이 수신자에게 부여되지는 않습니다. 액세스 요청이 사이트에 설정되어 있는 경우 사용자는 볼 권한이 없는 콘텐츠에 대한 액세스 권한을 요청할 수 있습니다. Tableau Mobile에서는 사용 권한을 구성할 수 없습니다. 대신 웹 브라우저에서 Tableau Cloud 또는 Tableau Server를 사용하십시오. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server/ko-kr/permissions.htm)을 참조하십시오.

## 한 뷰에서 다른 뷰로의 링크

한 Tableau 뷰에서 다른 뷰로의 링크를 사용하면 브라우저가 아닌 Tableau Mobile에서 직접 열리므로 앱으로 다시 되돌아갈 필요가 없습니다. 조직에서 다른 Tableau 콘텐츠로 이동하는 데 도움이 되는 대시보드 링크 그룹을 사용하는 경우에는 특히 이 기능이 유용합니다.

## 뷰 및 메트릭에 대한 외부 링크 열기

뷰 또는 메트릭으로 연결되는 링크를 받은 경우 또는 링크가 있는 알림 이메일을 받은 경우 Tableau Mobile에서 직접 링크를 열 수 있습니다. 링크를 선택하면 앱에서 바로 열리거나 웹 브라우저에서 열린 다음 자동으로 앱으로 리디렉션됩니다. Tableau Mobile에서 링크를 여는 권한을 요청하는 메시지가 나타나면 메시지를 수락하십시오.

Tableau Server 2020.2 이전 버전에 대한 링크를 열거나 Tableau 관리자가 기능을 해제한 경우 링크가 앱에서 자동으로 열리지 않습니다. 대신 링크가 웹 브라우저에서 열리면 Tableau Mobile에서 열기 배너를 선택하여 앱에서 링크를 열 수 있습니다.

![Open in Tableau Mobile banner](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_open_banner.png)

자세한 내용은 [Tableau Mobile에 대한 딥 링크 제어](https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_links.htm)를 참조하십시오.
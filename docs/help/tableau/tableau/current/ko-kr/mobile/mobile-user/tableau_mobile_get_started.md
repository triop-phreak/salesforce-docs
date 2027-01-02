---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aff2c8e50cdd8c16fe4e13728dbbd767593580424155637bbcde1befac871de0
title: Tableau Mobile 시작하기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11760186d4499d72222ebfc109ee2fd827df2f0d89983853c294b808e4b2e520
description: "팁: 조직에 Tableau Mobile을 배포하고 싶으십니까?Tableau Mobile 배포 가이드를 참조하십시오"
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Mobile 시작하기

> [!TIP]
> 
> **팁:** 조직에 Tableau Mobile을 배포하고 싶으십니까?[Tableau Mobile 배포 가이드](https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_intro.htm)를 참조하십시오.

## 릴리스 정보

### 2026년 10월에 추가된 기능

#### 음성으로 Tableau Mobile 제어

이제 음성 명령을 사용하여 Tableau 콘텐츠를 탐색하고 경고와 알림을 확인할 수 있습니다.음성 명령은 현재 iOS에서만 사용할 수 있습니다.이러한 명령을 사용하려면 먼저 iOS용 VoiceOver를 사용하도록 설정해야 합니다.음성 명령의 전체 목록을 보려면 [음성 명령을 사용한 탐색(iOS만 해당)](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_explore.htm#voice)을 참조하십시오.

**경고:** iOS 27로 업그레이드하면 Tableau Server 또는 Tableau Cloud에 로그인하지 못할 수도 있습니다.자세한 내용은 [iOS 27에서 Tableau Mobile 로그인이 실패할 수 있음(영문)](https://help.salesforce.com/s/articleView?id=005460854&type=1)을 참조하십시오.

### 2026년 8월에 추가된 기능

#### 화면 읽기 프로그램 요약이 있는 메트릭 차트 이해

'화면 읽기 프로그램용 AI 요약' 설정을 사용하면 Tableau Mobile은 기기의 AI 기능을 사용하여 Tableau Pulse 메트릭의 스파크라인 차트에 대한 설명을 생성합니다.이 설명에는 차트의 시각적 요소에 대한 주요 세부 정보가 포함되어 있어, iOS의 VoiceOver나 Android의 TalkBack을 사용하면 데이터를 이해할 수 있습니다.어떤 데이터도 AI 공급자에게 전송되지 않습니다.이러한 설명은 암호화되어 사용자의 기기에 안전하게 저장됩니다.Tableau Mobile의 설정 조정 방법을 알아보려면 [설정 변경 또는 사이트 전환](#Change)을 참조하십시오.

#### Tableau Mobile for Workspace ONE 앱 사용 중지에 대비

모바일 응용 프로그램 관리 시스템용 Tableau Mobile for Workspace ONE 앱이 사용 중지될 예정입니다.Tableau Mobile for Workspace ONE 앱을 사용 중인 경우 다른 앱으로 전환하는 데 도움이 필요하면 관리자에게 문의하십시오.앱 사용 중지에 대한 자세한 내용은 [모바일 응용 프로그램 관리로 앱 배포](https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management)를 참조하십시오.

### 2026년 7월에 추가된 기능

#### 어둠 모드에서 메트릭 보기

이제 Tableau Mobile에 설정한 테마를 Tableau Pulse 탭에 사용할 수 있습니다.테마는 Tableau Mobile 설정에서 변경할 수 있습니다.

1. 화면의 왼쪽 위에서 메뉴 아이콘(☰)을 선택합니다.
2. 설정을 선택합니다.
3. 테마에서 어둠 모드를 선택합니다.

![어둠 모드의 메트릭이 있는 Pulse 탭](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_dark_mode_mobile.png)

#### 데이터 세부 정보 조사

이제 Tableau Mobile에서 데이터 세부 정보에 액세스할 수 있습니다.데이터 세부 정보에는 뷰에 사용된 데이터 원본 및 필드에 대한 정보, 해당 뷰의 사용량 정보가 포함됩니다.데이터 세부 정보에 액세스하려면 뷰의 동작(⋯) 메뉴에서 데이터 세부 정보 보기를 선택합니다.

데이터 세부 정보는 Tableau Catalog의 일부 기능입니다.데이터 세부 정보를 보려면 Tableau 라이선스에 Data Management가 포함되어 있어야 하고, 관리자가 사이트에서 Tableau Catalog를 사용하도록 설정해야 합니다.자세한 내용은 [Tableau Catalog 정보](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm)를 참조하십시오.

![대시보드의 데이터 세부 정보 메뉴 옵션](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_data_details1.png)![시트의 뷰를 보여주는 데이터 세부 정보](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_data_details2.png)

#### 기기가 잠겨 있을 때 메트릭 동기화(iOS만 해당)

시스템 액세스에 대한 새로운 Tableau Mobile 설정을 사용하면 기기가 잠겨 있는 상태에서도 Pulse 메트릭 위젯이 데이터와 동기화될 수 있습니다.이 설정을 켜지 않으면 기기가 잠금 해제된 경우에만 위젯이 동기화될 수 있습니다.위젯에 대한 자세한 내용은 [홈 화면에 메트릭을 표시하도록 Tableau 위젯 구성](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#widget)을 참조하십시오.

관리자는 AppConfig 설정인 `DisableSystemAccessWhenLocked`를 사용하여 이 설정을 강제 적용할 수 있습니다.자세한 내용은 [AppConfig로 Tableau Mobile 사용자 지정](https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_ace.htm)을 참조하십시오.

이 설정은 iOS 기기에 대한 것입니다.Android 기기는 잠겨 있을 때 추가 구성 없이 데이터와 동기화할 수 있습니다.

1. 화면의 왼쪽 위에서 메뉴 아이콘(☰)을 선택합니다.
2. 위젯 옵션을 선택합니다.
3. 화면의 오른쪽 위에서 설정 아이콘을 선택합니다.
4. 시스템 액세스 단추를 켭니다.

![위젯 설정 화면에서 시스템 액세스 설정](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_system_access.png)

### 2026년 5월에 추가된 기능

#### 통합 문서의 시트 간 이동

시트가 여러 개인 통합 문서에서 이제 세 손가락을 사용하여 시트 간을 넘겨 볼 수 있습니다.특정 시트로 전환하려는 경우 여전히 머리글의 뷰 아이콘을 사용하여 해당 시트를 선택할 수 있습니다.

![슈퍼스토어 통합 문서의 시트 간 이동](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_switch_sheets.gif)

### 2026년 4월에 추가된 기능

#### 홈 화면에서 Pulse 메트릭 모니터링

즐겨 찾는 Pulse 메트릭을 자세히 확인하려면 홈 화면에 Tableau 위젯을 추가하십시오.위젯으로 Pulse 메트릭을 표시하려면 메트릭을 즐겨찾기로 추가하고 위젯이 데이터에 액세스할 수 있도록 앱 설정을 조정해야 합니다.설정을 구성하고 위젯에 대한 메트릭을 선택하는 방법을 알아보려면 [홈 화면에 메트릭을 표시하도록 Tableau 위젯 구성](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#widget)을 참조하십시오.

![대화 시간 및 대기에 대한 메트릭을 보여주는 위젯](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_widget.png)

### 2026년 1월에 추가된 기능

#### 메트릭의 알림 해제

팔로우 중인 메트릭이 부정적 임계값 범위를 넘어서거나 새로운 부정적 추세가 있을 때 알림이 표시됩니다.특정 메트릭에 대한 알림을 받지 않으려면 해당 메트릭에 대한 알림을 해제하면 됩니다.알림을 해제하려면 해당 메트릭에 대한 동작(⋯) 메뉴를 선택한 다음 알림 해제를 선택합니다.또는 알림에서 왼쪽으로 살짝 민 다음 해제를 선택합니다.

![왼쪽으로 살짝 밀어 알림 해제](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_turn_off_alert.png)

알림을 해제한 메트릭 목록을 보려면 Pulse 홈 화면의 오른쪽 맨 위에 있는 알림 아이콘을 선택한 다음 알림 해제 탭을 선택합니다.알림을 다시 받으려면 메트릭을 왼쪽으로 살짝 민 다음 설정을 선택합니다.

### 2025년 11월에 추가된 기능

#### 메트릭의 중요한 변경 내용에 대한 푸시 알림 수신

이제 Tableau Mobile은 사용자가 팔로우하는 메트릭에 대한 부정적 변경이 감지되면 푸시 알림으로 사용자에게 알립니다.이러한 알림에는 메트릭이 부정적 임계값 범위로 진입할 때와 새로운 부정적 추세가 감지될 때가 포함됩니다.이러한 데이터 변경에 대해 자세히 알아보려면 해당 알림을 누르면 됩니다.

![부정적 추세에 대한 모바일 알림](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_push_notification.png)

푸시 알림을 받으려면 기기에서 Tableau 앱에 대한 알림을 사용하도록 설정해야 합니다.Tableau Mobile 앱이 닫혀 있어도 알림이 설정되어 있으면 이러한 알림을 받게 됩니다.Android 기기를 사용하는 경우 Tableau 앱을 설치하면 이러한 알림이 기본적으로 해제됩니다.

##### Android에서 알림 설정

1. Android 기기에서 설정 > 알림 > 앱 알림으로 이동합니다.
2. 메뉴에서 전체 앱을 선택합니다.
3. Tableau를 선택합니다.
4. 알림 범주에서 사용하지 않는 범주 표시를 선택합니다.
5. 기타를 선택합니다.
6. Tableau Pulse 설정/해제가 켜져 있는지 확인합니다.

##### iOS에서 알림 설정

1. iOS 기기에서 설정 > 알림으로 이동합니다.
2. Tableau를 선택합니다.
3. 알림 허용 설정/해제가 켜져 있는지 확인합니다.

### 2025년 8월에 추가된 기능

#### Tableau Pulse 추천 항목 탐색

Pulse 탭의 '날 위한 추천 항목' 섹션을 확인하여 추세 메트릭을 탐색할 수 있습니다.추천 항목 머리글을 선택하면 더 많은 추천 항목이 있는 화면으로 이동합니다.Tableau+ 라이선스 버전을 사용하는 사이트에서는 Enhanced Q&A를 통해 물어볼 수 있는 권장 질문도 볼 수 있습니다.이러한 추천 항목의 표시 여부에 대한 자세한 내용은 [Tableau Pulse 추천 항목 숨기기 및 표시](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#pulse-recommendations)를 참조하십시오.

![Tableau Pulse 메트릭 추천 항목](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_recommendations.png)

#### Snowflake에 연결된 비주얼리제이션에 쉽게 액세스

Snowflake 데이터 원본에 연결하라는 메시지가 표시되는 비주얼리제이션의 경우 이제 Tableau Mobile이 앱에서 인증을 처리하므로 인증을 위해 브라우저를 열 필요가 없습니다.Snowflake 연결 설정에 대한 자세한 내용은 [Snowflake 연결을 위한 OAuth 구성](https://help.tableau.com/current/pro/desktop/ko-kr/snowflake_oauth.htm)을 참조하십시오.

### 2025년 5월에 추가된 기능

#### 메트릭 팔로워 추가 및 제거

이제 Tableau Mobile의 Pulse 탭에서 메트릭에 대한 팔로워를 관리할 수 있습니다.이전에는 메트릭을 직접 팔로우하거나 팔로우 취소할 수 있었지만 다른 사람을 팔로워로 추가할 수 없었습니다.

기존 Tableau Pulse 메트릭의 필터를 변경하는 경우 해당 필터 집합이 있는 새 메트릭을 만듭니다(아직 없는 경우).팔로워는 이전 메트릭에서 인계되지 않습니다.다른 사람이 새 메트릭을 추적할 수 있도록 팔로워를 추가하십시오.자세한 내용은 [팔로워 관리](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#followers)를 참조하십시오.

### 2025년 4월에 추가된 기능

#### 인사이트 요약에서 메트릭 은폐

Tableau Pulse는 탭 상단에 인사이트 요약을 표시하여 팔로우하는 메트릭의 핵심 인사이트를 하이라이트해줍니다.Tableau Pulse가 이 요약에 특정 메트릭에 대한 정보를 포함하지 않도록 하려면 해당 메트릭을 은폐할 수 있습니다.은폐된 메트릭은 팔로우한 메트릭 섹션과 요약문에 계속 표시되며 언제든지 은폐를 해제할 수 있습니다.

메트릭을 은폐하려면 Tableau Pulse 탭에서 메트릭에 대한 동작(...) 메뉴를 누른 다음 인사이트 요약에서 은폐를 선택합니다.다음번에 인사이트 요약을 새로 고칠 때 메트릭이 은폐됩니다.이 변경 사항은 이메일 및 Slack 요약문의 인사이트 요약뿐만 아니라 Tableau Mobile 및 Tableau Cloud에 표시되는 요약에도 적용됩니다.자세한 내용은 [홈 페이지 및 요약문 사용자 지정](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#Grouping)을 참조하십시오.

![메트릭 은폐 옵션](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_muting.png)

#### 메트릭에 대한 필터 조정

이제 Tableau Pulse 메트릭에서 차원으로 필터링할 수 있습니다.이전에는 Tableau Mobile에서 이러한 필터를 볼 수 있었지만 필터를 조정할 수는 없었습니다.자세한 내용은 [메트릭에 대한 필터 조정](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#time-filter)을 참조하십시오.

![메트릭 필터 조정](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_filters.png)

### 2025년 3월에 추가된 기능

#### 새로운 부정적 추세에 대한 알림 받기

Tableau Pulse에서 사용자가 추적하는 메트릭에 대한 데이터에서 새로운 부정적인 추세가 감지되면 휴대기기에 알림이 수신됩니다.자세한 내용은 [Tableau Pulse 인사이트 관련 알림 받기](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm)를 참조하십시오.

![Tableau Pulse의 새로운 부정적 추세 알림](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_alert.png)

#### Enhanced Q&A로 더 많은 인사이트 발견(Tableau+, 영어로만 제공)

Enhanced Q&A(Discover)를 사용하면 비즈니스 크리티컬 메트릭 그룹에서 인사이트를 더 쉽게 발견한 다음 Discover 페이지에서 더욱 심층적으로 살펴볼 수 있습니다.Tableau의 AI를 기반으로 하기 때문에 사용자가 자신의 말로 질문하면 데이터에 대한 답변을 얻을 수 있습니다.

Tableau Pulse의 메트릭이 데이터 원본, 정의 또는 시간 범위별로 그룹화되면 Discover는 통계 알고리즘을 사용하여 그룹화된 메트릭을 조사하고, 관련성 있고 흥미로우며 조사할 가치가 있는 인사이트를 표시합니다.

Enhanced Q&A는 Tableau+ 프리미엄 기능으로 제공됩니다.Tableau Mobile에서 Enhanced Q&A에 액세스하려면 메트릭 그룹에서 자세히 탐색을 선택합니다.자세한 내용은 [Tableau Pulse에서 질문하고 인사이트 발견하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm)를 참조하십시오.

![Tableau Pulse Enhanced Q&A](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_discover.png)

### 2024년 12월에 추가된 기능

#### 휴대폰에 더 많은 Pulse 메트릭 표시

Pulse 탭의 레이아웃이 개선되어 화면에 더 많은 메트릭이 표시되어 데이터 개요를 빠르게 파악할 수 있습니다.이 컴팩트한 레이아웃은 휴대폰에서 사용할 수 있습니다.

![5개의 메트릭을 보여주는 Tableau Mobile Pulse 탭](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/pulse_mobile_home_revamp_multi_metrics.png)

### 2024년 10월에 추가된 기능

#### Tableau Cloud 사이트 간 전환

이제 여러 Tableau Cloud 사이트의 멤버인 사용자를 위한 사이트 전환 기능이 제공됩니다.사이트 전환 방법을 알아보려면 [설정 변경 또는 사이트 전환](#Change)을 참조하십시오.관리하는 사이트 간 전환을 용이하게 하는 방법을 알아보려면 [Tableau Cloud에서 사용자가 사이트를 쉽게 전환할 수 있도록 설정](https://help.tableau.com/current/mobile/mobile-admin/ko-kr/admin_mobile_sso.htm#switch)을 참조하십시오.

### 2024년 9월에 추가된 기능

#### Pulse 탭 사용자 지정(Tableau+에만 해당)

이제 Pulse 탭을 사용자 지정하여 메트릭을 정렬 및 그룹화하고 가장 중요한 메트릭을 쉽게 찾을 수 있습니다.자세한 내용은 [Pulse 탭 사용자 지정](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#sort)을 참조하십시오.

### 2024년 7월에 추가된 기능

#### Pulse를 시작 페이지로 설정

이제 Tableau Mobile에서 Pulse, 탐색 또는 홈 탭을 시작 페이지로 설정할 수 있습니다.자세한 내용은 [시작 페이지 설정](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_explore.htm#start)을 참조하십시오.

#### 메트릭의 시간 필터 변경

이제 팔로우하는 메트릭을 볼 때 시간 필터를 조정하여 다른 기간의 데이터를 볼 수 있습니다.자세한 내용은 [메트릭에 대한 필터 조정](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#time-filter)을 참조하십시오.

### 2024년 6월에 추가된 기능

#### Tableau Pulse 미리 알림

데이터를 확인하는 것을 잊어버린 적이 있으신가요?이제 Tableau Mobile에서 Tableau Pulse를 최근에 열지 않은 경우 알림을 보내므로 인사이트를 놓치지 않을 수 있습니다.Tableau Mobile에 대한 기기의 알림 설정을 조정하여 이 알림을 설정하거나 해제할 수 있습니다.

2024년 3월에 추가된 기능

#### Tableau Pulse로 데이터 추적 및 인사이트 확보

이제 Tableau Pulse를 모든 Tableau Cloud 사이트에 사용할 수 있습니다.Tableau Mobile에서는 팔로우하는 Tableau Pulse 메트릭을 볼 수 있어 사용자가 이동하는 중에도 개인화된 인사이트에 액세스할 수 있습니다.자세한 내용은 [Tableau Pulse 메트릭에 대한 최신 정보 유지](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#pulse)를 참조하십시오.Tableau Mobile에서 Tableau Pulse에 액세스하려면 관리자가 해당 사이트에 대해 Tableau Pulse를 사용하도록 설정해야 합니다.

2024년 1월에 추가된 기능

#### Tableau Pulse 베타 시험 사용

Tableau Pulse가 이제 Tableau Mobile용 베타 버전으로 제공됩니다.Tableau Pulse를 사용하면 팔로우하는 메트릭을 추적하고, 인사이트를 발견하고, 데이터 관련 질문에 대한 답변을 얻을 수 있습니다.자세한 내용은 [Tableau Pulse 메트릭에 대한 최신 정보 유지](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#pulse)를 참조하십시오.

2023년 3월에 추가된 기능

#### 테마를 어둡게 모드로 변경

Tableau Mobile에 새로운 어둡게 모드 테마가 추가되었습니다.어둡게 모드에서 실행하려면 설정 > 테마를 선택합니다.시스템 기본값 중에서 선택합니다. 시스템 기본값은 시스템 수준에서 설정된 어둠 모드의 기본 설정(밝게 모드 및 어둡게 모드)을 반영합니다.

![테마 설정](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_dark_mode.png)

#### 기초 데이터 상호 작용

이제 Tableau Mobile에서 비주얼리제이션의 기초 데이터를 볼 때 대화형 테이블을 사용하고 필드로 필터링할 수 있습니다.기초 데이터를 보려면 뷰의 동작(…) 메뉴에서 다운로드 > 데이터를 선택합니다.

Tableau Mobile의 데이터 보기 옵션은 Tableau Cloud 또는 Tableau Server와 동일하지만 모바일 화면에 최적화되었습니다.Tableau Cloud 또는 Tableau Server 버전 2023.1 이상에 연결되어 있어야 새로운 데이터 보기를 경험할 수 있습니다.데이터 보기에 표시되는 데이터와 사용자 지정 방법에 대한 자세한 내용은 [기초 데이터 보기](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_viewdata.htm)를 참조하십시오.

2022년 10월에 추가된 기능

#### 링크를 여는 더 빠른 방법

이제 뷰 또는 메트릭에 대한 링크를 열면 콘텐츠로 이동하기 전에 관련 사이트에 로그인하는 옵션이 자동으로 표시됩니다.이전에는 로그인하지 않은 경우 오류가 표시되고 수동으로 사이트에 로그인해야 했습니다.자세한 내용은 [뷰 및 메트릭에 대한 외부 링크 열기](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#deep-links)를 참조하십시오.

## Tableau Mobile 정보

Tableau Mobile은 Tableau Cloud 및 Tableau Server를 보조하는 앱으로, 사용자가 이동하는 중에 Tableau 사이트에 액세스하는 데 사용합니다.Android 및 iOS에서 제공되는 Tableau Mobile을 사용하면 오프라인 상태에서도 사이트의 콘텐츠와 상호 작용하고 데이터 통찰력을 얻을 수 있습니다.

![Mobile 홈 화면](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_home.png)

Tableau Mobile은 비주얼리제이션을 보기 위한 것이지 만들기 위한 프로그램이 아닙니다.비주얼리제이션을 만들려면 웹 브라우저에서 Tableau Cloud 또는 Tableau Server를 사용해야 합니다.

### Tableau Mobile 다운로드

[![Google Play에서 다운로드](https://help.tableau.com/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![App Store에서 다운로드](https://help.tableau.com/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

[Tableau Mobile의 기술 사양](https://www.tableau.com/ko-kr/products/techspecs#mobile)에서 운영 체제 및 Tableau 버전 요구 사항을 확인하십시오.

## 로그인

Tableau Mobile을 사용하려면 Tableau Server 또는 Tableau Cloud 중 하나에 있는 계정으로 로그인해야 합니다.계정이 없는 경우 [Tableau Cloud의 평가판을 등록](https://www.tableau.com/ko-kr/products/cloud-bi)할 수 있습니다.

로그인하기 전에 필요한 경우 회사 VPN에 연결되어 있는지 확인하십시오.로그인 문제가 반복적으로 발생하는 경우 Tableau 관리자에게 문의하십시오.인증 방법은 Tableau 환경에 따라 다를 수 있습니다.

### Tableau Server와 Tableau Cloud 비교

웹 브라우저를 사용하여 Tableau 사이트를 방문합니다.Tableau Server를 사용하는지 아니면 Tableau Cloud을 사용하는지 확인하려면 주소 표시줄의 URL을 다음 예와 비교합니다.

- Tableau Server의 사이트: `https://my-server/#/site/my-site/home`
- Tableau Cloud의 사이트: `https://10az.online.tableau.com/#/site/my-site/home`

Tableau Mobile 앱으로 Tableau Public(https://public.tableau.com)에 로그인할 수 없습니다.하지만 모바일 브라우저를 사용하여 [Tableau Public 웹 사이트](https://public.tableau.com)를 방문할 수는 있습니다.

### Tableau Server에 로그인

1. Tableau Mobile에서 로그인 화면이 나타나지 않으면 시작하기를 선택합니다.
2. 서버 URL 필드에 Tableau Server의 주소를 입력합니다.`https://` 또는 `http://`로 시작하고 `/#` 기호 앞에서 끝냅니다.예를 들어 `https://my-server`입니다.
    
    **참고:** URL에서 `https://` 또는 `http://`를 생략하면 Tableau Mobile에서 보안 연결(HTTPS)만 시도됩니다.
    
    `http://`를 생략하면 HTTP는 사용되지 않습니다. HTTP에는 서버 확인 기능도 통신의 기밀을 유지하는 기능도 없기 때문입니다.서버가 HTTP를 사용하는 경우 해당 서버에 연결할 때 URL 시작 부분에 `http://`를 반드시 입력해야 합니다.
    
    관리자가 추가한 사용자 지정 서버 목록도 나타날 수 있습니다.이들 서버 중 로그인할 서버를 선택합니다.
3. 서버에 연결을 선택합니다.
    
    서버 로그인 화면으로 이동됩니다.로그인할 수 없는 경우 Tableau 관리자에게 도움을 요청하십시오.

### Tableau Cloud에 로그인

1. Tableau Mobile에서 로그인 화면이 나타나지 않으면 시작하기를 선택합니다.
2. Tableau Cloud에 연결을 선택합니다.
3. Tableau Cloud 로그인 화면으로 이동됩니다.로그인할 수 없는 경우 Tableau 관리자에게 도움을 요청하십시오.

## 설정 변경 또는 사이트 전환

1. 화면의 왼쪽 위에서 메뉴 아이콘을 선택합니다.
2. 설정을 선택하여 앱 기본값을 변경합니다.
    
    ![Tableau Mobile 설정 열기](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/tableau_mobile_settings.gif)
3. 사이트 전환을 선택한 다음, 전환할 사이트를 선택합니다.전환하려는 사이트가 나열되지 않은 경우 로그아웃을 선택한 후 새 사이트에 로그인합니다.
    
    ![사이트 전환 메뉴 옵션](/tableau/current/ko-kr/mobile/mobile-user/ko-kr/Img/tableau_mobile_site_switch.png)
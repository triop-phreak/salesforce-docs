---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c22453804e82cf2562b68ec9a2a34294747fe466c4f57977751ce5111e02665d
title: Tableau Pulse 릴리스 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/ko-kr/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fd963fcc874cc9db4ee064c4725e62cb80539b9e09225267e702f456928e9a3
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Pulse 릴리스 정보

최신 Tableau Pulse 릴리스의 새로운 기능에 대해 알아보십시오.Tableau Pulse에 대한 일반적인 정보는 [Tableau Pulse 정보](https://help.tableau.com/current/online/ko-kr/pulse_about.htm)를 참조하십시오.이 페이지의 릴리스 정보는 Tableau Pulse에만 적용됩니다.Tableau Cloud의 다른 기능에 대해서는 [Tableau Cloud 릴리스 정보](https://help.tableau.com/current/online/ko-kr/whatsnew_online.htm)를 참조하십시오.

## 릴리스 정보

### 추가 날짜: 2026년 10월 23일

#### Pulse의 Tableau Agent에게 데이터의 날짜에 대해 질문하기(Tableau+ 또는 AI 체험하기 필요)

3일 전에 대해 질문하든 3년 전에 대해 질문하든, Pulse의 Tableau Agent는 사용자 지정 달력이나 비교 없이 데이터를 필터링하여 질문에 답변합니다.데이터 원본에 존재하는 모든 날짜와 모든 비교 날짜를 탐색할 수 있습니다.이전에는 메트릭 필터로 사용할 수 있는 기간 누계, 전체 기간 및 이동 기간 시간 범위에 대해서만 질문할 수 있었습니다.

Pulse의 Tableau Agent는 미리 계산된 인사이트를 사용하여 이러한 날짜에 대한 질문에 답하므로, 해당 인사이트가 다른 Tableau Pulse 인사이트를 뒷받침하는 동일한 통계 분석에 근거하고 있음을 확신할 수 있습니다.하지만 Pulse의 Tableau Agent는 해당 기간에 메트릭을 생성할 수 있는 경우에만 인사이트의 메트릭 원본에 연결합니다. 이는 기간이 사용 가능한 기간 누계, 전체 기간 또는 이동 기간 필터와 일치하는 경우에 가능합니다.

Pulse의 Tableau Agent에 액세스하는 방법을 알아보려면 [Pulse의 Tableau Agent로 질문하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm#quick-query)를 참조하십시오.

![8월 및 9월의 시장 점유율을 6월 및 7월과 비교하는 Pulse의 Tableau Agent](/tableau/current/ko-kr/online/ko-kr/Img/pulse_agent_specific_time_period.png)

### 추가 날짜: 2026년 10월 8일

#### 메트릭의 차원 멤버에 링크 추가

메트릭의 상세 분석 및 인사이트 막대 차트에 링크를 추가하면 메트릭을 확인하는 사용자가 더 많은 정보를 얻거나 필요한 조치를 취할 수 있도록 도울 수 있습니다.메트릭 정의를 만들거나 편집할 때 인사이트 단계의 일부로 이러한 차트에 표시되는 차원에 링크를 추가할 수 있습니다.정의하는 링크에는 차원을 변수로 포함할 수 있으며, 이를 통해 개별 차원 멤버별로 동적 링크를 만들 수 있습니다.예를 들어 제품 영역마다 고유한 워크플로우가 있는 경우 변수를 삽입하여 메트릭 사용자가 각 지역에 맞는 올바른 워크플로우로 이동하도록 설정할 수 있습니다.자세한 내용은 [차원 링크 추가](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#dimension-links)를 참조하십시오.

차트의 막대 위로 마우스오버하면 해당 차원 멤버에 연결된 링크가 있는지 확인할 수 있습니다.링크에 액세스하려면 막대를 클릭합니다.차원 멤버에 링크가 없는 경우 막대를 클릭하면 해당 차원 멤버로 필터링된 메트릭으로 이동합니다.차원 멤버에 링크가 있는 경우 링크 위에 필터링된 메트릭으로 이동하는 옵션이 표시됩니다.

![Menu(메뉴) 범주 차원의 Burger(버거) 멤버에 대한 CSAT 피드백 링크](/tableau/current/ko-kr/online/ko-kr/Img/pulse_insight_link.png)

#### Slack에서 메트릭의 전체 정보 확인

Slack을 벗어나지 않아도 메트릭을 조사하고 협업할 수 있습니다.이제 Slack에서 메트릭 링크를 공유하면 해당 링크가 펼쳐져 주요 인사이트 및 알림을 포함하여 전체 메트릭이 표시됩니다.메트릭을 클릭하면 자세한 정보와 대화 기록이 열립니다.대화 탭에는 메트릭 링크가 공유된 모든 공개 스레드가 표시되므로 항상 최신 정보를 파악하고 조직의 모든 사용자가 데이터에 대한 논의를 투명하게 확인할 수 있습니다.자세한 내용은 [Slack에서 메트릭 공유](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#slack-share)를 참조하십시오.

![필터, 값, 비교, 상태, 알림 및 인사이트를 표시하는 세부 정보 패널이 열린 상태로 Slack에서 펼쳐진 Market Share(시장 점유율) 메트릭](/tableau/current/ko-kr/online/ko-kr/Img/pulse_slack_unfurling.png)

### 추가 날짜: 2026년 8월 26일

#### Microsoft Team에서 메트릭 요약문 및 알림 받기

Tableau Pulse를 사용하면 작업 흐름에서 데이터를 모니터링할 수 있습니다.이제 메트릭에 대한 중요한 업데이트를 Microsoft Teams에서 받을 수 있습니다.Tableau Pulse 요약문 및 알림이 메시지에 표시되므로 메트릭 성과가 어느 정도인지 확인하기 위해 앱을 열 필요가 없습니다.Microsoft Teams용 Tableau 앱에 대한 자세한 내용은 [Microsoft 365에서 Tableau 콘텐츠 액세스](https://help.tableau.com/current/online/ko-kr/teams_explore.htm)를 참조하십시오.

![3개의 매출 메트릭과 함께 Microsoft Teams 메시지로 전송된 Tableau Pulse 요약문](/tableau/current/ko-kr/online/ko-kr/Img/pulse_teams_digest.png)

Microsoft Teams에서 요약문 및 알림을 받으려면 Tableau 앱을 한 번 이상 사용하고 하나 이상의 메트릭을 팔로우해야 합니다.이러한 요약문은 Tableau Pulse 웹 사이트에서 설정한 기본 설정에 따라 전달됩니다.다른 빈도로 요약문을 수신하거나, 요약문에서 즐겨 찾는 메트릭만 수신하거나, 특정 메트릭에 대한 알림을 해제하려면 요약문 관리를 선택하여 Tableau Pulse 웹 사이트로 이동하고 기본 설정을 업데이트하면 됩니다.자세한 내용은 [Tableau Pulse 요약문 관리](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#manage-digest) 및 [메트릭의 알림 해제](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm#turn-off)를 참조하십시오.

#### 태그를 사용하여 메트릭 구성

이제 핵심 정의를 설정할 때 메트릭 정의에 최대 10개의 태그를 추가할 수 있습니다.방법을 알아보려면 [핵심 정의 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#create)을 참조하십시오.추가한 태그는 정의와 해당 정의에 기반한 메트릭에 나타납니다.이러한 태그를 사용하여 메트릭을 정렬하고 메트릭 정의를 필터링할 수 있습니다.

메트릭을 정렬하려면 Tableau Pulse 홈 페이지의 팔로우 탭에서 정렬 기준 메뉴를 선택한 다음 태그를 선택합니다.

![Sales Leaders(매출 선두) 태그로 정렬된 Tableau Pulse 홈 페이지의 메트릭](/tableau/current/ko-kr/online/ko-kr/Img/pulse_sort_tags.png)

태그는 Tableau Pulse 홈 페이지의 메트릭 찾아보기 탭에서 필터로도 표시됩니다.태그별로 메트릭 정의를 필터링하려면 정의 목록 위의 태그 중 하나를 선택합니다.

![Sales Leaders(매출 선두) 태그로 필터링된 메트릭 정의 목록](/tableau/current/ko-kr/online/ko-kr/Img/pulse_browse_tags.png)

#### Pulse의 Tableau Agent에게 상위 또는 하위 차원 멤버에 대해 질문하기(Tableau+ 또는 AI 체험하기 필요)

어떤 제품이 가장 잘 판매되는지 또는 어떤 계정에 문제가 있는지 알아보고 싶으십니까?차원의 최상위 또는 최하위 기여자, 저해 요인 또는 동인에 대해 Pulse의 Tableau Agent에게 질문하십시오.해당 차원으로 세분화할 수 있는 목표 또는 임계값이 있는 경우 차원 멤버가 목표 또는 임계값 대비 어떤 성과를 내고 있는지 질문할 수 있습니다.

질문에서 개수를 지정하지 않으면 기본적으로 Pulse의 Tableau Agent는 상위 또는 하위 7개 차원 멤버를 보고합니다.질문에서 개수를 지정하면 최대 50개의 차원 멤버에 대해 알아볼 수 있습니다.Pulse의 Tableau Agent에 액세스하는 방법을 알아보려면 [Pulse의 Tableau Agent로 질문하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm#quick-query)를 참조하십시오.

![시장 점유율 기준 상위 20명의 영업 담당자를 보여주는 막대 차트](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_top_n.png)

#### 이메일 요약문에서 Pulse의 Tableau Agent와 대화 시작(Tableau+ 또는 AI 체험하기 필요)

이메일 요약문의 메트릭을 조사해 보려면 메트릭 그룹 이름 옆에 표시되는 질문을 선택하십시오.이러한 질문을 선택하면 Pulse의 Tableau Agent가 열리며, 대화를 계속하여 해당 메트릭 그룹에 대한 추가 인사이트를 확인할 수 있습니다.이러한 질문을 이메일 요약문에 표시하려면 메트릭이 데이터 원본 또는 메트릭 정의별로 정렬되어 있어야 합니다.

!['이러한 변화를 주도하는 요인은 무엇입니까?Pulse의 Tableau Agent에게 물어보십시오'라는 질문이 포함된 이메일 요약문입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tableau_email_digest_hook.png)

### 추가 날짜: 2026년 7월 2일

#### 어둠 모드에서 메트릭 보기

이제 Tableau Pulse에서 Tableau Cloud에 설정된 테마를 사용할 수 있습니다.테마는 Tableau Cloud 계정 설정 페이지에서 설정할 수 있습니다.

1. 테마를 설정하려면 Tableau Cloud 홈 페이지로 이동합니다.Tableau Pulse가 표시된 화면에서 Tableau Cloud로 돌아가려면 머리글에서 Tableau Pulse 제목 옆에 있는 화살표 아이콘을 선택합니다.
2. 오른쪽 상단에서 프로필 아이콘을 선택합니다.
3. 내 계정 설정을 선택합니다.
4. 접근성의 테마에서 어둡게를 선택합니다.
5. 변경 내용 저장을 선택합니다.

![어둠 모드로 메트릭이 표시된 Tableau Pulse 홈 페이지](/tableau/current/ko-kr/online/ko-kr/Img/pulse_dark_mode.png)

#### 업그레이드된 Pulse의 Tableau Agent(Enhancent Q&A)로 향상된 답변 얻기

Pulse의 Tableau Agent(이전의 Enhanced Q&A 또는 Discover)는 이제 GPT-5.2를 기반으로 구동됩니다.업그레이드된 이 대규모 언어 모델을 사용하면 Pulse의 Tableau Agent가 복잡한 데이터를 훨씬 정확하게 처리하여 질문에 답할 수 있습니다.Pulse의 Tableau Agent에 대한 자세한 내용은 [Tableau Pulse에서 질문하고 인사이트 발견하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm)를 참조하십시오.

GPT-5.2 모델이 선택된 이유는 안정적이고 신뢰할 수 있는 답변을 Pulse의 Tableau Agent에 제공하는 데 가장 적합했기 때문입니다.참고로, 이 모델은 데이터를 분석하지 않습니다.대신, Tableau에서 수행한 통계 분석을 바탕으로 사전 계산된 인사이트를 활용하여 메트릭에 대한 질문에 답합니다.

#### 메트릭 정의를 편집한 사용자 찾기

'마지막으로 수정한 사용자'라는 새로운 레이블에는 메트릭 정의를 가장 최근에 편집한 사용자가 표시됩니다.이 레이블은 홈 페이지의 메트릭 찾아보기 탭, 정의에 기반한 메트릭을 나열하는 페이지 그리고 메트릭의 메타데이터 정보에 나타납니다.

![메트릭 정의 목록의 마지막으로 수정한 날짜 열](/tableau/current/ko-kr/online/ko-kr/Img/pulse_last_modified_browse.png)

![메트릭 세부 정보 메타데이터에 나열된 마지막으로 수정한 날짜](/tableau/current/ko-kr/online/ko-kr/Img/pulse_last_modified_details.png)

### 추가 날짜: 2026년 6월 18일

#### 기존 Tableau 사이트에서 무료로 Pulse의 Tableau Agent(Enhanced Q&A) 사용해 보기

Tableau 사이트 관리자인 경우 이제 'AI 체험하기' 사이트 설정을 사용하여 Pulse의 Tableau Agent(Enhanced Q&A) 평가판을 활성화할 수 있습니다.AI 체험하기는 기존 Tableau 사이트에서 AI 기능을 테스트할 수 있는 유일한 방법입니다.Tableau Cloud에서 설정을 활성화하는 것만큼 간단한 방법으로 평가판을 시작할 수 있으며, Salesforce 조직을 설정할 필요가 없습니다.평가판은 60일 동안 실행되며, Pulse의 Tableau Agent(Enhanced Q&A)에 대한 액세스를 특정 사용자 그룹으로 제한하거나 사이트의 모든 사용자가 사용하도록 설정할 수 있습니다.자세히 알아보려면 [Pulse의 Tableau Agent 체험](https://help.tableau.com/current/online/ko-kr/tableau_gai_trial.htm)을 참조하십시오.

#### Pulse의 Tableau Agent(Enhanced Q&A)에 대한 액세스 제한

Tableau 사이트 관리자가 Pulse의 Tableau Agent(Enhanced Q&A)의 사용을 설정하고 특정 사용자 그룹으로 액세스를 제한할 수 있습니다.이 설정을 사용하면 사이트의 모든 사용자에게 Tableau Agent에 대한 액세스 권한을 부여하기 전에, 일부 사용자가 Pulse의 Tableau Agent를 미리 살펴볼 수 있도록 할 수 있습니다.사이트 설정을 조정하는 방법을 알아보려면 [Pulse의 Tableau Agent 설정](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#tableau-enhancedQA-discover)을 참조하십시오.

**참고:** Enhanced Q&A(Discover)의 이름이 Pulse의 Tableau Agent로 변경되었습니다.기능은 동일하게 유지됩니다.이름만 변경했을 뿐입니다.후속 릴리스에서 변경된 이름을 확인할 수 있습니다.

### 추가 날짜: 2026년 6월 4일

#### 특정 시점 메트릭을 만들어 데이터 스냅샷 추적

메트릭 정의의 새로운 시간성 설정에는 시간별과 최신 시점이라는 두 가지 옵션이 있습니다.이 시간성 설정은 메트릭 값이 전체 기간에 걸쳐 누적되는지, 아니면 최신 날짜의 데이터 스냅샷인지를 제어합니다.핵심 메트릭 정의를 구성하는 방법에 대한 자세한 내용은 [메트릭 값 정의](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#Define)를 참조하십시오.

![핵심 메트릭 정의의 시간성 설정](/tableau/current/ko-kr/online/ko-kr/Img/pulse_point_in_time_setting.png)

시간성을 최신 시점으로 설정하면 메트릭 값은 해당 기간 중 최근 날짜의 데이터를 집계한 값입니다.메트릭 차트의 요소가 1일을 초과하는 경우 차트의 각 요소에 대한 값은 해당 요소가 나타내는 기간 중 가장 최근 날짜의 값을 의미합니다.이 설정은 재고 데이터와 같이 전체 기간에 대한 누적 메트릭 값이 의미가 없는 데이터에 유용합니다.'최신 시점' 배지는 이 유형의 메트릭에 나타납니다.

![메트릭 세부 정보 페이지의 시점 배지](/tableau/current/ko-kr/online/ko-kr/Img/pulse_point_in_time_badge.png)

시간성의 기본값은 '시간별'입니다.시간성이 '시간별'인 메트릭의 값은 해당 기간 전체에 걸쳐 누적된 값이며, 비누적 메트릭 차트의 각 요소는 해당 요소가 나타내는 기간의 집계 값입니다.시간성 설정이 도입되기 전에는 고급 편집기를 사용하여 특정 시점 메트릭을 계산하지 않는 한 모든 메트릭은 시간대별 누계였습니다.

### 추가 날짜: 2026년 4월 14일

#### 홈 화면에서 Pulse 메트릭 모니터링

즐겨 찾는 Pulse 메트릭을 자세히 확인하려면 홈 화면에 Tableau 위젯을 추가하십시오.위젯으로 Pulse 메트릭을 표시하려면 메트릭을 즐겨찾기로 추가하고 위젯이 데이터에 액세스할 수 있도록 앱 설정을 조정해야 합니다.설정을 구성하고 위젯에 대한 메트릭을 선택하는 방법을 알아보려면 [홈 화면에 메트릭을 표시하도록 Tableau 위젯 구성](https://help.tableau.com/current/mobile/mobile-user/ko-kr/tableau_mobile_interact.htm#widget)을 참조하십시오.

![대화 시간 및 대기에 대한 메트릭을 보여주는 위젯](/tableau/current/ko-kr/online/ko-kr/Img/pulse_mobile_widget.png)

### 추가 날짜: 2026년 3월 26일

#### 대시보드에서 Pulse 메트릭 필터링

Pulse 개체를 사용하면 비주얼리제이션과 함께 대시보드에 메트릭을 추가할 수 있습니다.이제 대시보드에서 입력 필터를 선택할 때 응답하도록 Pulse 개체를 구성할 수 있습니다.Pulse 개체가 필터에 응답하려면, 해당 필터는 메트릭 정의가 연결된 것과 동일한 데이터 원본의 차원이어야 하며, 해당 차원은 메트릭 정의에서 조정 가능한 메트릭 필터로 설정되어 있어야 합니다.Pulse 개체 구성 방법 및 필터가 Pulse 개체에서 작동하는 방식에 대한 자세한 내용은 [대시보드에 메트릭 추가](https://help.tableau.com/current/online/ko-kr/pulse_dashboard.htm#dashboard-object)를 참조하십시오.

![Pulse 대시보드 개체 필터 옵션](/tableau/current/ko-kr/online/ko-kr/Img/pulse_dashboard_object_filters.png)

#### 대시보드 구독 및 내보내기 이미지에서 Pulse 메트릭 보기

이미지가 포함된 대시보드 구독을 받거나 대시보드의 이미지를 내보내는 경우 이제 Pulse 메트릭이 대시보드 이미지에 포함됩니다.대시보드를 PDF 및 PowerPoint로 내보내는 기능은 아직 Pulse 메트릭을 지원하지 않습니다.대시보드를 구독하는 방법에 대한 자세한 내용은 [뷰 또는 통합 문서에 대한 구독 만들기](https://help.tableau.com/current/online/ko-kr/subscribe_user.htm)를 참조하십시오.

![이메일 구독 이미지의 Pulse 매출 메트릭](/tableau/current/ko-kr/online/ko-kr/Img/pulse_dashboard_subscription.png)

### 추가 날짜: 2026년 3월 12일

#### 간소화된 이메일 요약문을 통해 메트릭의 개요 파악

메트릭을 빠르게 확인할 수 있는 새로운 레이아웃이 Tableau Pulse 이메일 요약문에 적용되었습니다.간결한 디자인을 기반으로 화면에 더 많은 메트릭에 대한 주요 정보가 표시됩니다.이메일 요약문을 수신하려면 [Tableau Pulse 요약문 관리](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#manage-digest)를 참조하십시오.

![이메일 요약문의 간단한 메트릭 목록](/tableau/current/ko-kr/online/ko-kr/Img/pulse_digest_redesign.png)

#### 인라인 비주얼리제이션으로 Enhanced Q&A 인사이트 이해(Tableau+ 라이선스 에디션이 필요함)

Enhanced Q&A에서 질문에 대한 답변을 제공할 때 각 인사이트 원본에 대한 인용과 함께 인사이트 요약이 제공됩니다.이 인사이트 요약은 이제 가장 중요한 인사이트 원본의 인라인 비주얼리제이션으로 묘사됩니다.이전에는 인사이트 원본을 보려면 각 인용을 클릭해야 했습니다.인사이트 원본이 여러 개 있는 경우에도 인용 번호를 클릭하면 다른 인사이트 원본과 해당 비주얼리제이션을 볼 수 있습니다.Enhanced Q&A 사용법에 대한 자세한 내용은 [Pulse의 Tableau Agent를 사용하여 메트릭 그룹 탐색](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm#Explore)을 참조하십시오.

![총 매출에 대한 인사이트를 지원하는 인라인 막대 차트](/tableau/current/ko-kr/online/ko-kr/Img/pulse_inline_viz.png)

### 추가 날짜: 2026년 2월 6일

#### Tableau Pulse 홈 페이지에서 쉽게 분석할 수 있는 데이터(Tableau+ 라이선스 버전 필요)

Tableau Pulse 홈 페이지의 새로운 AI 기반 Discover 단추를 사용하면 Enhanced Q&A 환경에 빠르게 액세스할 수 있습니다.Discover라고도 하는 Enhanced Q&A는 데이터를 조사하는 AI 기반 대화식 방법입니다.자연어를 사용하여 질문하면 Enhanced Q&A가 그룹의 메트릭 전반을 살펴보고 인사이트를 찾아냅니다.홈 페이지에 'AI로 분석' 단추를 표시하려면 메트릭이 데이터 원본 또는 정의별로 정렬되어야 합니다.Enhanced Q&A에 대한 자세한 내용은 [Pulse의 Tableau Agent를 사용하여 메트릭 그룹 탐색](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm#Explore)을 참조하십시오.

![메트릭 그룹 위의 'AI로 분석' 단추](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_quick_query.png)

### 추가 날짜: 2026년 1월 29일

#### 메트릭의 알림 해제

팔로우 중인 메트릭이 부정적 임계값 범위를 넘어서거나 새로운 부정적 추세가 있을 때 알림이 표시됩니다.특정 메트릭에 대한 알림을 받지 않으려면 해당 메트릭에 대한 알림을 해제하면 됩니다.알림을 해제하려면 해당 메트릭에 대한 동작(⋮ 또는 ⋯) 메뉴를 선택한 다음 알림 해제를 선택합니다.

![메트릭에 대한 알림 해제 메뉴 옵션](/tableau/current/ko-kr/online/ko-kr/Img/pulse_turn_off_alert.png)

알림을 해제한 메트릭 목록을 보려면 Tableau Pulse 페이지의 오른쪽 위에서 사용자 아이콘을 선택합니다.기본 설정을 선택한 후 알림 탭을 선택합니다.알림을 다시 수신하려면 이 목록에서 메트릭을 클릭하여 열고 동작 메뉴를 선택한 다음 알림 설정을 선택합니다.

![해제된 알림이 있는 메트릭 목록](/tableau/current/ko-kr/online/ko-kr/Img/pulse_alert_preferences.png)

#### 목표 또는 임계값에 사용자 지정 이름 설정

기본 레이블인 '목표' 또는 '임계값'이 조직의 데이터를 표현하지 않는 경우, 메트릭 열람자에게 표시할 사용자 지정 레이블을 입력할 수 있습니다.데이터 원본 목표와 임계값 그리고 수동 목표와 임계값 모두에 대해 사용자 지정 레이블을 설정할 수 있습니다.목표와 임계값을 설정하는 방법에 대한 자세한 내용은 [데이터 원본 목표 및 임계값 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#ds-goal) 및 [Tableau Pulse에서 수동 목표 및 임계값 설정](https://help.tableau.com/current/online/ko-kr/pulse_goals.htm)을 참조하십시오.

![사용자 지정 목표 레이블 옵션](/tableau/current/ko-kr/online/ko-kr/Img/pulse_custom_goal_label.png)

이 사용자 지정 레이블은 목표 또는 임계값 진행률 표시기, 메트릭 차트 및 인사이트에 나타납니다.예를 들어 사용자 지정 레이블이 'target'인 목표는 달성한 목표의 정도를 나타냅니다.

![목표 표시기의 달성 정도를 보여주는 사용자 지정 레이블](/tableau/current/ko-kr/online/ko-kr/Img/pulse_custom_goal_progress.png)

#### Enhanced Q&A를 통해 상관 관계가 있는 메트릭에 대한 자세한 정보 확인(Tableau+ 라이선스 버전 필요)

이제 메트릭 간의 유사성에 대해 Enhanced Q&A로 질문할 수 있습니다.Enhanced Q&A는 상관 관계의 강도와 방향, 긍정적인지 또는 부정적인지에 대한 인사이트를 제공합니다.Enhanced Q&A에 액세스하려면 메트릭에서 묻기 단추를 선택한 다음 Enhanced Q&A 질문을 선택하면 됩니다.또는 Pulse 홈 페이지에서 메트릭 그룹에 대한 Enhanced Q&A 질문 중 하나를 선택하면 됩니다.

![상관 관계가 있는 메트릭 인사이트 요약에서 보여주는 COGS와 단위당 자재 가격 간의 관계](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_correlation.png)

Enhanced Q&A는 상관 관계 후보가 식별된 메트릭 정의에 대해서만 상관 관계를 찾습니다.Enhanced Q&A의 상관 관계 설명이 가능하려면 상관 계수가 0.7 이상이어야 하고 질문한 특정 기간 내에서 상관 관계가 발생해야 합니다.상관 관계 후보를 구성하는 방법에 대한 자세한 내용은 [인사이트 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#configure-insights)을 참조하십시오.

### 추가 날짜: 2026년 1월 8일

#### 메트릭이 목표 달성을 위해 순조롭게 진행되고 있는지 모니터링(Tableau+ 라이선스 버전 필요)

목표가 설정된 메트릭의 경우 이제, 메트릭이 현재 기간이 끝날 때까지 목표를 달성할 것으로 예상되는지 여부를 확인할 수 있습니다.메트릭의 계획 순항 또는 미순항 상태가 목표 진행 상황 옆에 나타나고 차트의 예측 선이 이 상태를 반영하여 녹색 또는 빨간색으로 바뀝니다.메트릭에 이 정보를 표시하지 않으려면 메트릭 정의에서 목표 달성률 인사이트 유형을 해제하면 됩니다.자세한 내용은 [인사이트 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#configure-insights)을 참조하십시오.

![분기의 목표 달성 계획이 순항하고 있음을 보여주는 목표 달성률 인사이트](/tableau/current/ko-kr/online/ko-kr/Img/pulse_pace_to_goal.png)

#### 즐겨 찾는 메트릭 추적

모니터링하려는 핵심 메트릭이 있는 경우 별 모양 아이콘을 선택하여 즐겨찾기에 추가합니다.메트릭을 즐겨찾기로 추가하려면 해당 메트릭을 팔로우하고 있어야 합니다.

![메트릭의 즐겨찾기 별 아이콘](/tableau/current/ko-kr/online/ko-kr/Img/pulse_favorite_metric.png)

즐겨찾기만 표시하도록 Tableau Pulse 홈 페이지에 표시되는 메트릭을 필터링할 수 있습니다.이메일 및 Slack 요약문에 자주 사용하는 메트릭만 표시하도록 요약문 기본 설정을 조정할 수도 있습니다.즐겨찾기만 표시하도록 요약문을 설정한 경우에도 팔로우하는 모든 메트릭에 대한 알림은 계속 받습니다.요약문 기본 설정에 대한 자세한 내용은 [Tableau Pulse 요약문 관리](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#manage-digest)를 참조하십시오.

![전체 또는 즐겨 찾는 메트릭 옵션으로 필터링](/tableau/current/ko-kr/online/ko-kr/Img/pulse_favorite_filter.png)

### 추가 날짜: 2025년 12월 18일

#### 사용자 지정 달력의 유효성 검사

메트릭 정의의 일부로 사용자 지정 달력을 구성하면 Tableau Pulse가 데이터의 유효성을 검사하여 올바른 형식인지 확인합니다.사용자 지정 달력이 이 유효성 검사를 통과하지 못하면 달력 문제를 해결하는 데 도움이 되는 오류 메시지가 표시됩니다.표시되는 오류는 Tableau Pulse에서 발생한 첫 번째 오류입니다.Tableau Pulse가 사용자 지정 달력의 필드에 있는 유효성을 검사하는 방법을 이해하려면 [사용자 지정 달력에 대한 요구 사항](https://help.tableau.com/current/online/ko-kr/pulse_data_source_requirements.htm#ds-requirement-calendar)을 참조하십시오.

![월이 이미 사용 중이라는 사용자 지정 달력 오류 메시지](/tableau/current/ko-kr/online/ko-kr/Img/pulse_custom_calendar_validation.png)

### 추가 날짜: 2025년 11월 20일

#### 메트릭의 중요한 변경 내용에 대한 모바일 알림 수신

이제 Tableau Mobile은 사용자가 팔로우하는 메트릭에 대한 부정적 변경이 감지되면 푸시 알림으로 사용자에게 알립니다.이러한 알림에는 메트릭이 부정적 임계값 범위로 진입할 때와 새로운 부정적 추세가 감지될 때가 포함됩니다.이러한 데이터 변경에 대해 자세히 알아보려면 해당 알림을 누르면 됩니다.

![부정적 추세에 대한 모바일 알림](/tableau/current/ko-kr/online/ko-kr/Img/pulse_mobile_push_notification.png)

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

#### Enhanced Q&A에서 목표 및 임계값에 대한 인사이트 얻기(Tableau+ 라이선스 버전 필요)

메트릭에 목표나 임계값이 있는 경우 Enhanced Q&A는 이제 해당 컨텍스트를 고려하여 데이터가 목표값이나 임계값 대비 어떻게 성과를 내고 있는지에 대한 인사이트를 제공합니다.Enhanced Q&A에 액세스하려면 메트릭에서 묻기 단추를 선택한 다음 Enhanced Q&A 질문을 선택하면 됩니다.또는 Tableau Pulse 홈 페이지에서 메트릭 그룹에 대한 Enhanced Q&A 질문 중 하나를 선택하면 됩니다.

![목표 달성 가능성에 대한 인사이트](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_goal.png)

#### Tableau Pulse 홈 페이지에서 목표 및 임계값 확인

이제 홈 페이지의 팔로우 탭에 표시된 메트릭 카드에 목표 및 임계값 정보가 표시됩니다.모든 메트릭이 이전 기간 대비, 그리고 목표 또는 임계값 대비 어떻게 성과를 내고 있는지 한눈에 확인할 수 있습니다.

![메트릭 카드에 표시된 분기의 목표](/tableau/current/ko-kr/online/ko-kr/Img/pulse_home_card_goal.png)

#### 메트릭의 연결된 데이터 원본으로 이동

이제 메트릭과 메트릭 정의가 연결된 데이터 원본에 연결되므로 Tableau Cloud에서 해당 데이터 원본을 쉽게 열 수 있습니다.

- 메트릭 정의에서 핵심 정의 단계로 이동한 다음 데이터 원본 이름을 선택합니다.
    
    ![메트릭 정의에서 데이터 원본에 연결](/tableau/current/ko-kr/online/ko-kr/Img/pulse_definition_data_source_link.png)
- 메트릭에서 정보 아이콘을 선택하여 메트릭 메타데이터를 확인한 다음 데이터 원본 이름을 선택합니다.
    
    ![메트릭에서 데이터 원본에 연결](/tableau/current/ko-kr/online/ko-kr/Img/pulse_metric_data_source_link.png)

### 추가 날짜: 2025년 11월 6일

#### 차트에서 설명적 범례 보기

이제 메트릭의 개요 차트에 범례가 표시되어, 차트의 각 요소에 레이블이 지정됩니다.범례를 통해 차트에서 완료된 데이터, 진행 중인 데이터, 예측 데이터는 물론 목표 또는 임계값을 파악할 수 있습니다.

![완료 및 진행 중인 값과 예측을 보여주는 차트 범례](/tableau/current/ko-kr/online/ko-kr/Img/pulse_legend.png)

#### 고급 정의에서 사용자 함수로 데이터 필터링

이제 고급 편집기를 사용하여 메트릭 정의를 만들 때 특정 사용자 또는 그룹에 대한 데이터를 필터링하는 사용자 함수를 추가할 수 있습니다.이러한 함수는 메트릭 정의가 연결된 데이터 원본에 행 수준 보안이 설정되어 있지 않은 경우 유용한 대안이 될 수 있습니다.사용자 함수를 작성하는 방법에 대한 자세한 내용은 [사용자 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm)를 참조하십시오.

### 추가 날짜: 2025년 10월 23일

#### 사용자가 요약문을 수신할 수 있는 채널 제어

Tableau Cloud 관리자는 이제 사용자가 이메일 및 Slack을 통해 Tableau Pulse 요약문 및 알림을 수신하는 기능을 해제할 수 있습니다.채널이 꺼지면 Tableau Pulse 기본 설정에서 이를 알리는 메시지가 사용자에게 나타납니다.자세한 내용은 [요약문 구성](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#digest-time)을 참조하십시오.

![요약문 채널에 대한 사이트 설정](/tableau/current/ko-kr/online/ko-kr/Img/pulse_channel_setting.png)

#### 요약문이 생성되는 날짜 설정

Tableau Cloud 관리자는 이제 주간 및 월간 요약문이 생성되는 요일과 날짜를 설정할 수 있습니다.Tableau Pulse는 이러한 요일의 지정된 시작 시간에 요약문을 생성하기 시작합니다.자세한 내용은 [요약문 구성](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#digest-time)을 참조하십시오.

![요약문 일정에 대한 사이트 설정](/tableau/current/ko-kr/online/ko-kr/Img/pulse_schedule_setting.png)

### 추가 날짜: 2025년 10월 3일

#### 메트릭에 대한 예측 확인

이제 메트릭의 개요 차트에 남은 기간 동안 메트릭이 어떻게 수행될 것으로 예상되는지에 대한 예측이 표시됩니다.예측은 Tableau+ 라이선스 버전이 있는 사이트에서 사용할 수 있으며 기간 누계 시간 범위가 있는 메트릭에만 나타납니다.Tableau Pulse에서 예측에 확신을 갖지 않는 경우 예측이 개요 차트에 표시되지 않지만 여전히 묻기 단추를 사용하여 예측을 볼 수 있습니다.메트릭에 예측을 표시하지 않으려면 메트릭 정의에서 예측 인사이트 유형을 해제하면 됩니다.예측 인사이트 유형에 대한 자세한 내용은 [Tableau Pulse의 인사이트 유형](https://help.tableau.com/current/online/ko-kr/pulse_insights_platform_insight_types.htm#InsightTypesList)을 참조하십시오.

![월말까지의 메트릭 예측](/tableau/current/ko-kr/online/ko-kr/Img/pulse_forecast.png)

#### 기존 메트릭 정의 복제

기존 정의를 복제하면 더 쉽게 메트릭 정의를 만들기 시작할 수 있습니다.정의를 복제하면 거버넌스 단계를 제외한 원래 정의의 모든 구성이 포함되어 복제됩니다.복제는 동일한 데이터 원본에서 여러 측정값에 대한 정의를 설정해야 하는 경우에 특히 유용합니다.복제된 정의를 저장하려면 측정값, 집계, 시간 차원 또는 조정 가능한 메트릭 필터 중 하나 이상을 변경하여 복제된 정의가 원래 정의와 동일하지 않도록 해야 합니다.자세한 내용은 [메트릭 정의 복제](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#clone)를 참조하십시오.

![정의 복제 단추](/tableau/current/ko-kr/online/ko-kr/Img/pulse_clone_definition.png)

#### Enhanced Q&A를 통해 이전 기간에 대해 질문하기

이제 지난 7일, 14일, 30일, 60일 또는 90일 동안 데이터에 무슨 일이 있었는지 질문할 수 있습니다.Enhanced Q&A는 메트릭에 적용할 수 있는 것과 동일한 이전 날짜 기간 필터를 사용하여 정확한 기간을 분석하는 답변을 제공합니다.Enhanced Q&A에 액세스하려면 메트릭에서 묻기 단추를 선택한 다음 Enhanced Q&A 질문을 선택하면 됩니다.또는 Pulse 홈 페이지에서 메트릭 그룹에 대한 Enhanced Q&A 질문 중 하나를 선택하면 됩니다.Enhanced Q&A를 사용하려면 Tableau+ 라이선스 버전이 필요합니다.

![지난 14일 동안의 Enhanced Q&A 결과](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_last_14_days.png)

### 추가 날짜: 2025년 9월 11일

#### 데이터에 따라 동적으로 조정되는 날짜 오프셋 설정

기간 누계 시간 범위를 포함하는 메트릭의 경우 메트릭에 대해 표시되는 값은 오늘 날짜에 대한 값입니다.메트릭의 데이터 원본에 오늘의 데이터가 없는 경우 메트릭 값은 null입니다.메트릭 정의에 동적 날짜 오프셋을 설정하면 메트릭이 null 대신 과거 날짜의 값을 표시합니다.동적 오프셋을 사용하면 Tableau Pulse가 메트릭의 시계열을 조정하여 데이터가 있는 가장 최근 날짜에 끝이 납니다.자세한 내용은 [날짜 오프셋 설정](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#date-offset)을 참조하십시오.

![동적 오프셋 시간 설정](/tableau/current/ko-kr/online/ko-kr/Img/pulse_dynamic_offset.png)

#### 읽기 쉬운 Discover 요약

Enhanced Q&A(Discover)는 이제 지능형 마크다운 서식을 사용하여 읽기 쉬운 인사이트 개요를 생성합니다.AI가 생성한 인사이트 요약은 제목, 중요 항목, 요점으로 자동 구조화되므로 인사이트를 더 쉽고 빠르게 검사하고 이해할 수 있습니다.

**참고:** 현재 Discover의 인사이트 요약에 대해 사용자 지정 서식 컨트롤이 지원되지 않습니다.

![Discover 인사이트 요약](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_formatted_briefs.png)

### 추가 날짜: 2025년 8월 28일

#### 상세 차트에 더 많은 기여자 표시

차원 멤버별로 메트릭에 기여하는 정도가 궁금하십니까?자세히 표시를 선택하면 상세 차트에 더 많은 기여자를 나열할 수 있습니다.상세 차트에는 처음에 7개의 기여자가 표시되며, 자세히 표시를 선택할 때마다 7개가 더 표시되어 총 50개의 기여자가 표시됩니다.

![기여자의 자세히 표시 단추](/tableau/current/ko-kr/online/ko-kr/Img/pulse_show_more.png)

#### 메트릭의 시간 범위를 롤링 기간으로 설정

롤링 기간에는 최근 7일, 14일, 30일, 60일 또는 90일 동안의 데이터가 표시됩니다.1년 동안의 데이터를 월 단위로 표시하는 기간을 선택할 수도 있으며, 해당 기간은 가장 최근에 완료한 달로 끝납니다.이러한 메트릭의 비교 기간은 동일한 롤링 기간을 따릅니다.

시간 범위를 조정하려면 메트릭에서 필터 옵션을 선택합니다.이 필터를 설정하면 해당 필터가 포함된 메트릭이 아직 없는 경우 새 메트릭을 만들게 됩니다.필터링된 메트릭을 팔로우하여 추적해야 합니다.팔로워는 이전 메트릭에서 인계되지 않습니다.

![롤링 기간 옵션](/tableau/current/ko-kr/online/ko-kr/Img/pulse_rolling_window.gif)

#### 메트릭을 탐색할 때 생성형 AI를 사용하여 질문하기(Tableau+)

모든 메트릭에 대해 묻기를 클릭하여 시맨틱 검색을 사용한 질문을 하거나 생성형 AI로 좀 더 심층적으로 질문할 수 있습니다.동일한 인터페이스에서 Ask Q&A를 사용해 신뢰할 수 있는 인사이트를 빠르게 찾거나, Enhanced Q&A(Discover)를 사용하여 동일한 컨텍스트 내에서 대화형의 LLM 기반 탐색을 수행할 수 있습니다.

![메트릭에 대한 생성형 AI 질문](/tableau/current/ko-kr/online/ko-kr/Img/pulse_insight_ask_discover.png)

Tableau Pulse의 메트릭 세부 정보 페이지에서, 주요 인사이트 더 알아보기 아래에서 묻기 단추를 클릭합니다.첫 번째 검색 표시줄에 질문을 입력하여 감지된 인사이트에 대한 시맨틱 검색을 실행합니다.검색 결과에서 스파클 아이콘이 있는 질문을 클릭하여 LLM 기반 탐색과 함께 Enhanced Q&A를 사용할 수 있습니다.열리는 Discover 페이지에서 팔로우하는 동일한 메트릭 또는 관련 메트릭에 대한 후속 질문을 모두 동일한 대화 흐름에서 할 수 있습니다.

동일한 데이터 원본을 공유하는 메트릭에 대해 질문할 수 있습니다.LLM 기반 응답은 사용 가능한 데이터 및 인사이트 범위에 따라 달라질 수 있습니다.Tableau+에서만 사용 가능합니다.

#### 이제 Enhanced Q&A(Discover) 경험 및 인사이트 요약에서 위치 기반 LLM 요청 라우팅이 지원됨

Tableau Pulse Enhanced Q&A(Discover)는 이제 Azure OpenAI를 사용하여 Einstein GPT 게이트웨이를 통한 위치 기반 LLM 라우팅을 지원합니다.(Tableau+ 또는 Einstein 1이 필요합니다.)LLM 요청은 Salesforce 조직을 기준으로 가장 가까운 지원 지역으로 라우팅되어 지연 시간을 개선하고 데이터 상주 요구 사항을 지원합니다.Discover 요청은 Salesforce 조직 ID를 사용하여 수행되며, 필요한 자격이 부여된 경우 마스킹 및 라우팅 제어가 가능합니다.Tableau Pulse의 인사이트 요약은 Tableau에서 관리하는 조직 ID를 사용하며, 위치 기반 LLM 쿼리도 지원합니다.

필요한 자격 조건 외에 수동 설정이나 지역 선택이 필요하지 않습니다.마스킹은 유료 자격과 연결된 경우 제어할 수 있습니다.

가장 가까운 지역이 사용 불가능하거나 오버로드된 경우 트래픽은 자동으로 미국의 Azure OpenAI 위치로 대체됩니다.Azure OpenAI 지역이 대체되는 경우 항상 미국 Azure OpenAI 지역으로 라우팅되며 OpenAI로 직접 라우팅되지 않습니다.자세한 내용은 [Einstein 생성형 AI 플랫폼에서의 위치 기반 LLM 요청 라우팅](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm)을 참조하십시오.

지역 대체는 사용하지 않도록 설정할 수 없습니다.Tableau+ 고객만 감사 로그에 액세스하여 대체 발생 시기를 확인할 수 있으며 감사 로그에서 대체 이벤트 데이터를 가져올 수 있습니다.

### 추가 날짜: 2025년 8월 14일

#### 상관 관계가 있는 메트릭 인사이트를 통해 관련 메트릭의 유사점 또는 차이점 확인

상관 관계가 있는 메트릭은 '고객 만족도는 대기 시간과 어떤 관련이 있습니까?'와 같은 질문에 답할 수 있는 새로운 인사이트 유형입니다.Tableau Pulse는 이제 특정 메트릭이 고려 대상으로 플래그가 지정된 다른 메트릭과 얼마나 유사하거나 다른지 보여줄 수 있습니다.

![상관 관계를 보여주는 메트릭 차트](/tableau/current/ko-kr/online/ko-kr/Img/pulse_insight_correlated_metric.png)

메트릭 정의를 편집할 때 Tableau Pulse에서 메트릭과의 상관 관계를 고려할 후보를 최대 5개까지 선택할 수 있습니다.이러한 후보는 메트릭과 관련이 있는 것으로 간주되며 유사하거나 크게 다른 방식으로 이동할 것으로 예상되는 메트릭 정의를 말합니다.

![상관 관계 후보를 선택하는 옵션](/tableau/current/ko-kr/online/ko-kr/Img/pulse_insight_correlated_metric_candidates.png)

상관 관계가 있는 메트릭 설정에 대한 자세한 내용은 [인사이트 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#configure-insights)을 참조하십시오.

#### Microsoft Teams용 Tableau 앱에서 Tableau Pulse 인사이트 및 알림 확인

이제 Tableau 앱에서 더 많은 Tableau Pulse 기능을 사용할 수 있습니다.

- 인사이트 요약: Tableau Pulse 홈에서 인사이트 요약을 확인하여 데이터의 중요한 변경 사항에 대한 개요를 확보할 수 있습니다.
- 알림: 팔로우하는 메트릭에 대한 부정적 변경에 대한 알림을 볼 수 있습니다.
- 기본 언어로 된 메트릭 인사이트: 개별 메트릭에 대해 표시되는 인사이트는 Microsoft Teams에 설정된 언어를 자동으로 반영합니다.참고로, 인사이트 요약에는 Tableau 앱에 설정된 언어가 사용되며, 이는 Microsoft Teams 언어 설정과는 별개의 설정입니다.

![Microsoft Teams 앱의 Tableau Pulse](/tableau/current/ko-kr/online/ko-kr/Img/pulse_teams_app.png)

Microsoft Teams용 Tableau 앱에 대한 자세한 내용은 [설정 가이드: Microsoft Teams용 Tableau 앱(영문)](https://github.com/tableau/tableau-app-msft-teams)을 참조하십시오.

### 추가 날짜: 2025년 8월 7일

#### 메트릭 상세 차트에 목표 또는 임계값 표시

메트릭의 상세 탭에서 차트 세부 정보를 변경하여 목표 또는 임계값 데이터를 표시할 수 있습니다.이 옵션은 메트릭 정의에 데이터 원본 목표 또는 임계값이 설정되어 있는 경우에만 나타납니다.메트릭 정의에 대한 인사이트 설정에서 목표 및 임계값 상세 인사이트를 조정하여 이 옵션을 해제할 수 있습니다.인사이트 조정에 대한 자세한 내용은 [인사이트 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#configure-insights)을 참조하십시오.메트릭 세부 정보에 대한 자세한 내용은 [세부적인 메트릭 탐색, 기간 조정 또는 필터 적용](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#explore-detail)을 참조하십시오.

![차트 세부 정보 옵션](/tableau/current/ko-kr/online/ko-kr/Img/pulse_chart_detail.png)

#### 일정 외 Slack 알림 받기

Tableau Pulse에서 알림을 식별한 날에 Slack 요약문 수신이 예약되지 않은 경우, 이제 해당 알림이 포함된 Slack 메시지를 수신할 수 있습니다.Tableau Pulse는 24시간마다 사용자가 팔로우하는 메트릭을 검사하여 해당 메트릭이 부정적 임계값 범위에 진입했는지 또는 데이터에 대해 새로운 부정적 추세가 있는지 확인합니다.Slack 요약문을 받는 날에는 알림이 별도의 메시지가 아니라 요약문 상단에 표시됩니다.알림에 대한 자세한 내용은 [Tableau Pulse 알림 받기](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm)를 참조하십시오.

![Slack의 Tableau Pulse 알림](/tableau/current/ko-kr/online/ko-kr/Img/pulse_slack_alert.png)

### 추가 날짜: 2025년 7월 24일

#### 임계값 알림 받기

팔로우 중인 메트릭이 부정적 임계값 범위에 진입하면 이메일, Slack 및 Tableau Mobile으로 알림이 전송되고 Tableau Pulse 사이트에 알림이 표시됩니다.자세한 내용은 [Tableau Pulse 알림 받기](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm)를 참조하십시오.

![임계값 초과 알림](/tableau/current/ko-kr/online/ko-kr/Img/pulse_threshold_crossed_alert.png)

#### 부정적 임계값 범위 설정

메트릭이 임계값 초과 또는 미만으로 유지되어야 하는지 정의하십시오.데이터 원본 임계값과 수동 임계값 모두에 대해 부정적 범위를 설정할 수 있습니다.메트릭의 집계 값이 부정적 범위에 진입하면 Tableau Pulse에서 임계값 알림이 생성됩니다.자세한 내용은 [데이터 원본 목표 및 임계값 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#ds-goal) 및 [수동 목표 또는 임계값 만들기](https://help.tableau.com/current/online/ko-kr/pulse_goals.htm#create-goal)를 참조하십시오.

![부정적 임계값 범위 설정](/tableau/current/ko-kr/online/ko-kr/Img/pulse_threshold_unfavorable_range.png)

#### 메트릭 정의 검색 및 정렬

메트릭 찾아보기 탭에서 검색 아이콘을 선택하여 메트릭 정의 목록을 검색합니다.인증됨, 메트릭 정의 또는 메트릭 열 머리글을 선택하여 해당 열을 기준으로 정렬합니다.

![메트릭 정의 검색](/tableau/current/ko-kr/online/ko-kr/Img/pulse_search_definitions.png)

### 추가 날짜: 2025년 7월 10일

#### 교차 메트릭 분석을 통해 여러 메트릭에 대한 인사이트 발견

Enhanced Q&A(Discover)는 이제 교차 메트릭 분석을 지원하므로 메트릭을 나란히 비교하고 의미 있는 패턴을 표시할 수 있습니다.이는 공통적으로 기여하는 요소를 하이라이트하고, 추세가 함께 움직이는지 또는 반대 방향으로 움직이는지 감지하고, 여러 메트릭에서 이상값인 엔터티에 플래그를 지정하고, 예상 범위를 모두 초과하거나 미달하는 메트릭을 식별하는 등의 작업을 모두 단일 자연어 응답으로 수행할 수 있습니다.자세한 내용은 [Tableau Pulse에서 질문하고 인사이트 발견하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm)를 참조하십시오.

### 추가 날짜: 2025년 6월 5일

#### 일정 외 알림 이메일로 최신 정보 받기

이제 Tableau Pulse는 요약문 수신이 예약되지 않은 날에 알림이 식별되면 이메일을 전송합니다.이전에는 알림이 요약문의 일부로만 전송되었습니다.요약문 수신 빈도를 주별 또는 월별로 설정한 경우, 요약문이 없는 날에 발견된 알림에 대한 이메일 알림을 받지 못합니다.알림에 대한 자세한 내용은 [Tableau Pulse 알림 받기](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm)를 참조하십시오.

![Tableau Pulse 알림 이메일](/tableau/current/ko-kr/online/ko-kr/Img/pulse_alert_email.png)

### 추가 날짜: 2025년 5월 22일

#### 메트릭에 대한 임계값 설정

데이터 원본 또는 수동 임계값을 설정하여 임계값을 기준으로 메트릭의 성능을 측정합니다.데이터 원본 임계값은 메트릭 정의에 설정하는 동적 값입니다.수동 임계값은 개별 메트릭에 설정하는 단일 정적 값입니다.메트릭을 보는 사람은 누구나 임계값을 볼 수 있습니다.자세한 내용은 [데이터 원본 목표 및 임계값 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#ds-goal) 및 [Tableau Pulse에서 수동 목표 및 임계값 설정](https://help.tableau.com/current/online/ko-kr/pulse_goals.htm)을 참조하십시오.

![메트릭에 설정된 임계값](/tableau/current/ko-kr/online/ko-kr/Img/pulse_threshold.png)

### 추가 날짜: 2025년 5월 7일

#### 사용자 지정 달력 설정

표준 양력 달력이 조직의 데이터에 맞지 않는 경우 사용자 지정 달력을 설정하면 됩니다.이제 4-5-4 소매 달력과 같은 달력을 유연하게 구성할 수 있습니다.Tableau Pulse는 사용자 지정 달력을 기반으로 다양한 시간 범위 및 비교 기간에 대한 메트릭 데이터를 집계할 수 있습니다.자세한 내용은 [사용자 지정 달력 설정](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#custom-calendar)을 참조하십시오.

![사용자 지정 달력 설정](/tableau/current/ko-kr/online/ko-kr/Img/pulse_custom_calendar.png)

#### Enhanced Q&A(Discover)의 차원 멤버를 기반으로 질문하기

사용자가 Enhanced Q&A(Discover)의 자연어를 통해 다양한 지역, 세그먼트 또는 기간을 탐색하면서 호기심을 자유롭게 따라갈 수 있습니다.이제 Discover는 차원 값(지역, 제품, 세그먼트)을 기반으로 메트릭을 필터링하거나 차원 멤버(서부 대 동부)를 비교하여 의미 있는 패턴을 발견하는 질문을 처리할 수 있습니다.

예를 들어 '캘리포니아 매출 표시' 또는 'APAC과 EMEA 비교'를 요청하여 호환 가능한 전체 메트릭 집합으로 탐색을 자동으로 확장할 수 있습니다.자세한 내용은 [Tableau Pulse에서 질문하고 인사이트 발견하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm#top)를 참조하십시오.

![컨텍스트 범위를 지정하기 위해 차원 멤버에 대한 질문이 있는 Discover 페이지](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_dimension_question.png)

#### Enhanced Q&A(Discover)를 통해 기본 언어로 질문하고 답변 받기

Enhanced Q&A(Discover)는 이제 Tableau Cloud 지원 언어에 맞춰 다국어 질문 및 응답을 지원합니다.제안된 질문, 후속 질문 및 인사이트 요약은 사이트의 언어 설정에 맞게 조정됩니다.Discover는 질문을 할 때 입력 언어를 감지하여 사이트나 데이터 언어와 다른 경우에도 해당 언어로 LLM 응답을 반환합니다.메트릭 이름과 필터는 명확성과 일관성을 위해 항상 원래 작성된 언어로 유지됩니다.자세한 내용은 [Pulse의 Tableau Agent에서 질문 및 답변에 대한 다국어 지원](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm#Multilin)을 참조하십시오.

![스페인어로 된 인사이트 요약과 질문이 포함된 Enhanced Q&A Discover 페이지](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_multilingual.png)

### 추가 날짜: 2025년 4월 24일

#### 메트릭 정의 인증

메트릭 정의를 인증하면 다른 사람들에게 신뢰할 수 있는 권장 메트릭 정의임을 알릴 수 있습니다.인증된 정의를 기반으로 하는 메트릭에 인증 배지가 나타납니다.이 배지는 사용자가 비즈니스 의사 결정을 내릴 때 이러한 메트릭을 신뢰한다는 확신을 주는 데 도움이 됩니다.

메트릭 정의는 정의 편집 또는 생성의 일부인 새 거버넌스 단계에서 인증됩니다.메트릭 정의에 대한 기존 사용 권한 설정도 거버넌스 단계로 이동되었습니다.자세한 내용은 [거버넌스 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#configure-governance)을 참조하십시오.

![인증된 정의 전환](/tableau/current/ko-kr/online/ko-kr/Img/pulse_certified_definition.png)

### 추가 날짜: 2025년 4월 10일

#### 인사이트 요약에서 메트릭 사용자 지정

메트릭을 팔로우하는 경우 해당 메트릭에 대한 주목할 만한 변경 사항이 있으면 Tableau Pulse 홈 페이지 상단의 인사이트 요약과 Slack 및 이메일 요약문에 나타날 수 있습니다.이제 한 단계 더 나아가 메트릭을 은폐하여 이러한 요약을 사용자 지정할 수 있습니다.메트릭을 은폐하면 메트릭 팔로우를 취소하지 않고도 해당 특정 메트릭에 대한 인사이트를 요약에서 제거할 수 있습니다.자세한 내용은 [홈 페이지 및 요약문 사용자 지정](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#Grouping)을 참조하십시오.

### 추가 날짜: 2025년 3월 27일

#### 메트릭에 대한 사용자 지정 비교 날짜 설정

오늘 또는 어제로 필터링된 메트릭의 경우 사용자 지정 비교를 통해 전년도의 하루 전 또는 해당 동일 날짜와의 비교를 재정의할 수 있습니다.이 비교 옵션을 사용하면 매년 같은 날짜에 속하지 않는 이벤트의 데이터를 비교할 수 있습니다.자세한 내용은 [사용자 지정 일일 비교 설정](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#custom-daily)을 참조하십시오.

![사용자 지정 일일 비교 및 참조 날짜 설정](/tableau/current/ko-kr/online/ko-kr/Img/pulse_custom_comparison.png)

#### 메트릭 값의 소수 자릿수 선택

일정한 소수 자릿수로 데이터 서식을 지정해야 하는 경우 0에서 5 사이의 정확한 숫자를 선택할 수 있습니다.기본적으로 Tableau Pulse는 표시할 소수 자릿수를 자동으로 결정하며, 값이 클수록 소수 자릿수를 더 적게 표시합니다.자세한 내용은 [메트릭 옵션 정의](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#options)를 참조하십시오.

![0~5의 소수 자릿수 옵션](/tableau/current/ko-kr/online/ko-kr/Img/pulse_decimal_places.png)

추가 날짜: 2025년 3월 13일

#### Enhanced Q&A로 더 많은 인사이트 발견(Tableau+)

Enhanced Q&A(Discover)를 사용하면 비즈니스 크리티컬 메트릭 그룹에서 인사이트를 더 쉽게 탐색한 다음 Discover 페이지에서 더욱 심층적으로 살펴볼 수 있습니다.Tableau Pulse의 메트릭이 데이터 원본, 정의 또는 시간 범위별로 그룹화되면 Discover는 통계 알고리즘을 사용하여 그룹화된 메트릭을 면밀히 조사하고, 관련성 있고 흥미로우며 조사할 가치가 있는 인사이트를 표시합니다.

![사용자가 입력한 인사이트 요약, 메트릭 원본 및 새 질문이 포함된 Tableau Pulse의 Discover 페이지](/tableau/current/ko-kr/online/ko-kr/Img/pulse_discover_intro.png)

Enhanced Q&A 환경은 직관적인 주요 인사이트, 관련 비주얼리제이션, 원본 참조 및 제안된 후속 질문을 제공하여 더욱 심도 있는 분석을 돕습니다.Tableau의 AI를 기반으로 하기 때문에 사용자가 자신의 말로 질문하면 데이터에 대한 관련성 높은 자연어 답변을 얻을 수 있습니다.

Enhanced Q&A(Discover)는 Tableau Pulse의 Tableau+ 프리미엄 기능으로, 웹과 모바일 모두에서 사용할 수 있습니다.Tableau Cloud 사이트 설정에서 Enhanced Q&A(Discover)를 켜야 하며, 선택한 Salesforce 조직에 대해 Einstein 생성형 AI가 설정된 Salesforce 조직에 연결해야 합니다.자세한 내용은 [Tableau Pulse에서 질문하고 인사이트 발견하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm) 및 [Pulse의 Tableau Agent 설정](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#tableau-enhancedQA-discover)를 참조하십시오.

#### Ask Q&A의 더 나은 의미적 일치(모든 언어)

이 설정을 켜면 Ask Q&A를 사용할 때 모든 언어에 대한 의미적 일치가 향상됩니다.이 설정이 켜져 있으면 질문과 인사이트 텍스트가 의미적 일치 과정의 일부로 OpenAI로 전송됩니다.OpenAI에 대한 모든 호출은 [Einstein 트러스트 레이어](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5&language=ko_KR)를 거칩니다.자세한 내용은 [Tableau에서 Ask Q&A의 더 나은 의미적 일치 기능 켜기](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#tableau-better-semantic-match-ask)를 참조하십시오.

#### 새로운 부정적 추세에 대한 알림 받기

Tableau Pulse에서 사용자가 추적하는 메트릭에 대한 데이터에서 새로운 부정적인 추세를 감지하면 해당 추세에 대한 알림이 이메일과 Slack 요약문을 통해 전송됩니다.Tableau Mobile을 사용하는 경우 휴대기기에서도 알림을 받습니다.자세한 내용은 [Tableau Pulse 알림 받기](https://help.tableau.com/current/online/ko-kr/pulse_alerts.htm)를 참조하십시오.

![새로운 부정적 추세에 대한 Tableau Mobile Pulse 알림](/tableau/current/ko-kr/online/ko-kr/Img/pulse_mobile_alert.png)

#### 데이터 원본에서 메트릭 정의를 만들 수 있는 사용자 제어

데이터 원본에 새로운 메트릭 정의 만들기 사용 권한 기능이 추가되었습니다.이 기능을 사용하면 이제 데이터 원본에서 메트릭 정의를 만들 수 있는 사용자와, 해당 데이터 원본을 사용하는 메트릭을 볼 수 있는 사용자를 별도로 제어할 수 있습니다.자세한 내용은 [메트릭 정의를 만들기 위한 사용 권한](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#permissions-create-definition)을 참조하십시오.

![메트릭 정의를 만들기 위한 데이터 원본 사용 권한](/tableau/current/ko-kr/online/ko-kr/Img/pulse_data_source_permission.png)

#### Tableau Pulse의 요약문 생성 시작 시점 조정

Tableau 사이트 관리자는 Tableau Pulse가 이메일 및 Slack 요약문을 생성하기 시작하는 시간을 설정할 수 있습니다.이렇게 하면 데이터가 특정 시간에 새로 고쳐지더라도 요약문은 가장 최신 데이터를 반영합니다.자세한 내용은 [요약문 구성](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#digest-time)을 참조하십시오.

![요약문 시작 시간에 대한 사이트 설정](/tableau/current/ko-kr/online/ko-kr/Img/pulse_digest_site_setting.png)

#### 데이터 원본 목표에 대한 집계 유형 설정

이제 Tableau Pulse가 데이터 원본 목표에 대해 데이터를 집계하는 방법을 선택할 수 있습니다.측정값은 합계, 평균, 중앙값, 최대값 또는 최소값으로 집계할 수 있으며 차원은 카운트나 고유 카운트로 집계하여 측정값을 생성할 수 있습니다.이전에는 모든 데이터 원본 목표가 합계로 집계되었습니다.또한, 이제 집계 유형에 상관없이 집계를 사용하는 메트릭 정의에 대해 데이터 원본 목표를 설정할 수 있습니다.이전에는 측정값이 합계 또는 카운트로 집계된 메트릭 정의에 대해서만 데이터 원본 목표를 만들 수 있었습니다.자세한 내용은 [데이터 원본 목표 및 임계값 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#ds-goal)을 참조하십시오.

![데이터 원본 목표 집계 선택 도구](/tableau/current/ko-kr/online/ko-kr/Img/pulse_ds_goal_aggregation.png)

#### 고급 데이터 원본 목표 만들기

고급 편집기를 사용하면 익숙한 Tableau 비주얼리제이션 작성 환경을 사용하여 데이터 원본 목표를 만들 수 있습니다.계산된 필드를 기반으로 목표를 만드는 데에도 고급 편집기를 사용할 수 있습니다.자세한 내용은 [데이터 원본 목표 및 임계값 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#ds-goal)을 참조하십시오.

![데이터 원본 목표의 고급 목표 옵션](/tableau/current/ko-kr/online/ko-kr/Img/pulse_ds_goal_advanced.png)

2025년 1월에 추가된 기능

#### Tableau Pulse 데이터 원본 목표

메트릭 정의를 만들거나 편집할 때 목표 값을 지정하기 위해 데이터 원본의 필드를 사용하는 목표를 설정할 수 있습니다.이 목표는 해당 정의에 기반한 메트릭에 나타나고 메트릭의 시간 범위에 따라 합산됩니다.자세한 내용은 [데이터 원본 목표 및 임계값 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#ds-goal) 및 [메트릭 정의에 대한 데이터 원본 요구 사항](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#ds-requirement-goals)을 참조하십시오.

#### 14개 언어로 사용할 수 있는 Tableau Pulse

이제 Tableau Pulse는 Tableau Cloud에서 사용자가 설정한 언어 및 로캘과 Tableau Mobile의 기기에 설정된 언어를 반영합니다.Tableau는 영어(미국), 영어(영국), 프랑스어(프랑스), 프랑스어(캐나다), 독일어, 이탈리아어, 스페인어, 포르투갈어(브라질), 스웨덴어, 일본어, 한국어, 중국어(번체), 중국어(간체) 및 태국어를 지원합니다.자세한 내용은 [Tableau Cloud 기술 사양](https://www.tableau.com/ko-kr/products/techspecs)을 참조하십시오.

#### 관련 콘텐츠에 대한 Tableau Pulse 링크

메트릭 정의를 만들거나 편집할 때 관련 콘텐츠에 대한 링크를 추가할 수 있습니다.이러한 링크는 각 메트릭의 인사이트 탐색 페이지에 나타납니다.다른 사람들이 데이터를 추적하는 데 도움이 되도록 관련 대시보드, Slack 채널 또는 워크플로우에 대한 링크를 포함하는 것이 좋습니다.자세한 내용은 [핵심 정의 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#create)을 참조하십시오.

#### 대시보드 개체에 대한 Tableau Pulse의 새로운 테두리 스타일

대시보드에 메트릭을 내장할 때 대시보드 개체가 Tableau Pulse의 둥근 모서리 메트릭 카드와 비슷하게 보이도록 Tableau Pulse 스타일 옵션을 선택할 수 있습니다.이 스타일 옵션을 사용하지 않으면 대시보드의 메트릭이 다른 테두리가 없는 대시보드 개체와 비슷해집니다.자세한 내용은 [대시보드에 메트릭 추가 및 대시보드에서 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#dashboard-object)를 참조하십시오.

2024년 12월에 추가된 기능

#### Tableau Pulse에서 예기치 않은 값 인사이트 해제

메트릭 정의 설정(인사이트 탭)에서 예기치 않은 값 인사이트를 해제하여 텍스트 설명과 예상 범위(차트에서 파란색 음영 구간)를 숨길 수 있습니다.자세한 내용은 [Tableau Pulse의 인사이트 유형](https://help.tableau.com/current/online/ko-kr/pulse_insights_platform_insight_types.htm#InsightTypesList)을 참조하십시오.

2024년 11월에 추가된 기능

#### Tableau Pulse의 개인 맞춤형 인사이트 순위 설정

관리자는 Tableau Pulse 배포 설정과 상관없이 사이트 설정에서 Tableau Pulse의 개인 맞춤형 인사이트 순위를 켜거나 끌 수 있습니다.자세한 내용은 [개인 맞춤형 인사이트 순위 해제](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#PersonalizedInsightRankingSet)를 참조하십시오.

2024년 9월에 추가된 기능

#### Tableau Pulse 통화 설정

통화 숫자 형식을 사용하도록 정의를 설정하면 이제 어느 국가의 통화를 사용할지 설정할 수 있으며, Tableau Pulse에 해당 통화 기호와 숫자 형식이 표시됩니다.

### 2024년 8월에 추가된 기능

#### Tableau Pulse 대시보드 개체

이제 대시보드에 Pulse 메트릭 개체를 추가할 수 있습니다.이 개체를 추가할 때 통합 문서에 사용되는 것과 동일한 게시된 데이터 원본에 연결된 메트릭 중에서 선택할 수 있습니다.자세한 내용은 [대시보드에 메트릭 추가 및 대시보드에서 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#dashboard-object)를 참조하십시오.

#### Tableau Pulse 그룹화 및 정렬

메트릭을 그룹화하고 정렬하여 Tableau Pulse 홈 페이지와 요약문을 사용자 지정할 수 있습니다.이제 메트릭을 얼마나 최근에 팔로우했는지에 따라 메트릭을 정렬하거나 메트릭 정의 또는 데이터 원본을 공유하는 메트릭을 그룹화할 수 있습니다.자세한 내용은 [홈 페이지 및 요약문 사용자 지정](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#Grouping)을 참조하십시오.

#### Tableau Pulse 목표

Tableau Pulse에서 목표를 만들어 목표에 대한 메트릭의 진행 상황을 추적할 수 있습니다.목표를 생성한 후에는 Tableau Pulse 요약문과 Tableau Pulse 홈 페이지에서 해당 목표에 대한 진행 상황을 확인할 수 있습니다.자세한 내용은 [Tableau Pulse에서 수동 목표 및 임계값 설정](https://help.tableau.com/current/online/ko-kr/pulse_goals.htm)을 참조하십시오.

#### 인사이트 탐색을 위해 개선된 Tableau Pulse 질문 환경

메트릭에 대해 더 많은 질문을 하면 동일한 메트릭 정의에 기반한 인사이트에 대한 제안을 받을 수 있습니다.이제 시간 세부 수준을 조정하는 질문을 입력하고 현재 메트릭 뷰에 대한 차원 필터를 적용할 수 있습니다.예를 들어, '지난주 캘리포니아의 매출', '기술 부문 확대' 또는 '어제 매출은 어떤가요?'와 같은 질문을 입력할 수 있습니다.자세한 내용은 [모든 사람의 역량을 강화하기 위해 Q&A를 통해 Tableau Pulse가 NLP에 접근하는 방법(영문)](https://www.tableau.com/ko-kr/blog/how-tableau-pulse-approaches-nlp-with-qa)을 참조하십시오.

#### Tableau Pulse for Salesforce 앱

Pulse for Salesforce 앱은 Salesforce 조직을 Tableau에 연결하고, Salesforce 데이터를 기반으로 메트릭을 만들고, 이러한 메트릭을 Salesforce에 표시합니다.자세한 내용은 [Pulse for Salesforce 앱 설정](https://help.tableau.com/current/online/ko-kr/pulse_salesforce.htm)을 참조하십시오.

2024년 7월에 추가된 기능

#### Tableau Pulse 최소 시간 세부 수준

이제 메트릭 정의에 최소 시간 세부 수준을 설정하면 사용자가 필터링하여 메트릭을 만들 때 선택할 수 있는 시간 범위를 제한할 수 있습니다.이는 해당 세부 수준에 대한 데이터가 존재하지 않아 빈 차트가 되는 시간 범위를 사용자가 선택하지 못하게 방지할 수 있습니다.자세한 내용은 [메트릭 값 정의](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#Define)를 참조하십시오.

#### 데이터 원본을 기준으로 한 Tableau Pulse 주 시작

메트릭이 연결되는 데이터 원본의 주 시작일이 기본값(일요일)과 다른 경우 메트릭은 해당 시작일을 반영합니다.해당 요일은 주별 값을 다루는 메트릭 차트 및 인사이트에 대해 주의 첫 번째 날로 표시됩니다.

#### Tableau Pulse 메트릭 정의 편집 제한

특정 사용자와 그룹만 액세스할 수 있도록 메트릭 정의를 편집 또는 삭제할 수 있는 사람을 제한할 수 있습니다.자세한 내용은 [정의, 수동 목표 및 임계값에 대한 편집 제한](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#edit-permissions)을 참조하십시오.

#### Tableau Pulse 레코드 수준 이상값 인사이트 유형

이제 새로운 인사이트 유형인 레코드 수준 이상값을 사용하면 메트릭 값에 영향을 미치는 데이터의 이상값을 쉽게 발견할 수 있습니다.이 인사이트 유형은 일정 기간 동안 메트릭의 행 수준 값 컨텍스트에서 메트릭에 대해 현저하게 높거나 낮은 값을 표시합니다.자세한 내용은 [Tableau Pulse의 인사이트 유형](https://help.tableau.com/current/online/ko-kr/pulse_insights_platform_insight_types.htm#InsightTypesList)을 참조하십시오.

#### Tableau Pulse 이상값 인사이트 설정

Tableau Pulse가 데이터에서 매우 높거나 낮은 값을 찾을지 여부를 제어하려면 레코드 수준 이상값 인사이트 유형을 설정 또는 해제하면 됩니다.자세한 내용은 [인사이트 구성](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#configure-insights)을 참조하십시오.

2024년 6월에 추가된 기능

#### Tableau Pulse 날짜 오프셋

이제 메트릭 정의에 날짜 오프셋을 추가하여 시계열의 마지막 지점을 '오늘'에서 과거의 설정된 일 수로 변경할 수 있습니다.자세한 내용은 [메트릭 값 정의](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#Define)를 참조하십시오.

#### Tableau Pulse의 조정 가능한 메트릭 필터 개선 사항

이제 사용자가 선택할 수 있는 메트릭 필터 옵션은 메트릭 정의에 정의 필터가 적용된 경우 관련된 값만 표시합니다.즉, 예를 들어 메트릭 정의에 데이터를 특정 지역으로 제한하도록 정의 필터가 설정되어 있는 경우 해당 지역의 도시만 조정 가능한 메트릭 필터 옵션으로 표시됩니다.

#### Tableau Pulse의 개인 맞춤형 인사이트 순위

가장 가치 있다고 생각하는 인사이트가 무엇인지 Tableau Pulse에 알려서 인사이트 환경을 개선할 수 있습니다.인사이트에 대한 좋아요 및 싫어요 피드백은 어떤 인사이트를 먼저 보게 될지에 영향을 미칩니다.

#### Slack의 Tableau Pulse 차트

이제 Slack에서 Tableau Pulse 요약문을 확인하면 해당 기간의 데이터를 보여주는 스파크라인 차트를 볼 수 있습니다.

2024년 3월에 추가된 기능

#### Tableau Pulse에서 개선된 대시보드의 메트릭 권장 사항

대시보드에 대한 권장 메트릭을 탐색할 때 이제 Tableau는 더 관련성이 높고 유익한 권장 사항을 표시합니다.또한 데이터 원본의 계산된 필드가 이제 권장 사항에 표시됩니다.

#### Tableau Pulse에서 메트릭 정의의 사전 집계된 필드

이제 정의를 만들 때 데이터 원본에서 사전 집계된 필드를 선택하여 측정값으로 사용할 수 있습니다.

#### Tableau Pulse에서 메트릭에 대해 적용된 필터가 표시됨

메트릭에 대한 인사이트 탐색 페이지를 방문하면 이제 해당 메트릭에 적용된 특정 필터가 차트 위에 나열됩니다.

#### Tableau Pulse의 개선된 탐색 옵션

Tableau Pulse 스파클(인사이트 탐색 페이지의 왼쪽 상단)에는 이제 Tableau Cloud 홈 페이지 및 팔로우하는 메트릭으로 이동하기 위한 드롭다운 옵션이 포함됩니다.

#### Tableau Pulse에서 인사이트를 얻기 위한 임시 질문

안내식 인사이트 환경에서 '묻기' 단추를 클릭하고 메트릭에 대해 표시된 인사이트와 관련된 질문을 직접 입력할 수 있습니다.의미적으로 일치하는 제안을 받아 더 많은 인사이트를 얻을 수 있습니다.자세한 내용은 [모든 사람의 역량을 강화하기 위해 Q&A를 통해 Tableau Pulse가 NLP에 접근하는 방법(영문)](https://www.tableau.com/ko-kr/blog/how-tableau-pulse-approaches-nlp-with-qa)을 참조하십시오.

2024년 2월에 추가된 기능

#### Tableau Pulse 메트릭 팔로우

필터 값을 조정하고 동일한 정의에 기반한 여러 메트릭을 팔로우할 수 있습니다.메트릭을 팔로우하면 기간과 필터 선택이 Tableau Pulse 홈 페이지와 요약문에서 유지됩니다.자세한 내용은 [메트릭 팔로우](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#follow)를 참조하십시오.

#### Tableau Pulse 안내식 인사이트

Tableau Pulse는 메트릭에서 감지한 각 인사이트에 대한 질문을 표시하여 데이터를 탐색할 수 있는 경로를 안내합니다.데이터에 대해 제안된 질문을 클릭하면 기본 데이터에 대한 인사이트와 함께 읽기 쉬운 차트로 답변이 표시됩니다.자세한 내용은 [세부적인 메트릭 탐색, 기간 조정 또는 필터 적용](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm#explore-detail)을 참조하십시오.

#### Tableau Pulse 인사이트 플랫폼

인사이트 플랫폼은 메트릭의 동인, 추세, 기여자 및 이상값을 자동으로 감지합니다.Tableau Pulse는 자연어와 시각적 설명을 사용하여 중요한 인사이트를 선제적으로 표시하고 설명합니다.자세한 내용은 [Tableau Pulse의 인사이트 플랫폼 및 인사이트 유형](https://help.tableau.com/current/online/ko-kr/pulse_insights_platform_insight_types.htm)을 참조하십시오.

#### Tableau Pulse 인사이트 요약

Tableau Pulse는 사용자가 팔로우하는 메트릭 전반을 살펴보고 Tableau의 AI를 활용하여 가장 중요한 인사이트를 요약합니다.인사이트 요약은 LLM(대규모 언어 모델)을 사용하여 개인 맞춤형 개요를 일반 언어로 제공합니다.Tableau의 AI는 Einstein 트러스트 레이어를 기반으로 구축되었습니다. 즉, 데이터 보안과 개인 정보 보호를 손상시키지 않으면서 신뢰할 수 있고 윤리적이며 개방적인 AI 기반 환경을 지원합니다.자세한 내용은 [관심 있는 메트릭의 하이라이트를 보여주는 인사이트 요약](https://help.tableau.com/current/online/ko-kr/pulse_insights_platform_insight_types.htm#insight-summaries)을 참조하십시오.

#### Tableau Pulse 메트릭 계층

메트릭 계층은 데이터에 대한 신뢰할 수 있는 단일 출처를 제공합니다.메트릭 정의를 만들어 메트릭의 기반이 되는 핵심 메타데이터를 지정한 다음 필터와 시간 옵션을 조정하여 다양한 팔로워 그룹에 대한 메트릭을 만들 수 있습니다.자세한 내용은 [Tableau Pulse로 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm)를 참조하십시오.

#### Tableau Pulse 대시보드의 권장 메트릭

Tableau 대시보드에 표시되는 권장 메트릭을 선택하여 메트릭을 만드는 작업을 더 쉽게 시작할 수 있습니다.자세한 내용은 [대시보드에 메트릭 추가 및 대시보드에서 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#recommended-metrics)를 참조하십시오.

#### Tableau Pulse 배포 설정

단일 사용자 그룹 또는 Tableau 사이트의 모든 사용자에 대해 Tableau Pulse를 배포하도록 선택할 수 있습니다.자세한 내용은 [사이트에 Tableau Pulse 배포](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#site-setting)를 참조하십시오.

#### Tableau Pulse 인사이트 요약 설정

인사이트 요약은 Tableau Pulse를 배포하는 데 사용되는 사이트 설정과는 별개로 설정하거나 해제할 수 있습니다.자세한 내용은 [Tableau Pulse용 Tableau의 AI](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#tableau-ai)을 참조하십시오.

#### Tableau Pulse 회계 달력 지원

이제 Tableau Pulse는 데이터 원본 또는 데이터 원본의 특정 필드에 설정된 회계 달력을 반영합니다.자세한 내용은 [회계 달력과 메트릭의 작동 방식](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#fiscal)을 참조하십시오.

#### Tableau Pulse 관리자 인사이트

관리자 인사이트의 사이트 콘텐츠, 사용자 및 구독 데이터 원본에 Tableau Pulse 메타데이터가 추가되었습니다.관리자는 이러한 데이터 원본을 사용하여 사이트의 정의 및 메트릭에 대해 알아볼 수 있습니다.자세한 내용은 [관리자 인사이트를 사용하여 사용자 지정 뷰 만들기](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)를 참조하십시오.

#### Tableau Pulse 기본 시간 비교

이제 메트릭 정의의 일부로 기본 시간 비교를 설정할 수 있으며, 정의에 기반한 모든 메트릭은 요약 및 인사이트에서 해당 비교를 사용할 수 있습니다.자세한 내용은 [메트릭 값 정의](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#Define)를 참조하십시오.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34ccafa8647c15b05e7251709b46987d3986d9bddf090cd0b8e68a913e160784
title: 사이트에서 Tableau Pulse 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/pulse_set_up.md
canonical_url: https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 105e66f02520b3115b2a78db1d45396e5593bdc1b9f1a78a1fb7fb831cff76ed
description: Set up your Tableau Cloud site for Tableau Pulse and learn how to control governance for metrics.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트에서 Tableau Pulse 설정

Tableau Pulse는 중요한 메트릭에 대한 개인화된 인사이트를 작업 흐름에서 바로 사용자에게 제공합니다.Creator, 사이트 관리자 Explorer 또는 Explorer(게시 가능) 사이트 역할이 있는 사용자는 메트릭 정의를 추가할 수 있으며, 모든 사용자는 메트릭을 팔로우하여 인사이트를 발견하고 데이터 변경 사항에 대해 알아볼 수 있습니다.정의, 메트릭 및 생성 방법에 대한 자세한 내용은 [Tableau Pulse로 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm)를 참조하십시오.Viewer(뷰어)가 메트릭과 상호 작용하는 방법에 대한 자세한 내용은 [Tableau Pulse로 메트릭 탐색](https://help.tableau.com/current/online/ko-kr/pulse_explore_metrics.htm)을 참조하십시오.

![Pulse 홈 페이지](/tableau/current/ko-kr/online/ko-kr/Img/pulse_home.png)

메트릭을 팔로우하는 사용자는 이메일이나 Slack을 통해 데이터에 대한 인사이트가 포함된 정기적인 요약문을 받습니다.Tableau Pulse를 사용하면 정기적으로 Tableau에 액세스하지 않는 사용자가 평소 작업하는 위치에서 벗어나지 않고도 데이터를 이해할 수 있습니다.더 자세히 알아보고 싶은 사용자는 Tableau Cloud의 메트릭을 방문하여 안내식 셀프 서비스 데이터 분석에 관여하고 다양한 요인이 데이터에 어떤 영향을 미치는지 확인할 수 있습니다.

## 사이트에 Tableau Pulse 배포

Tableau Pulse를 배포하는 사이트 설정은 기본적으로 해제되어 있습니다.Tableau Pulse를 배포할 때 단일 사용자 그룹에 대해 설정하거나 사이트의 모든 사용자에 대해 설정하도록 선택할 수 있습니다.전체 조직이 사용할 수 있도록 하기 전에 일부 사용자가 탐색하고 평가할 수 있도록 단일 그룹에 대해 Tableau Pulse를 제어된 방식으로 배포하고 설정할 수 있습니다.Tableau Pulse용 사용자 그룹을 만드는 방법을 알아보려면 [그룹 만들기와 그룹에 사용자 추가](https://help.tableau.com/current/online/ko-kr/to_add_users_groups.htm)를 참조하십시오.

Tableau Pulse를 배포하려면 사이트의 설정 페이지를 방문하십시오.

1. 기본 Tableau Cloud 탐색 메뉴에서 설정을 선택합니다.
2. Tableau Pulse > 배포에서 Tableau Pulse 설정을 선택합니다.
3. 모든 사용자 또는 특정 그룹에 대해 Tableau Pulse를 설정할지 여부를 선택합니다.
4. Tableau Pulse를 그룹으로 제한하도록 선택한 경우 해당 그룹을 선택합니다.
5. 저장을 선택합니다.

액세스 권한이 없는 사용자는 Tableau Pulse URL을 방문하면 이를 알리는 메시지를 받게 됩니다.또한 Tableau Pulse를 그룹으로 제한하면 동일한 사용자가 다른 그룹에 속하더라도 팔로워를 추가하기 위해 검색할 때 해당 그룹만 사용할 수 있습니다.

### Tableau Pulse의 API 사용 가능 여부

Tableau Pulse를 지정된 그룹으로 제한하는 것은 외부 API 수준에서 지원되지 않습니다.사이트 설정이 완전히 해제된 경우 API는 사용자가 Tableau Pulse에 액세스하는 것을 허용하지 않습니다.Tableau Pulse에 대한 사이트 설정이 켜져 있으면 설정에서 지정된 그룹으로 제한하는지 여부에 관계없이 API가 내장된 경우와 같이 API를 통해 호출되는 상황에서 모든 사용자가 Tableau Pulse에 액세스할 수 있습니다.Tableau Pulse용 API 사용에 대한 자세한 내용은 [Tableau Pulse 내장](https://help.tableau.com/current/api/embedding_api/ko-kr/docs/embedding_api_pulse.html) 및 [Tableau Pulse REST API 메서드](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_pulse.htm)를 참조하십시오.

### 액세스 권한이 없는 사용자에게 지속되는 요약문 중지

Tableau Pulse를 처음 배포한 후 데이터 원본을 쿼리하고 메트릭 요약 정보를 전송하는 서비스는 사이트 설정이 설정되어 있든 해제되어 있든 계속 실행됩니다.사이트 설정은 Tableau Pulse가 탐색 메뉴에 표시되는지 여부와 사용자가 Tableau Pulse 홈 페이지 및 개별 메트릭 페이지에 액세스할 수 있는지 여부를 제어합니다.

Tableau Pulse 서비스는 계속 실행되므로 이전에 액세스 권한이 있었고 메트릭을 팔로우했던 모든 사용자는 자신이 속하지 않은 그룹에 대한 액세스가 제한되거나 Tableau Pulse 액세스 권한이 있는 그룹에서 제거되더라도 해당 메트릭에 대한 요약문을 받게 됩니다.이러한 사용자가 요약본으로 전송된 메트릭의 링크를 열려고 하면 Tableau Pulse에 액세스할 수 없다는 알림이 표시되며, 이러한 메트릭의 팔로우를 취소할 수 없게 됩니다.

Tableau Pulse에 액세스할 수 없는 사용자가 요약문을 수신하지 못하도록 하려면 해당 사용자가 팔로우하는 메트릭에서 해당 사용자를 제거해야 합니다.Tableau Pulse를 해제하거나 더 적은 사용자 집합으로 제한하기 전에 이 작업을 수행하십시오. 그래야 해당 사용자가 액세스할 수 없는 메트릭에 대한 링크가 포함된 요약문을 받지 않습니다.

## 사이트 설정

Tableau 관리자는 사용자가 Tableau Pulse를 최대한 활용하도록 도울 수 있습니다.사용자가 시작하기 전에 메트릭에 필요한 데이터가 사용 가능한지 확인하고 선택적 기능을 설정하십시오.

- 사용자가 메트릭을 만들 수 있도록 사이트에 게시된 데이터 원본이 있는지 확인하십시오.메트릭의 특정 데이터 요구 사항에 대한 자세한 내용은 [Tableau Pulse용 데이터 설정](https://help.tableau.com/current/online/ko-kr/pulse_data_source_requirements.htm)을 참조하십시오.사용자가 데이터에 액세스할 수 있는지 확인하려면 [Tableau Pulse의 거버넌스 이해](#permissons)을 참조하십시오.
- 사용자가 Slack에서 Tableau Pulse 요약문을 받을 수 있도록 하려면 Tableau 사이트를 Slack에 연결하십시오.자세한 내용은 [Tableau와 Slack 작업 영역 통합](https://help.tableau.com/current/online/ko-kr/slack_admin.htm)을 참조하십시오.
- 사용자가 개인화된 인사이트 요약을 볼 수 있도록 하려면 Tableau의 AI를 설정하십시오.더 자세한 내용은 [Tableau Pulse용 Tableau의 AI](#tableau-ai)를 참조하십시오.

레거시 메트릭 기능은 2024년 2월에 Tableau Cloud에서 사용 중지되었습니다.사이트의 레거시 메트릭은 Tableau Pulse로 인계되지 않습니다.레거시 메트릭이 있는 경우 데이터 원본, 측정값 및 시간 차원을 기록해 두고 Tableau Pulse에서 다시 만드십시오.레거시 메트릭에 대한 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하십시오.

## Tableau Pulse의 거버넌스 이해

설정과 사용 권한을 조합하여 Tableau Pulse와 해당 기능에 대한 액세스를 제어할 수 있습니다.

- 사이트 설정은 Tableau Pulse에 액세스하고 생성형 AI를 사용하는 기능을 볼 수 있는 권한을 제어합니다.[사이트에 Tableau Pulse 배포](#site-setting) 및 [Tableau Pulse용 Tableau의 AI](#tableau-ai)를 참조하십시오.
- 데이터 원본에 대한 사용 권한과 데이터 자체에 대한 인증은 메트릭을 보고 메트릭 정의를 생성하는 기능을 제어합니다.[메트릭을 보기 위한 사용 권한](#permissions-viewing)을 참조하십시오.
- 메트릭 정의에 대한 설정은 메트릭 정의와 목표를 편집 또는 삭제할 수 있는 사용자를 제어합니다.[메트릭 및 목표 편집 권한](#permissions-editing)을 참조하십시오.

### 사이트 역할이 Tableau Pulse 액세스에 미치는 영향

Tableau Pulse에서 메트릭 정의를 생성, 편집 또는 삭제하려면 사용자에게 Creator, 사이트 관리자 Explorer 또는 Explorer(게시 가능) 사이트 역할이 있어야 합니다.메트릭 생성 및 보기, 메트릭 팔로우 및 메트릭에 팔로워 추가, 메트릭 목표 설정 및 편집에 대해서는 사이트 역할 제한이 없습니다.작업을 허용하지 않는 사이트 역할이 있는 사용자는 부여된 사용 권한에 관계없이 해당 작업을 수행할 수 없습니다.

### 메트릭을 보기 위한 사용 권한

Tableau Pulse의 메트릭은 Tableau Cloud의 프로젝트 콘텐츠 계층 구조에 속하지 않거나 콘텐츠 기반 사용 권한에 의해 관리되지 않으므로 사용자가 개별 메트릭을 볼 수 있는 기능을 거부할 수 없습니다.그러나 게시된 데이터 원본에 대한 사용 권한을 조정하여 사용자가 해당 데이터 원본에 기반한 메트릭을 볼 수 있는지 여부를 제어할 수 있습니다.또한, 메트릭을 볼 때 사용자에게 표시되는 데이터는 데이터 원본에 적용된 행 수준 보안을 따릅니다.

메트릭을 보려면 사용자에게 다음이 필요합니다.

- 메트릭이 연결된 게시된 데이터 원본에 대한 '연결' 및 '보기' 사용 권한 기능.사용 권한에 대한 자세한 내용은 [사용 권한 기능 및 템플릿](https://help.tableau.com/current/online/ko-kr/permissions_capabilities.htm)을 참조하십시오.
- 메트릭이 연결된 데이터 원본의 데이터에 대한 액세스 권한.

Tableau Pulse는 사용자에게 데이터 원본에 대한 데이터베이스 또는 데이터 연결에 로그인하라는 메시지를 표시하지 않습니다.대신, 사용자가 메트릭 데이터에 액세스하려면 다음 중 하나가 충족되어야 합니다.

- 데이터 원본의 자격 증명이 내장되어 있습니다.내장된 자격 증명에 대한 자세한 내용은 [게시된 데이터 액세스를 위한 자격 증명 설정](https://help.tableau.com/current/online/ko-kr/publishing_sharing_authentication.htm)을 참조하십시오.
- 사용자의 자격 증명은 SSO(Single Sign-On)로 데이터 원본에 전달됩니다.
- 사용자의 자격 증명은 데이터 원본에 저장됩니다.자세한 내용은 [데이터 연결을 위한 저장된 자격 증명 관리](https://help.tableau.com/current/online/ko-kr/manage_stored_credentials.htm)를 참조하십시오.
- 데이터 원본에서는 사용자가 데이터에 액세스하기 위해 인증할 필요가 없습니다.

사용자가 올바른 권한이 없는 메트릭을 보려고 하면 해당 메트릭이 존재하지 않거나 액세스할 수 있는 권한이 없다는 메시지가 표시됩니다.

### 메트릭 정의를 만들기 위한 사용 권한

사이트 역할이 Creator, 사이트 관리자 Explorer 또는 Explorer(게시 가능)인 모든 사용자는 메트릭 정의를 만들 수 있습니다.사용자가 정의를 만드는 기능을 거부할 수는 없지만 메트릭 정의를 만들 때 사용자가 연결할 수 있는 데이터 원본을 제한할 수 있습니다.

데이터 원본에서 메트릭 정의를 만들려면 사용자에게 데이터 원본에 대한 '메트릭 정의 만들기' 사용 권한 기능이 있어야 합니다.또한 해당 데이터 원본에 연결된 메트릭을 보는 데 필요한 것과 동일한 액세스 권한이 있어야 합니다.자세한 내용은 [메트릭을 보기 위한 사용 권한](#permissions-viewing)을 참조하십시오.

사용자가 데이터 원본에 따라 메트릭을 볼 수 있도록 하되 해당 데이터 원본에 기반한 메트릭을 만들 수 없도록 하려는 경우, 보기 및 연결 기능은 허용하고 메트릭 정의 만들기 기능은 거부하면 됩니다.

### 메트릭을 만들기 위한 사용 권한

Tableau Pulse에서 메트릭을 만들 수 있는 사용자를 제한하는 설정은 없으며, 메트릭 만들기에 대한 사이트 역할 제한이 없습니다.사용자가 기존 메트릭을 필터링할 때마다 새 메트릭이 만들어집니다(해당 필터 조합으로 기존 메트릭이 아직 존재하지 않는 경우).사용자가 기존 메트릭을 볼 수 있는 한 필터를 조정하여 새 메트릭을 만들 수 있습니다.

### 메트릭 및 목표 편집 권한

메트릭 정의에 대한 설정을 조정하여 메트릭 정의를 편집하거나 삭제할 수 있는 사용자와 해당 정의를 기반으로 메트릭에 대한 목표를 설정, 편집 또는 삭제할 수 있는 사용자를 제어할 수 있습니다.사이트 역할에서 허용하지 않는 경우 이러한 설정을 통해 사용자에게 정의를 편집할 수 있는 권한이 부여되지 않습니다.Tableau 관리자는 사이트 역할에 따라 모든 메트릭 정의 및 목표를 편집할 수 있는 기능이 제공되므로 편집자로 추가할 필요가 없습니다.자세한 내용은 [정의, 수동 목표 및 임계값에 대한 편집 제한](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#edit-permissions)을 참조하십시오.

## 요약문 구성

사용자가 Tableau Pulse 요약문 및 주기 외 알림을 받는 시기와 위치를 제어할 수 있습니다.

### 사용자가 요약문을 수신할 수 있는 채널 제한

사용자가 이메일, Slack 또는 Microsoft Teams 요약문 및 알림을 수신하도록 허용할지 여부를 선택합니다.이 설정은 사이트의 모든 사용자에게 영향을 미칩니다.사용자는 개별 Tableau Pulse 기본 설정에서 채널을 해제할 수도 있습니다.

1. 기본 Tableau Cloud 탐색 메뉴에서 설정을 선택합니다.
2. Tableau Pulse > 요약문에서 사용자가 요약문을 받을 수 있는 채널을 선택합니다.
3. 저장을 선택합니다.

사용자가 Slack 또는 Microsoft Teams에서 요약문을 받으려면 Tableau를 이러한 응용 프로그램에 연결해야 합니다.자세한 내용은 [Tableau와 Slack 작업 영역 통합](https://help.tableau.com/current/online/ko-kr/slack_admin.htm) 및 [Microsoft 365용 Tableau 앱 설정](https://help.tableau.com/current/online/ko-kr/teams_set_up.htm)을 참조하십시오.

### 요약문 시작 시간 및 일정 설정

Tableau Pulse가 요약문을 생성하기 시작하는 시간을 변경할 수 있습니다.또한 주간 및 월간 요약문이 생성되는 요일과 날짜를 설정할 수도 있습니다.이러한 설정은 특정 시간 또는 날짜에 데이터를 새로 고쳐 Tableau Pulse 요약문에 최신 데이터를 포함하도록 하는 경우에 유용합니다.

1. 기본 Tableau Cloud 탐색 메뉴에서 설정을 선택합니다.
2. Tableau Pulse > 요약문 일정에서 요약문 시작 시간에 대해 시간을 선택합니다.시작 시간은 요약문이 전송되는 시간이 아니라 Tableau Pulse가 요약문을 생성하기 시작하는 시간입니다.요약문을 생성하고 전송하는 데 1시간 넘게 걸릴 수 있습니다.
3. 빈도가 매주 및 매월인 경우 Tableau Pulse가 이러한 요약문을 생성하는 요일과 날짜를 선택합니다.
4. 저장을 선택합니다.

## Tableau Pulse용 Tableau의 AI

Tableau의 AI는 Tableau의 생성형 인공 지능 기술입니다.Tableau Pulse는 Tableau의 AI를 사용하여 다음과 같은 기능을 제공합니다.

- 팔로우하는 메트릭에 대한 인사이트의 개인화된 요약
- Ask Q&A의 더 나은 의미적 일치(모든 언어)
- Pulse의 Tableau Agent를 통해 메트릭과 인사이트 그룹에 대해 심층적인 대화형 탐색

이러한 기능에 대한 설정은 기본적으로 해제되어 있으므로 이를 사용하려면 Tableau Cloud에서 각 설정을 개별적으로 켜야 합니다.

**참고**: Tableau Pulse용 Tableau의 AI 설정은 Tableau Pulse 배포 설정과 별개입니다. 즉, Tableau Pulse를 설정해도 Tableau의 AI 설정은 켜지지 않습니다.

Tableau Pulse는 생성형 AI를 훈련하는 데 사용자 사이트의 데이터를 사용하지 않습니다.Tableau의 AI에서 인사이트 요약 또는 인사이트 개요를 생성하라는 프롬프트가 처리되면 해당 프롬프트와 답변은 잊혀집니다.데이터는 Tableau 외부에 저장되지 않으며, Tableau의 AI가 수집하는 유일한 데이터는 사용자가 인사이트 요약에 대해 제출하는 자발적인 피드백입니다.자세한 내용은 [Tableau용 Einstein 생성형 AI](https://help.tableau.com/current/tableau/ko-kr/about_tableau_gai.htm)를 참조하십시오.

### 메트릭 인사이트 요약 켜기

두 개 이상의 메트릭을 팔로우할 때 Tableau Pulse는 관심 메트릭 전체에 대한 최신 인사이트를 빠르게 확인하는 데 도움이 되는 개요를 제공합니다.사용 가능한 경우 이 인사이트 요약은 요약문 및 Tableau Pulse 홈 페이지에 표시됩니다.자세한 내용은 [관심 있는 메트릭의 하이라이트를 보여주는 인사이트 요약](https://help.tableau.com/current/online/ko-kr/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest)을 참조하십시오.

사이트에서는 기본적으로 Tableau의 AI가 해제되어 있습니다.이 설정을 켜면 사용자가 개인화된 인사이트 요약을 확인하고 메트릭의 중요한 변경 사항에 대한 개요를 빠르게 얻을 수 있습니다.

**참고**: 이 기능을 사용하기 위해 Salesforce 조직에 로그인할 필요가 없습니다.

1. 기본 Tableau Cloud 탐색 메뉴에서 설정을 선택한 다음 일반 탭을 선택합니다.
2. Tableau의 AI에서 Tableau Pulse: 핵심 메트릭 인사이트 요약을 선택합니다.
3. 저장을 선택합니다.

**참고**: Tableau Pulse용 Tableau의 AI 설정은 Tableau Pulse 배포 설정과 별개입니다. 즉, Tableau Pulse를 설정해도 Tableau의 AI 설정은 켜지지 않습니다.

Tableau Pulse용 Tableau의 AI 설정을 켜면 생성형 AI가 부정확하거나 유해한 답변을 생성할 수 있음을 알리는 알림이 사용자에게 표시됩니다.사용자는 좋아요 또는 싫어요 평점을 선택하여 표시되는 인사이트 요약의 품질에 대한 피드백을 남길 수 있습니다.

Tableau Pulse용 Tableau의 AI는 이러한 인사이트 요약의 언어를 생성하는 데 사용되지만 Tableau의 AI는 데이터 인사이트 식별에 관여하지 않으며, 인사이트 요약에서 숫자가 변경되지 않았는지 확인하는 검사가 있습니다.Tableau Pulse가 발견한 인사이트는 기존 Tableau 비주얼리제이션 작성 환경에서 데이터를 분석하는 데 사용되는 것과 동일한 유형의 통계적 모델링을 기반으로 합니다.

### Tableau에서 Ask Q&A의 더 나은 의미적 일치 기능 켜기

Ask Q&A는 단일 메트릭에 기반하여 인사이트를 찾아내고 추가 질문을 제안합니다.현재 메트릭 뷰에 대한 시간 세부 수준을 조정하고 차원 필터를 적용하는 질문을 직접 입력할 수 있습니다.예를 들어, '지난주 캘리포니아의 매출', '기술 부문 확대' 또는 '어제 매출은 어떤가요?'와 같은 질문을 입력할 수 있습니다.자세한 내용은 [Tableau Pulse에서 질문하고 인사이트 발견하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm) 및 [모든 사람의 역량을 강화하기 위해 Q&A를 통해 Tableau가 NLP에 접근하는 방법(영문)](https://www.tableau.com/ko-kr/blog/how-tableau-pulse-approaches-nlp-with-qa)을 참조하십시오.

사용자의 사이트에서는 기본적으로 Ask Q&A에 대한 더 나은 의미적 일치 기능이 해제되어 있습니다.언어에 관계없이 Ask Q&A를 사용하여 단일 메트릭을 탐색할 때 최상의 의미적 결과를 얻으려면 이 설정을 켜십시오.

이 설정을 켜면 Ask Q&A를 사용할 때 모든 언어에 대한 의미적 일치가 향상됩니다.이 설정이 켜져 있으면 질문과 인사이트 텍스트가 의미적 일치를 위한 계산 프로세스의 일부로 OpenAI로 전송됩니다.OpenAI에 대한 모든 호출은 [Einstein 트러스트 레이어](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5&language=ko_KR)를 거칩니다.

**참고**: 이 기능을 사용하기 위해 Salesforce 조직에 로그인할 필요가 없습니다.

1. 기본 Tableau Cloud 탐색 메뉴에서 설정을 선택한 다음 일반 탭을 선택합니다.
2. Tableau의 AI에서 Tableau Pulse: 질문에 대해 의미적으로 더 많이 일치하는 인사이트를 원하는 언어로 답변 받기를 선택합니다.
3. 저장을 선택합니다.

**참고**: Tableau Pulse용 Tableau의 AI 설정은 Tableau Pulse 배포 설정과 별개입니다. 즉, Tableau Pulse를 설정해도 Tableau의 AI 설정은 켜지지 않습니다.

Tableau Pulse용 Tableau의 AI 설정을 켜면 생성형 AI가 부정확하거나 유해한 답변을 생성할 수 있음을 알리는 알림이 사용자에게 표시됩니다.사용자는 좋아요 또는 싫어요 등급을 선택하여 답변으로 표시되는 인사이트의 품질에 대한 피드백을 남길 수 있습니다.

### Pulse의 Tableau Agent 설정

Pulse의 Tableau Agent는 Tableau의 AI를 사용하여 개별 메트릭을 넘어 메트릭 그룹 간의 연관성을 파악할 수 있도록 분석을 수행합니다.자세한 내용은 [Tableau Pulse에서 질문하고 인사이트 발견하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm)를 참조하십시오.Pulse의 Tableau Agent는 Tableau+ 기능입니다. 그러나 제한된 시간 동안 Pulse의 Tableau Agent를 무료로 사용해 볼 수 있습니다.자세한 내용은 [Pulse의 Tableau Agent 체험](https://help.tableau.com/current/online/ko-kr/tableau_gai_trial.htm)을 참조하십시오.

**참고:** Enhanced Q&A(Discover)의 이름이 Pulse의 Tableau Agent로 변경되었습니다.기능은 동일하게 유지됩니다.이름만 변경했을 뿐입니다.

Pulse의 Tableau Agent는 사이트에 대해 기본적으로 해제되어 있습니다.Tableau Pulse의 메트릭 그룹을 기반으로 대화형 질문 및 답변 환경을 구축하려면 이 설정을 켜십시오.

**중요:** Pulse의 Tableau Agent를 사용하려면 Salesforce 조직이 Tableau Cloud에 연결되어 있어야 합니다.연결 설정은 Tableau Cloud의 일반 설정에서 Tableau의 AI 섹션 시작 부분에 있습니다.또한 선택한 Salesforce 조직에 대해 Salesforce의 Einstein 생성형 AI를 설정해야 합니다.

Tableau Cloud에서 Pulse의 Tableau Agent를 사용할 수 있게 설정하려면 Salesforce와 Tableau Cloud 사이트 모두에서 구성을 변경해야 합니다.[AI용 Tableau Cloud 사이트 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai)에서 여러 단계로 이루어진 절차에 대한 지침을 따르십시오.

Pulse의 Tableau Agent 평가판을 사용하는 경우에는 전용 Salesforce 조직 연결이 필요하지 않습니다.평가판을 시작하는 방법을 알아보려면 [Pulse의 Tableau Agent 평가판 시작](https://help.tableau.com/current/online/ko-kr/tableau_gai_trial.htm#start-trial)을 참조하십시오.

1. [AI용 Tableau Cloud 사이트 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai) 도움말 항목의 지침을 따르십시오.
2. 기본 Tableau Cloud 탐색 메뉴에서 설정을 선택한 다음 일반 탭을 선택합니다.
3. 기능별 AI 설정에서 Pulse의 Tableau Agent: 대화형 분석을 통해 더 심층적인 인사이트 제공 관련 행을 찾습니다.
4. 동작(...) 메뉴에서 설정을 선택합니다.특정 사용자 그룹에 대해서만 기능을 설정하려면 사용자 액세스를 클릭한 다음 액세스를 허용할 그룹을 선택합니다.
5. 저장을 선택합니다.

**참고**: Tableau Pulse용 Tableau의 AI 설정은 Tableau Pulse 배포 설정과 별개입니다. 즉, Tableau Pulse를 설정해도 Tableau의 AI 설정은 켜지지 않습니다.

Tableau Pulse용 Tableau의 AI 설정을 켜면 생성형 AI가 부정확하거나 유해한 답변을 생성할 수 있음을 알리는 알림이 사용자에게 표시됩니다.

## 개인 맞춤형 인사이트 순위 해제

Tableau 사이트에서는 '개인 맞춤형 인사이트 순위' 설정이 기본적으로 켜져 있습니다.이 설정을 켜면 사용자는 인사이트에 대해 좋아요 또는 싫어요 피드백을 제공할 수 있습니다.그런 다음 해당 피드백을 Tableau Pulse 인사이트 플랫폼에서 사용하여 사용자에게 표시되는 인사이트 유형을 더욱 개인에게 맞추고 순위를 매깁니다.이 설정은 Tableau Pulse 배포 설정과는 별개입니다.

1. 기본 Tableau Cloud 탐색 메뉴에서 설정을 선택한 다음 일반을 선택합니다.
2. 개인 맞춤형 인사이트 순위에서 설정(수신하는 인사이트를 개선하기 위해 사용자가 피드백을 제출할 수 있음)을 선택합니다.
3. 저장을 선택합니다.

개인 맞춤형 인사이트 순위가 해제되면 사용자는 개별 인사이트에 대해 좋아요 또는 싫어요 피드백을 제출할 수 없습니다.

## 메트릭 문제 해결

사이트의 사용자가 메트릭 정의를 만들거나 메트릭을 볼 때 데이터가 표시되지 않으면 데이터 원본에 문제가 있을 수 있습니다.오늘 날짜가 해당 월의 1일과 같이 시계열에서 현재 기간의 시작일일 경우 오직 해당 시점에 대한 차트만 표시된다는 점에 유의하십시오.이는 데이터 원본의 문제가 아닙니다.기간이 진행됨에 따라 시계열의 새로운 시점이 추가됩니다.

**사용자가 메트릭 정의를 만들고 있는데 미리 보기에 데이터가 없는 경우:** Tableau Pulse는 현재 기간 누계에 대한 미리 보기 데이터를 제공합니다.선택한 측정값에 최근 데이터가 없으면 사용자는 차트에서 미리 보기를 볼 수 없습니다.데이터 원본을 확인하여 데이터가 업데이트되고 있는지 확인하십시오.

**사용자가 보고 있는 메트릭에서 이전에는 데이터가 있었지만 지금은 없는 경우:** 메트릭에 사용된 필드가 데이터 원본에서 제거되었거나 변경되었는지 확인하십시오.이러한 변경 사항을 고려하여 메트릭 정의를 편집하면 해당 정의에 기반하는 모든 메트릭에 변경 사항이 반영됩니다.자세한 내용은 [메트릭 정의 편집](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#edit)을 참조하십시오.
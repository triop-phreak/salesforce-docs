---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7b003dea853fd81158c18e11cf199a8681f999bb1d3f353f59bb3030e0b5387
title: Tableau Agent로 대시보드 탐색
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dashboard-narratives.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dashboard-narratives.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3612aed4dd14429bff77e541ca1592f206895566fe15c14421700d817fd7578c
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Agent로 대시보드 탐색

대시보드의 Tableau Agent는 비즈니스 사용자에게 다음과 같은 도움을 주는 AI 비서입니다.

- 대시보드의 내용에 대한 요약 보기
- 대시보드에서 비주얼리제이션에 대한 인사이트 얻기
- 자연어를 사용하여 심층적인 질문하기

대시보드 작성자는 대시보드 수준에서 각 기능을 사용하도록 설정하거나 해제할 수 있습니다.특정 워크시트를 포함 또는 제외하거나 특정 유형의 인사이트에만 집중하도록 대시보드 인사이트를 구성할 수도 있습니다.

현재, 대시보드의 Tableau Agent는 대시보드를 작성하는 데는 도움이 되지 않습니다.

## 시작하기

대시보드의 Tableau Agent를 사용하려면 먼저 몇 가지 항목을 설정해야 합니다.

### 일반 요구 사항

- 데이터 원본 및 통합 문서가 AI 소비에 최적화되었는지 확인해야 합니다.자세한 내용은 [Tableau Agent 모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm)를 참조하십시오.
- 사이트에서 대시보드의 Tableau Agent를 사용하도록 설정합니다.
    
    - **Tableau Cloud**: Tableau Cloud+, Tableau+ 또는 Tableau Cloud 평가판 사이트가 필요합니다.자세한 내용은 [클라우드 사이트에서 Tableau용 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.
    - **Tableau Server**(버전 2026.3 이상): 현재 베타 버전으로 지원됩니다.프로그램에 참여하고 Tableau Server+가 있어야 합니다.OAuth 인증과 함께 사용자 지정 게이트웨이를 사용하는 경우 대시보드의 Tableau Agent를 사용할 수 없습니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.
- 대시보드 사용자에게 AI 액세스 및 전체 데이터 쿼리 통합 문서 사용 권한을 부여해야 합니다.자세한 내용은 [필수 요건](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm#prerequisites)을 참조하십시오.

### 대시보드 소비자 요구 사항

대시보드를 소비하는 사용자는 다음 조건이 충족되어야 대시보드의 Tableau Agent에 액세스할 수 있습니다.

- 대시보드에 있어야 합니다.워크시트 또는 스토리에서 대시보드의 Tableau Agent 기능을 사용할 수 없습니다.
- Tableau Cloud+ 또는 Tableau+가 적용된 Tableau Cloud 사이트, Tableau Cloud 평가판 사이트 또는 Tableau Server+가 적용된 Tableau Server 사이트(버전 2026.3 이상)에 로그인되어 있어야 합니다.대시보드의 Tableau Agent가 설정되어 있어야 합니다.
- 대시보드의 Tableau Agent를 사용하려는 각 통합 문서에 대한 AI 액세스 및 전체 데이터 쿼리 사용 권한이 있어야 합니다.버전 2026.3.1부터는 Tableau Cloud에서 대시보드를 열었는데 액세스 권한이 없다면 관리자가 허용한 경우 액세스 권한을 요청할 수 있습니다.액세스 권한 부여 요청 이메일이 통합 문서 작성자에게 직접 전송됩니다.
- 대시보드에는 하나 이상의 비주얼리제이션이 포함되어야 하며 해당 비주얼리제이션은 비워 둘 수 없습니다.

**참고**: 대시보드 개요, 대시보드 인사이트, 대시보드 Q&A 등 각 기능은 대시보드 작성자가 설정하거나 해제할 수 있습니다.설정한 기능에 따라 대시보드에서 액세스할 수 있는 항목이 결정됩니다.

## 대시보드 소비자

대시보드 소비자는 이러한 기능을 통해 대시보드를 요약하고, 인사이트를 얻고, 직접 질문하여 데이터에 대해 더 심층적인 정보를 파악할 수 있습니다.

### 대시보드 개요

대시보드 개요 기능은 사용자가 대시보드의 내용을 이해하는 데 도움이 됩니다.이 기능의 핵심은 '이 대시보드가 분석적 질문에 필요한 대시보드입니까?'라는 물음에 답하는 것입니다.

일반적으로 이 기능은 대시보드를 처음 접하는 사용자나 대시보드에 포함된 내용에 대한 개략적인 요약이 필요한 사용자에게 많이 유용합니다.요약은 기초 데이터를 새로 고칠 때마다 변경될 수 있습니다.

![Tableau Agent가 열려 있는 Tableau 대시보드이며, 대시보드 요약이 표시됨](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_overview_264.1.png)

#### 대시보드 개요 확인

1. 대시보드에서 Tableau Agent ![Tableau Agent 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_desktop_agent_icon.png) 아이콘을 클릭하여 Tableau Agent 패널을 연 다음 확인을 클릭합니다.
2. Tableau Agent 패널에서 대시보드 개요 확인을 선택합니다.버전 2026.3.1부터 텍스트 상자에 입력하여 개요를 요청할 수도 있습니다.
    
    ![대시보드 소비자를 위한 Tableau Agent 환영 화면입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. 대시보드 개요를 새로 고치려면 텍스트 상자에서 + 단추를 클릭한 다음 동작 메뉴에서 대시보드 개요 확인을 선택하거나 텍스트 상자에 입력하여 새 개요를 요청합니다.
    
    ![동작 메뉴가 표시된 Tableau Agent 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_actions_menu_264.1.png)

### 대시보드 인사이트

대시보드 인사이트를 사용하면 대시보드의 분석을 이해하는 데 도움이 됩니다.이 기능은 대시보드의 특정 비주얼리제이션을 살펴보고 데이터에서 얻은 각 비주얼리제이션의 인사이트를 자연어로 제공합니다. 대시보드 인사이트는 대시보드 내 분석 스토리에 대한 심층적인 이해를 원하는 사용자에게 유용합니다.인사이트는 기초 데이터를 새로 고칠 때마다 변경될 수 있습니다.

**참고**: 대시보드 인사이트는 대시보드에 사용된 데이터(대시보드를 다운로드할 때 사용 가능한 데이터)에만 액세스할 수 있습니다.데이터 원본에서 사용되지 않은 필드는 Tableau Agent에서 액세스할 수 없으며 생성되는 인사이트에 포함되지 않습니다.

![Tableau Agent가 열린 대시보드이며, 인사이트 목록이 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_insights_264.1.png)

#### 대시보드 인사이트 얻기

1. Tableau Agent 패널을 처음으로 여는 경우 대시보드에서 Tableau Agent ![Tableau Agent 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_desktop_agent_icon.png) 아이콘을 클릭합니다.그런 다음 확인을 클릭합니다.
2. 대시보드 인사이트 얻기를 선택합니다.버전 2026.3.1부터 텍스트 상자에 직접 입력하여 인사이트를 요청할 수도 있습니다.
    
    ![대시보드 소비자를 위한 Tableau Agent 환영 화면입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboards_consumer_welcome_screen_264.1.png)
3. 기존 대시보드에 있고 이미 대시보드 개요를 요청한 경우 다음 중 하나를 수행합니다.
    
    - \+ 단추를 클릭한 다음 동작 메뉴에서 대시보드 인사이트 얻기를 선택합니다.
    - 텍스트 상자에 입력하여 대시보드 인사이트를 요청합니다.
        
        ![동작 메뉴가 표시된 Tableau Agent 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_actions_menu_264.1.png)

### 대시보드 Q&A

대시보드 Q&A를 사용하면 대시보드의 데이터와 기초 데이터 원본에 대해 더 자세히 알아볼 수 있습니다.텍스트 상자에서 자연어를 사용하여 데이터에 대해 질문할 수 있습니다.

#### 지원되는 질문 유형

Tableau Agent는 사용자 요청과 질문을 지원하기 위해 다음과 같은 주요 동작을 사용할 수 있습니다.

- **차원을 사용하여 분류**: '전문 분야 및 분류 심각도에 따라 응급실 내원 현황을 보여주십시오.'
- **차원 또는 측정값 필터링**: '방문한 18세 미만 환자 중 입원한 환자는 몇 명이었습니까?'
- **날짜를 사용한 작업**: '2025년 6월 첫째 주 동안의 평균 대기 시간은 얼마입니까?'
- **여러 측정값 및 차원 비교**: '지역별로 올해 5월, 6월, 7월의 고객 만족도(CSAT) 점수와 대기 시간은 작년과 비교했을 때 어땠습니까?'
- **발생한 사건의 원인에 대한 데이터 기반 가설 확보**: '5월에 Meadowbrook의 CSAT 점수 향상에 영향을 미친 요인은 무엇이었습니까?'
- **세부 정보로 드릴다운**: '치료견이 함께했던 근무조에서 높은 CSAT 점수를 받은 경우는 몇 건이었습니까?'

대시보드 내용 이외의 일반적인 지식이나 요인은 질문할 수 없습니다.예를 들어 데이터 원본에 주식 데이터가 없다면 Tableau Agent는 '내 수익이 주식 시장의 영향을 받습니까?'라는 질문에 정확하게 답할 수 없습니다.

![Tableau Agent가 열려 있고 데이터에 대한 질문의 응답으로 텍스트와 테이블 결과를 표시하는 Tableau 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_Q_A_264.1.png)

#### 데이터 값 샘플링

응답을 개선하려면 Tableau Agent가 데이터 집합의 필드명뿐만 아니라 해당 필드에 포함된 특정 텍스트 값도 이해해야 합니다.버전 2026.3.1부터 Tableau Agent를 실행하면 데이터가 자동으로 샘플링됩니다.

**샘플링 작동 방식**

1. **자동 백그라운드 검사**: 대시보드 세션에서 Tableau Agent를 열면 Tableau Agent가 백그라운드에서 텍스트 필드 샘플링을 시작합니다.샘플링이 완료되면 성능 최적화를 위해 데이터 값이 캐시되어 이후 세션에서 재사용되며, 24시간 후 또는 데이터 원본 구조가 변경되면 자동으로 다시 검사됩니다.
2. **상태 알림**: 검사가 진행 중인 동안 Tableau Agent에 인라인 표시기가 나타납니다.검사가 완료되면 이 표시기는 자동으로 사라집니다.
3. **즉각적인 상호 작용**: 샘플링이 완료될 때까지 기다린 후에야 질문할 수 있는 건 아닙니다.그러나 검사가 완료될 때까지 기다리면 응답이 개선될 수 있습니다.

**어떤 데이터가 샘플링됩니까?**

- **텍스트 차원**: 데이터 원본당 최대 50개의 범주형/텍스트 차원이 포함됩니다.
- **값 제한**: 텍스트 필드당 최대 100개의 고유 샘플 값이 포함됩니다.
- **제외되는 필드**: 숨겨진 필드, ID/키 열(예: \_id 또는 \_uuid로 끝나는 필드), 숫자 측정값 및 날짜는 제외됩니다.
- **보안 및 RLS(행 수준 보안)**: 샘플링은 활성 사용자 자격 증명에 따라 엄격하게 실행되므로 RLS가 유지됩니다.권한이 없는 값은 절대 샘플링되거나 노출되지 않습니다.

#### 필터

버전 2026.3부터 텍스트 상자에서 질문할 때 Tableau Agent가 추가 컨텍스트로 관련 대시보드 필터를 필터 칩 형태로 제안할 수 있습니다.

**필터 칩에 포함되는 항목**:

- **포함**: 대시보드에 표시되는 컨트롤이 있는 필터(비주얼리제이션 필터에 영향을 주거나 이를 제어하는 매개 변수 컨트롤 포함) 또는 대시보드 시트 간에 공유되는 필터.
- **제외**: 표시되는 UI 컨트롤이나 시트 간 공유가 없는 비주얼리제이션 로컬 필터.하지만 비주얼리제이션 로컬 필터도 백그라운드에서 AI 엔진에 컨텍스트로 전달됩니다.

**참고**: Tableau Agent는 대시보드 개요 또는 인사이트를 생성할 때 대시보드에 포함된 모든 필터를 사용합니다.

![텍스트 상자에 필터 칩이 표시된 Tableau Agent 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_qa_filter_chip.png)

- 포함된 필터 목록을 보려면 텍스트 상자에서 필터 칩을 클릭합니다.
- 질문이 특정 비주얼리제이션의 필드를 참조하는 경우, 대시보드 컨텍스트 필터를 재정의할 수 있습니다.
- 필터 컨텍스트는 질문이 제출되는 시점의 통합 문서 상태 스냅샷에서 가져오며, 실시간으로 업데이트되지 않습니다.질문한 후 답변을 받기 전에 필터를 변경하면 답변에는 제출 시점의 필터 상태가 반영되며, 칩에도 해당 상태가 표시됩니다.
- 요청에 특정 필터를 컨텍스트로 포함하고 싶지 않다면, 필터 칩에 있는 X를 클릭하면 됩니다.

#### 나의 데이터와 관련하여 질문

1. Tableau Agent 패널을 처음으로 여는 경우 대시보드에서 Tableau Agent ![Tableau Agent 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_desktop_agent_icon.png) 아이콘을 클릭합니다.그런 다음 확인을 클릭합니다.
2. 텍스트 상자에 자연어를 사용하여 질문을 입력합니다.
    
    **참고**: 대시보드 Q&A 기능을 사용하려면 AI 액세스 권한과 전체 데이터 쿼리 사용 권한이 모두 필요합니다.2026.3.1 버전부터 관리자가 허용한 경우 Tableau Agent 패널에서 직접 액세스 권한을 요청할 수 있습니다.액세스 권한 부여 요청 이메일이 통합 문서 작성자에게 자동으로 전송됩니다.자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#DashboardAgent)을 참조하십시오.

Tableau Agent는 응답을 테이블 형식 또는 비주얼리제이션(버전 2026.3 이상)으로 반환할 수 있으며, 마크 위에 마우스오버하여 도구 설명을 볼 수 있습니다.

![응답 창에 비주얼리제이션이 표시된 Tableau Agent 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_qa_viz_response_264.1.png)

- Tableau Agent 패널 상단의 팝아웃 ![Tableau Agent 패널 팝아웃 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_qa_popout_icon.png) 옵션(버전 2026.3 이상)을 사용하여 패널을 부동 창으로 분리할 수 있습니다.
    
    ![패널에서 부동 창으로 팝아웃되어 표시된 Tableau Agent 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_qa_popout.png)
- 응답에 시간이 너무 오래 걸리는 경우 텍스트 상자에서 요청 중지 옵션(버전 2026.3 이상)을 클릭하고 질문을 다시 시도할 수 있습니다.
    
    ![텍스트 상자에 요청 중지 옵션이 표시된 Tableau Agent 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_qa_stop_request.png)
- 응답이 올바르지 않고 응답 문제를 해결하려는 경우 기술 세부 정보를 복사하여 관리자에게 보낼 수 있습니다.자세한 내용은 [Tableau Agent 결과 문제 해결](#Troubleshoot-results)을 참조하십시오.

## 대시보드 작성자

**팁**: Tableau Agent에서 최상의 결과를 얻으려면 데이터가 LLM 소비에 최적화되어 있는지 확인하십시오.[대시보드 Q&A의 응답 품질 개선](#improve_response) 및 [Tableau Agent 모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm)를 참조하십시오.

대시보드 작성자의 입장에서 Tableau Agent는 대시보드를 작성하는 데 도움이 되지 않으며, 이미 존재하는 대시보드에서 작동합니다.대시보드에서 Tableau Agent에 액세스하려면 통합 문서 작성 환경에서 대시보드 탭으로 이동한 다음 툴바에서 Tableau Agent ![Tableau Agent 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_desktop_agent_icon.png) 아이콘을 클릭하면 됩니다.그러면 패널이 열립니다.고지 사항을 수락하여 계속 진행합니다.

대시보드에서 Tableau Agent 패널을 열면 여러 옵션을 사용할 수 있습니다.다음을 수행할 수 있습니다.

- 단추를 클릭하여 대시보드 개요 또는 인사이트 확인
- 개요 또는 인사이트(버전 2026.3.1 이상)를 요청하거나 텍스트 상자를 사용하여 데이터에 대해 질문
- Tableau Agent 설정 구성

### 소비자를 위해 대시보드에서 Tableau Agent 설정

대시보드 사용자가 대시보드 개요, 대시보드 인사이트 및 대시보드 Q&A 기능에 액세스할 수 있도록 하려면 사용자에게 AI 액세스 및 전체 데이터 쿼리 사용 권한을 부여해야 합니다.사용자에게 이러한 사용 권한을 부여하면 모든 기능이 기본적으로 설정되고 대시보드에서 사용할 수 있습니다.

버전 2026.3.1부터 Tableau Cloud에서 관리자가 허용한 경우 사용자는 Tableau Agent 패널에서 직접 액세스 권한을 요청할 수도 있습니다.액세스 요청 단추를 클릭하면 사이트에 이 옵션이 구성되어 있는 경우 대시보드 작성자에게 이메일이 자동으로 전송됩니다.자세한 내용은 [Tableau의 AI 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#configure-ai-in-tableau)을 참조하십시오.

대시보드별로 Tableau Agent 기능을 사용자 지정하고 필요에 따라 각 기능을 설정하거나 해제할 수 있습니다.

1. 대시보드의 작성 모드에서 Tableau Agent ![Tableau Agent 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_desktop_agent_icon.png) 아이콘을 클릭하여 Tableau Agent를 엽니다.패널을 처음 여는 경우 확인을 클릭합니다.
2. Tableau Agent 패널의 아래쪽에 있는 설정 구성을 클릭합니다.
    
    ![환영 메시지와 대시보드 개요 확인 및 대시보드 인사이트 얻기에 대한 두 개의 단추가 표시된 Tableau Agent 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_welcome_screen_auth_264.1.png)
3. 각 기능에 대해 이 대시보드에 표시 옆에 있는 설정/해제 단추를 선택합니다.
    
    ![대시보드에서 연 Tableau Agent 설정 구성 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_configure_settings_264.1.png)

### 대시보드 Q&A의 응답 품질 개선

_Tableau Cloud(Tableau Cloud+ 또는 Tableau+) 버전 2026.2.6 이상에서 지원됨_

대시보드 Q&A에서 Tableau Agent가 보다 정확하고 조직에 맞는 답변을 제공할 수 있도록 비즈니스 기본 설정을 구성하여 에이전트가 사용할 수 있는 데이터 원본 메타데이터를 선별할 수 있습니다.

비즈니스 기본 설정을 사용하면 Tableau Agent가 데이터 원본에 대한 비즈니스 관련 질문에 답변하는 데 도움이 되는 규칙, 지침 또는 기본 동작을 제공할 수 있습니다(예: 'quantity\_on\_hand가 양수이면 제품 재고가 있음' 또는 '연도를 회계 연도로 기본 설정').비즈니스 기본 설정은 비즈니스에서 데이터를 사용하는 방식을 설명합니다.

비즈니스 기본 설정은 통합 문서 수준에서 적용됩니다.비즈니스 기본 설정을 통합 문서에 업로드하면 Tableau Agent는 해당 통합 문서와 연결된 모든 대시보드에서 비즈니스 기본 설정 문서를 참조합니다.

**참고**: 버전 2026.3.1부터 통합 문서 수준 비즈니스 기본 설정을 통합 문서에서 직접 업로드하고, 오류를 보고, 편집할 수 있습니다.

#### 비즈니스 기본 설정 수준

버전 2026.3부터 대시보드의 Tableau Agent는 Tableau Knowledge와 통합하여 전역 비즈니스 기본 설정을 수집할 수 있습니다.Tableau Knowledge는 Tableau Cloud 콘텐츠와 비즈니스 지식을 라이브 지식 그래프로 연결하여 AI 에이전트가 조직의 데이터와 비즈니스 맥락을 이해하도록 지원하는 엔터프라이즈 지식 관리 솔루션입니다.자세한 내용은 [Tableau Knowledge 정보](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm)를 참조하십시오.

**참고**: 대시보드의 Tableau Agent가 Tableau Knowledge에 정의된 전역 비즈니스 기본 설정을 수집할 수 있도록 하려면 사이트 설정에서 Tableau Knowledge를 사용하도록 설정해야 합니다.Tableau Knowledge는 Tableau Cloud에서만 사용할 수 있습니다.자세한 내용은 [Tableau Cloud 사이트에서 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.

비즈니스 기본 설정은 전역 수준(Tableau Knowledge를 통해 설정) 또는 통합 문서 수준에서 적용할 수 있습니다.

**전역 비즈니스 기본 설정**(Tableau Knowledge):

- 전체 지식 그래프에 적용되도록 Tableau Knowledge에서 직접 만들고 관리합니다.
- 통합 문서가 지식 그래프의 노드로 포함되고 해당 그래프가 기본 그래프인 경우, Tableau Agent는 사용자 요청을 처리하고 답변할 때 전역 비즈니스 기본 설정을 사용합니다.
    
    Tableau Knowledge에 정의된 전역 기본 설정은 Tableau Agent가 쿼리를 라우팅하고 실행할 때 사용하지만, Tableau에서 통합 문서 수준 비즈니스 기본 설정 목록을 검색하거나 볼 때는 표시되지 않습니다.

**통합 문서 수준의 비즈니스 기본 설정**:

- 대시보드 구성 설정의 Tableau Agent를 통해 특정 통합 문서에 직접 업로드됩니다.
- Tableau Agent는 해당 통합 문서의 대시보드에서 쿼리에 응답할 때 이러한 기본 설정을 사용합니다.
- 통합 문서 비즈니스 기본 설정은 통합 문서 설정에서 기본 설정 목록을 요청하거나 관리할 때 보고 액세스할 수 있습니다.
- 비즈니스 기본 설정을 통합 문서에 업로드하면 Tableau Agent는 해당 통합 문서와 연결된 모든 대시보드에서 비즈니스 기본 설정 문서를 참조합니다.
- 사이트에서 Tableau Knowledge를 사용하는 경우 통합 문서를 게시할 때 Tableau Knowledge가 통합 문서 수준 비즈니스 기본 설정을 자동으로 수집하며, 해당 통합 문서가 지식 그래프에 포함되어 있으면 이를 통합 문서 노드에 반영합니다.

#### 비즈니스 기본 설정 파일 요구 사항

**참고**: 비즈니스 기본 설정 파일을 업로드하려면 통합 문서에 대한 AI 액세스 사용 권한을 부여받아야 하고 기본 통합 문서 또는 PDS(게시된 데이터 원본)에 대한 쓰기/편집 권한이 있어야 합니다.

비즈니스 기본 설정 파일을 만들 때 다음 요구 사항을 충족하는지 확인하십시오.

- **파일 형식**: 지원되는 파일 유형은 텍스트 파일(.txt) 및 마크다운 파일(.md)입니다.
    
    **참고**: Tableau Knowledge 전역 문서 업로드는 .pdf, .docx 및 .csv 파일도 지원합니다.
- **구조**: 각 기본 설정 항목은 #으로 시작하는 새 줄에 작성하십시오.Tableau Agent는 이 줄의 항목을 머리글로 읽습니다.머리글 이후부터 다음 #까지의 모든 텍스트는 해당 기본 설정의 일부로 처리되며 하나의 기본 설정으로 간주됩니다.
- **항목 제한**: 최대 50개의 기본 설정(또는 최대 8,000자)을 지원합니다.
    
    **참고**: 8,000자 제한은 첫 번째 유효한 기본 설정 머리글부터 계산되며 공백이 포함됩니다(앞부분의 서문 제외).파일이 8,000자를 초과하면 해당 제한 범위 내에서 순서대로 기본 설정이 로드됩니다.또한 전체 파일 크기(앞부분의 서문 포함)는 500K를 초과할 수 없습니다.
- **메타데이터 머리글**(선택 사항): 사용 방법을 설명하기 위해 파일 맨 위에서 세 개의 하이픈(---) 사이에 YAML front-matter 블록을 포함할 수 있습니다.이 블록은 파일의 일부로 저장되지만 Tableau Agent에서는 무시됩니다.

비즈니스 기본 설정 파일을 만드는 데 도움이 필요하면 예시 파일을 다운로드하여 템플릿처럼 사용하고, 제안된 콘텐츠를 사용자의 콘텐츠로 바꿀 수 있습니다.

![대시보드 Q&A에서 Tableau Agent가 사용하는 샘플 비즈니스 기본 설정을 보여 주는 마크다운 파일 예입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_business_preferences_sample.png)

#### 비즈니스 기본 설정을 만들기 위한 팁

비즈니스 기본 설정 문서를 만들 때 다음 지침을 따르십시오.

- **간결하게 작성**: 에이전트가 혼동하지 않도록 간결하고 단순한 지침을 작성합니다.
- **비즈니스 관련 지식 포함**: 분야별 규칙, 고유 용어 또는 사용자 지정 메트릭을 정의합니다(예: '기본 연도를 회계 연도로 설정').
- **명확하고 구체적으로 작성**: 분야별 고유 논리를 명확하게 설명합니다.정확한 필드명을 참조하고 계산 적용 방식을 지정하여 Tableau Agent가 스키마 또는 시맨틱 모델을 추측할 필요가 없도록 하십시오.
- **충돌 방지**: Tableau Knowledge에 정의된 전역 비즈니스 기본 설정과 충돌하는 통합 문서 수준의 비즈니스 기본 설정을 만들면 에이전트가 혼동할 수 있습니다.
- **모호성 방지**: 중복되거나 겹치는 규칙을 제거합니다.Tableau Agent가 일관되게 적용할 수 있도록 각 품목을 명확히 구분해야 합니다.
- **복잡한 지침 세분화**: 여러 단계로 이루어졌거나 복잡한 논리는 개별 글머리 기호 기본 설정으로 나누어 응답 정확도를 높입니다.

더 많은 팁과 모범 사례를 보려면 [Tableau Agent 모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm#create-business-preferences)의 '비즈니스 기본 설정 만들기'를 참조하십시오.

#### 고려 사항 및 제한 사항

- 업로드한 비즈니스 기본 설정 문서를 구성 설정의 일부로 저장하려면 통합 문서를 게시해야 합니다.통합 문서 노드가 Tableau Knowledge에도 있는 경우, 해당 통합 문서 수준의 비즈니스 기본 설정은 Tableau Knowledge 내에서도 업데이트됩니다.초안을 닫으면 업로드된 파일이 저장되지 않습니다.
- Tableau Desktop에서 Tableau Cloud로 새 업데이트를 게시하면 비즈니스 기본 설정 파일이 제거됩니다.업데이트를 게시하기 전에 비즈니스 기본 설정 파일을 먼저 다운로드한 다음 다시 업로드하십시오.
- 실행 취소 및 다시 실행은 현재 지원되지 않습니다.잘못된 파일을 업로드한 경우 실행 취소를 사용하여 이전 상태로 되돌릴 수 없습니다.다른 파일을 업로드하려면 편집 세션을 취소하고 다시 열어야 합니다.
- 비즈니스 기본 설정 문서는 현재 대시보드 Q&A 기능에만 적용됩니다.

#### 비즈니스 기본 설정 업로드 또는 관리

1. 대시보드의 작성 모드에서 Tableau Agent ![Tableau Agent 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_desktop_agent_icon.png) 아이콘을 클릭하여 Tableau Agent를 엽니다.패널을 처음 여는 경우 확인을 클릭합니다.
2. Tableau Agent 패널의 아래쪽에 있는 설정 구성을 클릭합니다.
3. 대시보드 Q&A에서 이 대시보드에서 표시 설정이 켜져 있는지 확인합니다.
    
    ![비즈니스 기본 설정에 대한 대시보드 Q&A 구성 옵션을 보여주는 Tableau Agent 설정 구성 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_business_preferences_config_264.1.png)
4. 비즈니스 기본 설정 구성 아래에서 편집을 클릭합니다.
5. 통합 문서 비즈니스 기본 설정 대화 상자에서 다음 중 하나를 수행합니다.
    
    - **예시 다운로드**: 파일 업로드 옆의 드롭다운 화살표를 클릭하고 예시 다운로드를 선택하여 기본 설정 파일의 구조를 보여 주는 템플릿을 가져옵니다.
    - **파일 업로드**: 파일 업로드를 선택하고 .txt 또는 .md 파일을 선택한 다음 열기를 클릭합니다.
    - **파일 다운로드**: 파일 업로드 옆의 드롭다운 화살표를 클릭하고 파일 다운로드를 선택합니다.
    - **기존 파일 바꾸기**: 기존 파일을 바꾸려면 파일 업로드를 클릭합니다.
    - **비즈니스 기본 설정 제거**: 삭제 아이콘을 클릭하여 업로드된 기본 설정 파일을 삭제합니다.
        
        ![오류가 있는 업로드된 비즈니스 기본 설정을 보여주는 통합 문서 비즈니스 기본 설정 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_business_preferences_config_errors_264.1.png)
6. 업로드한 파일을 통합 문서에 저장하려면 대시보드를 게시합니다.

### 인사이트 설정 구성

대시보드 인사이트에 대한 기본 설정을 수정하려면 구성 패널 아래쪽에 있는 설정 구성을 클릭합니다.

**워크시트**

포함된 비주얼리제이션 영역에는 대시보드에 있는 모든 워크시트가 나열됩니다.대시보드 인사이트 기능에서 고려하지 않으려는 비주얼리제이션의 확인란을 선택 취소합니다.

![포함된 비주얼리제이션 섹션이 표시된 Tableau Agent 대시보드 에이전트 구성 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_narratives_config_included_visualizations.png)

**인사이트 유형**

Tableau Agent는 다양한 인사이트 유형을 지원합니다.Tableau Cloud 사이트에서 Tableau Pulse를 사용하도록 설정한 경우 추가 인사이트 유형을 사용할 수 있습니다.모든 인사이트 유형이 모든 비주얼리제이션에 대해 평가되는 것은 아닙니다.예를 들어 연속형 날짜 차원이 없으면 시간 비교를 사용할 수 없습니다.

인사이트 유형 영역에는 Tableau Agent가 각 비주얼리제이션에서 수행하는 설명적 분석이 나열됩니다. 특정 인사이트를 출력에 포함하지 않으려면 해당 인사이트 유형의 확인란을 선택 취소합니다.확인란을 선택 취소하면 해당 인사이트 유형이 전체 대시보드에서 평가되지 않습니다.인사이트 유형을 특정 비주얼리제이션에 대해 구성할 수는 없습니다.

![포함된 인사이트 유형을 보여주는 Tableau Agent 대시보드 서술 구성 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_narratives_config_included_insights.png)

각 인사이트 유형이 수행하는 작업에 대한 자세한 내용을 보려면 UI에서 정보 아이콘을 클릭하거나 [대시보드의 Tableau Agent](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm)의 '대시보드 인사이트'를 참조하십시오.

### 출력 테스트

대시보드 작성자는 작성 환경에 있는 동안 대시보드의 Tableau Agent를 사용할 수 있습니다.이는 대시보드가 예상한 분석을 제공하고 명확한 데이터 스토리를 포함하는지 확인할 때 유용할 수 있습니다.

또한 모든 것이 제대로 작동하는지 확인하려는 경우 소비자가 사용할 수 있도록 이 기능을 켜고 출력을 테스트해야 합니다.

## 최상의 결과를 얻기 위한 팁

- [Tableau Agent 모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm) 체크리스트를 사용하여 데이터 원본, 통합 문서 및 대시보드가 Tableau Agent에 최적화되어 있는지 확인하십시오.
- 대시보드 Q&A의 답변 품질을 개선하려면 비즈니스 기본 설정을 업로드하십시오.
- 중복된 필드명을 피하십시오.필드명이 중복되거나 너무 유사하면 Tableau Agent에게 혼란을 줄 수 있으며 어떤 필드를 쿼리해야 하는지 판단하지 못합니다.필드명이 고유하고 서로 구분되며 설명적이어야 합니다.
- 지나치게 복잡한 대시보드를 피합니다.단순한 그리드 디자인이 가장 좋습니다.예를 들어 겹치는 부동 개체가 많으면 Tableau Agent가 대시보드 레이아웃을 효과적으로 이해하지 못할 수 있습니다.
- 모든 비주얼리제이션에 제목을 지정합니다.Tableau Agent는 보이는 내용을 최대한 정확하게 해석하려고 노력하지만, 명시적으로 지정하는 것이 더 좋습니다.
- 기준 날짜: Tableau Agent는 기준 날짜 용어(예: '지난 분기' 또는 '이번 연도')보다 특정 날짜 범위를 더 안정적으로 처리합니다.예를 들어 질문할 때 '2026년 4월 1일부터 2026년 6월 30일까지 매출 표시' 또는 '2026년 2분기로 필터링'을 사용하십시오.
- 기초 데이터를 조작하여 작성된 차트는 LLM에 잘못된 정보를 전송할 수 있습니다.대시보드 소비자에게 미치는 영향을 줄이려면 데이터에 차트별 수정 사항이 적용된 차트는 포함하지 않는 것이 좋습니다.
    - 예를 들어 폭포형 차트는 막대의 길이를 정확하게 표시하기 위해 음수 측정값을 가진 Gantt 마크 유형을 사용하여 구성됩니다.LLM은 음수 측정값을 수신하므로 마크의 방향을 잘못 해석하게 됩니다.

## 최종 판단은 사람이 수행

모든 AI와 마찬가지로 Tableau Agent를 사용할 때 얻은 결과를 검토해야 합니다.Tableau Agent는 사용자의 데이터를 이해하기 위해 최선을 다하지만 결과가 항상 올바른 것은 아닙니다.인사이트를 검토할 때는 항상 출력이 정확한지 확인하십시오.데이터를 가장 잘 아는 사람은 바로 여러분이라는 사실을 기억하십시오.

Tableau Agent가 잘못 해석하면 인사이트를 다시 얻을 수 있습니다.모든 Tableau Agent 응답에 표시되는 좋아요 또는 싫어요 단추를 사용하여 언제든지 결과에 대한 피드백을 제공할 수도 있습니다.

![Agent의 응답에 대해 피드백을 제공할 수 있도록 좋아요와 싫어요 클릭 아이콘이 표시된 Tableau Agent입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_feedback_264.1.png)

### Tableau Agent 결과 문제 해결

Tableau Agent가 잘못된 결과를 제공할 때 피드백만으로는 충분하지 않을 수 있습니다.문제 원인을 조사하는 데 도움이 필요한 경우 버전 2026.3.1부터 Tableau Agent를 사용하면 관리자 또는 Tableau 지원 담당자와 함께 문제를 해결하는 데 필요한 모든 기술 세부 정보를 쉽게 수집할 수 있습니다.

1. 문제를 해결하려는 응답 하단에서 세부 정보 복사![대화 응답의 추적 ID를 복사하는 대시보드의 Tableau Agent 세부 정보 복사 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_copy_details_troubleshooting_icon.png) 아이콘을 클릭하여 세부 정보 복사 팝오버를 엽니다.
2. 세부 정보 복사를 클릭합니다.그러면 세션의 추적 ID가 복사됩니다.추적 ID는 Tableau에서 문제를 해결하는 데 도움이 될 수 있습니다.
    
    **참고**: 추적 ID를 복사했다는 피드백 메시지는 표시되지 않지만 문서에 붙여 넣으면 확인할 수 있습니다.
    
    ![대화의 추적 ID를 복사할 수 있는 대시보드의 Tableau Agent 세부 정보 복사 팝오버입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_copy_details_troubleshooting_popover.png)
3. 추적 ID를 문서에 붙여 넣습니다.

## 대시보드의 Tableau Agent 제한 사항

대시보드의 Tableau Agent에는 다음과 같은 제한 사항이 있습니다.

- **교차 수준 측정값**: 서로 다른 세부 수준의 측정값을 비교할 수 없습니다(예: 지역 대출 금액을 글로벌 평균과 직접 비교).
- **매개 변수 사용**: 현재 매개 변수 값을 쿼리에 전달하는 기능이 지원되지 않습니다.
- **회계 연도 형식**: 표준 날짜 속성을 통해 설정된 회계 날짜를 자동으로 감지하지 않습니다.
    - _해결 방법_: 날짜 오프셋을 사용하여 계산된 필드를 만든 다음 원래 필드를 숨기거나 자세한 설명(예: '_수익 인식을 위한 회계 달력 날짜 필드_')을 추가합니다.
- **이름 필터링**: '\[X\]라는 성을 가진 고객' 같은 특정 쿼리는 실패합니다.
    - _해결 방법_: '시작 문자...'를 사용하여 쿼리하거나, 전체 이름을 별도의 고객 이름 및 고객 성 필드로 분리합니다.
- **가상 연결**: 현재 Tableau Agent는 데이터 원본이 가상 연결을 사용하는 경우 필드명을 이해하지 못합니다.대신 fieldNames가 LUID로 반환되어 Tableau Agent가 잘못된 필드를 선택하게 됩니다.
- **사용자 필터**: Tableau Agent는 데이터 원본에 적용된 사용자 필터를 준수하지만 사용자 필터가 통합 문서 또는 뷰 수준에서 적용되는 경우 행 수준 보안 및 거버넌스를 유지하기 위해 대시보드의 Tableau Agent가 어떠한 질문에도 답하지 않습니다.
- **개인 설정('내 데이터')**: Tableau Agent에는 현재 사용자 ID 개념이 없습니다.'내 매출은 어떻게 되나요?'라는 질문은 실패합니다.
    
    - _해결 방법_: 사용자를 명시적으로 지정합니다(예: '영업 사원 강현수의 매출은 얼마입니까?').
- **비즈니스 기본 설정**: Tableau Desktop의 구성 설정 패널에서는 비즈니스 기본 설정이 지원되지 않습니다.Desktop을 사용하여 통합 문서를 게시할 때 Tableau Cloud에 게시된 기존 통합 문서에 비즈니스 기본 설정이 있는 경우 Desktop에서 새로 게시된 버전이 기존 비즈니스 기본 설정을 덮어쓰고 제거하게 됩니다.
    
    - _해결 방법_: 웹 편집을 사용하거나, Tableau Cloud에 게시하기 전에 비즈니스 기본 설정을 다운로드한 다음 다시 업로드합니다.
- **Tableau Desktop**: Tableau Server에 연결된 경우 대시보드의 Tableau Agent를 사용할 수 없습니다.Tableau Cloud+ 또는 Tableau+가 적용된 Tableau Cloud 사이트 또는 대시보드의 Tableau Agent를 설정한 Tableau Cloud 평가판 사이트에 연결된 경우 대시보드의 Tableau Agent 설정을 구성할 수 있습니다.개요나 인사이트를 얻거나 대시보드 Q&A를 사용하여 질문하는 대시보드의 Tableau Agent 기능은 지원되지 않습니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5af92f7edb8a4098a3609fe0d28393a049fe0d35876823c844ff0c24b5939ad
title: Tableau Agent FAQ
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/web_author_einstein_faq.md
canonical_url: https://help.tableau.com/current/online/ko-kr/web_author_einstein_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 444976fdd617e8fcb46e963c0b3366a09365e68a867b208214db039b689ec768
description: Frequently asked questions about using Tableau Agent.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Agent FAQ

Tableau Desktop, Tableau Cloud 및 Tableau Server 웹 작성에서 Tableau Agent 사용에 대해 자주 묻는 질문 및 답변을 확인해보십시오.Tableau Prep 또는 Tableau Catalog의 Tableau Agent에 대해 자세히 알아보려면 [Tableau Agent를 사용하여 Tableau Prep 흐름 작성](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm) 또는 [프로젝트, 통합 문서 또는 데이터 원본 설명](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm#gen-ai-description)을 참조하십시오.

## 일반 정보

### Tableau Agent란?

Tableau Agent는 대화형 비서를 사용하여 데이터를 탐색하고, 비주얼리제이션을 만들고, 인사이트를 발견할 수 있도록 도울 수 있는 Tableau의 생성형 AI 기능입니다.이를 통해 Tableau Desktop, Tableau Prep에서 작업할 때 그리고 Tableau Cloud 및 Tableau Server에서 웹 작성을 사용할 때 자연어를 통해 데이터와 상호 작용할 수 있습니다.

### 무료 평가판이 있습니까?

예.이제 Tableau Agent 기능이 포함된 Tableau Cloud 무료 평가판에 등록할 수 있습니다.간단히 이 [양식](https://www.tableau.com/ko-kr/products/trial)을 작성하거나 계정 담당자에게 문의하십시오.현재, 제한된 평가판의 일부로 Tableau Desktop(2025.1부터 시작), Tableau Cloud 웹 작성, Tableau Prep Builder(2025.2부터 시작) 및 웹의 Tableau Prep에서 Tableau Agent를 사용해 볼 수 있습니다.

2026년 7월부터 대시보드의 Tableau Agent를 사용해 볼 수도 있습니다.이 기능을 사용하면 대시보드에 대한 개요를 확인하고, 인사이트의 요약을 비주얼리제이션별로 확인하고, 자연어를 사용하여 데이터에 대해 질문할 수 있습니다.자세한 내용은 [대시보드의 Tableau Agent](https://help.tableau.com/current/online/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.

평가판에서는 Tableau Agent 기능에 대한 전체 액세스 권한을 제공하지만 전반적인 환경에는 몇 가지 제한 사항이 있습니다.

- 새 사이트에서만 평가판을 사용할 수 있으며 기존 프로덕션 사이트에는 Tableau Agent 평가판을 추가할 수 없습니다.
- Tableau Catalog의 Tableau Agent는 평가판에 포함되지 않습니다.
- Tableau Desktop의 Tableau Agent는 비주얼리제이션 작성에서 지원되거나, 대시보드의 Tableau Agent 설정에서 구성됩니다.
- Tableau Agent는 평가판 기간 동안 무료로 사용할 수 있지만 시간당 요청할 수 있는 수에 제한이 있을 수 있습니다.

### Tableau Agent를 무료로 사용해 볼 수 있는 다른 방법이 있습니까?

예, 기존 Tableau Cloud 사이트가 있지만 Tableau+가 없는 경우 Pulse의 Tableau Agent(이전 명칭: Enhanced Q&A (Discover)) 및 Tableau Prep의 Tableau Agent를 60일 동안 무료로 사용해 볼 수 있습니다.다른 Tableau Agent 기능을 사용해 보려면 Tableau Cloud 무료 평가판에 등록하십시오.자세한 내용은 [기존 사이트에서 Tableau Agent 체험](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#try-tableau-agent-on-an-existing-site)을 참조하십시오.

### Tableau Agent에 액세스하려면 어떻게 합니까?

Tableau Agent에 액세스하려면 데이터 원본에 연결된 상태에서 툴바의 표현 방식 옆 또는 툴바 상단에 있는 Tableau Agent 아이콘을 클릭합니다.사용 가능 여부는 응용 프로그램, 사이트 연결 유형, 기능 설정 및 사용 권한에 따라 달라집니다.

![Einstein 아이콘이 하이라이트된 빈 워크시트](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_icon_webauth.png)

- **Tableau Desktop**: 다음에 로그인한 경우 워크시트에서 사용할 수 있습니다.
    
    - Tableau+ 또는 Tableau Cloud+(또는 Tableau Cloud 무료 평가판)가 있고 웹 작성에 대해 Tableau의 AI가 설정된 Tableau Cloud 사이트
    - 웹 작성에 대해 Tableau의 AI가 설정된 Tableau Server 사이트
- **Tableau Prep**: 다음 위치에 로그인한 경우 Prep 흐름(웹 또는 Prep Builder)에서 사용할 수 있습니다.
    
    - Tableau+ 또는 Tableau Cloud+(또는 Tableau Cloud 무료 평가판)가 있고 Tableau Prep에 대해 Tableau의 AI가 설정된 Tableau Cloud 사이트
    - Tableau Prep에 대해 Tableau의 AI가 설정된 Tableau Server 사이트
- **Tableau 웹 작성**: 사이트에 대해 Tableau의 AI가 설정되어 있고 Creator 또는 Explorer 역할이 할당된 경우에 사용할 수 있습니다.
    
    - 워크시트 탭: Tableau Cloud와 Tableau Server에서 모두 지원됨.Tableau+ 또는 Tableau Cloud+(또는 Tableau Cloud 무료 평가판)가 필요합니다.
    - 대시보드 탭: Tableau Cloud 및 Tableau Server 버전 2026.3 이상에서 모두 지원됩니다(Tableau Server에서는 현재 베타 버전이며 Tableau Server+ 필요).
        
        **참고**: Tableau Server가 OAuth 인증을 사용하는 사용자 지정 게이트웨이를 통해 연결되는 경우 대시보드의 Tableau Agent가 지원되지 않습니다.
- **대시보드 뷰어(웹)**: 뷰어는 대시보드의 Tableau Agent(Tableau Cloud 버전 2026.2.4 이상 및 Tableau Server 버전 2026.3 이상)에 액세스할 수 있습니다.대시보드의 Tableau Agent가 사이트 설정에서 설정되어 있어야 하고, 대시보드에 기능이 설정되어 있어야 하며, 사용자에게 AI 액세스 및 전체 데이터 쿼리 사용 권한을 모두 부여해야 합니다.

**자세한 정보**:

- [Tableau Agent로 데이터 탐색](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm)
- [Tableau Agent를 사용하여 Tableau Prep 흐름 작성](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm)
- [Tableau Agent로 뷰 작성 및 데이터 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/desktop_einstein.htm)
- [대시보드의 Tableau Agent](https://help.tableau.com/current/online/ko-kr/dashboard_narratives_overview.htm)

- [Tableau Cloud 사이트에서 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)
- [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)

### Tableau Agent에 대한 사용자 액세스를 제한할 수 있습니까?

예.단일 사용자 그룹 또는 사이트의 모든 사용자에 대해 Tableau의 AI 기능을 설정할 수 있습니다.현재 이 옵션은 Tableau Cloud에서 비주얼리제이션 작성 및 Tableau Prep을 위해 Tableau의 AI를 구성하는 경우에만 사용할 수 있습니다.현재 Tableau Server에서 Tableau의 AI를 설정하는 경우 이 옵션을 사용할 수 없습니다.자세한 내용은 [Tableau의 AI 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#configure-ai-in-tableau)을 참조하십시오.

대시보드의 Tableau Agent에서 사용 권한 설정을 사용하여 액세스를 제어할 수 있습니다.자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#DashboardAgent)을 참조하십시오.

### Tableau Agent 단추를 사용할 수 없는 이유는 무엇입니까?

**참고**: Salesforce Government Cloud 조직을 사용하는 경우 Tableau Agent는 지원되지 않습니다.

Tableau Agent를 사용하려면 다음 사항이 충족되어야 합니다.

- Tableau Cloud+ 또는 Tableau+가 있고 Tableau의 AI가 설정된 Tableau Cloud 사이트 또는 Tableau의 AI가 설정된 Tableau Server 사이트(버전 2025.3 이상)에 연결되어 있어야 합니다.
- Tableau Desktop을 사용하는 경우 Tableau Cloud 또는 Tableau Server 사이트에 로그인해야 합니다.Tableau Desktop에서는 작성 환경의 Tableau Agent만 사용할 수 있습니다.
- 워크시트 또는 대시보드에 있어야 합니다.
    
    - 대시보드의 Tableau Agent를 사용하려면 Tableau Cloud 사이트에 연결되어 있어야 하고 대시보드의 Tableau Agent를 설정해야 합니다.Viewer(뷰어)는 AI 액세스 및 전체 데이터 쿼리 사용 권한도 부여받아야 합니다.
    - 버전 2026.3부터 대시보드의 Tableau Agent를 Tableau Server의 웹 작성에서도 베타 버전으로 사용할 수 있습니다.관리자가 베타 프로그램에 참여하고 기능을 설정해야 합니다.Viewer(뷰어)에게 AI 액세스 및 전체 데이터 쿼리 사용 권한을 부여해야 합니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.
- 데이터 원본에 연결되어 있어야 합니다.
    
    - 대시보드의 Tableau Agent는 게시된 데이터 원본 및 내장된 데이터 원본 모두에 대한 연결을 지원합니다.
- 사이트에서 Tableau의 AI를 사용하도록 설정해야 하며, 브라우저에서 사용하려면 Tableau 웹 작성에 대한 옵션이 설정되어 있어야 합니다.

## 사용법 및 기능

### 모든 유형의 데이터에 Tableau Agent를 사용할 수 있습니까?

성능 향상을 위해 Tableau Agent를 데이터 추출 또는 파일 기반 데이터에 사용하는 것이 좋지만 비주얼리제이션 작성용 Tableau Agent는 라이브 연결이나 .hyper, .csv, .txt 및 .xlsx 파일 형식의 업로드된 파일에서도 작동합니다.

대시보드의 Tableau Agent는 게시된 데이터 원본과 내장된 데이터 원본 둘 모두에서 작동합니다.버전 2026.3 이하 버전에서 대시보드의 Tableau Agent 개요 및 인사이트 기능은 게시된 데이터 원본에서만 작동했습니다.

큐브는 지원되지 않습니다.또한, 데이터 혼합을 사용하는 경우 Tableau Agent와 함께 사용할 수 있는 것은 주 데이터 원본뿐입니다.

### Tableau Agent를 다른 언어로 사용할 수 있습니까?

Tableau Agent는 2025.1 버전부터 영어(en\_US)와 일부 다른 언어를 지원합니다.대시보드 Q&A의 Tableau Agent 기능은 영어(en\_US)만 지원합니다.Cloud 사이트, Server 사이트 또는 Tableau Desktop 응용 프로그램이 지원되지 않는 언어로 설정된 경우 Tableau Agent 응답은 영어(en\_US)로 제공됩니다.지원되는 언어에 대한 자세한 내용은 [Tableau의 AI에서 지원되는 언어 및 로캘](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm#supported_language)을 참조하십시오.

**참고**: 데이터 원본 필드명 및 값이 사용자 언어 설정과 동일한 언어가 아니거나 Agent와 상호 작용하는 언어와 동일하지 않은 경우, 요청에 정확한 필드명과 값을 사용하십시오.

### Tableau Cloud에서 사용할 LLM(대규모 언어 모델)을 선택할 수 있습니까?

아니요. 현재 Tableau Agent를 사용하면 Salesforce에서 관리하는 LLM(대규모 언어 모델)을 선택할 수 없습니다.그 대신, Tableau가 성능, 정확도, 비용을 기준으로 가장 사용하기 적합한 모델을 테스트하고 선택합니다.자세한 내용은 [위치 기반 LLM 요청 라우팅](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm#geoaware-llm-request-routing)을 참조하십시오.

### Tableau Server에서 사용할 LLM(대규모 언어 모델)을 선택할 수 있습니까?

예. Tableau Server 버전 2026.2부터 OpenAI 또는 Azure OpenAI를 선택할 수 있습니다.버전 2026.3부터는 사용자 지정 게이트웨이(베타)를 사용하여 원하는 LLM 공급자에 연결할 수도 있습니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

### Tableau Agent에게 무엇을 요청하면 됩니까?

Tableau Agent의 몇 가지 기능은 다음과 같습니다.비주얼리제이션을 만들 수 있으며, 사용자가 계산을 만들고 이해하는 데 도움을 줍니다.대시보드의 Tableau Agent는 대시보드를 분석하여 대시보드 사용자를 위한 개요 및 인사이트 요약을 생성할 수 있습니다.대시보드 사용자는 해당 데이터를 더 자세히 살펴보고 자연어를 사용하여 질문할 수도 있습니다.자세한 내용은 [대시보드의 Tableau Agent](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.

Tableau Agent를 사용하면 비주얼리제이션을 작성하고, 데이터에 가장 적합한 차트 유형을 선택하고, 날짜 기반 분석을 수행하고, 데이터 필터링 및 정렬을 관리할 수 있습니다.예를 들어 '특정 지역의 매출 데이터 표시' 또는 '매출과 수익 비교'를 요청할 수 있습니다.자세한 내용은 [비주얼리제이션 작성 및 변경](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm#build_viz)을 참조하십시오.

Tableau Agent는 자연어를 통해 계산을 만들 수도 있습니다.비주얼리제이션 생성에 사용하는 것과 동일한 대화 패널을 사용하여 Tableau Agent에게 계산을 생성, 업데이트 또는 설명하도록 요청할 수 있습니다.자세한 내용은 [계산 만들기](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm#create_calcs)를 참조하십시오.

### Tableau Agent에서 최상의 답변을 얻기 위해 필드에 컨텍스트를 추가하려면 어떻게 해야 합니까?

필드에 대한 설명을 추가하면 됩니다.Tableau Agent는 Tableau Desktop 또는 Tableau Catalog의 댓글에서 필드 설명을 인덱싱합니다.현재, Tableau Agent가 각 댓글의 처음 150자만 인덱싱할 수 있는 제한이 있으며 총 제한은 4,000자입니다.필드가 많은 경우 짧고 간결한 설명을 사용해야 최상의 결과를 얻을 수 있습니다.더 많은 팁을 보려면 [Tableau Agent 모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm)를 참조하십시오.

버전 2026.3부터 대시보드의 Tableau Agent는 데이터 원본당 최대 50개의 범주형/텍스트 차원과 텍스트 필드당 최대 100개의 고유 샘플 값을 자동으로 샘플링합니다.샘플링은 Tableau Agent 패널을 열 때마다 실행됩니다.백그라운드에서 실행되며 완료되면 Tableau Agent의 응답을 개선하는 데 도움이 될 수 있습니다.자세한 내용은 [대시보드 Q&A](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard-narratives.htm#dashboard-qa)의 '데이터 값 샘플링'을 참조하십시오.

### 조직에 특화된 비즈니스 규칙이나 사용자 지정 수식을 Tableau Agent에 학습시킬 수 있습니까?

예.Tableau Agent가 비즈니스 논리(예: 회계 연도, 재고 임계값 또는 도메인 용어 정의)에 기반하여 조직에 맞는 정확한 답변을 제공하도록 비즈니스 기본 설정을 다음과 같이 두 수준에서 정의할 수 있습니다.

- **전역 비즈니스 기본 설정**(Tableau Knowledge): Tableau Knowledge를 사용하는 Tableau Cloud 사이트는 전체 지식 그래프에 전역 비즈니스 기본 설정을 지정할 수 있습니다.Tableau Agent는 기능을 통해 전달된 사용자 질문에 응답할 때 이러한 전역 기본 설정을 사용합니다.
    
    **참고**: 전역 기본 설정은 쿼리 처리 중에 적용되지만 통합 문서 수준 기본 설정 목록에는 표시되지 않습니다.
- **통합 문서 비즈니스 기본 설정**: 대시보드 작성자는 Tableau Agent 패널의 설정 구성 > 비즈니스 기본 설정 구성에서 비즈니스 기본 설정 파일(.txt 또는 .md)을 통합 문서에 직접 업로드하거나 관리할 수 있습니다.이러한 기본 설정은 해당 통합 문서의 대시보드에 적용되며 통합 문서 설정에 표시됩니다.Tableau Knowledge를 사용하도록 설정한 경우 통합 문서가 지식 그래프에 노드로 포함되어 있다면 통합 문서를 게시할 때 이러한 통합 문서 수준 기본 설정이 지식 그래프에 자동으로 수집됩니다.

자세한 내용은 [대시보드 Q&A의 응답 품질 개선](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A), [Tableau Agent 모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm#create-business-preferences) 및 [Tableau Knowledge 정보](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm)를 참조하십시오.

### Tableau Knowledge란 무엇이며 Tableau Agent는 이를 어떻게 사용합니까?

Tableau Knowledge(Tableau Cloud+ 또는 Tableau+ 필요)는 신뢰할 수 있는 Tableau Cloud 콘텐츠(통합 문서, 데이터 원본, 시트)와 조직 컨텍스트 및 비즈니스 기본 설정을 결합하는 연결된 지식 그래프를 만듭니다.

사용자가 질문하면 Tableau Agent가 지식 그래프(또는 기본 지식 그래프)를 쿼리하여 관련 메타데이터, 자산 관계 및 전역 비즈니스 규칙을 검색합니다.

이를 통해 Tableau Agent는 조직의 용어 및 비즈니스 논리에 맞춘 보다 정확하고 근거가 있으며 설명 가능한 답변을 제공할 수 있습니다.

자세한 내용은 [Tableau Knowledge 정보](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm)를 참조하십시오.

### Tableau Agent가 수행할 수 있는 작업에 제한이 있습니까?

예, Tableau Agent에는 몇 가지 제한 사항이 있습니다.예를 들어, 데이터 원본 선택, 데이터 모델링, 대시보드 작성, 관련 콘텐츠 제안 또는 데이터 계보 질문에 대한 답변, 컨설팅 질문('내 데이터를 어떻게 분석해야 하나요?' 등)에 대한 답변, 필터 컨트롤 및 매개 변수와 같은 요소와의 상호 작용 생성은 할 수 없습니다.이 기능은 주로 초보 사용자와 임시 데이터 질문을 탐색하는 사용자를 돕기 위한 것입니다.자세한 내용은 [Tableau Agent 제한 사항](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm#einstein_limitations)을 참조하십시오.

### Tableau Agent를 효과적으로 사용하는 가장 좋은 방법은 무엇입니까?

정리된 데이터로 작업을 시작하십시오.

- [Tableau Agent 모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm)를 사용하여 통합 문서 및 데이터 원본을 최적화합니다.
- 필드명은 알기 쉽고 고유해야 합니다.
- 대시보드 Q&A의 경우 Tableau Agent가 비즈니스를 더 잘 이해할 수 있도록 [비즈니스 기본 설정](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm#create-business-preferences)을 업로드하십시오.
- Tableau Agent 세션을 시작할 때 데이터 원본에 이름이 비슷한 필드가 있으면 관련 없는 필드를 숨기십시오.Tableau Agent는 숨겨진 필드에서 답의 근거를 찾지 않습니다.
- 집계할 유형을 알고 있는 경우 측정값에 대한 집계 함수를 지정하십시오.
- 필드에 올바른 필드 역할(측정값 또는 차원)과 데이터 유형(위치, 문자열, 부울 등)이 지정되어야 합니다.
- 기존 Tableau와 마찬가지로 Tableau Agent는 추출에서 더 나은 성능을 발휘합니다.라이브 데이터 원본을 사용하는 경우 Tableau Agent 세션을 시작하는 데 걸리는 시간이 더 길어지고 비주얼리제이션 로드 시간이 느려질 수 있습니다.

데이터 분석에 대해서만 질문하십시오.Tableau Agent는 범용 채팅봇이 아닙니다. 질문할 때는 Tableau Agent가 비주얼리제이션의 현재 상태만 알고 있는 것처럼 각 질문을 시작하십시오.확인하고 싶은 내용에 대해 질문하십시오.예를 들어 '캘리포니아에서 시간 경과에 따른 매출은 얼마인가요?'라고 질문할 수 있습니다.

Tableau Agent가 데이터 분석 요구 사항을 더 잘 이해하고 대응할 수 있도록 요청을 구체적이고 설명적으로 작성하십시오.요청을 개별 작업으로 분할하십시오.예를 들어, 비주얼리제이션과 새 계산된 필드를 동시에 요청하는 대신, 먼저 계산을 요청한 다음 새 필드를 사용하는 비주얼리제이션을 요청합니다.자세한 내용은 [Tableau Agent에서 최상의 결과를 얻기 위한 팁](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm#tips)을 참조하십시오.

### 대시보드나 스토리에 Tableau Agent를 사용할 수 있습니까?

Tableau Agent는 아직 스토리에 사용할 수 없지만, Tableau Agent를 Tableau Cloud의 대시보드와 Tableau Cloud 평가판 사이트에서 사용할 수 있습니다.버전 2026.3부터 대시보드의 Tableau Agent를 Tableau Server 환경에서도 베타 버전으로 사용할 수 있습니다.자세한 내용은 [대시보드의 Tableau Agent(베타)](https://help.tableau.com/current/pro/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.

## 기술적 세부 정보

### Tableau Agent는 데이터 개인 정보 보호 및 보안을 어떻게 처리합니까?

#### Tableau Cloud

Tableau Cloud에서 Tableau Agent는 타사 LLM 공급자와의 제로 데이터 보존 정책을 준수하여 데이터 개인 정보 보호 및 보안을 보장합니다.Tableau Cloud 내의 모든 기존 사용 권한과 데이터 정책을 준수하여 권한이 있는 사용자만 액세스할 수 있도록 보장합니다.또한, 패턴 기반 데이터 마스킹 기술을 사용하여 PII(개인 식별 정보)를 LLM에서 처리하기 전에 보호할 수 있습니다.

자세한 내용은 [Tableau의 AI 및 Einstein 트러스트 레이어](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm)와 Salesforce 도움말에서 [마스킹할 데이터 선택](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5)을 참조하십시오.

#### Tableau Server(버전 2025.3 이상)

Tableau Server에서 Tableau Agent를 사용하면 자체 LLM 공급자에 연결됩니다.요청은 Einstein 트러스트 레이어 및 관련 데이터 거버넌스 기능(기본 제공 PII 마스킹 포함)이 사용되지 않습니다.대신, LLM 공급자의 보안 조치를 통해 민감한 데이터를 보호하게 됩니다.

### 내 LLM 공급자에 연결할 때 Tableau Server의 Tableau Agent는 Einstein 트러스트 레이어를 사용합니까?

아니요. Tableau Server에서 LLM 공급자에 연결하면 Tableau Agent의 모든 요청이 LLM 공급자로 직접 전송됩니다.이 프로세스에는 Einstein 트러스트 레이어의 보안 및 PII 마스킹 기능이 사용되지 않습니다.LLM 공급자의 보안 조치를 통해 민감한 데이터를 보호하게 됩니다.자세한 내용은 [Tableau의 AI 및 신뢰](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm)를 참조하십시오.

### Tableau Server의 사용자 지정 게이트웨이란 무엇이며 사용해야 하는 이유는 무엇입니까?

사용자 지정 게이트웨이는 Tableau Server와 LLM 공급자 사이에 위치하는 프록시로, 사용자는 이를 통해 원하는 모델을 사용할 수 있습니다.게이트웨이는 또한 Tableau AI 트래픽에 다음을 위한 정책을 추가할 수 있습니다.

- 사설 VPC/VPN 내부에 트래픽을 유지하는 등 엄격한 네트워크 보안 경계를 유지합니다.
- 인증을 중앙에서 관리하여 장기 유효 공급업체 API 키를 Tableau Server 관리자에게 배포하지 않아도 됩니다.
- 조직 전체의 AI 사용량과 비용을 감사, 로그 기록, 속도 제한 및 추적합니다.
- IP 허용 목록과 같은 엔터프라이즈 인증 프로토콜을 지원합니다.

자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

### 사용자 지정 게이트웨이를 통해 연결할 때 지원되는 인증 모드는 무엇입니까?

Tableau Server에서 사용자 지정 게이트웨이를 구성할 때 세 가지 인증 모드 중에서 선택할 수 있습니다.

- 인증 없음: 게이트웨이가 이미 제로 트러스트 네트워크 경계(예: IP 허용 목록이 있는 내부 VPC/VPN) 내에서 보호되는 경우에 사용합니다.
- API 키: Tableau는 프록시 관리 시스템에서 생성된 API 토큰을 사용하여 내부 API 게이트웨이에 인증합니다.
- OAuth: Tableau는 클라이언트 자격 증명(클라이언트 ID 및 클라이언트 암호)을 사용하여 ID 공급자(IdP)에 대해 인증하고 단기 액세스 토큰을 발급받습니다.

자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

### 사용자 지정 게이트웨이에 OAuth를 구성하면 최종 사용자에게 어떤 환경이 제공됩니까?

OAuth 인증을 사용하여 사용자 지정 게이트웨이를 구성하면 Tableau Agent를 열 때 최종 사용자에게 로그인하라는 메시지가 표시됩니다.Tableau Agent 패널에 LLM 게이트웨이에 로그인 단추가 나타납니다.클릭하면 브라우저 창에서 조직의 ID 공급자(IdP) 로그인 화면이 열립니다.인증이 완료되면 사용자는 Tableau Agent 사용을 시작할 수 있습니다.

**참고**: Tableau Prep(버전 2026.3)에서 사용자는 먼저 웹 작성에서 통합 문서를 열어 인증한 다음 Tableau Prep으로 돌아가 Tableau Agent를 사용해야 합니다.

### 사용자 지정 게이트웨이를 사용할 때 지원되는 Tableau Agent 기능은 무엇입니까?

사용자 지정 게이트웨이 구성 및 사용은 현재 Tableau Server에서만 사용할 수 있습니다.Tableau Server는 현재 다음 Tableau Agent 기능을 지원합니다.

- 비주얼리제이션 작성을 위한 작성의 Tableau Agent
- 데이터를 정리하고 변환하는 흐름을 작성하기 위한 Tableau Prep의 Tableau Agent
- 개요 및 인사이트를 얻고 데이터에 대해 질문하기 위한 대시보드의 Tableau Agent(베타)

작성의 Tableau Agent 및 Prep의 Tableau Agent는 사용자 지정 게이트웨이를 사용하는 경우 모든 인증 방법에서 지원됩니다.대시보드의 Tableau Agent(베타)는 OAuth 인증 방법을 사용할 때는 사용할 수 없습니다.

### Tableau Agent는 내 데이터에 무엇이 있는지 어떻게 알 수 있습니까?

Tableau Agent는 각 세션이 시작될 때마다 데이터 원본을 색인화하여 어떤 데이터가 있는지 파악합니다.인덱스에는 데이터 유형, 필드명, 필드의 샘플 1000개의 고유 값이 사용됩니다.이를 통해 응답이 데이터에 근거하도록 보장합니다.Tableau Agent는 데이터 마스킹이 사용되는 경우 이를 준수하므로 마스킹된 데이터가 포함된 요청에 응답하지 못할 수도 있다는 점을 기억하십시오.

카디널리티가 높은 필드(단일 필드에 대해 고유한 값이 많은 필드)가 있는 경우 Tableau Agent가 모든 값을 색인화하지 않았을 수 있습니다.카디널리티가 높은 필드를 필터링하려고 하면 Tableau Agent가 해당 필드에 대한 필터를 만들지만 포함하거나 제외할 값을 선택하라는 메시지가 표시될 수 있습니다.

### Tableau Agent가 만든 비주얼리제이션이 정확하지 않은 경우 어떻게 합니까?

모든 AI와 마찬가지로 Tableau Agent를 사용할 때 얻은 결과를 검토해야 합니다.Tableau Agent는 데이터 원본에서 필드명과 해당 필드의 데이터를 검사할 수는 있지만, 사람처럼 데이터를 완전히 이해하지 못합니다.항상 Tableau Agent의 결과를 검토하십시오.비주얼리제이션이 기대에 미치지 못하는 경우 요청을 명확하게 설명하거나 Tableau Agent에게 다시 생성할 것을 요청하십시오.또한 비주얼리제이션과 직접 상호 작용하여 분석을 필요에 맞게 조정할 수도 있습니다.Tableau Agent가 만든 비주얼리제이션은 분석을 시작하기 위한 출발점으로 생각하면 됩니다.

대화 패널에서 좋아요 및 싫어요 아이콘을 사용하여 언제든지 피드백을 제공할 수도 있습니다.

### Tableau Agent는 이전 상호 작용을 기억합니까?

Tableau Agent는 시트별 환경이므로 여러 시트의 대화 기록은 보관하지 않습니다.현재 시트의 대화 패널에 있는 정보를 기반으로 메모리가 제한되어 있습니다.동일한 세션에 있는 동안 대화 패널을 닫았다가 다시 열면 대화 기록이 유지됩니다.통합 문서를 닫으면 Tableau Agent와의 대화가 지워집니다.대화 기록은 저장되지 않으며 게시되거나 저장된 통합 문서를 이후에 열면 표시되지 않습니다.
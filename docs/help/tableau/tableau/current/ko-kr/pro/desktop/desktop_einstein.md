---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dcf55732ff9a113649655ba7fa936d53e8be3f6906768573175aad6c74adab70
title: Tableau Agent로 뷰 작성 및 데이터 탐색
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b4e7a7665d27051a210b5be6f3be4e97888c38e6960fde2377daa4e640a61e4
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Agent로 뷰 작성 및 데이터 탐색

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

_Tableau Desktop 버전 2025.1 이상에서 지원됩니다._

Tableau Agent는 Tableau Desktop, Tableau Cloud 및 Tableau Server(버전 2025.3 이상)에서 사용할 수 있는 생성형 AI 기능으로, 대화형 비서의 도움을 받아 인사이트를 발견하는 데 도움을 줍니다.

Tableau Agent를 사용하여 다음을 수행할 수 있습니다.

- 데이터 탐색
- 비주얼리제이션 만들기
- 계산 만들기 및 설명
- 대시보드의 Tableau Agent 설정 구성

통합 문서 또는 데이터 원본에 연결하고 자연어를 사용하여 시각적 분석을 수행할 수 있습니다.Tableau Agent와 Tableau UI를 함께 사용하면 더 빠르게 인사이트를 얻을 수 있습니다.Tableau Agent를 사용하면 더 이상 빈 캔버스를 바라보지 않아도 됩니다.

![Tableau Agent 시작 화면을 보여주는 Tableau Desktop 워크시트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tab_gai_desktop_welcome.png "tab")

Tableau Agent는 다음과 같은 작업에 도움을 줄 수 있습니다.

- **빠르게 분석 시작**: Tableau Agent는 데이터를 기반으로 분석형 질문을 제안할 수 있습니다.
- **비주얼리제이션 작성**: '각 감독은 몇 편의 액션 영화를 제작했나요?'
- **분석에 가장 적합한 차트 유형 선택**: '학생들의 성적 분포를 보여주세요'
- **시계열 분석 수행**: '전월 대비 기부자 수가 가장 많이 증가한 달은 언제입니까?'
- **계산된 필드 만들기**: '사례 개설 날짜와 종결 날짜 사이의 차이를 계산하고 주로 반올림하는 필드를 만듭니다.'
- **계산 설명**: ''배송 일수 실제값' 계산에 대해 설명해주세요.'
- **데이터 필터링 및 정렬**: '소금물만 고려하여 가장 작은 수조 옵션의 물고기를 보여주십시오.'

## 대시보드의 Tableau Agent

대시보드의 Tableau Agent를 사용하면 대시보드 사용자가 대시보드에 대한 요약을 확인하거나 인사이트를 빠르게 찾을 수 있습니다.또한 자연어를 사용하여 데이터에 대한 심층 질문을 할 수 있습니다.

**참고**: Tableau Desktop의 버전 2026.3부터만 대시보드의 Tableau Agent 설정을 구성할 수 있습니다.이 기능에 액세스하려면 Tableau Cloud+ 또는 Tableau+가 있는 Tableau Cloud 사이트(또는 Tableau Cloud 평가판 사이트)에 연결해야 하며 대시보드의 Tableau Agent가 설정되어 있어야 합니다.대시보드의 Tableau Agent는 Tableau Server 사이트에 연결된 경우 사용할 수 없습니다.대시보드의 Tableau Agent 전체 기능을 사용하려면 웹에서 대시보드를 열면 됩니다.자세한 내용은 [대시보드의 Tableau Agent](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.

### 대시보드에서 Tableau Agent 구성

대시보드 사용자가 대시보드 개요, 대시보드 인사이트 및 대시보드 Q&A 기능에 액세스할 수 있도록 각 기능을 개별적으로 설정하거나 해제할 수 있습니다.

**참고**: 사용자에게 AI 액세스 및 전체 데이터 쿼리 사용 권한도 부여해야 합니다.사용자에게 이러한 사용 권한을 부여하면 모든 기능이 기본적으로 설정되고 대시보드에서 사용할 수 있습니다.버전 2026.3.1부터 사용자는 Tableau Agent에서 직접 사용 권한을 요청할 수도 있습니다.자세한 내용은 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#DashboardAgent)을 참조하십시오.

대시보드의 Tableau Agent는 다음 기능을 지원합니다.

- **대시보드 Q&A**: 자연어를 사용하여 'What', 'Why' 등 어떤 결과의 대상과 이유를 물을 수 있습니다.예를 들어 '캘리포니아주에서 긴급 진료소로 분류된 시설 중 평균 대기 시간이 90분을 초과하는 곳은 무엇입니까?'라고 물을 수 있습니다.또는 '왜 'A 고객'의 수익이 크게 손실 났습니까?'라고 물을 수 있습니다.이 기능을 통해 사용자는 전체 데이터 쿼리 사용 권한이 부여된 경우 대시보드의 데이터뿐 아니라 기초 데이터 원본도 더 자세히 탐색할 수 있습니다.
- **대시보드 개요**: 대시보드의 비주얼리제이션을 검사하고 조회자에게 대시보드의 내용을 요약해서 알려줍니다.이를 통해 사용자는 대시보드에 대한 컨텍스트를 빠르게 얻고 자신에게 필요한 대시보드인지 알 수 있습니다.
- **대시보드 인사이트**: 대시보드의 비주얼리제이션을 기반으로 일련의 요약 인사이트를 작성합니다.대시보드 인사이트를 사용하면 대시보드 소비자가 비주얼리제이션별로 가장 중요한 인사이트에 빠르게 집중할 수 있습니다.
    
    ![Tableau Agent 설정 구성 패널입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tab_gai_dashboard_config_desktop_264.png)

대시보드 작성자는 인사이트 설정을 수정하여 대시보드 인사이트 기능에서 고려할 비주얼리제이션만 포함할 수도 있습니다.

![비주얼리제이션을 포함하거나 제외하는 옵션을 보여주는 Tableau Agent 구성 설정 패널입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

자세한 내용은 'Tableau Agent로 대시보드 탐색(베타)'을 참조하십시오.

## Tableau Agent 및 신뢰

Tableau Cloud에서 Tableau Agent는 [Einstein 트러스트 레이어](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm)를 기반으로 구축되며 모든 보안, 거버넌스 및 신뢰 기능을 상속합니다.Tableau Agent와 상호 작용할 때 LLM(대규모 언어 모델)으로 전송된 데이터와 대화는 LLM에 저장되지 않습니다.고객 데이터는 모델을 학습하는 데 사용되지 않습니다.Tableau의 AI, Einstein Trust Layer에 대한 자세한 내용은 [Tableau의 AI](https://help.tableau.com/current/tableau/ko-kr/about_tableau_gai.htm)를 참조하십시오.

Tableau Server(버전 2025.3 이상)의 Tableau Agent에는 Einstein 트러스트 레이어가 사용되지 않습니다.대신 대규모 언어 모델 공급자에 직접 연결됩니다.자세한 내용은 [Tableau의 AI 및 신뢰](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm) 및 [Tableau Server 사이트에서 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

## Tableau Agent 청구 고려 사항

**참고**: 2025년 10월부터 Tableau의 AI에서 사용하는 AI에 대해 더 이상 Einstein Request 크레딧이 소비되지 않습니다.Data 360 서비스와 같은 다른 서비스는 계속해서 다른 유형의 크레딧을 소비할 수 있습니다.Data 360 크레딧에는 데이터 서비스 크레딧과 Flex 크레딧이 포함됩니다.소비되는 크레딧의 유형 및 개수는 Salesforce 조직에 대해 선택한 크레딧 모델에 따라 다릅니다.자세한 내용은 Salesforce 도움말 센터에서 [Einstein Request 및 Flex Credit Rate Card 업데이트 FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) 및 [감사 및 피드백에 대한 청구 고려 사항](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)을 참조하십시오.

Tableau Cloud에 연결된 상태에서 생성형 AI 기능을 사용할 때, Tableau의 AI 설정 일부로 Einstein 데이터 수집 및 저장(감사 추적이라고도 함) 기능을 사용하는 경우 Data 360 크레딧이 소비될 수 있습니다.자세한 내용은 [Tableau의 AI 사용](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_usage.htm)을 참조하십시오.

Tableau Server에 연결된 상태에서 생성형 AI 기능을 사용하는 경우 조직의 자체 LLM 공급자에 연결됩니다.요청은 Einstein 트러스트 레이어를 거치지 않으며 관련 요금도 발생하지 않습니다.사용량에 따른 요금은 사용자의 관련 LLM 공급자 계약에 따라 직접 청구됩니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

## Tableau Agent 시작하기

표현 방식 옆에 있는 툴바 또는 계산 에디터의 상단 모음에서 Agent 아이콘 ![Tableau Agent 아이콘](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tab_gai_desktop_agent_icon.png)을 선택하여 Tableau Agent를 열 수 있습니다.

아이콘은 다음 조건이 충족되는 경우에만 표시되거나 활성화됩니다.

- **Tableau Cloud**: 인터넷에 연결되어 있고 웹 작성에 대해 Tableau Cloud+ 또는 Tableau+ 및 Tableau의 AI를 사용하도록 설정한 상태로 Tableau Cloud 사이트에 [로그인](https://help.tableau.com/current/pro/desktop/ko-kr/sign_in_server.htm#tableau-cloud)되어 있습니다.또한 Tableau Agent에 액세스할 수 있는 사용 권한이 있어야 합니다.자세한 내용은 [사이트에 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.
    
    - Tableau Cloud+ 또는 Tableau+가 적용된 Tableau Cloud 사이트가 없지만 Tableau Agent 기능을 사용해 보고 싶은 경우 Tableau Agent 기능이 포함된 Tableau Cloud 무료 평가판에 등록할 수 있습니다.평가판을 시작하려면 이 [양식](https://www.tableau.com/ko-kr/products/trial)을 작성하거나 계정 담당자에게 문의하십시오.
- **Tableau Server**(버전 2025.3 이상): 웹 작성에 대해 Tableau의 AI가 구성되고 설정된 Tableau Server 사이트에 로그인되어 있습니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.
- 현재 워크시트 탭에 있고 데이터 원본에 연결되어 있습니다.
- Tableau Agent는 스토리에 대해 사용할 수 없습니다.버전 2026.3부터 Tableau Cloud에 연결하는 경우 대시보드의 Tableau Agent 설정을 구성할 수 있지만 다른 기능은 사용할 수 없습니다.대시보드의 Tableau Agent는 Tableau Server 사이트에 연결된 경우 사용할 수 없습니다.자세한 내용은 [대시보드의 Tableau Agent](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.

Tableau Agent는 성능 향상을 위해 데이터 추출 또는 파일 기반 데이터에 사용하는 것이 좋습니다.비주얼리제이션 작성용 Tableau Agent는 라이브 연결로 작동하거나 .hyper, .csv, .txt 및 .xlsx 파일 유형의 업로드된 파일에서도 작동합니다.큐브는 현재 지원되지 않습니다.

Tableau Agent가 무엇을 할 수 있는지, 최상의 결과를 얻는 방법에 대해 자세히 알아보려면 [Tableau Agent로 데이터 탐색](https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm) 및 [Tableau Agent FAQ](https://help.tableau.com/current/online/ko-kr/web_author_einstein_faq.htm)를 참조하십시오.
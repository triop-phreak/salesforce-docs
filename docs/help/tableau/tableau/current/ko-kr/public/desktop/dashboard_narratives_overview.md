---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bad7592552ba2ae8ebc915c38be1da6749c6aa986c9efa9811f1c75814cb2a7e
title: 대시보드의 Tableau Agent
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b26d973173d38e1d2115ce345bf0ab553f30af862e4d8c154e780e9c7f8f0a0
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드의 Tableau Agent

**참고**: 대시보드의 Tableau Agent는 Tableau Server 버전 2026.3 이상에서 사용할 수 있습니다.OAuth 인증을 사용하는 사용자 지정 게이트웨이를 통해 LLM 공급자에 연결하는 경우 대시보드의 Tableau Agent는 지원되지 않습니다.Tableau Server에서 대시보드의 Tableau Agent를 사용하려면 베타 프로그램에 참여해야 합니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

데이터 분석가는 비즈니스 사용자가 데이터 인사이트를 빠르게 발견하고 가장 중요한 사항에 대해 조치를 취할 수 있도록 지원하는 대시보드를 구성하는 데 많은 노력을 기울입니다.그러나 소비자가 올바른 인사이트를 찾거나, 대시보드를 살펴보면서 집중해야 할 데이터로 곧바로 이동하거나, 이 대시보드가 자신에게 적합한지 여부를 확인하는 데 시간이 걸릴 수 있습니다.

또한 질문이 있거나 특정 데이터 요소를 이해하기 위해 더 자세히 살펴보려 할 수 있습니다.결국, 작성자가 추가 작업을 수행해야 할 수 있습니다.

대시보드 소비자를 위한 AI 비서인 대시보드의 Tableau Agent를 만나보십시오.Tableau Agent는 대시보드의 데이터에 대한 개요를 제공하며, 단추 클릭 한 번만으로 관련 인사이트를 신속하게 얻을 수 있습니다.사용자는 텍스트 상자에 자연어로 질문을 입력하여 기초 데이터에 대한 심층적인 질문을 할 수도 있습니다.

Tableau Agent는 대시보드를 작성하는 데는 도움이 되지 않습니다.다만 대시보드에 대한 짧은 요약을 제공하고, 차트별 인사이트를 제공하며, 텍스트와 테이블을 기반으로 질문에 답변할 수 있습니다.

![Tableau Agent 패널이 열려 있고 개요, 인사이트 및 질문에 대한 답변을 보여주는 Tableau 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_all_264.1.png)

## 포함된 기능

대시보드의 Tableau Agent에는 3가지 기능이 포함되어 있습니다.

- 대시보드 개요
- 대시보드 인사이트
- 대시보드 Q&A

이러한 모든 기능은 사용자의 기존 Tableau 사용 권한, 액세스 제어 및 행 수준 보안을 엄격히 준수함으로써 사용자의 보안을 최우선으로 고려합니다.사용자는 관리자가 허용한 데이터에만 액세스할 수 있습니다.이러한 모든 기능을 완전히 사용하려면 사용자에게 AI 액세스 및 전체 데이터 쿼리 사용 권한을 할당해야 합니다.자세한 내용은 [필수 요건](#Prerequisites)을 참조하십시오.

### 대시보드 개요

_Tableau Cloud+ 또는 Tableau+가 적용된 Tableau Cloud 그리고 Tableau Server+가 적용된 Tableau Server 버전 2026.3 이상에서 지원됨_

대시보드 개요 기능은 대시보드의 비주얼리제이션을 검사하고 조회자에게 대시보드의 내용을 요약해서 알려줍니다.이를 통해 대시보드 소비자는 대시보드에 대한 컨텍스트를 얻고, 빠르게 참여하며, 대시보드가 자신에게 적합한지 파악할 수 있습니다.

대시보드 작성자는 대시보드별로 이 기능을 설정하거나 해제할 수 있습니다.대시보드의 Tableau Agent 기능을 구성하는 옵션은 Tableau Desktop뿐 아니라 Tableau Cloud 및 Tableau Server의 웹에서 사용할 수 있습니다.

![Tableau Agent가 열려 있고 대시보드 요약이 표시된 Tableau 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_overview_264.1.png)

### 대시보드 인사이트

_Tableau Cloud+ 또는 Tableau+가 적용된 Tableau Cloud 그리고 Tableau Server+가 적용된 Tableau Server 버전 2026.3 이상에서 지원됨_

대시보드 인사이트 기능은 대시보드의 비주얼리제이션을 기반으로 일련의 요약 인사이트를 작성합니다.데이터 원본에서 사용되지 않은 필드는 인사이트 생성 시 액세스 또는 포함되지 않습니다.대시보드 인사이트를 사용하면 대시보드 소비자가 비주얼리제이션별로 가장 중요한 인사이트에 빠르게 집중할 수 있습니다.

작성자는 대시보드별로 소비자에 대해 대시보드 서술을 설정하거나 해제할 수 있습니다.특정 워크시트를 포함 또는 제외하거나 특정 유형의 인사이트에만 집중하도록 대시보드 서술을 구성할 수도 있습니다.

대시보드의 Tableau Agent 기능을 구성하는 옵션은 Tableau Desktop뿐 아니라 Tableau Cloud 및 Tableau Server의 웹에서 사용할 수 있습니다.

![Tableau Agent가 열려 있고 비주얼리제이션별 인사이트를 표시하는 Tableau 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent는 다음과 같은 유형의 인사이트를 작성할 수 있습니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>인사이트 유형</b></td><td><b>정의</b></td></tr><tr><td>집중된 기여도</td><td>소수의 차원 멤버가 메트릭에 대한 기여도의 과반수(50% 이상)를 차지하는 경우를 표시합니다.</td></tr><tr><td>최상위 동인</td><td>메트릭에서 관찰된 변화와 같은 방향으로 가장 많이 변화한 차원 멤버의 값을 표시합니다.</td></tr><tr><td>현재 추세</td><td>메트릭 값의 변화율, 방향 및 변동을 전달하는 현재 추세를 표시합니다.</td></tr><tr><td>추세 변화</td><td>현재 추세와 크게 다른 새로운 추세를 보여줍니다.이 인사이트는 메트릭 값의 변화율, 방향 및 변동을 전달합니다.</td></tr><tr><td>최하위 기여자</td><td>지정된 시간 범위 내 메트릭에 대한 차원의 가장 낮은 값을 표시합니다.</td></tr><tr><td>최하위 동인</td><td>메트릭에서 관찰된 변화와 반대 방향으로 가장 많이 변화한 차원 멤버의 값을 표시합니다.</td></tr><tr><td>예기치 않은 값(이상값)</td><td>지정된 시간 범위에 대한 메트릭 값이 메트릭의 과거 관측값을 기준으로 예상 범위보다 높거나 낮은 경우를 표시합니다.</td></tr></tbody></table>

### 대시보드 Q&A

Tableau Cloud+ 또는 Tableau+가 적용된 Tableau Cloud 그리고 Tableau Server+가 적용된 Tableau Server 버전 2026.3 이상에서 지원됨

대시보드에 대한 질문이 있거나 데이터를 자세히 살펴보고 싶은 경우 대시보드 Q&A가 적합합니다.적절한 사용 권한이 있으면 Viewer(뷰어)도 데이터에 대한 질문을 입력할 수 있습니다. 그러면 Tableau Agent가 기초 데이터 원본을 쿼리합니다.

대시보드 Q&A에서는 자연어를 사용하여 '무엇이', '왜' 등 어떤 결과의 대상과 이유를 물을 수 있습니다.예를 들어 '캘리포니아주에서 긴급 진료소로 분류된 시설 중 평균 대기 시간이 90분을 초과하는 곳은 무엇입니까?'라고 물을 수 있습니다.또는 '왜 'A 고객'의 수익이 크게 손실 났습니까?'라고 물을 수 있습니다.

Tableau Agent는 데이터 원본이 게시되었든, 내장되었든 관계없이 통합 문서의 데이터 원본을 사용하여 이러한 질문에 대한 답을 구할 수 있습니다.

Tableau Agent는 텍스트와 테이블, 심지어 비주얼리제이션 형태로 응답을 제공할 수 있으며, 사용자는 응답을 더 자세히 살펴보고 답변이 도출된 방식을 확인할 수 있습니다.대시보드 Q&A는 Tableau Agent가 답을 찾기 위해 수행한 모든 추론 단계와 사용된 데이터를 요약 표시하므로 답변의 정확성을 확신할 수 있습니다.

대시보드 작성자는 대시보드별로 이 기능을 설정하거나 해제할 수 있습니다.대시보드의 Tableau Agent 기능을 구성하는 옵션은 Tableau Desktop뿐 아니라 Tableau Cloud 및 Tableau Server의 웹에서 사용할 수 있습니다.

또한 조직에서 특정 데이터를 사용하는 방식이나 조직 고유의 용어와 같은 비즈니스 기본 설정을 업로드하여 Tableau Agent의 응답 품질을 개선할 수도 있습니다.비즈니스 기본 설정 업로드 기능은 현재 Tableau Cloud에서만 지원됩니다.

또한 조직에서 Tableau Knowledge를 사용하는 경우 대시보드 Q&A의 Tableau Agent가 지식 그래프에 직접 연결됩니다.이 기능은 그래프 전체에 정의된 전역 비즈니스 기본 설정을 평가하여 답변의 방향을 제시하며, 사용자가 업로드한 통합 문서 수준의 비즈니스 기본 설정도 자동으로 반영합니다.자세한 내용은 [대시보드 Q&A의 응답 품질 개선](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) 및 [Tableau Knowledge 정보](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm)를 참조하십시오.

**참고**: Tableau Knowledge는 현재 Tableau Cloud에서 지원되며 Tableau Server에 연결할 때는 사용할 수 없습니다.

![Tableau Agent의 응답을 보여주는 Tableau 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent 및 신뢰

_Tableau Cloud에만 적용됨_

Tableau Agent는 [Einstein 트러스트 레이어](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm)를 기반으로 구축되었으며 모든 보안, 거버넌스 및 신뢰 기능을 상속합니다.Tableau Agent와 상호 작용할 때 LLM(대규모 언어 모델)으로 전송된 데이터는 LLM에 저장되지 않으며, 모델을 학습하는 데 고객 데이터는 전혀 사용되지 않습니다.

패턴 기반 데이터 마스킹을 사용하는 Einstein 트러스트 레이어는 PII(개인 식별 정보)를 LLM에 전송하기 전에 마스킹하는 데 사용할 수 있습니다.기계 학습과 패턴 매칭 기술을 사용하여 프롬프트에 있는 PII를 일반 토큰으로 바꾸고 응답에서 원래 값으로 마스킹을 해제합니다.데이터 마스킹을 구성하는 방법에 대한 자세한 내용은 Salesforce 도움말에서 [마스킹할 데이터 선택(영문)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5)을 참조하십시오.추가적인 보호 계층으로, Einstein 트러스트 레이어는 LLM이 프롬프트와 응답을 처리한 후 프롬프트와 응답을 모두 잊어버리도록 보장합니다.

### Tableau Server(버전 2026.3 이상)

Tableau Server에 연결된 경우 Tableau의 AI 기능은 Einstein 트러스트 레이어를 거치지 않습니다.대신 요청이 직접 또는 사용자 지정 게이트웨이를 통해 자체 LLM 공급자에게 바로 전송됩니다.여기에는 다양한 언어에 대한 PII 마스킹이 포함됩니다.Tableau Agent가 지원하는 언어 전반에서 PII를 효과적으로 감지하고 보호할 수 있도록 서비스를 제공하고 계약을 체결하는 것은 사용자의 책임입니다.

## Tableau Agent 청구 고려 사항

**참고**: 2025년 10월부터 Tableau의 AI에서 사용하는 AI에 대해 더 이상 Einstein Request 크레딧이 소비되지 않습니다.Data 360 서비스와 같은 다른 서비스는 계속해서 다른 유형의 크레딧을 소비할 수 있습니다.Data 360 크레딧에는 데이터 서비스 크레딧과 Flex 크레딧이 포함됩니다.소비되는 크레딧의 유형 및 개수는 Salesforce 조직에 대해 선택한 크레딧 모델에 따라 다릅니다.자세한 내용은 Salesforce 도움말 센터에서 [Einstein Request 및 Flex Credit Rate Card 업데이트 FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) 및 [감사 및 피드백에 대한 청구 고려 사항](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)을 참조하십시오.

Tableau Cloud에 연결된 상태에서 생성형 AI 기능을 사용할 때, Tableau의 AI 설정 일부로 Einstein 데이터 수집 및 저장(감사 추적이라고도 함) 기능을 사용하는 경우 Data 360 크레딧이 소비될 수 있습니다.자세한 내용은 [Tableau의 AI 사용](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_usage.htm)을 참조하십시오.

미리 작성된 대시보드와 디지털 지갑을 사용하여 Salesforce 조직의 크레딧 소비량을 확인하거나, Tableau에서 Data 360 데이터에 연결하고 디지털 지갑 테이블의 데이터를 사용하여 비주얼리제이션을 작성할 수 있습니다. 자세한 내용은 [크레딧 소비량 보기](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_usage_view.htm)를 참조하십시오.

Tableau Server에서 Tableau Agent에 연결할 때는 사용자의 LLM 공급자 인스턴스를 사용합니다.데이터는 이 전용 연결을 통해 전송되기 때문에 요청은 Einstein 트러스트 레이어를 거치지 않으며 관련 청구도 발생하지 않습니다.사용량에 따른 요금은 사용자의 관련 LLM 공급자 계약에 따라 직접 청구됩니다.

## 필수 요건

Tableau 대시보드에서 Tableau Agent를 사용하려면 다음 필수 요건을 충족해야 합니다.

- Tableau Cloud+, Tableau+ Cloud 사이트, Tableau Cloud 평가판 사이트 또는 Server+가 적용된 Tableau Server(버전 2026.3 이상)에 연결해야 합니다.
- (관리자) 대시보드의 Tableau Agent에 대해 Tableau의 AI 사이트 설정이 사용되도록 설정되어 있어야 합니다.자세한 내용은 [Tableau Cloud 사이트에서 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.
- (관리자, 프로젝트 리더 또는 콘텐츠 소유자) 대시보드 사용자에게 통합 문서에 대한 AI 액세스 및 전체 데이터 쿼리 사용 권한을 부여해야 합니다.사용하도록 설정된 경우 Tableau Cloud 사용자는 통합 문서의 Tableau Agent에서 직접 액세스 권한을 요청할 수도 있습니다.자세한 내용은 [Tableau의 AI 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#configure-ai-in-tableau) 및 [사용 권한](https://help.tableau.com/current/online/ko-kr/permissions.htm#DashboardAgent)을 참조하십시오.
- (작성자) [Tableau Agent 모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm) 체크리스트를 사용하여 데이터 원본, 통합 문서 및 대시보드가 Tableau Agent에 최적화되어 있는지 확인해야 합니다.
- (작성자) Tableau Agent가 비즈니스 데이터, 업무 관행 및 용어를 더 잘 이해할 수 있도록 비즈니스 기본 설정 .txt 또는 .md 파일을 만드십시오.자세한 내용은 [대시보드 Q&A의 응답 품질 개선](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A)을 참조하십시오.

## 이 작업을 수행할 수 있는 사용자

사용자의 사이트 역할에 따라 대시보드에서 Tableau Agent로 수행할 수 있는 작업이 달라집니다.

- **Creator** 및 **사이트 관리자 Creator**: 작성 및 보기 모드에서 대시보드의 Tableau Agent를 보고 사용할 수 있습니다.작성 모드에서 설정을 구성할 수 있습니다.
- **Explorer(게시 가능)** 및 **사이트 관리자 Explorer**: 작성 및 보기 모드에서 대시보드의 Tableau Agent를 보고 사용할 수 있습니다.작성 모드에서 설정을 구성할 수 있습니다.
- **Explorer**: 보기 모드에서 대시보드의 Tableau Agent를 보고 사용할 수 있습니다.
- **Viewer(뷰어)**: 보기 모드에서 대시보드의 Tableau Agent를 보고 사용할 수 있습니다.통합 문서에 대한 AI 액세스 및 전체 데이터 쿼리 사용 권한이 필요합니다.

## 이 섹션의 다른 문서
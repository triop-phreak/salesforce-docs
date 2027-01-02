---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b30dc9e37177d83428d4722dbeb632ef7f2f01f3cd689a542b58de5e196a3977
title: Tableau Agent로 데이터 탐색
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/web_author_einstein.md
canonical_url: https://help.tableau.com/current/online/ko-kr/web_author_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d17b7bca324e1fdda8fe6c9be0727f7e38c2b3dd6fb21322529a43e82a687553
description: Explore your data with the generative AI Tableau Agent.
products:
  - Data Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Agent로 데이터 탐색

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

Tableau Agent는 대화형 비서의 도움을 받아 데이터를 탐색하고, 비주얼리제이션을 만들고, 인사이트를 발견할 수 있도록 도와주는 생성형 AI 기능입니다.통합 문서 또는 데이터 원본에 연결하고 자연어를 사용하여 시각적 분석을 수행할 수 있습니다.Tableau Agent와 Tableau UI를 함께 사용하면 더 빠르게 인사이트를 얻을 수 있습니다.Tableau Agent를 사용하면 더 이상 빈 캔버스를 바라보지 않아도 됩니다.

Tableau 작성 환경에서는 워크시트에서 Tableau Agent 대화 패널을 열 수 있습니다.Tableau Agent는 다음과 같은 작업에 도움을 줄 수 있습니다.

- **빠르게 분석 시작**: Tableau Agent는 데이터를 기반으로 분석형 질문을 제안할 수 있습니다.
- **비주얼리제이션 작성**: '각 감독은 몇 편의 액션 영화를 제작했나요?'
- **분석에 가장 적합한 차트 유형 선택**: '학생들의 성적 분포를 보여주세요'
- **시계열 분석 수행**: '전월 대비 기부자 수가 가장 많이 증가한 달은 언제입니까?'
- **계산된 필드 만들기**: '사례 개설 날짜와 종결 날짜 사이의 차이를 계산하고 주로 반올림하는 필드를 만듭니다.'
- **계산 설명**: ''배송 일수 실제값' 계산에 대해 설명해주세요.'
- **데이터 필터링 및 정렬**: '소금물만 고려하여 가장 작은 수조 옵션의 물고기를 보여주십시오.'

Tableau Agent는 Tableau의 표현 방식과 마찬가지로 데이터를 기반으로 비주얼리제이션을 만듭니다.Tableau Agent가 현재 지원할 수 있는 차트 유형은 다음과 같습니다.

- 텍스트
- 히트맵
- 막대
- 누적 막대
- 라인
- 이중 라인
- 영역
- Gantt
- 박스 플롯
- 분산형 차트
- 히스토그램
- 기호 맵
- 채워진 맵
- 트리 맵
- 파이
- 불릿
- 버블

Tableau 차트 유형에 대한 자세한 내용은 [데이터에 맞는 차트 유형 선택](https://help.tableau.com/current/pro/desktop/ko-kr/what_chart_example.htm)을 참조하십시오.

**참고**: 이 기능을 사용하려면 Tableau+가 있는 Tableau Cloud 사이트에 로그인해야 하며, 사이트 설정에서 Tableau의 AI를 사용하도록 설정해야 합니다.Tableau+가 없지만 Tableau Agent 기능을 사용해 보고 싶은 경우 기능, 이제 Tableau Agent 기능이 포함된 Tableau Cloud 무료 평가판에 등록할 수 있습니다.평가판을 시작하려면 이 [양식](https://www.tableau.com/ko-kr/products/trial)을 작성하거나 계정 담당자에게 문의하십시오.Tableau의 AI 구성에 대한 정보와 무료 평가판에 대한 자세한 내용은 [사이트에 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)을 참조하십시오.  
  
버전 2025.3부터 Tableau의 AI를 사용하도록 설정한 상태로 Tableau Server 사이트에 로그인한 경우 Tableau Agent도 사용할 수 있습니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.  

## Tableau Agent 및 신뢰

Tableau Cloud에서 Tableau Agent는 [Einstein 트러스트 레이어](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm)를 기반으로 구축되며 모든 보안, 거버넌스 및 신뢰 기능을 상속합니다.Tableau Agent와 상호 작용할 때 LLM(대규모 언어 모델)으로 전송된 데이터나 대화는 LLM에 저장되지 않으며, 모델을 학습하는 데 고객 데이터가 사용되지 않습니다.

Tableau Agent는 통합 문서가 연결된 데이터 원본에서만 작동합니다.다른 Tableau 데이터 원본을 인식하지 못하므로 관련 콘텐츠를 제안하거나, 데이터 계보 질문에 답변하거나, 일반 지식 관련 질문에 답변할 수 없습니다.행 및 열 수준 보안에 대한 사용자 지정 정책이 준수됩니다.사용자가 Tableau Agent를 사용하는 동안 액세스할 수 있는 데이터는 사용자가 설정한 모든 행 또는 열 수준 보안 정책을 준수합니다.

사용자가 Tableau Agent를 처음 열면 데이터를 인덱싱하여 컨텍스트를 파악합니다.이를 통해 Tableau Agent는 질문과 데이터 원본을 기반으로 관련 결과를 반환할 수 있습니다.인덱싱되는 정보에는 필드 캡션, Tableau Desktop 또는 Tableau Catalog의 댓글(첫 150자)에 포함된 필드 설명, 데이터 역할 및 데이터 유형과 같은 필드 메타데이터가 포함됩니다.또한 데이터 유형이 문자열(텍스트)인 경우 최대 1,000개의 고유 필드 값을 샘플링합니다.

Tableau Agent는 원래 필드명이 아닌 필드 캡션 또는 별칭을 사용합니다.예를 들어 'Host'의 이름을 'Owner'로 바꾸면 Tableau Agent는 'Owner'는 인식하지만 'Host'는 인식하지 못할 수 있습니다.마찬가지로 'SessionType1'에 대해 'Breakout'과 같은 [별칭을 만들면](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties_aliases_ex1editing.htm) 'Breakout'은 인식되지만 'SessionType'은 인식되지 않습니다.Tableau Agent는 댓글로 포함된 필드 설명을 인덱싱할 수 있습니다.댓글 추가에 대한 자세한 내용은 [특정 필드에 기본 댓글 추가](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm?#add-default-comments-for-specific-fields)를 참조하십시오.

패턴 기반 데이터 마스킹을 사용하는 Einstein 트러스트 레이어는 PII(개인 식별 정보)를 LLM에 전송하기 전에 마스킹하는 데 사용할 수 있습니다.기계 학습과 패턴 매칭 기술을 사용하여 프롬프트에 있는 PII를 일반 토큰으로 바꾸고 응답에서 원래 값으로 마스킹을 해제합니다.데이터 마스킹을 구성하는 방법에 대한 자세한 내용은 Salesforce 도움말에서 [마스킹할 데이터 선택](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) 또는 [대규모 언어 모델 데이터 마스킹](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5)을 참조하십시오.

추가적인 보호 계층으로, Einstein 트러스트 레이어는 LLM이 프롬프트와 응답을 처리한 후 프롬프트와 응답을 모두 잊어버리도록 보장합니다.

Tableau Server(버전 2025.3 이상)에서 Tableau Agent를 사용하는 경우 Einstein 트러스트 레이어가 사용되지 않습니다.대신 대규모 언어 모델 공급자에 직접 연결됩니다.자세한 내용은 [Tableau의 AI 및 신뢰](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm)를 참조하십시오.

## Tableau Agent 청구 고려 사항

**참고**: 2025년 10월부터 Tableau의 AI에서 사용하는 AI에 대해 더 이상 Einstein Request 크레딧이 소비되지 않습니다.Data 360 서비스와 같은 다른 서비스는 계속해서 다른 유형의 크레딧을 소비할 수 있습니다.Data 360 크레딧에는 데이터 서비스 크레딧과 Flex 크레딧이 포함됩니다.소비되는 크레딧의 유형 및 개수는 Salesforce 조직에 대해 선택한 크레딧 모델에 따라 다릅니다.자세한 내용은 Salesforce 도움말 센터에서 [Einstein Request 및 Flex Credit Rate Card 업데이트 FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) 및 [감사 및 피드백에 대한 청구 고려 사항](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)을 참조하십시오.

Tableau Cloud에 연결된 상태에서 생성형 AI 기능을 사용할 때, Tableau의 AI 설정 일부로 Einstein 데이터 수집 및 저장(감사 추적이라고도 함) 기능을 사용하는 경우 Data 360 크레딧이 소비될 수 있습니다.자세한 내용은 [Tableau의 AI 사용](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_usage.htm)을 참조하십시오.

미리 작성된 대시보드와 디지털 지갑을 사용하여 Salesforce 조직의 크레딧 소비량을 확인하거나, Tableau에서 Data 360 데이터에 연결하고 디지털 지갑 테이블의 데이터를 사용하여 비주얼리제이션을 작성할 수 있습니다. 자세한 내용은 [크레딧 소비량 보기](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_usage_view.htm)를 참조하십시오.

## Tableau Agent 시작하기

**참고**: Salesforce Government Cloud 조직을 사용하는 경우 Tableau Agent는 지원되지 않습니다.

Tableau Agent는 Tableau의 AI가 사이트에 켜져 있는 경우 웹 작성 환경의 대화 패널을 통해 사용할 수 있습니다.Tableau Cloud에서 단일 사용자 그룹에 대해 설정하거나 사이트의 모든 사용자에 대해 설정하도록 선택할 수 있습니다.자세한 내용은 [Tableau의 AI 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#configure-ai-in-tableau)을 참조하십시오.

Tableau Agent 사용 환경:

- Tableau Cloud(Tableau+ 필요)
- Tableau Server(버전 2025.3 이상)
- Tableau Desktop(버전 2025.1 이상) - 웹 작성에 대해 Tableau의 AI를 설정하고 Tableau Cloud 또는 Tableau Server 사이트에 로그인한 경우

Tableau Cloud에서 또한 이 기능을 사용하려면 Creator 또는 Explorer 사이트 역할이 있어야 합니다.

대시보드에서도 이제 Tableau Agent를 사용할 수 있습니다.이 기능을 통해 Tableau Agent는 다음을 수행할 수 있습니다.

- 대시보드를 검토하고, 대시보드 소비자가 대시보드의 내용을 알 수 있도록 신속하게 요약 제공
- 대시보드의 차트를 기반으로 인사이트 만들기
- 사용자가 자연어로 질문하여 데이터를 더 깊이 분석할 수 있도록 지원
    
    자세한 내용은 [대시보드의 Tableau Agent](https://help.tableau.com/current/pro/ko-kr/dashboard_narratives_overview.htm)를 참조하십시오.

Tableau Agent는 2025.1 버전부터 영어(en\_US)와 일부 다른 언어를 지원합니다.Cloud 사이트, Server 사이트 또는 Tableau Desktop 응용 프로그램이 지원되지 않는 언어로 설정된 경우 Tableau Agent 응답은 영어(en\_US)로 제공됩니다.지원되는 언어에 대한 자세한 내용은 [Tableau의 AI에서 지원되는 언어 및 로캘](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm#supported_language)을 참조하십시오.

새 통합 문서를 만들거나 기존 통합 문서를 열어 시작하면 됩니다.새 통합 문서의 경우 데이터에 연결하는 것부터 시작합니다.더 빠른 결과를 얻으려면 추출과 함께 Tableau Agent를 사용하는 것이 좋습니다.그러나 Tableau Agent를 라이브 데이터베이스 연결과 함께 사용하고 다음 파일 형식의 파일을 업로드할 수도 있습니다.

- .hyper
- .csv
- .txt
- .xlsx

Tableau Agent는 큐브를 지원하지 않습니다.또한, 데이터 혼합을 사용하는 경우 Tableau Agent와 함께 사용할 수 있는 것은 주 데이터 원본뿐입니다.

### Tableau Agent 시작

Tableau Agent 대화 패널을 열려면 다음을 수행합니다.

1. 표현 방식 옆에 있는 툴바에서 Tableau Agent 아이콘을 선택합니다.
    
    ![Tableau Agent 단추가 하이라이트된 빈 Tableau 워크시트](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_icon_webauth.png)
2. 패널이 열리면 확인을 선택하여 고지 사항을 확인하고 시작합니다.
    
    ![고지 사항 텍스트와 확인 단추가 표시된 Tableau Agent 대화 패널이 열려 있는 빈 워크시트](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_gotit.png)

### 비주얼리제이션 작성 및 변경

Tableau Agent는 개방형 챗봇이 아닙니다.데이터 집합 내에서만 작동하며 분석 및 비주얼리제이션 작성과 관련된 특정 동작 집합을 수행할 수 있습니다.사용자의 데이터를 이해하기 위해 Tableau Agent는 연결된 데이터 집합을 색인화하는 것부터 시작합니다.둘 이상의 데이터 집합에 연결된 경우, 데이터 패널에 나타나는 선택한 데이터 집합에서 작동합니다.Tableau Agent는 데이터 혼합의 주 데이터 원본에서만 작동합니다.

**참고**: Tableau Agent가 요청을 처리하는 동안 다른 데이터 원본으로 전환하면 오류가 발생할 수 있습니다.Tableau Agent가 응답할 때까지 기다렸다가 데이터 원본을 변경해야 합니다. 그런 다음 해당 데이터 원본을 사용하여 새로운 요청을 만들면 됩니다.

인덱싱하면 필드명, 데이터 유형(예: 날짜, 텍스트 또는 숫자 필드) 및 샘플 1000개의 고유 필드 값을 검사하여 해당 필드에 어떤 종류의 데이터가 있는지 파악합니다.필드명 변경 또는 새 계산된 필드 만들기와 같은 변경이 있을 때 주기적으로 인덱스 재지정이 발생합니다.

인덱싱이 완료되면 Tableau Agent는 데이터에 관해 물어볼 수 있는 몇 가지 질문을 제안합니다. 또는, 사용자가 자연어를 사용하여 원하는 내용을 설명하는 질문을 텍스트 상자에 직접 입력할 수 있습니다.

![Tableau Agent가 작성한 비주얼리제이션을 보여주는 워크시트.대화 패널이 열려 있으며 하이라이트된 질문이 표시됩니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_web_auth_questions.png)

Tableau Agent가 비주얼리제이션을 만든 후에는 마치 분석가가 비주얼리제이션을 만들고 공유한 것처럼 상호 작용 및 수정할 수 있습니다.Tableau Agent가 더 많은 질문을 하여 데이터를 더 반복하고 탐색하거나, 제안을 사용하여 질문할 수 있는 더 많은 아이디어를 얻거나, Tableau 인터페이스에서 직접 주도권을 잡고 스스로 분석을 계속할 수 있습니다.

Tableau Agent가 만든 비주얼리제이션이 예상한 것과 다른 경우 텍스트 상자에 원하는 내용을 입력하여 추가 정보를 제공하거나 Tableau Agent에서 다시 시도![제안된 질문을 다시 생성할 수 있는 곡선 화살표가 있는 단추](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_retry_button.png)를 선택하면 Tableau Agent가 LLM에 다시 쿼리하여 요청에 대한 새 응답을 제공합니다.

### 제안을 활용하여 분석 시작

빈 캔버스를 마주하고 있든, 분석에 깊이 빠져 있든, Tableau Agent는 데이터를 더 깊이 파고들 수 있는 질문을 제안하여 도움을 줄 수 있습니다.시작하기 전에 제안 단추를 선택하면 Tableau Agent가 데이터 원본을 기반으로 사용자가 물어볼 수 있는 세 가지 질문을 만듭니다.더 많은 질문을 보려면 Tableau Agent에서 다시 시도![제안된 질문을 다시 생성할 수 있는 곡선 화살표가 있는 단추](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_retry_button.png)를 선택하면 됩니다.

질문을 선택하면 Tableau Agent가 해당 비주얼리제이션을 만들어 줍니다.

![제안 단추가 표시된 Tableau Agent 패널이 열린 빈 캔버스입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_blank_slate.png)

제안을 사용하여 Tableau Agent가 만든 비주얼리제이션과 상호 작용하면서 분석에 대해 더 자세히 알아볼 수 있습니다.

또한 버전 2025.1부터 Tableau Agent를 사용하여 계산을 만들거나 수정하고 계산을 적용하면 Tableau Agent가 분석에서 계산을 사용하는 방법에 대한 제안을 제공합니다.

Tableau Agent의 확인 응답 맨 아래에서 제안 단추를 선택하면 데이터에 대한 더 많은 인사이트를 발견하기 위해 수행할 수 있는 몇 가지 동작을 Tableau Agent가 제안합니다.이렇게 하면 제안 단추가 다시 만들기 단추로 전환되므로 필요한 경우 이전 비주얼리제이션으로 돌아가 다시 만들 수 있습니다.

제안된 동작을 비주얼리제이션에 적용하려면 옵션을 선택하기만 하면 됩니다. 제안된 동작이 마음에 들지 않으면 Tableau Agent에서 다시 시도![제안된 질문을 다시 생성할 수 있는 곡선 화살표가 있는 단추](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_retry_button.png)를 선택하여 더 많은 옵션을 볼 수 있습니다.

![다음 분석 단계에 대한 제안을 보여주는 Tableau Agent 패널이 열려 있는 비주얼리제이션입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_viz_suggestions.png)

### 계산 만들기

Tableau에서 계산을 작성하는 것은 때때로 까다로울 수 있습니다.Tableau를 처음 사용하는 경우, 올바른 구문을 사용하거나 계산의 서식을 올바르게 지정하는 방법을 모를 수도 있습니다.Tableau Agent는 사용자가 분석의 흐름에 집중할 수 있도록 어려운 작업을 대신 처리해줍니다.

Tableau Agent에게 자연어로 수행하려는 작업을 설명하여 계산을 만드는 데 도움을 요청하면 됩니다. Tableau Agent는 다음을 수행합니다.

- 계산 에디터를 엽니다.
- 제안된 구문을 추가합니다.
- 계산에 이름을 지정합니다.
- 계산의 정확성을 평가하고 숙련도를 높이는 데 도움이 되는 계산에 대한 설명을 Tableau Agent 패널에 제공합니다.

계산을 검토하고 필요한 경우 편집한 후 수락합니다.Tableau Agent는 새로운 계산된 필드를 데이터 패널에 추가하고 분석에 사용할 준비가 된 것입니다.

계산에 대한 도움을 요청하는 방법에는 두 가지가 있습니다.

1. **대화 패널에서**: 대화 흐름의 일부로 Tableau Agent에게 계산을 만들어 달라고 요청합니다.자연어를 사용하여 계산을 설명하기만 하면 나머지는 Tableau Agent가 알아서 처리합니다.
    
    ![막대 차트와 계산 에디터 대화 상자가 열려 있고 Tableau Agent에서 생성한 계산이 표시된 워크시트.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_calc.png)
2. **계산 에디터에서**: 계산 에디터를 열고 Tableau Agent![Tableau Agent 아이콘](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_desktop_agent_icon.png) 아이콘을 선택합니다.대화 패널이 아직 열려 있지 않은 경우 열립니다.대화 패널이 열리면 텍스트 상자에 계산 설명을 입력하기만 하면 Tableau Agent가 제안된 구문을 열린 계산 에디터에 바로 추가합니다.
    
    ![Einstein 아이콘이 하이라이트된 계산 에디터 대화 상자](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_calc_editor.png)

#### 계산 생성을 위한 팁

Tableau Agent에게 계산 생성에 대한 도움을 요청할 때 최상의 결과를 얻으려면 구체적으로 설명하는 것이 좋습니다.Tableau Agent가 계산을 작성하도록 하는 것이 목표인 경우 해당하는 구체적인 언어를 사용하십시오.예를 들어 '계산 만들기...', '계산 작성...', '계산 필드 만들기...' 또는 간단히 '계산...'과 같이 입력할 수 있습니다.

너무 일반적이지 않도록 하는 것도 중요합니다.예를 들어, '가장 수익성이 높은 제품을 찾아보세요'라고 말하는 대신 '제품 이름별로 수익률을 계산해 보세요'라고 시도할 수 있습니다.

이를 통해 Tableau Agent는 사용자의 의도(계산 생성)와 계산하려는 필드의 의미를 모두 이해하는 데 도움이 됩니다.

#### 계산 설명

계산이 수행하는 작업을 이해하는 것은 계산 자체를 만드는 것만큼 중요합니다.이런 경우 Tableau Agent가 도움이 될 수 있습니다.

Tableau Agent가 직접 만든 계산이든, 데이터 집합의 일부로 존재하는 계산이든 관계없이 Tableau Agent에게 계산 설명을 요청할 수 있습니다.예를 들어 '주문과 배송 사이의 영업일 계산을 설명해주세요'라고 할 수 있습니다.

이 기능을 사용하면 계산이 필요한 작업을 수행하는지 확인할 수 있을 뿐만 아니라, Tableau 분석에서 계산된 필드를 사용하는 데 숙련도를 높일 수 있습니다.

![계산 설명을 표시하는 Tableau Agent 대화 패널입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_calc_description_extended.png)

#### 계산 편집

언제든지 Tableau Agent가 만들어낸 모든 계산을 편집할 수 있습니다.계산을 직접 편집할 수도 있고 Tableau Agent에 도움을 요청할 수도 있습니다.

계산을 편집하려면 다음을 수행합니다.

1. 대화 패널에서 편집하려는 계산을 찾습니다.
2. 편집을 클릭합니다.
3. 계산 에디터에서 수동으로 변경하고 확인을 클릭하거나, Tableau Agent 대화 패널에서 변경하려는 내용을 설명합니다. 그러면 Tableau Agent가 변경 작업을 대신 수행합니다.
    
    ![막대 차트를 보여주는 비주얼리제이션과 열려 있는 계산 에디터와 Tableau Agent 대화 패널.대화 패널에서 편집 단추가 하이라이트되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_calc_edit.png)

Tableau Agent에게 데이터 패널의 기존 계산을 업데이트하도록 요청하려면 먼저 계산 에디터에서 계산을 엽니다.

1. 데이터 패널의 필드에서 마우스 오른쪽 단추로 클릭하거나 Cmd+클릭(MacOS)합니다.
2. 편집…을 선택합니다.
3. 계산 에디터에서 수동으로 변경하고 확인을 클릭하거나, Tableau Agent 대화 패널에서 변경하려는 내용을 설명합니다. 그러면 Tableau Agent가 변경 작업을 대신 수행합니다.

#### 계산 제한

Tableau Agent를 사용하여 계산을 만들 때 다음 기능은 아직 지원되지 않습니다.

- 계산을 만들 때 Tableau Agent는 아직 명확한 질문을 할 수 없습니다.이름에 'name'이라는 단어가 포함된 필드가 두 개 이상 있는 경우 'FIRST NAME 필드를 적절한 대문자로 변경'과 같이 구체적으로 지정하거나 반복해야 할 수도 있습니다.
- 사용 가능한 계산은 연결 유형에 따라 달라질 수 있습니다.예를 들어, [DATEPARSE](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_date.htm#dateparse)와 같은 특정 날짜 함수는 데이터 추출 및 가능한 커넥터의 하위 집합에서만 지원됩니다.
    
    요청에 라이브 데이터 연결에서 지원되지 않는 함수가 포함된 경우, Tableau Agent가 계산을 생성할 수 있지만 오류 상태가 될 수 있습니다.계산을 사용하려면 먼저 데이터 원본에서 추출을 가져와야 합니다.경우에 따라 요청할 수 있는 대체 함수가 있을 수 있습니다(예: DATEPARSE 대신 DATE 사용).이러한 대체 함수에 대한 자세한 내용은 [함수 설명서](https://help.tableau.com/current/pro/desktop/ko-kr/functions_all_categories.htm)를 참조하십시오.
- Tableau Agent는 계산을 만든 다음 자동으로 비주얼리제이션에서 사용할 수 없습니다. 대신, 두 단계 프로세스를 거쳐 처리할 수 있습니다.계산을 요청하여 데이터 패널에 추가한 다음, 비주얼리제이션을 요청하고 새 계산된 필드를 이름으로 참조합니다.

### 필터 작업

자연어를 사용하여 Tableau Agent에게 비주얼리제이션을 필터링하도록 요청할 수 있습니다.Tableau Agent는 사용자의 요청을 이해하고 해결책을 제공하기 위해 최선을 다하지만, 때로는 사용자가 원하는 답변을 제공하기 위해 사용자의 도움이 필요할 수도 있습니다.예를 들어, 카디널리티가 높은 필드, 값이 많은 필드가 있는 경우 Tableau Agent는 원하는 값을 선택하라고 요청할 수 있습니다.

이러한 경우, Tableau Agent 패널에서 필터 추가를 선택하면 Tableau Agent가 필터 대화 상자를 열어줍니다.원하는 값을 선택하고 확인을 선택하여 비주얼리제이션에 필터를 추가하면 됩니다.

![필터를 추가하는 방법과 필터 대화 상자를 여는 방법을 설명하는 Tableau Agent 패널이 있는 비주얼리제이션 캔버스입니다.](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_filter.png)

### 대화 기록 및 비주얼리제이션 다시 만들기

대화 패널에서 Tableau Agent와 상호 작용합니다.이 패널은 Tableau Agent가 분석을 위한 제안을 제공하고 해당 세션에 대한 대화 기록을 유지하는 곳입니다.새 질문을 하면 비주얼리제이션 자체가 업데이트되지만 대화 패널에는 모든 요청과 Tableau Agent의 응답에 대한 기록이 유지됩니다.

또한 동일한 요청으로 Tableau Agent에게 LLM을 다시 쿼리하도록 요청하여 다른 버전의 비주얼리제이션을 만드는 Tableau Agent에서 다시 시도![제안된 질문을 다시 생성할 수 있는 곡선 화살표가 있는 단추](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_einstein_retry_button.png) 또는 동일한 결과를 유지하면서 LLM을 쿼리하지 않고 이전 비주얼리제이션으로 돌아가는 다시 만들기![다시 만들기 단추](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_recreate_button.png)와 같은 대화형 요소도 있습니다.

동일한 세션에 있는 동안 대화 패널을 닫았다가 다시 열면 대화 기록이 유지됩니다.통합 문서를 닫으면 Tableau Agent와의 대화가 지워집니다.대화 기록은 저장되지 않으며 게시되거나 저장된 통합 문서를 이후에 열면 표시되지 않습니다.

Tableau Agent는 시트별 환경입니다.통합 문서에 있는 다른 워크시트를 인식하지 않으며 워크시트 간에 대화를 공유할 수 없습니다.새 시트로 변경하면 새로운 대화가 시작됩니다.

Tableau Agent가 지금까지 수행한 작업의 컨텍스트를 잊어버리게 하려면 새 시트를 시작해 대화 패널의 기록을 없애면 됩니다.

## Tableau Agent에서 최상의 결과를 얻기 위한 팁

Tableau Agent는 사용자의 의도와 데이터를 이해하기 위해 최선을 다합니다.하지만 여전히 배우는 중입니다.다음 팁을 사용하면 Tableau Agent가 훌륭한 결과를 제공할 수 있도록 최선을 다하는 데 도움이 됩니다.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><th>팁</th><th>문제</th><th>수행할 작업</th></tr><tr><td><b>정리된 데이터 사용</b></td><td>정돈되지 않은 데이터는 분석하기 어렵고 Tableau Agent는 데이터를 정리하고 준비하는 방법을 알지 못합니다.</td><td><ul><li><p><a href="https://help.tableau.com/current/pro/desktop/ko-kr/datasource_recommended.htm" target="_blank">인증된 데이터 원본</a>을 사용합니다.데이터 품질이 좋을수록 Tableau Agent가 더 나은 결과를 반환할 수 있습니다.</p></li><li><p>분석하기 전에 정돈되지 않은 데이터를 정리하고 준비합니다.</p></li><li><p>필드명은 알기 쉽고 고유해야 합니다.</p></li></ul></td></tr><tr><td><b>관련 없는 필드 숨기기</b></td><td>데이터 집합에 비슷한 이름의 필드가 있으면 Tableau Agent에게 혼란을 줄 수 있습니다.</td><td>필요하지 않은 필드를 숨기면 Tableau Agent는 이러한 숨겨진 필드를 사용하지 않습니다.</td></tr><tr><td><b>동의어에 주의하기</b></td><td>Tableau Agent는 일반적인 동의어를 잘 이해하고 있습니다.예를 들어, '타이틀'과 '필름'이 '영화'라는 필드에 적용될 수 있다는 것을 알 수 있습니다.하지만 사용자 환경에 사용될 수 있는 회사별 용어나 약어에 대해서는 알지 못합니다.</td><td>Tableau Agent의 정확성을 높이려면 관심 있는 필드를 구체적으로 참조해야 합니다.</td></tr><tr><td><b>의도를 명시하기</b></td><td>Tableau Agent는 사용자의 의도를 추론하기 위해 최선을 다하지만 추론이 항상 올바른 것은 아닙니다.</td><td>Tableau Agent가 생성하도록 하려면 '표현 방식', '비주얼리제이션 만들기', '막대 차트 만들기'와 같은 단서를 사용하십시오.또는 Tableau Agent가 계산을 생성하도록 하려면 '... 계산 만들기'라는 문구로 요청을 시작해 보십시오.</td></tr><tr><td><b>'상위'를 평가하는 방법 지정</b></td><td>'상위 제품', '최고 영업 사원', '최상 분기'와 같은 요청은 Tableau Agent에 모호할 수 있으며 '상위', '최고' 또는 '최상'이 무엇인지 평가하는 방법을 모를 수도 있습니다.</td><td>'상위'를 어떻게 측정 및 표시해야 하는지 설명해야 합니다.예를 들어, Tableau Agent에게 '수익 기준 상위 10개 제품' 또는 '판매량 기준 상위 3개 제품'을 보여달라고 요청해 보십시오.</td></tr><tr><td><b>요청에 특정 용어 사용</b></td><td>Tableau Agent는 데이터 원본에서 필드명과 해당 필드의 데이터를 검사할 수 있지만, 사람처럼 데이터를 완전히 이해하지는 못합니다.</td><td>사용자가 요청을 더 상세하게 설명할수록 Tableau Agent는 관련성 있는 비주얼리제이션을 더 잘 제공할 수 있습니다.데이터를 평균이 아닌 중앙값으로 집계하여 평가해야 한다는 것을 알고 있다면 이를 명시해야 합니다.</td></tr><tr><td><b>복잡한 작업 세분화</b></td><td>Tableau Agent는 데이터 모델을 업데이트하고 비주얼리제이션을 생성하는 작업을 단일 단계로 수행할 수 없습니다.</td><td><p>작업을 여러 부분으로 나누고 반복해야 합니다.예를 들면 다음과 같습니다.</p><ul><li><p>&lt;작업 1&gt; '수익이라는 계산을 만들어주세요'</p></li><li><p>&lt;작업 2&gt; '시간이 지남에 따라 수익이 어떻게 변했는지 보여주세요'</p></li></ul></td></tr><tr><td><b>나의 데이터로 한정해서 질문</b></td><td>Tableau Agent는 범용 챗봇이 아닙니다.'데이터를 어떻게 분석해야 하나요?'와 같은 컨설팅 질문이나 '반려동물로 어떤 고양이 품종이 가장 좋은가요?'와 같은 일반적인 질문에는 답변할 수 없습니다.</td><td>데이터를 분석하고 비주얼리제이션 결과를 반복하여 더 깊이 파고드는 데 초점을 맞춘 질문을 해야 합니다.</td></tr></tbody></table>

## 사람이 직접 참여

모든 AI와 마찬가지로 Tableau Agent를 사용할 때 얻은 결과를 검토해야 합니다.Tableau Agent는 데이터와 질문 의도를 이해하기 위해 최선을 다하지만, 항상 제대로 이해하지 못할 수도 있습니다.

예를 들어 Tableau Agent는 날짜 수준(예: 연도, 월, 일) 또는 집계(예: 중앙값 또는 평균)에 대한 기본값을 선택하려고 시도합니다.원하는 집계를 알고 있다면 요청에 이를 지정하는 것이 좋습니다.

Tableau Agent가 잘못 이해한 경우 요청을 다시 작성하여 원하는 것을 명확히 하거나 비주얼리제이션과 직접 상호 작용할 수 있습니다. 결국, 표준 작성 환경에서 작업을 수행하는 것이며 Tableau의 모든 기능에 액세스할 수 있습니다.

모든 Tableau Agent 응답에 표시되는 좋아요 또는 싫어요 단추를 사용하여 언제든지 결과에 대한 피드백을 제공할 수도 있습니다.

![피드백 단추가 하이라이트된 Einstein Copilot 대화 패널](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_feedback1.png)

싫어요 옵션을 클릭하는 경우 Tableau Agent의 응답을 개선하는 데 도움이 되는 추가 피드백을 제공해 주십시오.

![Einstein Copilot 피드백 옵션을 보여주는 대화 상자](/tableau/current/ko-kr/online/ko-kr/Img/tab_gai_feedback2.png)

## Tableau Agent 제한 사항

Tableau는 분석하는 사람들에게 강력한 도구를 제공하며 Tableau Agent도 다르지 않습니다.Tableau의 AI는 분석가와 데이터 탐색가를 대체하기 위한 것이 아니라 분석가의 역량을 강화하기 위한 것입니다.이 과정에 사용자의 참여가 매우 중요합니다.

### 분석 유형

Tableau Agent는 아직 '내 데이터를 어떻게 분석해야 하나요?' 또는 '이 데이터에 계절성이 있나요?'와 같은 상담용 질문을 관리할 수 없습니다.대신 '시간 경과에 따른 매출은 얼마인가요?'와 같이 확인하고 싶은 내용을 지정해야 합니다.

### 지원되지 않는 기능

Tableau Agent는 아직 Tableau의 모든 작성 기능에 액세스할 수 없습니다.사이트 설정에서 Tableau+ 및 Tableau의 AI를 사용하도록 설정한 상태로 Tableau Cloud 사이트에 연결되어 있는 경우 또는 Tableau의 AI가 설정된 Tableau Server 사이트(버전 2025.3 이상)에 연결되어 있는 경우 현재 웹 작성 및 Tableau Desktop(버전 2025.1부터)에서 이 기능을 사용할 수 있습니다.

현재 Tableau Agent에서 수행할 수 없는 작업은 다음과 같습니다.

- 데이터 원본 선택 또는 데이터 모델링(예: 조인 또는 관계 만들기용)
- 데이터 유형, 필드 역할 또는 캡션 이름 변경
- 마크 카드 속성에 필드를 추가하는 등 비주얼리제이션의 서식 지정.예를 들어 세부 정보나 도구 설명입니다.
- 참조선 추가
- 그룹, 집합 또는 매개 변수를 사용하여 필드 구성 또는 사용자 지정
- 필터 컨트롤, 매개 변수, 동작과 같은 요소와의 상호 작용 생성
- 대시보드 작성
- 대규모 데이터 집합 분석.데이터 집합에 수백 또는 수천 개의 필드가 있는 경우, 특히 이름이 비슷한 경우 Tableau Agent가 제대로 작동하지 않습니다.카디널리티가 높은 필드(단일 필드에 대해 고유한 값이 많은 필드)에 대해 필터링하려는 경우 Tableau Agent에서 필터 작업을 수동으로 수행해야 할 수 있습니다.
- 데이터 모델 변경 후 블록 색인 새로 고침
- 모든 언어를 지원합니다.Tableau Agent는 영어(en\_US)와 일부 다른 언어를 지원합니다.데이터 원본 필드 이름 및 값이 사용자 언어 설정과 동일한 언어가 아니거나 Agent와 상호 작용하는 언어와 동일하지 않은 경우, 요청에 정확한 필드명과 값을 사용하십시오.현재 Tableau Agent가 지원하는 언어에 대한 자세한 내용은 [Tableau의 AI에서 지원되는 언어 및 로캘](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm#supported_language)을 참조하십시오.

## 이 섹션의 다른 문서
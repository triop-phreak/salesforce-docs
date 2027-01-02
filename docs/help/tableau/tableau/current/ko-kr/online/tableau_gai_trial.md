---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4efbb6b647127492ca18bc35ac83360a40b0cd05443feb5c94755342d7170ad8
title: Pulse의 Tableau Agent 체험
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/ko-kr/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 33b7a528c56f2f74c39e0bdac8c7fcbd26ff33a248f975f04293ad101330544c
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Pulse의 Tableau Agent 체험

**참고:** Pulse에서 Enhanced Q&A(Discover)의 이름이 Tableau Agent로 변경되었습니다.기능은 동일하게 유지됩니다.이름만 변경했을 뿐입니다.후속 릴리스에서 변경된 이름을 확인할 수 있습니다.

AI 체험하기는 기존 Tableau Cloud 사이트에서 일부 Tableau Agent 기능을 60일 동안 사용해 볼 수 있는 평가판입니다.이 평가판에는 Pulse의 Tableau Agent가 포함됩니다.Pulse의 Tableau Agent를 통해 사용자는 대화식 방식으로 메트릭 그룹을 탐색하고 인사이트를 얻을 수 있습니다.평가판 기간 중에 사용자가 질문할 수 있는 질문 수에 제한이 없습니다.Pulse의 Tableau Agent에 대한 자세한 내용은 [Tableau Pulse에서 질문하고 인사이트 발견하기](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm)를 참조하십시오.

평가 기간 종료 후 Pulse의 Tableau Agent를 사용하려면 Tableau+ 라이선스 버전이 필요합니다.평가판이 종료된 후 영업 담당자에게 연락하여 Tableau+ 라이선스 버전을 구매하십시오. 그래야 사용자들이 계속 액세스할 수 있습니다.

AI 체험하기는 기존 Tableau 사이트에서 Pulse의 Tableau Agent 기능을 테스트할 수 있는 유일한 방법입니다.AI 체험하기는 웹 작성의 Tableau Agent 또는 대시보드의 Tableau Agent와 같은 다른 Tableau의 AI 기능에 대한 액세스 권한을 제공하지 않습니다.이러한 Tableau의 AI 기능을 테스트하는 유일한 방법은 새로운 Tableau Cloud 사이트에서 평가판을 사용하는 것입니다.기존 Tableau 사이트에서 이러한 기능을 테스트할 수 있는 방법은 없습니다.자세한 내용은 [Tableau Cloud 새 사이트 평가판을 통해 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#GenAI_trial)를 참조하십시오.

Tableau Pulse의 두 가지 추가적 Tableau의 AI 기능은 인사이트 요약과 질문 시 시맨틱 일치입니다.이러한 기능은 Tableau+ 라이선스 버전 없이도 사용할 수 있으므로 AI 체험하기를 통해 설정할 필요가 없습니다.

## Tableau의 AI가 데이터를 보호하는 방법

Pulse의 Tableau Agent는 데이터를 안전하게 보호하는 Salesforce Einstein 트러스트 레이어를 기반으로 구축되었습니다.또한 Pulse의 Tableau Agent는 Azure OpenAI를 사용하여 데이터 현지 보관 및 지리적 확장성을 보장합니다.Einstein 트러스트 레이어는 PII(개인 식별 정보)와 같은 민감한 데이터를 탐지하고 LLM(대규모 언어 모델)에 프롬프트를 보내기 전에 해당 PII를 자동으로 마스킹합니다.데이터는 LLM 공급자에 의해 보관되거나 LLM을 교육하는 데 사용되지 않습니다.Tableau의 AI가 데이터를 보호하는 방식에 대해 자세히 알아보려면 [Tableau의 AI 및 데이터 사용](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_data.htm), [Tableau의 AI 및 신뢰](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm), [Tableau의 AI 및 Einstein 트러스트 레이어](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust_layer.htm)를 참조하십시오.

Einstein 트러스트 레이어는 피드백 데이터뿐만 아니라 프롬프트 및 응답 데이터도 수집합니다.이 정보는 감사 목적으로 Salesforce Data 360에 안전하게 저장되지만 LLM 공급자와 공유되지는 않습니다.Einstein 트러스트 레이어가 수집하는 데이터에 대해 자세히 알아보려면 [생성형 AI 감사 및 사용자 의견 데이터 소개](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_about.htm&type=5)를 참조하십시오.

## Pulse의 Tableau Agent 평가판 시작

평가판을 시작하기 전에 사이트에 Tableau Pulse가 이미 설정되어 있는지 확인하십시오.Tableau Pulse를 설정하는 방법을 알아보려면 [사이트에서 Tableau Pulse 설정](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm)을 참조하십시오.

평가판이 시작된 후에는 평가판을 일시 중지할 수 있는 방법이 없습니다.Pulse의 Tableau Agent를 해제하거나 Tableau Pulse를 완전히 해제하더라도 평가판은 계속 실행됩니다.

1. Tableau Cloud 탐색 패널에서 설정을 선택합니다.
2. Tableau의 AI > AI 체험하기에서 무료 평가판 시작을 선택합니다.평가판을 시작하면 사이트에서 Pulse의 Tableau Agent와 Tableau Prep의 Tableau Agent가 모두 설정됩니다.Tableau Prep의 Tableau Agent에 대한 자세한 내용은 [Tableau Agent 시작하기](https://help.tableau.com/current/prep/ko-kr/prep_einstein.htm#launch-tableau-agent)를 참조하십시오.
3. 설정 페이지 맨 위에서 저장을 선택합니다.

평가판에 필요한 추가 구성은 없습니다.Tableau의 AI는 Salesforce의 Einstein 생성형 AI로 구동되지만 평가 기간 동안 Tableau 사이트를 Salesforce에 연결할 필요는 없습니다.평가판은 공유 Salesforce 조직에 자동으로 연결되며, Tableau Pulse 인사이트 요약도 같은 방식으로 구동됩니다.

### 평가판 종료 후의 다음 단계

평가판이 종료되면 사용자는 Pulse의 Tableau Agent에 액세스할 수 없게 됩니다.사용자가 Pulse의 Tableau Agent에 대한 링크가 있는 이전 이메일 요약문과 상호 작용하는 경우 해당 링크를 눌러도 더 이상 Pulse의 Tableau Agent 환경이 시작되지 않습니다.평가판 사용 중에 Pulse의 Tableau Agent가 질문에 답하면 메트릭이 자동으로 생성되고 사용자가 해당 메트릭을 팔로우할 것을 제안합니다.평가 기간 동안 만들어진 모든 메트릭에 대한 사용자의 액세스 권한은 유지됩니다.

Tableau+ 라이선스 버전을 구매하여 사용자에게 Pulse의 Tableau Agent에 대한 지속적인 액세스 권한을 제공할 수 있습니다.Tableau+ 라이선스 버전을 구매하면 Pulse의 Tableau Agent를 지원하는 전용 Salesforce 조직에 프로비저닝됩니다.그러면 Tableau 사이트를 전용 Salesforce 조직에 연결하면 됩니다.평가판 사용 후 Salesforce 조직을 설정하고 Tableau에 연결하는 방법에 대한 자세한 내용은 [AI용 Tableau Cloud 사이트 구성](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab)을 참조하십시오.

## 평가판을 특정 사용자 그룹으로 제한(선택 사항)

기본적으로 Pulse의 Tableau Agent는 사이트의 모든 사용자가 사용할 수 있습니다.일부 사용자만 Pulse의 Tableau Agent를 테스트할 수 있도록 하려면 특정 사용자 그룹으로 액세스를 제한하면 됩니다.

1. Tableau Cloud 탐색 패널에서 설정을 선택합니다.
2. Tableau의 AI > 기능별 AI 설정에서 Pulse의 Tableau Agent: 대화형 분석을 통해 더 심층적인 인사이트 제공의 동작(...) 메뉴를 선택합니다.
3. 사용자 액세스를 선택합니다.
4. 액세스를 제한할 사용자 그룹을 선택한 후 적용을 선택합니다.
5. 설정 페이지 맨 위에서 저장을 선택합니다.

## 사용자 온보딩

사용자가 Pulse의 Tableau Agent를 최대한 활용할 수 있도록 탐색할 수 있는 메트릭을 팔로우하고 있는지 확인하고 질문할 수 있는 질문 유형을 이해할 수 있도록 도와주십시오.

- 메트릭 정의 및 메트릭을 만드는 방법에 대한 자세한 내용은 [Tableau Pulse로 메트릭 만들기](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm)를 참조하십시오.
- 메트릭에 팔로워를 추가하는 방법에 대한 자세한 내용은 [팔로워 관리](https://help.tableau.com/current/online/ko-kr/pulse_create_metrics.htm#Manage)를 참조하십시오.
- Pulse의 Tableau Agent에 액세스하는 방법에 대한 자세한 내용은 [Pulse의 Tableau Agent를 사용하여 메트릭 그룹 탐색](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm#Explore)을 참조하십시오.
- Pulse의 Tableau Agent가 답변할 수 있는 질문 유형에 대한 자세한 내용은 [Pulse의 Tableau Agent에게 묻는 질문의 예](https://help.tableau.com/current/online/ko-kr/pulse_ask_discover_qa.htm#example-questions)를 참조하십시오.
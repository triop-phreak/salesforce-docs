---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 530923291cf2caebd648237e484787217e8d64025644f5789ce2955092bac32f
title: Tableau의 AI 및 신뢰
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/ko-kr/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60879fd860751291c35842113758297b86d90a30605c27cd544ee48d9275d61e
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau의 AI 및 신뢰

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

새로운 기술로 혁신하는 동안 데이터를 안전하게 유지하는 것이 중요합니다.Tableau의 AI는 '신뢰'를 최고의 가치로 여기며, 정확하고 안전한 경험을 선사하는 동시에 데이터의 보안을 유지하기 위해 최선을 다하고 있습니다.

버전 2025.3부터 Tableau Server에서 Tableau Agent를 사용할 수 있습니다.Tableau Server에서 Tableau Agent를 사용하려면 OpenAI, Azure OpenAI등의 자체 LLM(대규모 언어 모델) 공급자에 연결해야 합니다(버전 2026.2부터 사용 가능).자체 LLM 공급자를 사용하는 경우 요청이 Einstein 트러스트 레이어를 거치지 않거나 Salesforce의 LLM(대규모 언어 모델) 공급자 계약이 사용되지 않습니다.PII 보호를 포함한 모든 데이터 처리는 사용자의 공급자 및 사용자가 설정한 규정에 따라 관리됩니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

이 항목의 콘텐츠에서는 주로 Tableau의 AI 기능을 Tableau Cloud에서 사용하는 것에 대해 중점적으로 다룹니다.Tableau의 AI 기능을 Tableau Server에서 사용하는 경우라면 관련 콘텐츠에 구체적으로 언급됩니다.

## Tableau의 AI 그리고 여러분의 데이터

Tableau Cloud에서 데이터를 안전하게 유지하기 위해 Salesforce는 Azure OpenAI와 같은 LLM(대규모 언어 모델) 공급자와 계약을 체결했습니다.조직은 LLM을 교육하는 데 비공개 데이터를 사용하지 않고도 생성형 AI 기능을 활용할 수 있습니다.

Tableau Server에서는 사용자의 API 키를 사용하여 자체 LLM 공급자에 직접 연결하거나 사용자 지정 게이트웨이(버전 2026.3 이상)를 통해 연결합니다.자체 LLM 공급자 계약 및 관련 설정이 조직의 데이터 보안 정책을 준수하는지 확인해야 합니다.자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

## 신뢰할 수 있는 생성형 AI

_Tableau Cloud에만 적용됨_

Salesforce의 Einstein 생성형 AI 솔루션은 신뢰할 수 있는 생성형 AI를 위한 5가지 원칙을 기반으로 설계, 개발 및 제공됩니다.

- **정확도**: 당사는 모델의 정확도, 정밀도 및 재현율을 우선시하며 가능할 때마다 설명과 출처를 통해 모델 출력을 뒷받침합니다.최종 사용자와 공유하기 전에 모델 출력을 사람이 확인하는 것이 좋습니다.
- **안전**: 당사는 업계 최고의 탐지 및 완화 기술을 통해 제품에 사용된 모델의 편견, 유독성 및 유해한 출력을 탐지하고 완화하기 위해 노력하고 있습니다.
- **투명성**: 당사의 모델과 기능은 데이터 출처를 존중하고 가능한 한 사용자의 데이터에 기반하도록 합니다.
- **역량 강화**: 당사는 제품이 사람들의 역량을 강화하여 업무의 효율성과 목적성을 높여야 한다고 믿습니다.
- **지속 가능성**: 당사는 정확도를 우선시하고 탄소 배출량을 줄이기 위해 적절한 규모의 모델을 구축하려 노력합니다.

신뢰할 수 있는 AI에 대해 자세히 알아보려면 [Salesforce 연구: 신뢰할 수 있는 AI(영문)](https://www.salesforceairesearch.com/trusted-ai)를 참조하십시오.

## Tableau의 AI에서 지원되는 언어 및 로캘

Tableau의 AI 기능은 영어(en\_US)를 지원합니다.버전 2025.1(2월 릴리스)부터 이 섹션에 나열된 기능 영역에서 Tableau Agent 및 Tableau Pulse에 대해 일부 추가 언어가 지원됩니다.현재 Tableau Catalog의 생성형 AI와 대시보드 Q&A의 Tableau Agent 기능은 영어(en\_US)만 지원합니다.

- Tableau Pulse 인사이트 요약 및 Ask Q&A의 더 나은 의미적 일치
- Pulse의 Tableau Agent(2025.2 이상)
- Tableau Prep 웹 작성의 Tableau Agent
- Tableau Prep Builder(2025.2 이상)의 Tableau Agent
- 비주얼리제이션 작성의 Tableau Agent
- 대시보드의 Tableau Agent - 개요 및 인사이트(Tableau Cloud 버전 2026.2.4 이상)
- Tableau Desktop의 Tableau Agent

### PII, 데이터 보안 및 다국어 지원

PII 지원은 Tableau Agent를 사용하는 환경이 Tableau Cloud인지, 아니면 Tableau Server인지에 따라 달라질 수 있습니다.

#### Tableau Cloud

Einstein 트러스트 레이어는 지역별 그리고 언어별 PII 패턴을 염두에 두고 설계되었습니다.Tableau Cloud에 연결되는 경우 Tableau의 AI 기능은 지원되는 언어에 대해 Einstein 트러스트 레이어와 보안 제어 기능을 상속합니다.일부 언어는 패턴 기반 데이터 마스킹, 유해성 감지, 감사 및 피드백 데이터를 완전히 지원하지 않을 수 있습니다.

언어별로 지원되는 데이터 유형과 사용할 수 있는 유해성 탐지, 생성형 AI에 대해 수집되는 감사 데이터 유형에 대한 자세한 내용은 Salesforce 도움말에서 [Einstein 트러스트 레이어 지역 및 언어 지원](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [생성형 AI 감사 및 피드백 데이터](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) 및 [대규모 언어 모델 데이터 마스킹](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5)을 참조하십시오.

#### Tableau Server(버전 2025.3 이상)

Tableau Server에 연결된 경우 Tableau의 AI 기능은 Einstein 트러스트 레이어를 거치지 않습니다.대신 요청이 직접 또는 사용자 지정 게이트웨이를 통해 사용자의 자체 LLM 공급자로 전송됩니다.여기에는 다양한 언어에 대한 PII 마스킹이 포함됩니다.Tableau Agent가 지원하는 언어 전반에서 PII를 효과적으로 감지하고 보호할 수 있도록 서비스를 제공하고 계약을 체결하는 것은 사용자의 책임입니다.

데이터 원본 필터를 사용한 행 수준 보안이 적용됩니다.

자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

### 기능 영역별 언어 및 로캘

Tableau Cloud 또는 Tableau Server(버전 2025.3 이상)에서 Tableau Agent를 사용하는 경우 생성형 AI 응답에 사용되는 언어는 내 계정 설정에 설정된 언어를 기반으로 합니다.내 계정 설정의 설정이 지정되지 않음으로 설정되어 있으면 브라우저 언어 설정이 대신 사용됩니다.

Tableau Desktop 및 Tableau Prep Builder에서 Tableau Agent를 사용하는 경우 생성형 AI 응답에 사용되는 언어는 도움말 > 언어 선택 메뉴에서 선택한 언어를 기반으로 합니다.

다음 언어가 현재 지원됩니다.

#### Tableau Pulse 인사이트 요약 및 Pulse의 Tableau Agent

**참고**: Einstein 트러스트 레이어 마스킹은 6개의 핵심 언어를 지원하며, 다른 언어는 응답 품질을 저하시킬 수 있습니다.메트릭 이름은 원래 언어로 유지됩니다.지원되지 않는 로캘에서는 입력 언어가 다르게 감지될 수 있습니다.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>언어</b></td><td><b>코드</b></td></tr><tr><td>중국어(간체)</td><td>zh_CN</td></tr><tr><td>중국어(번체)</td><td>zh_TW</td></tr><tr><td>네덜란드어</td><td>nl_NL</td></tr><tr><td>영어(영국)</td><td>en_GB</td></tr><tr><td>영어(미국)</td><td>en_US</td></tr><tr><td>프랑스어(캐나다)</td><td>fr_CA</td></tr><tr><td>프랑스어(프랑스)</td><td>fr_FR</td></tr><tr><td>독일어</td><td>de_DE</td></tr><tr><td>이탈리아어</td><td>it_IT</td></tr><tr><td>일본어</td><td>ja_JP</td></tr><tr><td>한국어</td><td>ko_KR</td></tr><tr><td>포르투갈어(브라질)</td><td>pt_BR</td></tr><tr><td>스페인어</td><td>es_ES</td></tr><tr><td>스웨덴어</td><td>sv_SE</td></tr><tr><td>태국어</td><td>th_TH</td></tr></tbody></table>

#### Tableau Prep 웹 작성의 Tableau Agent

**참고**: 패턴 기반 데이터 마스킹 및 유해성 감지는 현재 프랑스어(캐나다), 한국어 및 포르투갈어에서 지원되지 않습니다.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>언어</b></td><td><b>코드</b></td></tr><tr><td>중국어 간체(2025.3부터 사용 가능)</td><td>zh_CN</td></tr><tr><td>중국어 번체(2025.3부터 사용 가능)</td><td>zh_TW</td></tr><tr><td>네덜란드어(2025.3부터 사용 가능)</td><td>nl_NL</td></tr><tr><td>영어(영국)</td><td>en_GB</td></tr><tr><td>영어(미국)</td><td>en_US</td></tr><tr><td>2025.2부터 프랑스어(캐나다) 사용 가능</td><td>fr_CA</td></tr><tr><td>프랑스어(프랑스)</td><td>fr_FR</td></tr><tr><td>독일어</td><td>de_DE</td></tr><tr><td>이탈리아어</td><td>it_IT</td></tr><tr><td>일본어</td><td>ja_JP</td></tr><tr><td>한국어(2025.2부터 사용 가능)</td><td>ko_KR</td></tr><tr><td>포르투갈어(브라질)</td><td>pt_BR</td></tr><tr><td>스페인어</td><td>es_ES</td></tr><tr><td>스웨덴어(2025.3부터 사용 가능)</td><td>sv_SE</td></tr><tr><td>태국어(2025.3부터 사용 가능)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Prep Builder의 Tableau Agent

Tableau Prep Builder의 Tableau Agent는 버전 2025.2부터 사용할 수 있습니다.

**참고**: 패턴 기반 데이터 마스킹 및 유해성 감지는 현재 프랑스어(캐나다), 한국어 및 포르투갈어에서 지원되지 않습니다.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>언어</b></td><td><b>코드</b></td></tr><tr><td>중국어 간체(2025.3부터 사용 가능)</td><td>zh_CN</td></tr><tr><td>중국어 번체(2025.3부터 사용 가능)</td><td>zh_TW</td></tr><tr><td>네덜란드어(2025.3부터 사용 가능)</td><td>nl_NL</td></tr><tr><td>영어(영국)</td><td>en_GB</td></tr><tr><td>영어(미국)</td><td>en_US</td></tr><tr><td>2025.2부터 프랑스어(캐나다) 사용 가능</td><td>fr_CA</td></tr><tr><td>프랑스어(프랑스)</td><td>fr_FR</td></tr><tr><td>독일어</td><td>de_DE</td></tr><tr><td>이탈리아어</td><td>it_IT</td></tr><tr><td>일본어</td><td>ja_JP</td></tr><tr><td>한국어(2025.2부터 사용 가능)</td><td>ko_KR</td></tr><tr><td>포르투갈어(브라질)</td><td>pt_BR</td></tr><tr><td>스페인어</td><td>es_ES</td></tr><tr><td>스웨덴어(2025.3부터 사용 가능)</td><td>sv_SE</td></tr><tr><td>태국어(2025.3부터 사용 가능)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - 웹 작성 및 대시보드 개요와 인사이트

**참고**: 패턴 기반 데이터 마스킹 및 유해성 감지는 현재 프랑스어(캐나다), 한국어 및 포르투갈어에서 지원되지 않습니다.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>언어</b></td><td><b>코드</b></td></tr><tr><td>중국어 간체(2025.3부터 사용 가능)</td><td>zh_CN</td></tr><tr><td>중국어 번체(2025.3부터 사용 가능)</td><td>zh_TW</td></tr><tr><td>네덜란드어(2025.3부터 사용 가능)</td><td>nl_NL</td></tr><tr><td>영어(영국)</td><td>en_GB</td></tr><tr><td>영어(미국)</td><td>en_US</td></tr><tr><td>2025.2부터 프랑스어(캐나다) 사용 가능</td><td>fr_CA</td></tr><tr><td>프랑스어(프랑스)</td><td>fr_FR</td></tr><tr><td>독일어</td><td>de_DE</td></tr><tr><td>이탈리아어</td><td>it_IT</td></tr><tr><td>일본어</td><td>ja_JP</td></tr><tr><td>한국어(2025.2부터 사용 가능)</td><td>ko_KR</td></tr><tr><td>포르투갈어(브라질)</td><td>pt_BR</td></tr><tr><td>스페인어</td><td>es_ES</td></tr><tr><td>스웨덴어(2025.3부터 사용 가능)</td><td>sv_SE</td></tr><tr><td>태국어(2025.3부터 사용 가능)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Desktop의 Tableau Agent

**참고**: 패턴 기반 데이터 마스킹 및 유해성 감지는 현재 프랑스어(캐나다), 한국어 및 포르투갈어에서 지원되지 않습니다.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>언어</b></td><td><b>코드</b></td></tr><tr><td>중국어 간체(2025.3부터 사용 가능)</td><td>zh_CN</td></tr><tr><td>중국어 번체(2025.3부터 사용 가능)</td><td>zh_TW</td></tr><tr><td>네덜란드어(2025.3부터 사용 가능)</td><td>nl_NL</td></tr><tr><td>영어(영국)</td><td>en_GB</td></tr><tr><td>영어(미국)</td><td>en_US</td></tr><tr><td>2025.2부터 프랑스어(캐나다) 사용 가능</td><td>fr_CA</td></tr><tr><td>프랑스어(프랑스)</td><td>fr_FR</td></tr><tr><td>독일어</td><td>de_DE</td></tr><tr><td>이탈리아어</td><td>it_IT</td></tr><tr><td>일본어</td><td>ja_JP</td></tr><tr><td>한국어(2025.2부터 사용 가능)</td><td>ko_KR</td></tr><tr><td>포르투갈어(브라질)</td><td>pt_BR</td></tr><tr><td>스페인어</td><td>es_ES</td></tr><tr><td>스웨덴어(2025.3부터 사용 가능)</td><td>sv_SE</td></tr><tr><td>태국어(2025.3부터 사용 가능)</td><td>th_TH</td></tr></tbody></table>

## LLM 선택 및 위치 기반 LLM 요청 라우팅

_Tableau Cloud에만 적용됨_

Tableau Agent는 Salesforce에서 관리하는 LLM(대규모 언어 모델) 선택을 지원하지 않습니다.그 대신, Tableau가 성능, 정확도, 비용을 기준으로 가장 사용하기 적합한 모델을 테스트하고 선택합니다.

Tableau Agent에서 사용하는 모델은 Einstein 생성형 AI 플랫폼을 통한 위치 기반 라우팅을 지원합니다.가장 가까운 Azure OpenAI 인스턴스와의 근접성은 연결된 Salesforce 조직의 Data Cloud 지역에 따라 결정됩니다.Data Cloud 지역에서 모델을 사용할 수 없거나 사용 가능한 용량이 충분하지 않은 경우 요청이 미국 지역으로 라우팅됩니다.

현재 Tableau Agent 버전에서 사용 중인 특정 LLM 모델에 대한 자세한 내용은 [Tableau의 AI 및 데이터 사용](https://help.tableau.com/current/tableau/ko-kr/tableau_gai_data.htm)을 참조하십시오.위치 기반 LLM 요청 라우팅에 대한 자세한 내용은 Salesforce 도움말에서 [Einstein 생성형 AI 플랫폼에서의 위치 기반 LLM 요청 라우팅(영문)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) 및 [위치 기반 모델 라우팅(영문)](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models)을 참조하십시오.

## Einstein 트러스트 레이어의 실제 작동 방식

_Tableau Cloud에만 적용됨_

Tableau Cloud에서 Tableau의 AI는 Einstein AI를 기반으로 하며 Einstein 트러스트 레이어 및 보안 제어 기능을 상속합니다.

### Tableau Pulse

인사이트 요약은 템플릿 기반 인사이트와 결정적 통계 모델을 사용하여 계산된 값을 기반으로 합니다.Tableau Pulse는 또한 인사이트를 감지할 수 있는 제한적이고 안전한 공간을 제공하는 메트릭 계층을 기반으로 합니다.Tableau Pulse는 생성형 AI를 사용하여 Tableau에서 생성된 인사이트의 언어를 개선하고 합성합니다.그 결과, 사용자가 빠르게 참여할 수 있으며 이해하기 쉬운 언어로 인사이트가 요약됩니다.

Ask Q&A의 더 나은 의미적 일치를 통해 모든 언어에 대한 의미적 일치가 개선됩니다.질문과 인사이트 텍스트는 의미적 일치를 계산하는 프로세스 도중 OpenAI로 전송됩니다.OpenAI에 대한 모든 호출은 Einstein 트러스트 레이어를 거칩니다.

Pulse의 Tableau Agent는 통계 알고리즘을 사용하여 그룹화된 메트릭을 조사하고, 관련성 있고 흥미로우며 조사할 가치가 있는 인사이트를 표시합니다.Pulse의 Tableau Agent는 생성형 AI를 사용하여 직관적인 핵심 인사이트, 관련 비주얼리제이션, 원본 참조 및 제안된 후속 질문을 생성합니다.Tableau의 AI를 기반으로 하기 때문에 사용자가 자신의 말로 질문하면 데이터에 대한 답변을 자연어로 얻을 수 있습니다.

Pulse의 Tableau Agent는 이제 Tableau Cloud 지원 언어에 맞춰 다국어 질문 및 응답을 지원합니다.제안된 질문, 후속 질문 및 인사이트 요약은 사이트의 언어 설정에 맞게 조정됩니다.Pulse의 Tableau Agent는 사용자가 질문을 할 때 입력 언어를 감지하여 사이트나 데이터 언어와 다른 경우에도 해당 언어로 LLM 응답을 원활하게 반환합니다.메트릭 이름과 필터는 명확성과 일관성을 위해 항상 원래 작성된 언어로 유지됩니다.

**참고**: Einstein 트러스트 레이어 마스킹은 6개의 핵심 언어를 지원하며, 다른 언어는 응답 품질을 저하시킬 수 있습니다.메트릭 이름은 원래 언어로 유지됩니다.지원되지 않는 로캘에서는 입력 언어가 다르게 감지될 수 있습니다.

Einstein 트러스트 레이어를 통한 Pulse의 Tableau Agent는 고급 패턴 매칭 및 기계 학습 기술을 사용하여 프롬프트에서 민감한 데이터를 감지합니다.이름 및 이메일 주소와 같은 PII(개인 식별 정보)는 기계 학습을 사용하여 자동으로 마스킹됩니다.최상의 결과를 얻으려면 명확한 엔터티 식별자와 일관된 필드 레이블로 데이터를 구조화하여 마스킹을 적용할 때 모호성을 최소화하고 정확한 결과를 보장하는 것이 좋습니다.

### Tableau Agent

**참고**: 데이터 처리와 관련하여 Tableau Agent를 Tableau Cloud와 함께 사용하는지, 아니면 Tableau Server와 함께 사용하는지에 따라 몇 가지 차이점이 있습니다.자세한 내용은 [Tableau Server(버전 2025.3 이상)에서 작동하는 Tableau Agent](#Tableau)를 참조하십시오.어떤 연결을 사용하든 관계없이, LLM의 결과는 비주얼리제이션, 계산, Prep 흐름 계획 또는 자산 설명으로 제공되어 검토할 수 있습니다.

Tableau Agent가 비주얼리제이션을 반환하고, 대시보드를 분석하고, 계산을 만들거나 설명하고, 흐름을 정리 및 변환하거나 흐름에 대한 정리 제안을 제공하고, 자산 설명을 제안하도록 하려면 먼저 데이터에 Tableau Agent의 근거를 마련해야 합니다.

Tableau Agent를 실행하면 연결된 데이터 원본을 쿼리하고, 필드 캡션, Tableau Desktop 또는 Tableau Catalog의 댓글(첫 150자)에서 추출한 필드 설명, 데이터 역할 및 데이터 유형과 같은 필드 메타데이터를 포함하는 요약 정보를 생성합니다.또한 데이터 유형이 문자열(텍스트)인 경우 최대 1,000개의 고유 필드 값을 샘플링합니다.이 요약은 Tableau Agent가 데이터의 컨텍스트를 이해할 수 있도록 벡터 임베딩을 만들기 위해 LLM(대규모 언어 모델)으로 전송됩니다.요약 생성은 Tableau 내에서 이루어지며, 요약 컨텍스트 데이터는 벡터 임베딩이 생성되는 즉시 LLM에서 잊혀집니다.

버전 2026.3.1부터 대시보드 Q&A의 응답을 개선하기 위해 Tableau Agent를 실행하면 데이터가 자동으로 샘플링됩니다.자세한 내용은 [대시보드 Q&A](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard-narratives.htm#dashboard-qa)를 참조하십시오.

대화 패널에 질문이나 요청을 입력하면 사용자 입력, 비주얼리제이션(웹 작성) 또는 Tableau Prep 흐름의 현재 상태를 설명하는 메타데이터 및 대화 패널 흐름의 기록 컨텍스트로 구성된 통합 프롬프트가 Einstein 트러스트 레이어를 통해 LLM으로 전달됩니다.

Tableau Cloud에서 Tableau Agent를 사용하는 경우 프롬프트는 Einstein 트러스트 레이어를 통해 LLM으로 전달됩니다.

Einstein 트러스트 레이어는 패턴 기반 데이터 마스킹을 사용하는 PII(개인 식별 정보)를 LLM에 전송하기 전에 마스킹하는 데 사용할 수 있습니다.기계 학습과 패턴 매칭 기술을 사용하여 프롬프트에 있는 PII를 일반 토큰으로 바꾸고 응답에서 원래 값으로 마스킹을 해제합니다.PII 마스킹에 대한 자세한 내용은 Salesforce 도움말에서 [Einstein 트러스트 레이어 지역별 언어 지원(영문)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5)을 참조하십시오.

응답은 Einstein 트러스트 레이어를 통해 유해성을 확인하고 마스킹된 데이터의 마스크를 해제합니다.타사 LLM 공급자와 데이터 무보존 정책을 시행하고 있기 때문에 LLM으로 전송된 모든 데이터는 보관되지 않으며 응답이 다시 전송된 후 삭제됩니다.

이와 같은 기술을 통해 당사 제품에는 신뢰할 수 있는 방식으로 생성형 AI가 채택됩니다.게다가 고객 데이터는 글로벌 모델을 교육하는 데 사용되지 않습니다.

Einstein 트러스트 레이어에 대해 더 자세히 알고 싶으면Salesforce 도움말에서 [Einstein 트러스트 레이어: 신뢰를 위한 설계(영문)](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) 또는 Salesforce Trailhead의 [Einstein 트러스트 레이어(영문)](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer) 모듈을 참조하십시오.

## Tableau Server(버전 2025.3 이상)에서 작동하는 Tableau Agent

**참고**: Tableau Server에서 Tableau Agent는 비주얼리제이션 작성 및 Tableau Prep 데이터 준비 기능에 사용할 수 있습니다.버전 2026.3부터 대시보드의 Tableau Agent는 Tableau Server+ 환경에서 베타 버전으로 사용할 수 있습니다.

Tableau Server에서 Tableau Agent를 사용하는 경우 OpenAI 또는 Azure OpenAI와 같은 사용자 조직의 LLM 공급자를 사용하게 됩니다(Tableau Server 버전 2026.2부터 사용 가능).버전 2026.3부터 사용자 지정 게이트웨이에 연결하여 원하는 모델을 사용할 수도 있습니다.

대화 패널에서 질문을 입력하거나 무언가를 요청할 때 프롬프트는 Einstein 트러스트 레이어를 사용하지 않습니다.즉, 개인 정보를 숨기고 데이터를 관리하는 Tableau의 기본 제공 기능이 작동하지 않습니다.대신, Tableau가 사용자 질문과 함께 필드별 값의 몇 가지 무작위 샘플을 LLM 계정으로 보냅니다.

공급자 측에서 발생하는 모든 데이터 보호 또는 PII 마스킹에 대한 책임은 사용자에게 있습니다.자체 LLM 공급자 계약 및 관련 설정이 조직의 데이터 보안 정책을 준수하는지 확인해야 합니다.

자세한 내용은 [Tableau Server 사이트에 AI 설정](https://help.tableau.com/current/server/ko-kr/sites_gai_server.htm)을 참조하십시오.

## Tableau Studio에서 Tableau Agent 작동 방식

**참고**: Tableau Studio에서 Tableau Agent를 사용하려면 Tableau Desktop 버전 2026.3.1 이상, Creator 이상의 사이트 사용 권한이 필요하며 적격 라이선스가 적용된 Tableau 사이트에 로그인해야 합니다.자세한 내용은 [Tableau Studio용 Tableau Agent 사용](https://help.tableau.com/current/pro/desktop/ko-kr/tableau-studio-agent.htm)을 참조하십시오.  
데이터 처리 방식은 Tableau Cloud 사이트에 로그인하는지 Tableau Server 사이트에 로그인하는지에 따라 달라집니다.어느 쪽을 사용하든 LLM의 결과는 비주얼리제이션, 계산 또는 확장 프로그램처럼 사용자가 검토해야 하는 항목입니다.

### Tableau Agent를 데이터에 기반하도록 설정

데이터 원본에 연결하고 Tableau Agent를 열면 Tableau Studio가 데이터 원본을 쿼리하고 요약을 만듭니다.이 요약은 벡터 임베딩을 만들기 위해 LLM에 전송되며 이를 통해 Tableau Agent가 데이터의 컨텍스트를 이해합니다.임베딩이 생성되면 LLM은 요약을 즉시 삭제합니다.

### 요청 보내기

Tableau Agent 창에 요청을 입력하면 Tableau Studio는 사용자 입력, 통합 문서의 현재 상태에 대한 메타데이터 및 대화의 이전 메시지를 하나의 프롬프트로 결합합니다.

- **Tableau Cloud:** 프롬프트는 Einstein 트러스트 레이어를 통해 LLM으로 전달됩니다.구성된 Salesforce 조직에 연결된 경우 Einstein 트러스트 레이어는 프롬프트가 전송되기 전에 패턴 기반 데이터 마스킹을 사용하여 PII를 마스킹하고 응답에서 마스킹을 해제합니다.LLM은 데이터를 보존하지 않으며, 데이터는 전역 모델 학습에 사용되지 않습니다.
- Tableau Server: 프롬프트가 Einstein 트러스트 레이어를 사용하지 않습니다.Tableau Studio가 요청과 함께 필드별 값의 몇 가지 무작위 샘플을 조직의 LLM 공급자에게 직접 보냅니다.PII 보호, 데이터 보존 및 보안은 해당 공급자와의 계약에 따라 관리됩니다.

사용자 지정 Salesforce 조직을 연결하지 않고 기본 Tableau Agent 설정을 사용하는 경우, Einstein 트러스트 레이어가 미리 사용 설정된 공유 Salesforce 조직에 연결됩니다.

### 컴퓨터에 저장되는 정보

Tableau Agent는 채팅 기록을 저장하고 기본 설정과 같은 세부 정보를 기억합니다.이러한 세부 정보는 내 Tableau 리포지토리/Tableau Agent/.memories에 저장됩니다.

### 결과 검토

Tableau Agent가 생성하는 모든 항목은 사용하거나 공유하기 전에 검토해야 합니다.채팅에서 메시지를 편집해도 통합 문서의 변경 내용은 실행 취소되지 않습니다.이를 되돌리려면 실행 취소를 사용하십시오.

## 생성형 AI 출력 검토

Tableau의 AI는 신속하게 인사이트를 발견하고, 보다 스마트한 비즈니스 결정을 내리고, 생산성을 높이는 데 도움이 되는 도구입니다.이 기술은 인간의 판단을 대체할 수 없습니다.데이터 분석에 통합하고 사용자와 공유하는 모든 LLM 생성 결과에 대한 궁극적인 책임은 귀하에게 있습니다.

단계를 제안하든, Tableau Prep 흐름에 사용할 계산을 생성하든, 팔로우하는 메트릭에 대한 인사이트를 요약하든, 데이터에서 비주얼리제이션을 만들든 또는 데이터 자산에 대한 설명 초안을 작성하든 항상 LLM 출력이 정확하고 적절한지 확인하는 것이 중요합니다.

콘텐츠를 흐름, 비주얼리제이션 및 분석에 통합하기 전에 콘텐츠의 정확도와 안전에 집중하십시오.

- **정확도**: 생성형 AI는 때때로 "허위" 정보를 생성할 수 있습니다. 즉, 사실이나 기존 출처에 근거하지 않은 출력을 제작할 수 있습니다.제안을 통합하기 전에 주요 세부 정보가 올바른지 확인하십시오.예를 들어, 제안된 계산 구문이 Tableau에서 지원되는지 확인해야 합니다.
- **편견과 유독성**: AI는 인간이 만들고 인간이 만든 데이터를 학습하기 때문에 역사적으로 소외된 집단에 대한 편견도 포함될 수 있습니다.드물지만 일부 출력에는 유해한 언어가 포함될 수 있습니다.출력을 검사하여 사용자에게 적합한지 확인해야 합니다.
- **데이터 준비**: Tableau Agent를 최대한 활용할 수 있도록 AI에 맞게 데이터를 최적화합니다.이러한 [모범 사례](https://help.tableau.com/current/online/ko-kr/web_author_einstein_best_practice.htm)를 적용하거나, 대시보드의 Tableau Agent가 비즈니스를 이해할 수 있도록 통합 문서에 비즈니스 기본 설정을 업로드할 수 있습니다.Tableau Knowledge를 사용하는 경우 대시보드의 Tableau Agent는 사용자 요청을 처리하고 답변할 때 전역 비즈니스 기본 설정을 사용할 수도 있습니다.자세한 내용은 [대시보드 Q&A의 응답 품질 개선](https://help.tableau.com/current/pro/desktop/ko-kr/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) 및 [Tableau Knowledge 정보](https://help.tableau.com/current/online/ko-kr/tableau_knowledge_about.htm)를 참조하십시오.

출력이 표준이나 비즈니스 요구 사항을 충족하지 않으면 사용해서는 안 됩니다.일부 기능을 통해 답변을 데이터에 적용하기 전에 직접 편집할 수 있으며, 다시 시작하여 다른 출력을 생성할 수도 있습니다.출력을 개선하는 데 도움이 되도록 가능한 경우 좋아요 및 싫어요 단추를 사용하여 무엇이 잘못되었는지 알려주고 피드백을 제공해 주십시오.
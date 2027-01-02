---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d12afcc087ee04c3d44b7cb3a9c25ab93fa5d2d1a79d3b2aadff001e2a67b696
title: Tableau Next 개요
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a427db948e4e1d2f0a8c03f7264d02976bd84f4b5fa9302e10b1db4aa7b149fa
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Next 개요

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

Tableau Next는 통합 데이터 계층과 신뢰할 수 있는 시맨틱을 기반으로 구축된 유연한 API 우선 분석 플랫폼이며, Salesforce를 Agentforce에 통합합니다. Tableau Next가 Tableau에 어떻게 적용되는지 궁금하십니까? [Tableau 제품 및 기능](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_tableau_product_overview.htm)을 참조하십시오.

**팁:** Tableau Next에 대한 자세한 내용은 Salesforce 도움말 센터에서 [Tableau Next 설명서](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5)를 참조하십시오.

Tableau Next는 [자산](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5)의 조직 구성 단위인 [작업 영역](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5)이라는 개념을 중심으로 구성되어 있습니다. 자산은 분석에 사용되는 '조각'으로, 데이터에서 시작하여 시맨틱으로 보강된 다음 비주얼리제이션과 메트릭으로 분석되고 최종적으로 대시보드에 표시됩니다.

자산의 유형과 자산 생성 위치 및 저장 위치:

- **[데이터](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)**는 항상 Data 360 개체를 뜻하며 DMO, DLO, CIO 또는 DLO로 저장된 CSV입니다. 자세한 내용은 [필수 데이터 용어 및 개념](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)을 참조하십시오.
- **[시맨틱 모델](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)**은 Data 360 또는 Tableau Next에서 만들 수 있습니다. 시맨틱 모델 작성기를 사용하여 만들어집니다.
- **[메트릭](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)**은 Data 360 또는 Tableau Next의 시맨틱 모델에서 만들어집니다.
- **[비주얼리제이션](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)**은 Tableau Next에서 만들어집니다. 비주얼리제이션은 비주얼리제이션 작성기를 사용하여 만들어집니다.
- **[대시보드](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)**는 Tableau Next에서 만들어집니다. 대시보드는 대시보드 작성기를 사용하여 만들어집니다.

![](/tableau/current/ko-kr/tableau-next/ko-kr/Img/tab_next_data.png)

분석은 직접 보고 조치를 취하기 전까지는 유용하지 않습니다. Tableau Next 자산의 [공유 및 내장](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5)은 [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm)을 비롯한 작업 흐름에서 발생합니다. 또한 [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) 기능이 내장되어 있으므로 에이전트의 도움을 받아 손쉽게 분석을 생성하거나 사용할 수 있습니다.

## 분석 자산을 구성, 구축 및 공유할 수 있는 작업 영역

작업 영역에는 자산이 직접 포함되거나 자산에 대한 참조가 포함될 수 있습니다. 자산은 작업 영역 자체, 다른 작업 영역 또는 Data 360에 위치할 수 있습니다. 자산에 대한 참조는 작업 영역 외부에 위치한 자산을 연결하는 링크입니다. 작업 영역의 자산 목록은 분석을 위해 함께 사용할 수 있는 가능한 조각의 목록입니다.

![다양한 자산 유형을 보여주는 작업 영역](/tableau/current/ko-kr/tableau-next/ko-kr/Img/tableau_next_workspace.png)

일반적인 원칙으로, 자체 자산 모음이 필요한 개별 프로젝트에서 작업할 때마다 새 작업 영역을 만듭니다. 관련 분석에 동일한 자산이 필요한 경우 동일한 작업 영역을 사용할 수 있습니다. 동일한 자산 중 일부가 관련이 있더라도 분석 질문이 서로 다른 경우 다른 작업 영역을 만드는 것이 유용할 수 있습니다.

자산은 단일 작업 영역에 위치해야 합니다. 기존 자산에 참조를 추가하면 여러 작업 영역의 자산을 사용할 수 있습니다. 참조로 추가된 자산은 다른 작업 영역에 복사되지 않으며, 쉽게 액세스할 수 있도록 단순히 책갈피가 지정됩니다.

## 작업 영역의 자산 유형

**데이터**는 Data 360에 있을 수도 있고, 외부에 있을 수도 있고 Data 360 개체에서 참조될 수도 있습니다. Tableau Next 작업 영역에는 단순히 데이터에 대한 연결 정보가 유지됩니다.

- Tableau Next는 Data 360에서 DMO(데이터 모델 개체), DLO(데이터 레이크 개체) 및 CIO(계산된 인사이트 개체)에 연결할 수 있습니다.
- CSV 파일을 Tableau Next 작업 영역에 연결하고 데이터를 업로드하여 Data 360에 DLO로 저장할 수 있습니다.

Tableau 및 Tableau Next의 컨텍스트에서 데이터에 대해 더 자세히 알아보려면 [필수 데이터 용어 및 개념](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)을 참조하십시오.

**시맨틱 모델**은 시맨틱 계층을 형성하며 데이터 모델(사용할 DMO 및 DMO가 서로 관련되는 방식)과 데이터에 대한 비즈니스 정의(필드명, 집계, 계산 등)로 구성됩니다. 기본적으로 시맨틱은 원시 데이터에 컨텍스트를 제공하여 의미를 더합니다. 시맨틱 모델은 Tableau Next 및 Data 360에 있는 시맨틱 모델 작성기를 사용하여 작성됩니다. 시맨틱 모델을 구동하는 기술은 Tableau Semantics이며, 이는 분석에 필요한 쿼리도 제어합니다.

Tableau 및 Tableau Next의 컨텍스트에서 시맨틱 모델에 대해 자세히 살펴보려면 [데이터 시맨틱의 필수 요소](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_sf_datacloud_terms.htm#semantics-essentials)를 참조하십시오.

**메트릭**은 Tableau Next 또는 [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5)의 시맨틱 모델을 기반으로 작성되며 시간 경과에 따른 측정값 변경을 추적하는 간소화된 방법입니다. 메트릭을 다양한 차원으로 그룹화하고 필터링할 수 있습니다. 비주얼리제이션과 달리 메트릭은 일관된 형식을 갖추고 있어 주요 데이터 추세를 한 눈에 파악할 수 있는 인사이트를 제공합니다.

**비주얼리제이션**은 분석의 단위입니다. 비주얼리제이션은 끌어 놓는 방식의 비주얼리제이션 작성기로 작성된 단일 차트 또는 그래프입니다. 예를 들어 막대 차트, 라인 그래프 또는 분산형 차트일 수 있습니다.

**대시보드**는 Tableau Next 또는 Data 360의 메트릭, Tableau Next의 비주얼리제이션 및 대시보드 관련 위젯(예: 텍스트, 필터 및 단추)을 포함할 수 있습니다. 대시보드는 Salesforce 플로에 의해 구동되는 동작을 가져올 수도 있습니다. 대시보드에 서식을 지정하고 비주얼리제이션보다 더 많은 컨텍스트를 추가할 수 있으므로 비즈니스 사용자가 사용하는 대부분의 분석은 비주얼리제이션이 아닌 대시보드여야 합니다.

## Tableau Next를 사용한 작업

### 환경의 제한을 받지 않는 데이터 및 시맨틱

[Tableau Next와 Tableau](https://help.tableau.com/current/online/ko-kr/tableau_next_tableau_product_overview.htm)는 더욱 강력한 통합을 구축하기 위해 지속적으로 노력하고 있으며, 데이터 위치에 관계없이 원하는 곳에서 분석을 수행할 수 있는 기능이 계속 추가되고 있습니다.

왜 데이터가 위치한 곳과 다른 곳에서 분석을 수행해야 할까요? 다음과 같은 여러 이유로 데이터가 있는 환경과는 다른 환경에서 분석을 수행할 수 있습니다.

- 보다 친숙한 환경에서 작업하려는 경우
- 특정 플랫폼에서만 사용할 수 있는 기능을 사용해야 하는 경우
- 소비자가 있는 위치에서 분석을 수행하려는 경우

### 상호 운용성

Tableau Cloud, Tableau Server 및 Tableau Desktop에는 Tableau 시맨틱의 시맨틱 모델에 액세스하고 이를 사용하기 위한 [Tableau 시맨틱 커넥터](https://help.tableau.com/current/pro/desktop/ko-kr/examples_tableau_semantics.htm)가 있습니다.

Tableau Next는 Tableau Cloud 사이트에 있는 [PDS(게시된 데이터 원본)을기반으로 시맨틱 모델](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5)을 만들 수 있습니다.

- **참고**: 게시된 데이터 원본으로부터 시맨틱 모델을 만들려면 Salesforce 사용자와 Tableau Cloud 사용자 간에 연결되어 있어야 합니다. 자세한 내용은 Salesforce 도움말 [Salesforce와 Tableau 간의 신뢰 설정](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5)을 참조하십시오.

### Agentforce for Analytics

Agentforce는 Tableau Next의 핵심 요소입니다. [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5)를 사용하면 Data Pro, Concierge 및 Injector를 통해 데이터를 인사이트로 더 빠르게 전환할 수 있습니다.

### 사이트 관리자를 위한 Tableau Next 설정

Tableau Next는 Data 360과 긴밀히 통합됩니다. 분석가와 분석 소비자를 Tableau Next로 연결하려면 다음과 같은 여러 단계를 수행해야 합니다.

1. Tableau Next의 Data 360 설정
2. Tableau Semantics 설정
3. Tableau Next 관리자 만들기
4. Tableau Next 사용
5. 사용자에게 Tableau Next 사용 권한 집합 할당

자세한 내용은 Tableau Next 도움말에서 [관리자: Tableau Next 설정](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) 또는 Tableau 도움말에서 [Tableau Next 설정 가이드](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide.htm)를 참조하십시오.
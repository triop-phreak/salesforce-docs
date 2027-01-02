---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe2532427bac8e1f97e8d0851498e2bdee91ccd652828f473596fda87f17dd99
title: "7단계: Tableau Next 구축"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 015a8307eab3152e1108a0bb50a721ff6b3f795f335bb4ce6d2e9e6210ecfd3f
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 7단계: Tableau Next 구축

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

**이 단계는 누가 수행합니까?** Tableau Next 관리자, Tableau Next 플랫폼 분석가 또는 Tableau Next 셀프 서비스 분석가 사용 권한 집합이 있는 모든 사용자.

**이 단계 정보:** 설정이 완료되고 기능을 사용하도록 설정하면 팀과 함께 Tableau Next에서 데이터를 분석하고 조치를 취할 준비가 된 것입니다.

## 작업 영역 만들기

**이유:** Tableau Next의 모든 항목은 작업 영역 내부에서 만듭니다. 작업 영역은 분석가가 데이터에 대한 질문에 답하기 위해 분석 자산을 만들고 재사용할 수 있는 유연한 공간입니다.

수행하는 방법

1. Tableau Next 홈 페이지에서 새 작업 영역을 클릭합니다.
2. 작업 영역의 이름을 지정합니다.
3. 작업 영역의 설명을 추가합니다.

자세히 알아보기: [Tableau Next 작업 영역에서 데이터 분석](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## 작업 영역에 데이터 연결

**이유:** Tableau Next는 Data Cloud의 데이터를 사용합니다. 여기에는 Data Cloud의 기존 자산에 액세스하거나 Tableau Next에서 Data Cloud로 데이터(예: CSV 또는 Excel 파일)를 업로드하는 작업이 포함됩니다.

수행하는 방법

1. 기존 데이터 자산을 추가합니다.
    
    1. 작업 영역 탭에서 추가를 클릭하고 기존 자산을 선택합니다.
    2. Select an Object to Add(추가할 개체 선택) 창에서 업로드할 자산을 선택합니다.
    3. 검색 범위를 좁히려면 유형별로 자산을 필터링하거나 Search(검색) 상자에 이름을 입력합니다.
    4. 선택를 클릭합니다.
2. 파일을 업로드합니다.
    
    1. 새 작업 영역에서: 새 데이터에 연결를 클릭한 다음 파일 업로드를 클릭합니다.
    2. 기존 작업 영역에서: 추가를 클릭하고 새로운 데이터를 선택한 다음 파일 업로드를 클릭합니다.

자세히 알아보기: [Tableau Next 작업 영역에 데이터 추가](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## 시맨틱 모델 만들기

**이유:** 시맨틱 모델을 사용하면 데이터가 Salesforce 전체에서 액세스할 수 있는 단일 정보 원본으로 통합됩니다. 시맨틱 모델은 데이터를 표준화된 비즈니스 용어 및 논리에 매핑하여 Salesforce 전체에서 데이터를 일관되게 해석할 수 있는 방법을 제공합니다.

수행하는 방법

1. 작업 영역에서 추가를 클릭하고 새 시맨틱 모델을 선택합니다.
2. 관계를 구축할 데이터 모델 개체를 선택하고 선택를 클릭합니다.
3. 다른 데이터 개체를 추가하려면 데이터 개체에서 더하기 아이콘을 클릭합니다.
4. 공통 필드를 기반으로 데이터 개체를 연결하려는 경우, 관계를 만들 수 있습니다. 이 작업은 사용자가 수동으로 수행하거나, Einstein이 [관계를 제안](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)하도록 할 수 있습니다.
5. 제안 표시를 클릭한 다음 제안을 검토하고 필요한 경우 적용합니다. Suggested Relationships(제안된 관계) 설정/해제를 사용하여 언제든지 제안을 설정하거나 해제할 수 있습니다.
6. 데이터 개체, 계산된 필드, 매개 변수 및 논리적 뷰를 추가하여 모델을 계속해서 작성합니다. 자세한 내용은 [시맨틱 모델 내 데이터 구조화](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)를 참조하십시오.

**참고:** Concierge를 사용하여 자연어로 메트릭 세부 정보 및 대시보드를 탐색하려면 메트릭 또는 대시보드가 구축된 시맨틱 모델에서 Analytics Agent Readiness를 사용하도록 설정해야 합니다.

자세히 알아보기: [시맨틱 모델 정보](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## 메트릭 정의 및 추가

**이유:** 메트릭은 시간 경과에 따라 추적하고 성과 또는 비즈니스 프로세스를 평가하는 데 사용할 수 있는 비즈니스 KPI입니다. 메트릭은 하나 이상의 측정값에서 파생됩니다. 메트릭, 집계(예: 합계, 비누적, 평균, 최소값, 최대값) 및 기타 비즈니스 컨텍스트에 감성(예: '좋아요'는 좋음인지, 아니면 나쁨인지)을 적용할 수 있습니다.

수행하는 방법

1. 작업 영역에서 메트릭을 정의하는 데 사용할 모델을 엽니다.
2. 새 메트릭을 만들려면 새로 만들기 드롭다운에서 메트릭을 선택합니다.
3. 메트릭을 정의합니다. 자세한 내용은 [Data 360에서 시맨틱 모델에 대한 메트릭 만들기](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)를 참조하십시오.

자세히 알아보기: [메트릭 정보](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## 비주얼리제이션 및 대시보드 작성

**이유:** Tableau Next는 시각적 분석을 위한 플랫폼입니다. 비주얼리제이션 및 대시보드는 Tableau Next에서 데이터를 분석하는 데 필수적입니다.

수행하는 방법

비주얼리제이션 및 대시보드 만들기는 너무 복잡하여 이 가이드의 단계별 섹션 하나로는 설명하기에 너무 어렵습니다. 이러한 도움말 문서를 읽고 Tableau Next에서 다양한 기능의 비주얼리제이션 및 대시보드를 작성하는 방법에 대해 알아보십시오.

- [Tableau Next에서 통찰력 있는 비주얼리제이션 작성](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    비주얼리제이션은 차트나 그래프로 데이터를 시각적으로 표현한 것입니다. 비주얼리제이션은 데이터를 탐색하고 분석하는 강력한 방법입니다. Tableau Next에서는 다양한 기능, 필터, 계산 및 동작을 사용하여 비주얼리제이션을 작성할 수 있습니다.

- [Tableau Next로 효과적인 대시보드 만들기](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    Tableau Einstein 대시보드는 필요한 모든 중요 정보를 명확하고 직관적으로 보여줌으로써 워크플로우를 간소화하도록 설계되었습니다. 성과 메트릭을 추적하든, 작업을 관리하든, 주요 데이터를 모니터링하든 대시보드는 모든 것을 한 곳에 모아줍니다.

## 자산 공유 및 내장

**이유:** 작업 영역 및 자산을 다른 사용자와 공유해야 합니다. Lightning 페이지에 Tableau Next 메트릭 및 대시보드를 내장합니다.

수행하는 방법

1. 사용자와 Tableau Next 자산 공유
    
    1. 작업 영역, 대시보드, 비주얼리제이션 또는 시맨틱 모델에서 공유를 클릭합니다.
    2. 액세스 관리 탭에서 공유하려는 사용자의 이름을 입력한 다음 사용자를 선택합니다.
    3. 작업 영역의 경우 사용자의 Viewer(뷰어) 또는 \>에디터 역할을 선택합니다. 다른 자산 유형에는 Viewer(뷰어) 역할만 사용할 수 있습니다.
    4. 추가를 클릭합니다.
    5. 완료을 클릭하여 공유 옵션을 닫습니다.
2. Lightning 페이지에 Tableau Next 대시보드 추가
    
    1. 대시보드를 내장하려는 Lightning 페이지에서 설정 아이콘을 클릭하고 페이지 편집을 선택합니다.
    2. Lightning 앱 빌더 구성 요소 팔레트에서 Tableau Next 대시보드를 선택하고 구성 요소를 페이지로 끌어옵니다.
    3. 구성 요소 속성 패널에서 대시보드 드롭다운 목록을 사용하여 나머지 속성을 내장하고 구성할 대시보드를 선택합니다.
    4. 구성 요소를 내장한 후 Lightning 페이지를 저장하고 활성화합니다.
3. Lightning 페이지에 Tableau Next 대시보드 추가
    
    1. 메트릭을 내장하려는 Lightning 페이지에서 설정 아이콘을 클릭하고 페이지 편집을 선택합니다.
    2. Lightning 앱 빌더 구성 요소 팔레트에서 Tableau Next 메트릭을 선택하고 구성 요소를 페이지로 끌어옵니다.
    3. 구성 요소 속성 패널에서 속성을 구성합니다.
    4. 구성 요소를 내장한 후 Lightning 페이지를 저장하고 활성화합니다.

자세히 알아보기: [공유 및 내장](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## 수고하셨습니다!

축하합니다! Tableau Next에서 분석 콘텐츠를 만들었습니다.

## 리소스

- [Tableau Next 작업 영역의 데이터 분석](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Tableau Next 작업 영역에 데이터 추가](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [제안된 관계를 사용하여 관계 만들기](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [Analytics Agent Readiness 사용](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [시맨틱 모델 내 데이터 구조화](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [시맨틱 모델 정보](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [Data 360에서 시맨틱 모델에 대한 메트릭 만들기](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [메트릭 정보](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Tableau Next에서 통찰력 있는 비주얼리제이션 작성](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Tableau Next로 효과적인 대시보드 만들기](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [공유 및 내장](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)
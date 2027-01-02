---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e16b2cb32217825d38a24edf3a81827adb276fd708dfeafc5d625edc45e7b4ca
title: "6단계: Data Cloud에서 데이터 연결, 변환 및 조화"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4744fdc74fa53ad47596a8f36f25e4dd3b9107b98e0e8c832bf4423590e363a8
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 6단계: Data Cloud에서 데이터 연결, 변환 및 조화

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

**이 단계는 누가 수행합니까?** Data Cloud 설계자 사용 권한 집합이 있는 모든 사용자.

**이 단계 정보:** Tableau Next는 Data Cloud의 데이터를 사용합니다. Tableau Next의 모든 기능을 사용하려면 작업하는 데 사용할 데이터가 필요합니다. 그러나 이러한 단계를 설정 과정의 일부로 수행할 필요는 없습니다.

**참고:** Data Cloud는 그 자체로 복합적인 강력한 제품입니다. Data Cloud 및 Tableau Next는 Data Cloud에서 데이터 없이는 작동할 수 없으므로, Data Cloud에 데이터를 추가하는 일반적인 단계는 다음과 같습니다. 이 페이지의 정보는 개략적인 수준에서 제공되며 구현하는 데는 충분하지는 않습니다. 자세한 내용 및 단계는 자세한 설명서를 참조하십시오.

### Data Cloud에 데이터 가져오기

**이유:** Data Cloud를 시작하려면 데이터 원본을 연결해야 합니다. 데이터 수집 시 데이터는 원래 형태로 Data Cloud에 가져와 DLO(데이터 레이크 개체)에 저장됩니다.

수행하는 방법

1. [Data Cloud 전략을 계획합니다](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm).
2. [데이터에 연결합니다](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm).

자세히 알아보기: [Salesforce 데이터 용어 이해](https://help.tableau.com/current/online/ko-kr/tableau_next_sf_datacloud_terms.htm)

### DMO(데이터 모델 개체) 설정

**이유:** DMO(데이터 모델 개체)를 만들고, 보고, 관리해야 합니다. DMO는 Data Cloud의 기반이 됩니다. DMO를 만들거나 작업하기 전에 DMO와 관련된 정의, 개념 및 리소스를 숙지해야 합니다.

수행하는 방법

1. [데이터를 준비하고 모델링합니다](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm).
2. [DMO를 만들고, 보고, 관리합니다](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm).

## 시맨틱 모델 만들기

**이유:** Tableau 시맨틱은 모든 비즈니스 메트릭을 정의, 관리 및 쿼리할 수 있는 새로운 Data Cloud 계층입니다. Tableau 시맨틱은 Data Cloud의 데이터 원본을 기반으로 작동하며, Data Cloud에서 데이터를 가져오는 모든 소비 환경을 지원합니다. 이는 Data Cloud에 연결하거나 수집하는 모든 데이터 원본에 적용되며, 모든 소비 계층에 대한 신뢰할 수 있는 단일 원본 역할을 합니다.

수행하는 방법

1. Data Cloud의 Semantic Layer(시맨틱 레이어) 탭에서 **New Model(새 모델)**을 클릭합니다.
2. **Start with a New Model(새 모델로 시작)**을 선택한 후 **Next(다음)**를 클릭합니다.
3. 시맨틱 모델에 대한 데이터 개체를 선택합니다.
4. 시맨틱 모델에 포함하지 않으려는 필드를 선택 취소합니다.
5. **Next(다음)**를 클릭한 후 모델 정보를 입력합니다.
6. 모델에 설명적인 이름과 API 이름을 지정하고, 선택적 설명을 입력합니다. 모델을 만든 후에는 API 이름을 변경할 수 없습니다.
7. **만들기**를 클릭합니다.
8. 모델을 만든 후 데이터 개체를 추가하고 정의를 변경할 수 있습니다.

자세히 알아보기: [Tableau Next에서 시맨틱 모델 만들기](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## Analytics Agent Readiness 사용

**이유:** 선택 사항이지만 Concierge의 경우 필수적입니다. 이 작업을 수행하면 모델의 준비 상태를 확인하고 Analytics Agent에서 사용할 준비가 완료된 것으로 표시합니다.

수행하는 방법

1. Data Cloud의 Semantic Layer(시맨틱 레이어) 탭에서 이름을 클릭하여 관련 시맨틱 모델을 선택합니다.
2. 시맨틱 모델 작성기에서 클립보드 아이콘 ![클립보드 아이콘입니다.](/tableau/current/ko-kr/tableau-next/ko-kr/Img/TabNext_Analytics_Agent_Readiness.png)을 클릭합니다. Analytics Agent Readiness 화면이 열립니다.
3. 체크리스트의 각 항목을 읽습니다. 사용자의 자체 판단에 따라 각 항목의 확인란을 선택하여 시맨틱 모델이 권장 기준을 충족하는지 확인합니다.
4. 모든 확인란을 선택한 후에만 활성화 단추가 활성화됩니다.
5. 시맨틱 모델 작성기는 Analytics Agent가 이 시맨틱 모델을 기반으로 질문에 답변할 수 있음을 나타내는 도구 설명을 표시합니다.

자세히 알아보기: [Analytics Agent Readiness 사용](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## 수고하셨습니다!

축하합니다! 데이터를 Data Cloud로 가져오고, 데이터 모델 개체를 설정하고, 시맨틱 모델을 만들어 데이터에 비즈니스 컨텍스트를 추가했습니다.

_후속 작업:_ [7단계: Tableau Next 구축](https://help.tableau.com/current/tableau-next/ko-kr/tableau_next_setup_guide_build.htm)

## 리소스

- Data Cloud의 [데이터 연결](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)
- 동영상: [Data Cloud 빠른 시작 가이드](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead: [시스템 관리자를 위한 Data Cloud 설정](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [Data Cloud 사용 시작하기](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Data Cloud 제한 및 지침](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [설정 탐색](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- 워크시트: [Data Cloud 체크리스트 및 고려 사항](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf)(pdf)

- [Data Cloud: 커넥터 및 통합](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm)(기본적으로 사용 가능한 커넥터, 커넥터 서비스, 통합 및 엔터프라이즈 데이터의 전체 목록)
- [Data Cloud 설정 및 유지 관리](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)
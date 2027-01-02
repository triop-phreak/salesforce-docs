---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4bbf73432da9f035d94337582386c97749d1d8ab282980cd95b73c2b68491356
title: Tableau+ Bundle로 시작하기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa22279cef1355822e44d359137e51597c3d4a17377dcf839f7672a818bbce2d
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau+ Bundle로 시작하기

Tableau+ Bundle은 Tableau Cloud 및 Tableau Next에서 에이전트 기반 셀프 서비스 분석을 전면적으로 채택할 수 있도록 맞춤화된 종합 패키지입니다. 여기에는 릴리스 미리 보기 및 50개 사이트 제한, Tableau Agent와 같은 프리미엄 AI 기능, Tableau Cloud용 Premier Success 등 대규모이거나 복잡한 배포에 맞춰진 프리미엄 기능이 포함됩니다. Tableau+ Bundle을 통해 고객은 업계 최초의 에이전트 분석 플랫폼인 Tableau Next에도 액세스할 수 있습니다.

Tableau+ Bundle에는 구성이 필요한 일부 기능이 포함되어 있으며, 이 항목에서는 각 기능에 대해 수행해야 하는 작업을 설명합니다. 일부 기능은 Tableau+ Bundle에서만 사용할 수 있고, 그 외의 기능은 다른 버전의 Tableau Cloud에서도 사용할 수 있습니다. 일부는 Salesforce에서 구성해야 합니다.

초기 단계는 다음과 같이 고객 유형에 따라 달라집니다.

- 새로운 Tableau 고객
    
    Tableau Cloud를 처음 사용하는 고객이라면 Tableau+ Bundle의 고유한 기능을 알아보기 전에 Tableau Cloud에 대해 먼저 알아보는 것이 좋습니다. [시작하기](https://help.tableau.com/current/online/ko-kr/to_get_started.htm) 및 [Tableau+ Bundle 정보](https://help.tableau.com/current/online/ko-kr/to_tab_plus_features.htm)를 참조하여 시작하고 아래 구성 단계를 따르십시오.
- 기존 Tableau Cloud 고객
    
    기존 Tableau Cloud 고객이 Tableau+ Bundle로 업그레이드하는 경우 '마이그레이션'과 관련하여 할 일이 거의 없습니다. 기존 사이트는 그대로 유지됩니다(사이트를 '마이그레이션'할 필요는 없음). 그러나 Tableau+ Bundle의 고유한 기능에는 일부 구성이 필요합니다.

## Tableau+ Bundle 기능을 위해 Tableau Cloud 및 Salesforce 구성

다음 Tableau+ Bundle 기능을 사용하려면 먼저 구성이 필요합니다.

- **Tableau Pulse**: [사이트에서 Tableau Pulse 설정](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm)(**참고:** 동일한 [Tableau Pulse용 Tableau의 AI](https://help.tableau.com/current/online/ko-kr/pulse_set_up.htm#tableau-ai) 항목에 설명된 대로 주요 메트릭의 Tableau Pulse 요약을 사용하도록 설정해야 합니다.)
- Prep, Catalog 및 웹 작성의 **Tableau Agent**: [Tableau Cloud 사이트에 Tableau의 AI 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm)하여 Tableau Agent를 사용하도록 설정해야 합니다.
    
    각 Tableau Cloud 사이트 _및_ Einstein 생성형 AI가 구성된 Salesforce 조직에서 이를 구성해야 합니다. 또한 Data 360 인스턴스도 필요합니다.
    
    - Tableau+ Bundle 고객이 Data 360 인스턴스를 보유하지 않은 경우, 해당 인스턴스가 제공됩니다.
    - Enterprise Edition 수준 이상의 Salesforce 조직이 없는 사용자를 위해 이 기능은 Tableau+ Bundle의 일부로 제공됩니다.
- **Data 360**: [2단계: Data Cloud 설계자 사용자 설정](https://help.tableau.com/current/online/ko-kr/setup_tabAI_site_setting.htm#setup_dc_permissions)에 따라 관리자 사용자를 설정하고 Data 360을 켜서 Data 360을 구성합니다.

다음 기능은 Tableau+ Bundle에만 있는 것은 아니지만 Tableau Cloud 인스턴스에서 중요한 추가 기능을 제공합니다.

- **Data Management**: [Data Management 정보](https://help.tableau.com/current/online/ko-kr/dm_overview.htm)(리소스 블록 1개가 제공됩니다. 자세한 내용은 [리소스 블록](https://help.tableau.com/current/online/ko-kr/to_resource_blocks.htm) 참조).
- **Advanced Management**: [Tableau Cloud의 Tableau Advanced Management 정보](https://help.tableau.com/current/online/ko-kr/itm_intro.htm)
- **Tableau Cloud Manager(TCM)**: TCM을 사용하여 여러 Tableau Cloud 사이트를 관리합니다. Tableau+ Bundle 고객은 최대 50개 사이트를 얻습니다. TCM 사용에 대한 자세한 내용은 [Tableau Cloud Manager 사용](https://help.tableau.com/current/online/ko-kr/cloud_manager_intro.htm)을 참조하십시오.
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): 전문가의 지침과 신속한 지원을 통해 Tableau를 최대한 활용하십시오.
- [온라인 학습](https://www.tableau.com/ko-kr/learn/training/elearning): 온라인 자기 주도 학습 과정을 이용해 자신의 속도에 맞춰 Tableau를 학습하십시오.
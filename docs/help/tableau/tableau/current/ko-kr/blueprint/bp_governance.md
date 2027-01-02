---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fe52b0b98b5e16439417837f8b12cc793d506eee983ab623f5db2f0c68636ba
title: Tableau 거버넌스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_governance.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_governance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2caf0392edcb02cd839ffaf22ee3d457c151ba5c4fd049f753530d8d7eb005d
description: Blueprint guidance on Tableau governance, balancing self-service with controls, roles, and repeatable processes.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 거버넌스

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

최신 분석 채택 시 가장 중요한 원칙은 셀프 서비스와 거버넌스가 상충하지 않도록 하는 것입니다. 셀프 서비스는 모든 사람이 신뢰할 수 있는 데이터를 사용하여 자신의 질문에 답하고 정보에 입각한 비즈니스 의사 결정을 내릴 수 있도록 설계되었습니다. 셀프 서비스를 가능하게 하는 것은 거버넌스이므로, 거버넌스는 Tableau Blueprint의 핵심입니다. 거버넌스는 기준점으로서 프로젝트 팀이 조직 전체에 걸쳐 민첩성, 숙달 및 커뮤니티를 개발함에 따라 모든 의사 결정을 주도하게 됩니다.

거버넌스는 데이터 및 분석에 대한 신뢰와 확신을 구축하는 제어, 역할 및 반복 가능한 프로세스의 조합입니다. IT 부서 및 프로젝트 팀의 비즈니스 이해관계자는 모두 데이터 및 콘텐츠 거버넌스를 함께 정의할 책임이 있습니다. 성공적인 셀프 서비스 환경에서, 적절한 수준의 거버넌스는 책임을 부여하고 조직의 사용자가 신뢰할 수 있는 콘텐츠에 액세스하도록 보장합니다(제한하는 것이 아님). 거버넌스는 스펙트럼과 같아서, 서로 다른 종류의 데이터와 콘텐츠에는 서로 다른 종류의 거버넌스가 필요합니다. 기술과 기대치는 진화하기 때문에 한 번의 노력으로는 부족합니다. 관리 프로세스를 주기적으로 평가하면 새로운 분석 기술과 사용 사례가 개발됨에 따라 기술을 향상하고 더 많은 책임을 위임할 수 있습니다.

Tableau에서는 데이터와 콘텐츠, 두 가지를 관리합니다. 데이터 거버넌스는 사용자의 결정을 좌우하는 데이터의 정확성을 보장합니다. 콘텐츠 거버넌스를 통해 비즈니스 사용자는 신뢰할 수 있는 관련 통합 문서 및 데이터 원본을 빠르게 찾고 공유하며 사용할 수 있습니다. Tableau 사용에 대한 소프트 지침에서부터 확고한 경계에 이르기까지, 조직은 내부 정책 및 절차와 더불어 전반적인 비즈니스 요구를 준수하는 자체 거버넌스 모델을 설계해야 합니다. 조직의 거버넌스 모델은 데이터 및 콘텐츠 관리 프로세스는 물론 설정된 제어를 이해하고 준수하는 사람들까지도 모두 아울러야 합니다. 다른 Tableau 플랫폼 관리 활동과 마찬가지로, 조직 전체에서 사용자 채택 및 참여가 증가함에 따라 새로운 비즈니스 요구 사항에 적응하기 위해서는 민첩하고 반복적인 접근 방식이 필요합니다.

유연성과 제어 사이에서 적절한 균형을 찾으면 다음과 같이 셀프 서비스와 거버넌스의 장점을 모두 실현할 수 있습니다.

- 안전하고 관리되는 운영 모델 내에서 올바른 대상 사용자에게 올바른 데이터를 제공합니다.
- 모든 데이터 기반 의사 결정을 위한 기반을 구축합니다.
- 비즈니스 가치를 창출하기 위한 신뢰 및 확신을 확립합니다.
- 투명하며 이해할 수 있고 쉽게 참조할 수 있는 형식으로 프로세스를 문서화합니다.
- 관리되는 워크플로우를 통해 플랫폼의 안정성에 기여하고 중복 데이터 및 콘텐츠의 확산을 줄입니다.

이 문서는 최신 분석 워크플로우와 그 안에서의 거버넌스 역할, 고려해야 할 거버넌스 영역 및 거버넌스 모델 정의에 대해 설명합니다. 이 가이드와 함께 각 거버넌스 영역의 주요 고려 사항이 포함된 [Tableau Blueprint 플래너](https://mkt.tableau.com/TableauBlueprintPlanner_ko-KR.xlsx)의 데이터 및 콘텐츠 거버넌스 탭을 사용하여 데이터와 콘텐츠를 안전하게 관리하기 위한 조직의 표준, 프로세스 및 정책을 세우십시오.

## 이 섹션의 다른 문서
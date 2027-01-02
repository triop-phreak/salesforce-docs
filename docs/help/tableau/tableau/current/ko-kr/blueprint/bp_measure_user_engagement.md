---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04a0cdbc1c73aa4592adc8f6d83256abb1b9c9956a6b404a32b02ca8e9bfecde
title: Tableau 사용자 참여 및 채택 측정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_measure_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_measure_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19ec51c22468b15b052507ffc15af5520e20715880cc8c02f63ac2be15508040
description: Blueprint guidance on measuring user engagement and adoption to keep content discoverable and relevant.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 사용자 참여 및 채택 측정

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

Tableau가 조직 전체에서 모든 기술 수준의 사용자에게 광범위하게 배포됨에 따라, 관리자는 작성되고 소비되는 콘텐츠가 검색 가능하고 최신 상태이며 대상 사용자와 관련이 있는지 확인해야 합니다. 관리자는 이를 달성하기 위해 사용자 참여 및 채택을 측정해야 합니다.

측정은 배포를 규모에 맞게 운영하고 바꿔 나가는 데 도움이 됩니다. 측정은 사용자 행동을 이해하는 데 도움이 됩니다. 누가 콘텐츠를 만들고 소비하며 그 품질은 어떤지 파악하고, 게시되는 대시보드와 데이터 원본의 관련성을 살펴보고, 인증된 콘텐츠와 샌드박스 콘텐츠 사용을 비교할 수 있습니다. 콘텐츠가 소비되지 않는다면 그 콘텐츠를 식별하여 아카이브하거나 삭제하는 적절한 단계를 수행할 수 있어야 합니다.

모범 사례 권장 사항:

[Tableau 모니터링](https://help.tableau.com/current/blueprint/ko-kr/bp_monitoring.htm)을 Tableau 모니터링 데이터와 결합하여 이런 인사이트를 관리자, 사용자 및 챔피언 그룹 회의와 같은 [내부 Tableau 활동](https://help.tableau.com/current/blueprint/ko-kr/bp_internal_tableau_activities.htm)에 적용함으로써 새로운 행동을 형성하고 더욱 데이터 기반 조직이 되겠다는 목표를 향해 전진하십시오.

예를 들어 적은 수의 게시된 데이터 원본을 찾았는데 그중 어느 것도 인증되지 않았다면, 사용 사례 파악에 관한 다음 그룹 회의에 세션을 추가하고 대상 사용자 규모를 기준으로 게시 우선순위를 지정하고 조직의 모범 사례 체크리스트를 사용하여 데이터 원본을 인증하면 새로운 데이터 선별 기술이 가능해질 것입니다.

데이터 원본과 통합 문서 콘텐츠, 사용자 및 시스템 성능, 확장성 및 크기 사이의 관계를 이해하는 것은 현재 사용 현황과 향후 성장률을 확인하는 신뢰할 수 있는 방법입니다. Tableau Server 관리자와 Tableau 사이트 관리자/프로젝트 리더 또는 Tableau Cloud 사이트 관리자와 프로젝트 리더 사이의 솔직하고 개방적인 소통이 플랫폼에서 신규 사용자와 사용 사례를 위한 계획에 필수적입니다. 다음 사항을 고려하십시오.

- 팀 또는 사용자 그룹에는 알려진 데이터 원본 모음이 있으며, 이를 게시된 데이터 원본으로 식별 및 준비하거나 통합 문서에 내장할 수 있습니다.
- 게시된 데이터 원본과 내장된 데이터 원본은 대시보드를 채우는 데 사용됩니다.
- 대시보드에는 특정 대상 사용자가 있거나, 해당 콘텐츠를 반드시 봐야 하는 사용자 그룹이 있습니다.
- 특히 Tableau Server의 경우, 사용자 참여는 서버 확장성 및 규모 결정에 영향을 주어 예산 계획 및 조달 요청에 부합하는 하드웨어 요구 사항을 정의합니다. Tableau Cloud는 호스팅되는 분석 솔루션이므로 Tableau에서 확장을 관리합니다.

![데이터 원본, 대시보드, 사용자 액세스 및 서버 크기 간의 관계를 보여주는 다이어그램입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_measure_user_engagement_691x194.png)

## 이 섹션의 다른 문서
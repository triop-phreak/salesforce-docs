---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66d127edff7c1f356b3e1ca2b784af4fc472b76d0401368c3bbf6cd75919d130
title: 용량 계획
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2989729af317e4db498bf776bc48979c0eae39e3ce543b8572c0fb29976aecb
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 용량 계획

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

참고: 이 항목의 내용은 Tableau Server에만 적용됩니다.

증가한 워크로드를 처리할 수 있는 최적의 Tableau Server 성능과 충분한 용량을 확보하기 위해서는 성장에 대한 계획을 세워야 합니다. 용량 계획을 통해 충분한 여유 공간을 유지하고 리소스 논쟁 및 공유하는 리소스를 둘러싼 충돌 가능성을 줄임으로써, 분석의 사용 증가 및 조직 전체의 빠른 채택으로 인프라를 확장할 수 있습니다. 성능 데이터, 사용자 온보딩 일정 및 로드 테스트 결과는 향후 서버 크기 및 용량 계획을 결정하는 데 사용됩니다.

다음은 용량 계획에 영향을 줄 수 있는 요소입니다.

- 회사 전체의 주의를 끄는 대시보드와 결합된 새로 출시된 데이터 원본 집합.
- 회사의 일상적인 운영에 스며드는 기술 및 분석 사용의 증가.
- 전반적인 사용자 상호 작용을 향상시킬 수 있는 플랫폼에 출시된 새로운 기능.
- 볼륨, 복잡성, 데이터베이스 기술의 변화, 사용자 보안 등의 측면에서 이러한 대시보드를 구동하는 기초 데이터 전략의 변경.

아래의 테이블을 완료하려면 [Tableau Blueprint 플래너](https://mkt.tableau.com/TableauBlueprintPlanner_ko-KR.xlsx)의 [Tableau 사용자](https://help.tableau.com/current/blueprint/ko-kr/bp_users.htm) 탭에서 사용자 수를 집계해야 합니다.

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>1년 차*</p></th><th><p>2년 차</p></th><th><p>3년 차</p></th></tr></thead><tbody><tr><td><p>총 사용자 수</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>노드 수</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>총 코어</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

참고: 사용자 수와 온보딩 속도에 따라 6개월, 분기별 또는 월별 간격을 고려할 수 있습니다.
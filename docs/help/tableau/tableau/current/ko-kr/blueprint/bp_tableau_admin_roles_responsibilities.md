---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c074bb628214e50346ec4777769b7051d9f2210d8f9c58836c5d099e53b430f
title: 측정 역할 및 책임
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81073591c536f4122bc2e8e47cf532da68429d1af3f7b70bb2869e84ee7b76c6
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 측정 역할 및 책임

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

초기 계획 단계 중에 [Tableau 프로젝트 팀 역할 및 책임](https://help.tableau.com/current/blueprint/ko-kr/bp_project_team_roles_responsibilities.htm)을 정의하고 할당했습니다. 조직 및 배포 규모에 따라, 측정 및 모니터링 책임을 여러 팀에 분할할 수 있습니다.

최소한 Tableau Server 관리자 또는 Tableau Cloud 사이트 관리자가 있어야 합니다. 조직에서 이제 막 Tableau 사용을 시작하는 중이거나 배포 규모가 작은 경우, 단 한 사람이 콘텐츠 조직, 사용 권한 그리고 사용자 및 그룹 관리의 일상적인 업무뿐 아니라, 모니터링 및 측정 책임을 완수할 수 있습니다. 더 큰 규모의 배포에서는 측정 역할이 일반적으로 기술 플랫폼과 Tableau Server 또는 Tableau Cloud 응용 프로그램 모니터링에만 중점을 둡니다. 자세한 내용은 [모니터링 역할 및 책임](https://help.tableau.com/current/blueprint/ko-kr/bp_administrative_roles_responsibilities.htm)을 참조하십시오.

Tableau를 더욱 폭넓게 확장하기 시작할 때는 콘텐츠 사용률, 사용자 참여, 비즈니스 목표를 더 잘 이해할 더 많은 사용자의 Tableau 수용, 주요 메트릭, 각각의 영역에 대해 예상되는 트래픽과 행동을 측정할 책임을 위임해야 합니다. Tableau 사이트 관리자 및 프로젝트 리더 역할에는 정해진 관리 책임의 범위가 있습니다. 사이트 관리자의 책임 범위는 Tableau Server 사이트 수준 또는 Tableau Cloud 사이트 수준까지인 반면, 프로젝트 리더의 책임 범위는 프로젝트까지입니다.

<table class="table--plain"><thead><tr><th><p>Tableau 역할</p></th><th><p>측정 책임</p></th></tr></thead><tbody><tr><td><p>Tableau 사이트 관리자</p></td><td><p>Tableau Server에서 사이트의 사용자, 그룹 및 콘텐츠의 하위 집합을 구분해야 할 때, Tableau Server 사이트 관리자는 기본 및 사용자 지정 사이트 수준 관리 뷰를 사용하여 콘텐츠 및 데이터 원본 트래픽, 콘텐츠 성능 및 크기, 작업 상태, 직접 및 간접 사용자 참여 그리고 로그인 빈도, 마지막 로그인 이후의 일수 등의 기타 행동을 측정합니다.</p><p>Tableau Cloud에서 사이트 관리자는 가장 높은 관리자 역할입니다. Tableau Cloud 사이트 관리자는 기본 관리 사이트 수준 뷰 및 Tableau Cloud 관리자 인사이트를 사용하여 콘텐츠 및 데이터 원본 트래픽, 콘텐츠 성능 및 크기, 작업 상태, 직접 및 간접 사용자 참여 그리고 로그인 빈도, 마지막 로그인 이후의 일수 등의 기타 행동을 측정합니다.</p></td></tr><tr><td>프로젝트 리더</td><td>프로젝트 리더 설정에 프로젝트, 그 프로젝트의 하위 프로젝트, 이러한 프로젝트에 있는 모든 통합 문서와 데이터 원본에 대해 다중 사용자 액세스를 허용하는 방법이 제공됩니다. 프로젝트 리더가 프로젝트 소유자 또는 관리자일 필요는 없습니다. 프로젝트 리더는 Tableau Server 인사이트 또는 Tableau Cloud 인사이트에서 생성된 콘텐츠를 사용해 각 프로젝트에 대한 콘텐츠 사용률과 사용자 참여도를 측정합니다.</td></tr></tbody></table>
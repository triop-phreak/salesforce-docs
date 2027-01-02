---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d8041ee63d1ba850b8b1ed15a735e870354b4252c491d50e387791d821aeb73
title: Tableau 콘텐츠 사용률
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 529177a26849c9324cad720d388652d60fd6221163d0d4fbb28468c9a4958135
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 콘텐츠 사용률

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

사용률은 비즈니스 의사 결정을 위해 효과적으로 사용한 데이터 시각화의 측정값으로, 뷰에 대한 트래픽만으로는 표현될 수 없습니다. 이 데이터는 [Tableau Blueprint 플래너](https://mkt.tableau.com/TableauBlueprintPlanner_ko-KR.xlsx)의 사용 사례 탭에 설명된 예상 대상 사용자 규모의 맥락에서 살펴보아야 합니다. Tableau Server 배포는 Tableau Server 리포지토리를 사용하여 [Tableau Server 인사이트](https://github.com/tableau/community-tableau-server-insights)로 [사용자 지정 뷰를 만듭니다](https://help.tableau.com/current/server/ko-kr/adminview_postgres.htm). Tableau Cloud 사이트 관리자는 [관리자 인사이트](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm)라는 선별된 데이터 원본에 대한 액세스 권한이 있습니다.

예를 들어, 게시된 데이터 원본을 하루에 한 번 이상 사용해야 하는 사용자가 500명인 경우에는 뷰에 대한 트래픽 대시보드에 한 달에 약 10,000회의 조회수(20 영업일 \* 500명의 사용자)가 표시될 것으로 예상합니다. 이제, 250명의 사용자가 하루에 두 번 대시보드를 본다면 참여율은 50%로, 정보가 관련성이 있는지, 기술 차이가 존재하는지 또는 절반에 해당하는 대상 사용자가 자신의 업무 수행에 도움이 될 대시보드를 잘 인식하지 못하는지를 파악해야 할 시점입니다.

Tableau Server에 게시된 콘텐츠의 경우, 각 콘텐츠 제작자는 통합 문서의 축소판 위에 마우스를 올리거나 메뉴에서 '이 뷰를 본 사용자'를 선택하여 스파크라인 도구 설명에서 자신의 콘텐츠 사용률을 확인할 수 있습니다. Tableau Cloud에서는, TS 이벤트 관리자 인사이트 데이터 원본을 사용하여 비주얼리제이션에 액세스한 사용자를 파악할 수 있습니다. Tableau Cloud 관리자 인사이트에 대한 자세한 내용은 [데이터 원본 탐색](https://help.tableau.com/current/online/ko-kr/adminview_insights.htm#데이터-원본-탐색)을 참조하십시오.

![콘텐츠 사용률을 보여주는 도구 설명입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_server_content_utilization_272x170.png) ![콘텐츠 사용률을 보려면 '이 뷰를 본 사용자' 메뉴 옵션을 선택하면 됩니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_server_content_utilization_1_257x164.png)

콘텐츠 사용률

1. 사이트 또는 프로젝트 내에서 뷰 트래픽은 어떻습니까? (매월) — 사이트 및 프로젝트의 사용 현황 추세를 이해하면 성장을 파악하거나, 추가 커뮤니티 활동으로 사용자에게 사용 가능한 콘텐츠를 교육할 수 있는지를 파악하는 데 도움이 됩니다. 아래의 빨간색으로 표시된 프로젝트 트래픽은 급격히 감소한 반면, 하단의 나머지 색상은 평평한 것을 볼 수 있습니다. Tableau Server 인사이트와 Tableau Cloud 관리자 인사이트에서 모두 TS 이벤트를 사용합니다.

![6개월 동안 프로젝트별 트래픽을 보여주는 라인 차트입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_server_content_utilization_2.png)

1. 지난 180일 대비 30일 동안의 뷰 트래픽은 어떻습니까? (매월) — 트래픽이 낮은 뷰는 기간 내의 활동 임계값을 기준으로 검토 및 아카이브해야 합니다. 콘텐츠를 게시했지만 보는 사용자가 없으면, 시스템 리소스만 소비되고 사용자가 더 관련성 높은 콘텐츠를 찾기가 어려워질 수 있습니다. 아래의 예에서, 지난 30일 동안 세 개의 대시보드(주황색)만 사용자가 액세스했습니다. Tableau Server 인사이트에서 TS 콘텐츠를 사용합니다. 참고: Tableau Cloud 관리자 인사이트는 90일 동안의 데이터를 포함합니다. Tableau Cloud의 경우, TS 이벤트를 사용하여 각각 지난 90일 동안과 30일 동안 액세스된 뷰를 대조하여 측정해야 합니다.

![지난 180일과 30일 동안의 뷰 수를 보여주는 가로 막대 차트입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_server_content_utilization_3.png)

1. 액세스 이벤트와 관련하여, 통합 문서의 잠재 사용자 규모는 얼마입니까? (매월) — 새 콘텐츠의 사용 사례를 식별할 때에는 특정 통합 문서의 대상 사용자 규모를 예상해야 합니다. 고유한 소비자의 수를 액세스 이벤트의 수와 비교하면 콘텐츠의 영향력을 파악할 수 있습니다. 왼쪽 하단(적은 잠재 사용자/적은 트래픽)의 콘텐츠를 검토하여 더 이상 유용하지 않은 경우에는 제거해야 합니다. Tableau Server 인사이트와 Tableau Cloud 관리자 인사이트에서 모두 TS 이벤트를 사용합니다.

![대상 사용자와 뷰 간의 관계를 시각화하는 버블 차트입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_server_content_utilization_4_318x255.png)

1. 액세스 이벤트와 관련된 데이터 원본의 잠재 사용자 규모는 얼마입니까? (매월) — 이전 예제와 유사하게, 새 콘텐츠의 사용 사례를 식별할 때에는 특정 데이터 원본의 잠재 사용자 규모를 예상해야 합니다. 고유한 소비자의 수를 액세스 이벤트의 수와 비교하면 콘텐츠의 영향력을 파악할 수 있습니다. 왼쪽 하단(적은 잠재 사용자/적은 트래픽)의 콘텐츠를 검토하여 더 이상 유용하지 않은 경우에는 제거해야 합니다. Tableau Server 인사이트와 Tableau Cloud 관리자 인사이트에서 모두 TS 이벤트를 사용합니다.

![대상 사용자와 데이터 원본 액세스 간의 연결을 시각적으로 표현하는 버블 차트입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_server_content_utilization_5_304x284.png)

1. 콘텐츠를 작성하고 소유하는 사람은 누구입니까? (매월) — 콘텐츠를 만들고 공유하는 사용자는 조직의 최신 분석 비전을 실천하고 있습니다. 누가 Tableau에 게시하는지 파악하려면 프로젝트, 통합 문서, 인증된 데이터 원본 및 인증되지 않은 데이터 원본 소유자를 검토하십시오. Tableau Server 인사이트와 Tableau Cloud 관리자 인사이트에서 모두 TS 사용자를 사용합니다.

![소유한 프로젝트, 통합 문서, 인증된 데이터 원본, 각 사용자별 데이터 원본의 수를 표시하는 막대 차트입니다.](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_server_content_utilization_6.png)
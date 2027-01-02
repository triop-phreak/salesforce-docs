---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afaea0ba94978780e275b65805647e65f645d7c17f90aa451d10b52b2db6659e
title: 콘텐츠의 크기 및 성능
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 465899edcbcafcdd74a68c529e5da2368cd5de1f3def21c4f5058b5be0566810
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 콘텐츠의 크기 및 성능

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

대시보드가 느리고 추출 새로 고침에 시간이 오래 걸리는 등 누적에서 오는 결과는 시스템 전체에 영향을 미칠 수 있으므로 성능은 Tableau Server와 Tableau Cloud에서 공동 책임입니다. 정의한 성능 임계값을 기반으로 사용자와 협력하여 성능을 기대 수준으로 향상시켜야 합니다. 아래 대시보드는 Tableau Server 및 Tableau Cloud의 [기본 관리 뷰](https://help.tableau.com/current/blueprint/ko-kr/bp_administrative_views.htm#default-administrative-views)에서 찾을 수 있습니다. Tableau Server 또는 Tableau Cloud에서 관리 뷰에 액세스하려면 [사이트 역할](https://help.tableau.com/current/server/ko-kr/users_site_roles.htm)을 서버 관리자 또는 사이트 관리자 Creator로 설정해야 합니다.  

1. 통합 문서 및 데이터 원본 크기의 분포는 어떻습니까? (매주)

![https://help.tableau.com/current/server/ko-kr/Img/adminview\_space.png](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_content_size_performance.png)

1. Tableau Server에만 해당: 뷰를 로드하는 데 시간이 얼마나 걸립니까? (매주) — 통합 문서가 너무 느리게 로드되는 경우를 식별하기 위해 로드 시간 예상치를 설정했습니까? 예외 절차가 마련되어 있습니까?

![https://help.tableau.com/current/server/ko-kr/Img/adminview\_loadtime.png](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_content_size_performance_1.png)

1. 추출 수행 방법은 무엇입니까? (매주) — 추출의 성공 및 실패 사례를 살펴보고, 추출 새로 고침 시간이 오래 걸리는지 확인하십시오.

![https://help.tableau.com/current/server/ko-kr/Img/adminview\_extract.png](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_content_size_performance_2.png)

1. Tableau Cloud만 해당: Bridge 클라이언트의 성능은 어떻습니까? (매주)

![https://help.tableau.com/current/online/ko-kr/Img/adminview\_bridge\_extracts.png](/tableau/current/ko-kr/blueprint/ko-kr/Img/adminview_bridge_extracts.png)

1. 구독은 정시에 전달됩니까? (매주)

![https://help.tableau.com/current/server/ko-kr/Img/adminview\_nonextract.png](/tableau/current/ko-kr/blueprint/ko-kr/Img/bp_content_size_performance_3.png)

## Tableau 액셀러레이터

[Tableau 액셀러레이터](https://help.tableau.com/current/pro/desktop/ko-kr/accelerators.htm)는 데이터 분석을 빠르게 시작할 수 있도록 미리 작성된 대시보드입니다. 액셀러레이터 모음에는 관리자가 대시보드 로드 시간을 대폭 개선하는 데 사용할 수 있는 두 가지 대시보드가 포함되어 있는데, [자세한 내용은 Tableau 블로그](https://www.tableau.com/ko-kr/blog/how-improve-dashboard-load-times-people-and-processes)에서 확인해 보십시오.  
  
[Tableau Exchange](https://exchange.tableau.com/ko-kr)와 Tableau Desktop에서 제공되는 모든 액셀러레이터에 액세스할 수 있습니다. 또한 Tableau Cloud에서 통합 문서를 만들 때 일부 액셀러레이터를 사용할 수 있습니다.
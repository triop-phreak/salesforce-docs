---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dee2eb30b9b204be0df54dc5fddb2b257535c78a18b294909d55c50be0a5e20a
title: 뷰 성능
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 944d6dadf2209bcdafce17346bc1a10d506906a0f4663489e347618c970cecd4
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰 성능

**참고:** 이 뷰는 서버 관리자만 사용할 수 있습니다. 다중 사이트 배포의 서버 뷰에 액세스하려면 사이트 메뉴를 클릭한 다음 **모든 사이트 관리**를 선택합니다. 관리 뷰 탐색 방법에 대한 자세한 내용은 [관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/adminview.htm) 를 참조하십시오.

뷰 성능 관리 뷰에는 뷰 로드에 걸리는 시간과 서버에서 한 번에 실행되는 세션 수가 표시됩니다.

**중요:** 이전 버전의 Tableau Server에서 2025.1.x 이상 버전으로 업그레이드하는 경우 뷰 표시가 계산되는 방식에 따라 로드 시간이 상당히 증가하는 것으로 나타날 수 있습니다. 이는 뷰 성능의 실제 변경을 반영하지 않습니다. 그래프 표시 방식이 변경되었기 때문입니다.

![시계열 차트는 지난 한 주 동안의 뷰 로드 시간을 표시하고, 막대 차트는 세션 수를 나타내며, 가로 막대 차트는 개별 뷰를 설명합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_performance_of_views.png)

많은 세션이 있는 상태의 최대치를 부하가 낮은 상태의 최대치와 비교하여 하루 중 높은 사용자 트래픽이 서버의 성능을 저하시키는 시간대를 식별할 수 있습니다. 또한 로드 시간을 기준으로 개별 뷰를 조사하여 로드에 가장 많은 시간이 걸리는 뷰를 파악할 수 있습니다.

일부 뷰가 보는 시간에 관계 없이 로드하는 데 긴 시간이 걸릴 수 있습니다. 로드 시간 통계 관리 뷰에서 최적화해야 하는 통합 문서를 식별할 수 있습니다. 다음은 통합 문서를 최적화하는 몇 가지 간단한 방법입니다.

- 각 뷰에 표시되는 정보의 양을 줄입니다.
- 여러 뷰로 나눕니다.
- 필터 수를 줄입니다.
- 데이터 추출을 사용합니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 703924717103aa91be34810949f8a49714985c21422423ec473e329eff75ff93
title: 로드 시간 통계
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85ac0ae779ad5f043af7844a501d89c630a5da5b66763c071bcb1afd3625e091
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 로드 시간 통계

로드 시간 통계 뷰에는 서버 성능 측면에서 가장 비용이 많이 드는 뷰가 표시됩니다. 뷰 및 시간 범위를 기준으로 필터링할 수 있습니다. 서버 관리자는 사이트별로 필터링할 수 있습니다. 로드 시간 슬라이더 필터를 사용하면 로드 시간(초)을 기준으로 뷰를 제한할 수도 있습니다. 로드 시간은 서버에 대한 시간입니다. 클라이언트 브라우저와 네트워크에 따라 실제 로드 시간이 다소 다를 수 있습니다.

평균 로드 시간 그래프는 설정한 필터를 기준으로 뷰의 평균 로드 시간을 보여 줍니다. 원하는 지점을 마우스오버하면 세부 정보가 표시됩니다. 라인의 지점을 선택하면 선택 항목에 대한 뷰의 나머지 부분이 업데이트됩니다.

![라인 차트에는 지난 1시간 동안의 뷰 로드 시간이 표시되고, 분산형 차트에는 개별 뷰에 대한 로드 시간이 시각화되어 있습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_loadtime.png)

정확한 로드 시간 뷰에는 나열된 뷰를 로드한 정확한 시간이 표시됩니다. 수직선에는 각 뷰의 평균 로드 시간이 표시됩니다. 뷰 로드의 특정 인스턴스에 대한 세부 정보를 보려면 마크를 선택합니다.

![뷰와 뷰 로드 시간을 나열한 표입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_load_time_exact.png)
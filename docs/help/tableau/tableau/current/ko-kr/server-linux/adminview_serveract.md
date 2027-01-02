---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7a0fc197660b7d3d8510408d1bee3385f5217ddc54ead5a06d838d9dd38a734
title: 뷰에 대한 트래픽
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8e004f8b28474e764471ee873b14d0ac2ee15d22aeeed4057573207d4c4fd5e
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰에 대한 트래픽

뷰에 대한 트래픽 뷰를 사용하면 뷰로 전달된 사용자 트래픽의 양을 확인할 수 있습니다.

뷰, 통합 문서 및 시간 범위를 선택하여 표시되는 정보의 종류와 정보를 가져올 시간 범위를 필터링할 수 있습니다. 서버 관리자는 사이트를 지정할 수 있습니다.

![두 개의 라인 차트는 두 명의 다른 사용자에 대한 일별 및 시간별 총 뷰 카운트를 표시합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_user_traffic_views.png)

뷰 맨 위에 있는 두 일정은 지정한 시간 범위 동안 뷰가 사용된 정도를 보여 줍니다(기본값은 지난 7일).

- 일별 총 뷰 카운트 - 설정한 필터를 기반으로 일별 총 뷰 카운트를 보여 줍니다. 라인의 지점을 마우스오버하면 뷰 카운트가 표시됩니다. 지점을 선택하면 선택 항목을 기반으로 뷰의 다른 섹션이 업데이트됩니다.
- 시간별 총 뷰 카운트 - 시간별 뷰 카운트를 보여 줍니다. 필터 및 모든 선택 항목이 이 그래프에 영향을 미칩니다.

뷰 맨 아래에 있는 막대 그래프 두 개는 뷰 맨 위에 있는 최소 뷰 카운트 필터에 따라 필터링된 결과를 보여 줍니다. 이 두 막대 그래프는 가장 자주 액세스된 뷰와 뷰에 가장 자주 액세스한 사용자를 보여 줍니다. 여기에는 카운트가 최소 뷰 카운트 값보다 크거나 같은 뷰 및 사용자만 표시됩니다.

- 가장 많이 본 뷰 - 가장 많이 방문한 뷰의 목록입니다. 뷰의 다른 섹션과 마찬가지로, 필터와 선택 항목에 따라 정보가 제한됩니다.
- 뷰에 가장 많이 액세스한 사용자 - 뷰에 가장 자주 액세스한 사용자가 표시되며 필터 및 선택 항목에 따라 제한됩니다.
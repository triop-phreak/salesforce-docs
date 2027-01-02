---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 939648b5032248ec73a8fb1cd5f3f7ed16e893dc698345a277cf7ff01dffeb2e
title: 데이터 원본에 대한 트래픽
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68f3c115617acf70b0e29fb02dfb62ffe3e9aa28a96ed6a14d8d17fbfa7ca870
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본에 대한 트래픽

데이터 원본에 대한 트래픽 뷰를 사용하면 Tableau Server 설치 환경에서 데이터 원본의 사용량을 확인할 수 있습니다. 이 뷰를 통해 가장 많이 사용되는 데이터 원본과 자주 사용되지 않는 데이터 원본을 결정할 수 있습니다. 데이터 원본, 해당 데이터 원본에 수행된 작업 및 시간 범위를 선택하여 표시되는 정보를 필터링할 수 있습니다. 서버 관리자는 사이트를 지정할 수 있습니다.

![라인 차트는 지난 7일간 데이터 원본의 일일 총 사용량을 표시하며, 1월 30일에 35로 최고치를 기록했습니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_datasource.png)

뷰 맨 위에 있는 일정은 지정한 시간 범위 동안 데이터 원본이 사용된 정도를 보여 줍니다(기본값은 지난 7일).

- 일별 총 데이터 원본 사용량 - 설정한 필터를 기반으로 일별 총 데이터 원본 사용량을 보여 줍니다. 라인의 지점을 마우스오버하면 개수가 표시됩니다. 지점을 선택하면 선택 항목을 기반으로 뷰의 다른 섹션이 업데이트됩니다.

뷰 맨 아래에 있는 막대 그래프 두 개는 뷰 맨 위에 있는 최소 상호 작용 필터에 따라 필터링된 결과를 보여 줍니다. 즉, 가장 많이 사용된 데이터 원본과 가장 자주 데이터 원본을 사용한 사용자를 보여 줍니다. 여기에는 상호 작용 수가 최소 상호 작용 값보다 크거나 같은 데이터 원본 및 사용자만 표시됩니다.

- 가장 많이 사용된 데이터 원본 - 가장 많이 사용된 데이터 원본의 목록입니다. 뷰의 다른 섹션과 마찬가지로, 필터와 선택 항목에 따라 정보가 제한됩니다.
- 데이터 원본을 가장 많이 사용한 사용자 - 데이터 원본을 가장 자주 사용한 사용자를 보여 줍니다. 필터와 선택 항목에 따라 영향을 받습니다.
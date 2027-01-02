---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7d5cbaaa6b9cbc95a6defe6a2b4f66f5dc4ac898a01eeb119c9fe933faaf68a
title: Bridge와 연결된 데이터 원본에 대한 트래픽
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/current/online/ko-kr/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f76cf0037925e905f5fb9ad7ab62d916e8f342a75004a698729ace494cd642f3
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Bridge와 연결된 데이터 원본에 대한 트래픽

Bridge와 연결된 데이터 원본에 대한 트래픽 뷰 관리 뷰를 사용하면 사이트 관리자가 라이브 연결이 있는 데이터 원본의 사용량을 확인할 수 있습니다. 이 뷰를 통해 가장 많이 사용되는 데이터 원본과 자주 사용되지 않는 데이터 원본을 결정할 수 있습니다. Bridge 클라이언트 이름, 데이터 원본 및 시간 범위를 선택하여 표시되는 정보를 필터링할 수 있습니다.

이 뷰는 최근 30일 동안의 Tableau Cloud 활동에 대한 스냅샷을 제공합니다.

![지난 7일간의 Bridge 데이터 원본 사용량과 사용자 활동을 보여주는 대시보드입니다.](/tableau/current/ko-kr/online/ko-kr/Img/adminview_bridge_datasources.png)

뷰 맨 위에는 지정한 시간 범위 동안(기본값은 지난 7일) 데이터 원본이 사용된 정도가 표시됩니다.

- 프로젝트별 데이터 원본 사용량 - 설정한 필터를 기반으로 프로젝트별 데이터 원본 사용량을 보여 줍니다. 데이터 원본이 사용되는 횟수를 보려면 마크를 마우스오버하십시오. 마크를 선택하면 선택 항목을 기반으로 뷰의 다른 섹션이 업데이트됩니다.
- 일별 총 데이터 원본 사용량 - 설정한 필터를 기반으로 일별 총 데이터 원본 사용량을 보여 줍니다. 라인의 한 지점을 마우스오버하면 개수가 표시됩니다. 지점을 선택하면 선택 항목을 기반으로 뷰의 다른 섹션이 업데이트됩니다.

뷰 맨 아래에 있는 막대 그래프 두 개는 최소 상호 작용으로 필터링된 결과를 보여 줍니다. 즉, 가장 많이 사용된 데이터 원본과 가장 자주 데이터 원본을 사용한 사용자를 보여 줍니다. 여기에는 상호 작용 수가 최소 상호 작용 값보다 크거나 같은 데이터 원본 및 사용자만 표시됩니다.

- 가장 많이 사용된 데이터 원본 - 가장 많이 사용된 데이터 원본의 목록입니다. 뷰의 다른 섹션과 마찬가지로, 필터와 선택 항목에 따라 정보가 제한됩니다.
- 데이터 원본을 가장 많이 사용한 사용자 - 데이터 원본을 가장 자주 사용한 사용자를 보여 줍니다. 필터와 선택 항목에 따라 영향을 받습니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0b54f57aaefa571c7ceba8fce9adb2f1a86df70590fc3dd64c4c060969dc249
title: 공간 사용량 통계
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee3e2ef1076c170ded04f3e1a6c2cd84053c115cabbb936e68ae6e75e5cc0e8f
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 공간 사용량 통계

공간 사용량 통계 뷰를 사용하면 서버에서 가장 많은 디스크 공간을 사용하는 Tableau 콘텐츠를 식별할 수 있습니다. 디스크 공간 사용량은 사용자별, 프로젝트별 및 Tableau 콘텐츠(통합 문서, 데이터 원본, 흐름 출력 또는 가상 연결)의 크기별로 표시되며 가장 근접한 정수로 반올림/반내림됩니다.

가상 연결을 사용하려면 Data Management가 필요합니다. 자세한 내용은 [Data Management 정보](https://help.tableau.com/current/server-linux/ko-kr/dm_overview.htm)를 참조하십시오.

이 뷰를 열려면 왼쪽 탐색에서 사이트 상태를 클릭하고 대시보드 아래에서 공간 사용량 통계를 클릭합니다.

![관리자 뷰의 막대 차트에는 사이트의 공간 사용률이 사용자, 프로젝트, 통합 문서 및 데이터 원본별로 분류되어 표시됩니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_space.png)

최소 크기 필터를 사용하면 사용 공간의 양에 따라 표시할 Tableau 콘텐츠를 제어할 수 있습니다.

다음 막대 그래프 세 개가 Tableau Server의 공간 사용량에 대한 정보를 제공합니다.

- 가장 많은 공간을 사용하는 사용자 - 가장 많은 공간을 사용하는 데이터 원본 및 통합 문서를 소유한 사용자를 보여줍니다. 사용자 이름을 클릭하면 해당 사용자에 대한 다음 두 그래프가 필터링됩니다. 사용자의 데이터 원본 막대 또는 통합 문서 막대를 클릭하면 해당 사용자의 해당 개체 유형에 대한 다음 두 그래프가 필터링됩니다. 선택된 사용자 또는 막대를 클릭하면 선택이 취소됩니다.
- 가장 많은 공간을 사용하는 프로젝트 - 가장 많은 공간을 사용하는 데이터 원본 및 통합 문서가 포함된 프로젝트를 보여줍니다. 가장 많은 공간을 사용하는 사용자 그래프에 사용자 또는 개체 유형이 선택되어 있으면 선택 항목과 관련된 정보가 표시됩니다.
- 가장 많은 공간을 사용하는 통합 문서, 데이터 원본, 흐름 및 가상 연결 - 가장 많은 공간을 사용하는 Tableau 콘텐츠를 보여줍니다. 막대에는 마지막 새로 고침 이후 경과된 시간에 따라 색상이 지정됩니다.

막대 위에 커서를 놓으면 사용량 세부 정보가 표시됩니다.

![사용자는 사이트별로 정리되며, 각각의 공간 사용률은 관리자 뷰에 막대 차트로 표시됩니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_space_usage02.png)

막대를 클릭하면 선택되고 해당 선택 항목을 기준으로 뷰의 다른 영역이 업데이트됩니다.
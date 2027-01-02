---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0a84e405d49cad14b1d917b57d218f89d1869029860997a15ddf501f4fdb8d3
title: 데이터 품질 경고 기록
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82a6585d4c458520ee768c6072c506102817c994e8c7635d18db34d1d017e633
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 품질 경고 기록

환경에서 Tableau Catalog를 사용하도록 설정하면 사이트 관리자가 미리 구축된 관리 뷰인 데이터 품질 경고 기록을 사용하여 사이트에서 데이터 품질 경고가 어떻게 사용되고 있는지 확인할 수 있습니다.

Data Management의 일부인 Tableau Catalog에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.

사이트 상태 페이지에서 데이터 품질 경고 기록 대시보드를 선택합니다.

![데이터 품질 경고 기록 관리 뷰](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_admin_view0.png)

대시보드에는 일정 기간 동안 활성 상태인 데이터 품질 경고의 수가 표시됩니다. 또한 같은 기간 동안 변경된(생성, 업데이트 및 삭제) 경고의 수도 표시됩니다.

## 경고 세부 정보 보기

라인 차트 아래에는 다음과 같은 데이터 품질 경고에 대한 세부 정보가 있습니다.

- **날짜 및 시간** - 경고가 만들어지거나 마지막으로 변경된 시간입니다.
- **콘텐츠 유형** - 데이터베이스, 테이블 또는 데이터 원본과 같이 경고가 설정된 자산의 유형입니다.
- **콘텐츠 이름** - 경고가 설정된 자산의 이름입니다.
- **변경한 사용자** - 경고를 만들었거나 마지막으로 변경한 사람의 이름입니다.
- **상태** - 경고가 활성 또는 비활성 상태인지 여부입니다.
- **유형** - 경고 유형은 오래된 데이터, 경고, 사용 중단됨, 민감한 데이터 또는 유지 관리 중일 수 있습니다.
- **표시 유형** - 경고는 보통(기본값) 또는 명확한 표시 유형을 갖도록 구성할 수 있습니다.
- **메시지** - 사용자가 경고의 세부 정보를 볼 때 표시되도록 경고 작성자가 작성한 메시지입니다.

## 경고 기록 필터링

데이터 품질 경고 기록을 검토할 때 뷰에서 마크를 클릭하여 뷰 아래에 표시된 세부 정보를 필터링할 수 있습니다.

![시간 경과에 따른 활성 및 수정된 데이터 품질 알림의 수량을 표시하는 데이터 품질 경고 기록 대시보드](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_admin_view.png)

일 축의 숫자는 시간 범위 내의 날짜를 나타냅니다. 예를 들어 오늘이 11월 18일이고 지난 7일 동안을 필터링하면 일 축에 12~18일이 표시됩니다.

오른쪽 맨 위에 있는 필터 아이콘을 클릭하면 시간 범위 및 콘텐츠 유형별 필터를 비롯한 더 많은 필터를 사용할 수 있습니다.

### 시간 범위 기준 필터링

년에서 분까지 시간 범위를 구성할 수 있습니다.

![시간 범위를 선택할 수 있는 필터 메뉴](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_admin_view_filter_time.png)

### 콘텐츠 유형 기준 필터링

사이트에서 모든 데이터 품질 경고를 보거나, 데이터 원본 또는 테이블과 같은 특정 유형의 자산에 대한 경고를 표시하도록 필터링할 수 있습니다.

![시간 범위 및 콘텐츠 유형에 대한 옵션이 있는 필터 메뉴](/tableau/current/ko-kr/server-linux/ko-kr/Img/dm_dqw_admin_view_filter_type.png)

## 데이터 품질 경고 기록 데이터에 액세스

데이터 품질 경고 기록 관리 뷰를 사용하는 것 외에 Tableau Server 리포지토리의 "작업 그룹" PostgreSQL 데이터베이스에 있는 데이터 품질 경고 기록 데이터에도 액세스할 수 있습니다. 이 데이터에 액세스할 수 있으려면 먼저 [Tableau Server 리포지토리에 대한 액세스를 사용하도록 설정](https://help.tableau.com/current/server/ko-kr/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository)해야 합니다.

품질 경고 기록 데이터가 있는 테이블을 검색할 수 있는 최신 데이터 사전을 여는 링크에 대해서는 [Tableau 데이터 사전 정보](https://help.tableau.com/current/server/ko-kr/data_dictionary.htm)를 참조하십시오.

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## 이 작업을 수행할 수 있는 사용자

데이터 품질 경고를 설정하려면 서버 또는 사이트 관리자여야 합니다.
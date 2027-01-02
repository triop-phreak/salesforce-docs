---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a6aa6f961f3783170628561b96a887ca25a7752bebfdb011f960d5a168fad19
title: Tableau 사이트 검색
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/search.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73bc3fd9017f9867d70ab3291155fd67ec0218773e920b0736910aa85d31e7a6
description: Use quick and full search to find content on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 사이트 검색

Tableau Server와 Tableau Cloud는 사이트 콘텐츠로 이동하고 콘텐츠를 검색하는 데 도움이 되는 검색 기능을 제공합니다. 검색을 사용하면 사이트와 개인 공간에서 사용할 수 있는 모든 콘텐츠를 검색할 수 있지만 보기 액세스 권한이 있는 콘텐츠만 표시됩니다. Tableau는 빠른 검색과 전체 검색이라는 두 가지 기본적인 검색 경험을 제공합니다.

## 빠른 검색

![간략한 검색 결과](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/omnibox_new.jpg)

Tableau Server 또는 Tableau Cloud 사이트의 페이지 오른쪽 위에 있는 검색 표시줄을 클릭하여 검색에 액세스할 수 있습니다. 빠른 검색에서 입력을 시작하면 입력한 문자에 해당하는 콘텐츠 제안이 동적으로 렌더링됩니다. 빠른 검색은 쿼리 용어를 콘텐츠 제목 또는 소유자 필드의 키워드와 일치시키고 품질, 인기도 및 관련성 신호의 조합을 통해 결과의 순위를 매겨 찾고 있는 콘텐츠를 결과 페이지의 맨 위에 표시할 가능성을 높입니다. 이러한 결과를 클릭하여 콘텐츠로 직접 이동하거나 Enter 키를 눌러 검색 결과 페이지로 이동할 수 있습니다.

검색 표시줄을 클릭하면 이전에 입력한 쿼리와 최근에 본 콘텐츠의 소유자에 해당하는 콘텐츠 소유자 및 콘텐츠 유형 일부에 대한 빠른 링크 단추도 표시됩니다. 빠른 링크 단추를 클릭하면 방금 클릭한 단추의 범위가 적용된 검색 결과 페이지로 이동합니다. 거기에서 해당 범위가 적용된 상태로 검색을 입력할 수 있습니다.

## 전체 검색

빠른 검색 경험에서 검색 결과 페이지로 이동하면 전체 검색 경험이 시작됩니다. 기본적으로 결과는 콘텐츠 유형에 따라 그리드와 목록 뷰의 조합인 혼합 뷰에 표시됩니다.

![전체 검색 결과 페이지](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/quick_search_overview.png)

결과가 표시되는 방식을 변경하려면 표시 형식 > 목록 뷰를 선택합니다. 목록 뷰는 결과당 더 많은 필드 메타데이터를 제공합니다.

![필터 단추](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/search_filters_toggle.png)

전체, 뷰, 통합 문서 및 데이터 원본과 같은 콘텐츠 유형을 기준으로 결과를 필터링할 수 있습니다. 결과 위에 있는 다른 필터를 사용하여 검색 결과를 추가로 조정할 수 있습니다. 지정된 콘텐츠 유형에 대해 더 많은 결과를 표시하려면 모두 보기를 클릭하거나 콘텐츠 유형 메뉴에서 특정 콘텐츠 유형을 선택합니다. 단일 콘텐츠 유형 뷰에 있는 경우에는 정렬 기준 옵션을 변경할 수도 있습니다. 기본적으로 결과는 다양한 사용량, 수량 및 개인화 특성을 기준으로 결과의 순위를 지정하는 관련성순으로 정렬됩니다. 일부 콘텐츠 유형은 콘텐츠 항목 뷰의 빈도 및 최신성을 사용하여 결과의 순서를 지정하는 인기도순으로도 정렬할 수 있습니다. 데이터 원본, 테이블 및 개체 그리고 데이터베이스 및 파일의 경우 인기도순으로 정렬하면 연결된 통합 문서의 수를 기준으로 결과가 정렬됩니다.  
![지우기 옵션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/nav_filter3.png)

Tableau Catalog 사용자는 Catalog로의 수집이 완료되기 전에 내장되지 않은 데이터베이스 및 테이블에 대한 검색 결과를 볼 수 있습니다. 이때 빠른 검색 결과에서 이 항목을 클릭하면 "부분 결과를 표시하는 중입니다…" 경고 메시지가 표시됩니다. 검색 결과 페이지를 검토하는 경우 Catalog로의 수집이 완료되기 전까지 항목이 회색으로 표시됩니다.

Tableau 검색 활용 방법에 대한 팁을 찾으려면 다음을 참조하십시오.[](https://www.tableau.com/ko-kr/blog/evolution-tableau-search-and-best-practices-finding-relevant-content)

[블로그: Tableau 검색 기능의 발전 및 관련 콘텐츠를 찾기 위한 모범 사례(영문)](https://www.tableau.com/ko-kr/blog/evolution-tableau-search-and-best-practices-finding-relevant-content)
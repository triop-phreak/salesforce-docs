---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dd5bbe17cb4a18846416ad8eecb6aaa4191a65bbe1e8ca07267d51d824c3e6b
title: 큐브 데이터 원본 계층 드릴다운 및 드릴업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/buildmanual_multidimensional_drilldown.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/buildmanual_multidimensional_drilldown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7478df4dec2f8d0189c5d0179542694dbdb8b361589a2fcf048876a9818dd859
description: Drill up and down through cube data source hierarchies to navigate levels of detail.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 큐브 데이터 원본 계층 드릴다운 및 드릴업

**참고**: 다음은 특정 다차원 데이터 원본에만 적용됩니다.

다차원(큐브) 데이터 원본에는 계층이 포함되어 있습니다. 편리한 계층 탐색 방법 중 하나는 드릴다운 또는 드릴업입니다. 예를 들어 여러 연도의 매출 합계를 검토하는 경우 드릴다운하여 각 연도의 모든 월 매출을 볼 수 있습니다. 또는 모든 월의 매출 합계를 검토하는 경우 드릴업하여 각 연도의 매출을 볼 수 있습니다.

## 큐브 데이터 원본의 계층

**큐브 데이터 원본에 연결되어 있으면 Tableau에서 계층을 만들거나 사용자 지정할 수 없습니다**. Tableau에서 큐브에 연결하기 **전에** 큐브에서 먼저 계층을 만들어야 합니다.

계층은 데이터 패널에서 다음과 같은 아이콘과 함께 나타납니다. ![cube\_hierarchy1.png](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/cube_hierarchy1.png)

아래에서 계층의 예를 볼 수 있습니다.

![Category(범주), Subcategory(하위 범주) 및 Product Name(제품 이름)이 확장된 Product Category(제품 카테고리) 계층입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/cube_hierarchy2.1.png)

**참고**: 계층의 일부인 필드에서만 드릴업 또는 드릴다운할 수 있습니다.

## 계층의 **모든** 차원 멤버에 대한 드릴업 및 드릴다운

계층의 모든 차원 멤버에 대해 드릴업하거나 드릴다운하려면

- 열 또는 행 선반이나 마크 카드에서 더하기 기호(+)를 클릭하여 필드를 드릴다운하거나 빼기 기호(-)를 클릭하여 드릴업합니다.
    
    ![ 계층의 모든 차원 멤버에 대해 드릴업하거나 드릴다운합니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/cube_hierarchy5.gif)

## 계층의 **개별** 차원 멤버에 대한 드릴업 및 드릴다운

계층의 개별 차원 멤버에 대해 드릴다운하거나 드릴업하려면

- 테이블 머리글을 마우스 오른쪽 단추로 클릭하고 드릴다운 또는 드릴업을 선택합니다.
    
    ![계층의 개별 차원 멤버에 대해 드릴다운하거나 드릴업합니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/cube_hierarchy6.gif)
    
    이 경우 지정된 수준의 모든 멤버를 표시하는 대신 특정 멤버만 표시하기 때문에 비균일 드릴다운이라고도 합니다.
    
    예를 들어 아래에서 모든 차원 멤버에 대한 드릴다운과 개별 차원 멤버에 대한 드릴다운 간의 차이점을 확인할 수 있습니다.
    
    **개별 차원 멤버: Bikes**
    
    ![제품 범주 및 하위 범주별로 매출 금액을 분류한 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/cube_hierarchy3.png)
    
    **모든 차원 멤버**
    
    ![제품 하위 범주별로 매출 금액을 분류한 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/cube_hierarchy4.png)

비균일 드릴다운을 사용하는 한 가지 이유는 데이터 원본에 불규칙 계층(비대칭 레이아웃)이 있는 경우입니다. 특정 멤버의 하위 항목만 표시할 수도 있습니다.

**참고**: 드릴다운 및 드릴업하면 데이터가 필터링됩니다.
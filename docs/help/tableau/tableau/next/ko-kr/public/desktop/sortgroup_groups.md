---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: daad563f220463b4048baaabe58dfe6ae4e5dd1c4b9a36b3bc387c1cb385f534
title: 데이터를 그룹화하여 데이터 오류 해결 또는 차원 멤버 결합
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ko-kr/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f75fb24c7f943bab51aef4b3827f954d25ae59fb25a67414824f2a945c8a5fb7
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터를 그룹화하여 데이터 오류 해결 또는 차원 멤버 결합

그룹을 사용하여 데이터 오류를 해결(예: "CA" 및 "California" 결합)하거나 차원 멤버를 결합(예: "East" 및 "West" 지역 결합)하는 경우 가장 쉬운 옵션은 뷰에서 머리글을 선택하는 것입니다.

1. 키보드에서 Ctrl 키 또는 Shift 키를 누른 상태로 뷰에서 여러 머리글을 선택합니다. Mac의 경우 Command 키를 누른 상태에서 선택합니다.
2. 그룹을 만들려면 다음 작업 중 하나를 수행합니다.
    
    - Tableau Desktop에서 툴바에 있는 그룹 단추 ![클립 모양의 첨부 아이콘과 상황에 맞는 메뉴 아이콘입니다.](/tableau/next/ko-kr/public/desktop/ko-kr/Img/ad-hoc1.png)를 클릭하고 마우스 오른쪽 단추를 클릭한 후 그룹을 선택하거나 도구 설명에서 그룹 아이콘을 클릭합니다.
    - Tableau Server 또는 Tableau Cloud에서는 도구 설명에서 그룹 아이콘을 클릭합니다.
    
    ![2개의 행과 3개의 열로 구성된 막대 차트입니다. 첫 번째 열은 하위 범주로 레이블이 지정되고 액세서리, 가전 제품, 미술품, 바인더 값이 포함됩니다.](/tableau/next/ko-kr/public/desktop/ko-kr/Img/ad-hoc2.png)

선택한 멤버가 단일 멤버로 결합됩니다. 이 예에서 이제 뷰에는 모든 Binders, Envelopes 및 Fasteners의 SUM(Sales)이 단일 마크로 표시됩니다. 결합된 멤버 이름을 사용하여 기본값이 자동으로 생성됩니다. 행 또는 열 선반의 차원이 새로 그룹화된 필드로 바뀝니다.

![두 개의 열로 구성된 막대 차트입니다. 첫 번째 열은 '하위 범주'로 레이블이 지정되어 있으며 제품의 하위 범주가 포함되어 있습니다. 두 번째 열은 '매출'로 표시되어 있으며 각 하위 범주의 매출 합계가 포함되어 있습니다.](/tableau/next/ko-kr/public/desktop/ko-kr/Img/ad-hoc3.png)
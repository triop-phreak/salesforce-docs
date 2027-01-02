---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 742fe8edde68765cc33731fe031261397a4e82dfbcaf62be909961766496a52f
title: 마크 이동
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb2863d6a4480e054b8d65ae216f1c80f72494d3709bfe896123635b81ad8e9f
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마크 이동

많은 마크가 포함된 이중 축 뷰에서 일부 마크가 다른 마크로 가려져 뷰에서 세부 정보를 확인하기 어려울 수 있습니다. Tableau는 선택한 마크를 선택한 축에 따라 앞쪽이나 뒤쪽으로 이동할 수 있는 **마크 이동** 옵션을 제공합니다.

마크를 앞쪽이나 뒤쪽으로 이동하려면 축 중 하나를 마우스 오른쪽 단추로 클릭하고 다음 옵션 중 하나를 선택합니다.

- 맨 앞으로 마크 이동
- 맨 뒤로 마크 이동

### 예 - 앞쪽으로 마크 이동

이 예에서는 이중 축에 원 마크 유형을 사용하며 각 범주에 대해 부서의 매출과 수익을 표시하는 뷰가 있다고 가정합니다.

각 마크의 모양은 매출과 수익을 나타내고 범주는 색상으로 인코딩됩니다. 오른쪽 축은 매출 마크를 나타내고 왼쪽 축은 수익 마크를 나타냅니다.

수익 마크가 앞쪽에 있기 때문에 Office Supplies 범주에서 매출 마크를 확인하기 어렵습니다.

매출 마크를 수익 마크 앞쪽으로 이동하려면 다음을 수행합니다.

1. 매출 축을 마우스 오른쪽 단추로 클릭합니다.
2. 상황에 맞는 메뉴에서 맨 앞으로 마크 이동을 선택합니다.
    
    !['맨 앞으로 마크 이동' 옵션이 선택된 축의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/movemarks_front.png)
    
    매출 마크를 앞쪽으로 이동하면 이전에는 거의 알아보기 힘들었던 rubber bands 매출are below $100,000가 확실히 표시됩니다.
    
    ![제품 및 하위 제품 라인별로 분류된 수익 및 매출 데이터를 표시하는 분산형 차트와 버블 차트입니다. 사무용품에 대한 구체적인 수치를 강조하는 설명선 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/movemarks_front2.png)
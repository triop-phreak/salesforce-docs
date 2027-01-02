---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acc5affd4e536aaaf6d051204352670ffeee046e857795047a760e15bb54f2a5
title: 범례 하이라이트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75cf486377d84c2f4495f6e7ed23a7d6cb6082745be2d511496d78fd100623ce
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 범례 하이라이트

범례 하이라이트를 사용하여 뷰의 특정 마크에 사용자가 집중하게 만들 수 있습니다. 범례 하이라이트를 설정하면 범례 항목과 연결된 마크는 하이라이트되고 다른 마크는 흐리게 표시됩니다.

단방향 ![하이라이터 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/oneway_highlight_icon.png) 또는 양방향 ![펜 모양의 양방향 하이라이트 아이콘으로, 그 아래에 선이 그려져 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/twoway_highlight_icon.png) 하이라이트를 사용하도록 설정하여 뷰에서 마크를 하이라이트할 수 있습니다. 범례 위에 있는 아이콘은 사용 중인 모드를 나타냅니다.

- 단방향 하이라이트를 사용하면 범례의 값을 사용하여 마크를 하이라이트할 수 있습니다.
- 양방향 하이라이트를 사용하면 범례 또는 뷰를 사용하여 마크를 하이라이트할 수 있습니다. 이 옵션이 기본값입니다. 뷰에서 마크를 하이라이트하면 범례에서 해당하는 멤버도 하이라이트됩니다.

툴바에서 통합 문서 또는 시트에 대한 하이라이트를 해제할 수도 있습니다. 이 동작은 범례에서 하이라이트 아이콘을 숨깁니다. 툴바 하이라이트 옵션 사용에 대한 자세한 내용은 [하이라이트 툴바 단추](https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight_toolbar.htm)를 참조하십시오.

이 예에서 아래 뷰는 여러 제품에 대한 주문 수량과 수익 간의 관계를 보여 줍니다. 왼쪽 뷰는 색상 범례에 대한 표준 기능을 사용하며 배송 형태에 따라 모든 마크에 색상이 지정되어 있습니다. 오른쪽 뷰는 범례 하이라이트를 사용하여 Second Class 배송을 통해 배송된 제품이 강조 표시되어 있습니다.

<table><tbody><tr><td style="text-align: left;"><b>일반 색상 범례</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>색상 범례 하이라이트 사용</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/legend_highlight3.png" alt="배송 형태에 따라 모든 마크의 색상이 지정된 비주얼리제이션의 표준 색상 범례입니다."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/legend_highlight4.png" alt="비주얼리제이션의 범례에 색상 범례 하이라이트를 사용하여 이등석 배송으로 납품되는 제품에 대한 관심을 끌 수 있습니다."></td></tr></tbody></table>

범례 카드 메뉴를 사용하여 범례 하이라이트와 일반 모드를 쉽게 전환할 수 있습니다. 색상 범례의 경우 하이라이트할 방식을 설정하면 색상표에 하이라이트 색상을 할당할 수 있습니다. 이전 색상이 하이라이트 색상으로 바뀝니다.

## 범례 하이라이트 설정

1. 범례 위에 있는 하이라이트 단추 ![하이라이터 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/symbol_highlight.png)를 클릭합니다.
    
    Tableau Desktop을 사용하는 경우 범례 카드 메뉴에서 선택된 항목 하이라이트를 선택하여 범례 하이라이트를 설정할 수도 있습니다.
    
    이 예에서는 색상 범례를 사용하는 하이라이트를 보여 줍니다. 색상 범례 하이라이트는 기본적으로 설정됩니다.
    
    ![색상 범례의 하이라이터 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/highlight8.png)
2. 색상 범례에서 항목을 선택합니다.
    
    범례 하이라이트를 설정한 후에는 색상 범례의 다른 항목을 선택하여 뷰에서 특정 데이터를 집중적으로 확인할 수 있습니다. 범례 하이라이트가 설정된 경우 하이라이트 동작이 만들어지고 동작 대화 상자에서 수정할 수 있습니다.

## 범례 하이라이트 해제

범례 위에 있는 하이라이트 단추 ![하이라이터 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/symbol_highlight.png)를 클릭합니다. 이렇게 하면 하이라이트가 단방향으로 변경되고 범례를 사용하여 뷰에서 일치하는 마크를 하이라이트할 수 있습니다.

### Tableau Desktop에서 범례 하이라이트

Tableau Desktop을 사용하는 경우 범례 카드 메뉴에서 선택된 항목 하이라이트를 선택하여 범례 하이라이트를 해제할 수도 있습니다. 범례 하이라이트를 해제하면 동작 대화 상자에서 해당 동작이 제거됩니다.

뷰의 하이라이트 방식을 설정하고 범례 하이라이트 모드를 해제해도 특정 멤버를 하이라이트된 상태로 유지하려는 경우 기존 색상표에 하이라이트 색상을 할당할 수 있습니다. 원래 색상 범례는 삭제되고 하이라이트 색상이 범례의 새 색상표가 됩니다.

색상표에 하이라이트 색상을 할당하려면 색상 범례 카드 메뉴에서 색상표에 하이라이트 색상 할당을 선택합니다.

![색상표에 하이라이트 색상을 할당하는 옵션이 있는 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/highlight6.png)
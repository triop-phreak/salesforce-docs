---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 442bb5cd6cdce45476d1865565649a1436bc970e42dc8c3715f95297e0346a2b
title: 컨텍스트에 맞는 데이터 요소 하이라이트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/actions_highlight_highlighter.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight_highlighter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 801a46340e5118f081405ffb97428d00f5728e5d6543a54a31ada2a3f4ac1662
description: Use the highlighter to interactively search and emphasize specific marks while keeping view context.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 컨텍스트에 맞는 데이터 요소 하이라이트

많은 양의 데이터가 있는 뷰로 작업할 때 대화식으로 데이터를 탐색하여 뷰에 마크가 표시되는 컨텍스트를 유지하면서 특정 마크 또는 마크 그룹을 하이라이트하고 싶을 수 있습니다.

이렇게 하려면 뷰에 포함되어 있으며 세부 수준에 영향을 미치는 하나 이상의 불연속형 필드에 대한 하이라이터를 설정하면 됩니다. 자세한 내용은 [차원이 뷰의 세부 수준에 영향을 미치는 방식](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm#DimLOD)을 참조하십시오.

키워드를 사용하여 일치하는 데이터 요소를 검색할 수 있습니다. 키워드 검색과 완전히 또는 부분적으로 일치하는 마크가 즉시 하이라이터로 하이라이트됩니다. 뷰의 기초 데이터 원본을 업데이트하는 경우 하이라이터로 표시된 데이터도 자동으로 업데이트됩니다.

아래 예에서 College 필드에 하이라이터가 설정되어 있습니다. Public에 대한 부분 키워드 검색을 입력하면 일치할 수 있는 항목 두 개가 반환됩니다. 뷰에서는 부분 검색과 일치하는 마크 그룹이 하이라이트됩니다. 즉, Public Affairs 및 Public Health가 하이라이트됩니다.

![Tableau 워크시트의 데이터 하이라이터입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/highlight_datahighlighter.png)

뷰에서 필요한 개수만큼 불연속형 필드에 대한 하이라이터를 설정할 수 있습니다. 하지만 한 번에 한 값만 사용하여 하이라이트를 적용할 수 있습니다. 대시보드 또는 스토리에 하이라이트 옵션을 포함하려는 경우 대시보드에 워크시트를 추가하기 전에 워크시트에서 해당 옵션을 사용하도록 설정하거나 대시보드에서 워크시트를 선택한 다음 상단 메뉴에서 분석 > 하이라이터를 선택하여 목록의 필드에서 선택합니다.

**Tableau Desktop만 해당**: 하이라이터 카드를 설정한 후 해당 서식을 변경하려면 서식 > 하이라이터를 선택합니다.

대시보드의 전체 워크시트에 동일한 필드가 포함되어 있는 경우 하이라이터가 전체 워크시트에 적용됩니다. 동일한 필드를 찾을 수 없는 경우 하이라이트된 값의 일치 항목을 찾지 못하게 되고 해당 워크시트의 값은 흐리게 표시됩니다. 대시보드에 하이라이터 여러 개가 있는 경우 한 번에 한 하이라이터만 활성화할 수 있습니다. 즉, 마지막으로 사용된 하이라이터의 하이라이트가 표시됩니다.

## 하이라이트 설정

1. 뷰에 포함되어 있으며 뷰의 세부 수준에 영향을 미치는 불연속형 필드를 오른쪽 클릭합니다. 그런 다음 상황에 맞는 메뉴에서 하이라이터 표시를 선택합니다.
    
    ![하이라이터 표시 옵션이 있는 필드의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/show_highlighter1.png)
2. 하이라이터 대화 상자를 클릭하고 다음 중 하나를 수행합니다.

- 키워드를 입력하여 하이라이트할 일치하는 마크를 검색합니다.
- 부분 키워드를 입력하여 검색 텍스트를 포함하는 모든 관련 일치 항목을 검색합니다.
- 드롭다운 목록에서 항목을 선택합니다. 한 번에 한 항목만 선택할 수 있습니다.
- 드롭다운 목록에서 항목을 마우스오버하여 뷰에서 임시 분석 환경을 위해 마크를 하이라이트합니다.
    
    ![데이터 하이라이터 데모입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_highlighter_demo.gif)  
    위의 이미지를 클릭하면 애니메이션이 재생됩니다.

4. 다른 하이라이터를 추가하려면 1단계와 2단계를 반복합니다.
    
    하이라이트한 마크에 마크 레이블을 표시할 수도 있습니다. 마크 레이블을 설정하려면 마크 카드에서 레이블을 클릭하고 마크 레이블 표시 확인란을 선택하고 레이블 마크 섹션에서 하이라이트됨을 선택합니다.
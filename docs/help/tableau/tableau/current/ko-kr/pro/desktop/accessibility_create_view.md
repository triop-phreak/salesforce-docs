---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5595a1d520df73a6ea7dd64b9e22846c72d53d195bb7aba298433e5e9e232e5
title: 접근성을 위한 뷰 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/accessibility_create_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/accessibility_create_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42f28c5f3d93167a118cce85de392096975e54f326e6b0c7e20e36546f59e241
description: Author and publish WCAG-compliant accessible views in Tableau, including descriptive alt text and titles.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 접근성을 위한 뷰 작성

이 문서에서는 [접근성이 높은 뷰를 설계하기 위한 최상의 방법](https://help.tableau.com/current/pro/desktop/ko-kr/accessibility_best_practice.htm)에서 설명한 디자인 지침에 대해 보다 자세히 설명하고 Tableau Desktop에서 이러한 뷰를 생성하는 방법을 단계별로 설명합니다.

## 일반적인 단계

콘텐츠 작성자는 다음과 같은 일반 단계에 따라 WCAG(웹 콘텐츠 접근성 지침)를 준수하는 데 도움이 되는 뷰를 만들 수 있습니다.

**1단계:** 접근성 모범 사례에 따라 뷰를 작성합니다.

**2단계:** Tableau Server 또는 Tableau Cloud(버전 10.2 이상)에 뷰를 게시합니다.

**3단계:** 사용자가 Tableau Cloud 또는 Tableau Server에서 콘텐츠에 액세스할 수 있도록 링크를 공유하거나 뷰를 웹 페이지에 내장합니다.

모범 사례 지침을 사용하여 뷰를 만들면 뷰에 더 쉽게 액세스할 수 있습니다. 화면 읽기 프로그램에서 뷰가 제목과 설명이 있는 이미지로 처리됩니다.사용자는 키보드 탐색 기능을 사용하여 데이터 보기 패널을 열고 뷰의 기초 데이터에 액세스할 수 있습니다.

## 뷰 작성

Tableau에서 효과적인 뷰를 만들 때 적용되는 많은 원칙이 액세스 가능한 뷰를 만들 때에도 적용됩니다.액세스 가능한 뷰를 만들 때 주요한 차이점은 뷰에서 색상을 사용할 때 항상 다른 유형의 마크 인코딩을 제공해야 한다는 것입니다.또한 뷰에서 텍스트 가독성을 높여 뷰 및 해당 마크에 대한 컨텍스트를 제공할 수 있습니다.

### 간결함

접근성이 높은 뷰를 만들려면 간결함을 유지하십시오.간결함을 유지해야 사용자가 데이터의 관계와 상호 작용을 더 쉽게 알 수 있습니다.

뷰를 간결하게 만들려면 어떻게 해야 할까요?가장 관련성이 높고 중요한 데이터만 강조하십시오.뷰에서 마크　수를 줄여 반드시 필요한 마크만 표시해야 합니다.인지 과부하를 방지하기 위해 뷰의 세부 수준과 세밀성을 제한하십시오.

뷰를 디자인할 때 사용자가 뷰의 기초 데이터에 액세스한다는 것을 염두에 두십시오.데이터 보기 패널의 요약 탭에서 액세스하면 화면 읽기 프로그램이 뷰에 포함된 데이터를 읽게 됩니다.

간결함을 유지하기 위한 지침:

- [뷰의 마크 수 제한](#LimitMarks)
- [읽기 쉬운 뷰 방향 지정](#OrientForLegibility)
- [단일 뷰의 색상 및 모양 수 제한](#LimitColorsShapes)
- [필터를 사용하여 지정된 기간 동안 뷰의 마크 수 줄이기](#UseFiltersInViews)

#### 뷰의 마크 수 제한

뷰가 서버가 아닌 브라우저에서 렌더링되게 하려면 마크 수를 1000개 미만으로 유지하십시오.

**참고**: 클라이언트에서 렌더링되는 뷰는 서버에서 렌더링되는 뷰보다 더 쉽게 액세스할 수 있습니다.내장된 뷰가 브라우저에서 렌더링될 수 있도록 범례 및 필터에 있는 항목을 포함하여 뷰에 1,000개 미만의 마크가 있는지 확인하십시오.

Tableau Desktop에서 뷰를 작성할 때 창 왼쪽 아래에서 뷰에 있는 마크 수를 확인할 수 있습니다.

너무 많은 마크가 있는 뷰의 예

이 예에서는 20,000개가 넘는 마크가 있는 뷰를 보여 줍니다.이 뷰는 집계된 경우와 비교하여 데이터를 매우 높은 세부 수준으로 보여 줍니다.여러 개의 차원(Region, Category, Sub-Category)과 측정값(Sales, Profit, Profit per Order, Profit Ratio)이 뷰에 추가되어 있습니다.Product Name이 세부 정보에 있기 때문에 데이터 집합에 포함된 모든 제품에 대해 마크가 추가됩니다.

![2000개 이상의 마크가 있는 비주얼리제이션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_toomanymarks.png)

**훨씬 적은 마크가 있는 뷰의 예**

다음 예에서는 마크가 100개 미만인 접근성이 높은 뷰를 보여 줍니다.데이터를 집계하여 훨씬 낮은 세부 수준으로 보여 줍니다.뷰에 두 개의 차원(Region 및 Product Category)과 한 측정값(Sales)이 사용됩니다.

이러한 개념에 대한 자세한 내용은 [Tableau의 데이터 집계](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_aggregation.htm) 및 [차원이 뷰의 세부 수준에 영향을 미치는 방식](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm#DimLOD)을 참조하십시오.

![100개 미만의 마크가 있는 비주얼리제이션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_fewermarks.png)

다음과 같은 다양한 방법으로 마크 수를 제한할 수 있습니다.

- 뷰에 매우 자세한 세부 정보 수준을 표시하는 대신 집계된 데이터로 뷰를 만듭니다.마크 카드의 **세부 정보** 선반에 수천 개의 값을 포함하는 차원을 배치하지 마십시오.
- 뷰에서는 계층 구조를 사용할 수 없게 하면서 계층 구조인 차원을 사용하고 싶다면 해당 차원의 복사본을 사용하십시오.사용하려는 필드를 복사하여 복사된 차원 버전으로 뷰를 작성합니다.
    
    그러면 내장된 뷰에서 계층을 확장할 수 없게 됩니다. 그렇지 않고 계층을 확장할 수 있게 하면 뷰의 마크 수가 증가하여 뷰가 브라우저가 아닌 서버에서 렌더링될 수 있습니다.
    
    ![차원을 복제하는 메뉴 프로세스](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_nonhierarch_dimension.png)
    
    1. 계층 구조에서 차원을 마우스 오른쪽 단추로 클릭하고 복제를 선택합니다.차원 복사본이 나타납니다.
    2. 복사된 차원을 마우스 오른쪽 단추로 클릭하고 이름 바꾸기를 선택합니다.복사된 차원에 쉽게 알 수 있는 고유한 이름을 지정합니다.이제 해당 차원을 사용하여 뷰를 작성합니다.
- 뷰를 만드는 데 사용되는 측정값 및 차원의 수를 제한합니다.
    
    **접근성이 낮음**: 행에 ３개의 측정값이 있고 열에 ４개의 차원이 있는 뷰.필드가 많을수록 복잡한 뷰가 만들어집니다.
    
    ![행에 4개의 측정값이 있고 열에 3개의 차원이 있는 복잡한 뷰](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_toomanyfields.png)
    
    **접근성이 높음**: 열에 2개의 차원이 있고 행에 1개의 측정값이 있는 뷰.뷰의 필드 수가 더 적기 때문에 인지의 어려움이 줄어듭니다.
    
    ![열에 2개의 차원이 있고 행에 1개의 측정값이 있는 단순한 뷰](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_fewerfields_cbpalette.png)

#### 읽기 쉬운 뷰 방향 지정

가로 방향의 레이블과 머리글이 세로 방향의 레이블보다 읽기 쉽습니다.

**접근성이 낮음**: 이 예에서는 텍스트가 가로로 나타납니다.

![세로 레이블이 있는 세로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_verticalmarklabels.png)

**접근성이 높음**: 이 예에서는 텍스트가 가로로 나타날 수 있도록 뷰에 공백을 추가했습니다.

![가로 레이블이 있는 세로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_horizontalmarklabels.png)

뷰와 뷰의 머리글 및 레이블의 방향을 변경하려면 툴바에서 **바꾸기** 단추를 클릭하거나 레이블이 가로로 표시될 수 있도록 뷰의 크기를 조정합니다.이 예에서는 테이블의 크기를 조정했습니다.자세한 내용은 [테이블 및 셀 크기 조정](https://help.tableau.com/current/pro/desktop/ko-kr/formatting_resizetable.htm)을 참조하십시오.

![크기 조정 아이콘이 표시되고 확대된 세로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_resizeview.png)

#### 뷰의 색상 및 모양 수 제한

색상 또는 모양에서 차원을 표시하는 경우 사용자가 각각의 색상과 모양을 구분하고 중요한 패턴을 확인할 수 있도록 한 뷰에 10개가 넘는 색상 및 모양을 사용하지 마십시오.

**금지하는 작업**: 다음 예에서는 Product 유형에 10번째 마크를 적용한 후 라인 색상이 반복적으로 나타납니다.

![10개 마크 이후 색상이 반복되기 시작하는 10개 이상의 마크가 있는 복잡한 라인 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_toomanyshapesandcolors.png)

**권장하는 작업**: 다음 예에서는 한 번에 표시될 수 있는 마크 수를 제한하기 위해 필터가 사용되었습니다.따라서 뷰에서 색상 및 모양의 수가 10개를 넘지 않습니다.

![한 번에 10개 이하의 마크가 표시되도록 필터링된 마크가 있는 뷰](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_lessthan10marks.png)

#### 필터를 사용하여 뷰의 마크 수 줄이기

필터는 뷰의 마크 수를 제한하여 사용자에게 보여 주고 싶은 것만 표시하는 데 도움이 됩니다.필터 만들기에 대한 자세한 내용은 [뷰에서 데이터 필터링](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm)을 참조하십시오.

사용자가 뷰의 데이터를 제어할 수 있도록 다음과 같은 필터 모드를 표시할 수도 있습니다.Tableau에서 좀 더 접근성이 높은 뷰를 지원하는 필터 모드는 다음과 같습니다.

- **단일 값(목록)**: 라디오 단추가 있는 필터입니다.항목은 한 번에 하나만 선택할 수 있습니다.사용자에게 단일 값 필터를 제공하는 것이 뷰의 마크 수를 줄이는 좋은 방법입니다.
- **다중 값(목록)**: 동시에 선택할 수 있는 항목의 목록(확인란 포함)이 있는 필터입니다.다중 값 필터를 사용하면 한 번에 더 많은 마크를 표시할 수 있습니다.
    
    ![라디오 버튼이 있는 단일 값 목록과 확인란이 있는 다중 값 목록](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_filters_list.png)
- **단일 값(드롭다운)**: 항목의 드롭다운 목록이 있는 필터입니다.항목은 한 번에 하나만 선택할 수 있습니다.사용자에게 단일 값 필터를 제공하는 것이 뷰의 마크 수를 줄이는 좋은 방법입니다.
- **다중 값(드롭다운)**: 동시에 선택할 수 있는 항목의 드롭다운 목록이 있는 필터입니다.다중 값 필터를 사용하면 한 번에 더 많은 마크를 표시할 수 있습니다.
    
    ![단일 값 드롭다운 목록과 확인란이 있는 다중 값 드롭다운 목록](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_filters_dropdown.png)

필터를 표시하려면 필터로 사용할 필드를 마우스 오른쪽 단추로 클릭하고 필터 표시를 선택합니다.

![필터를 표시하는 옵션이 있는 주문 날짜의 하위 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_showfilter_date.png)

필터 모드를 선택하려면 필터의 드롭다운 메뉴에서 단일 값(목록), 단일 값(드롭다운), 다중 값(목록) 또는 다중 값(드롭다운) 필터를 선택합니다.

![단일 값 목록, 단일 값 드롭다운, 다중 값 목록 및 다중 값 드롭다운 옵션이 하이라이트된 드롭다운 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_selectfiltertype.png)

단일 값(목록) 또는 단일 값(드롭다운) 필터의 경우 필터에서 모두 옵션을 제거할 수 있습니다.필터의 드롭다운 메뉴에서 사용자 지정을 선택한 다음 "전체" 값 표시 옵션을 해제합니다.

다음 이미지에서는 필터의 **사용자 지정** 옵션을 보여 줍니다.

![필터 드롭다운 메뉴와 사용자 지정을 위한 하위 메뉴에 모든 값을 표시하는 옵션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_hideshowall.png)

워크시트에서 다중 필터를 사용하는 경우 다음 지침을 따르십시오.

- 뷰를 만들 때 브라우저를 최대 200%까지 확대하여 뷰의 모든 구성 요소가 의도한 대로 표시되는지 테스트하십시오.
- 워크시트에서 필터를 가로로 배치하지 마십시오.브라우저 창이 충분히 넓지 않은 경우 비주얼리제이션에서 필터 같은 뷰의 구성 요소가 겹치게 됩니다.
- 뷰에 필터를 추가한 후 위치를 바꾸지 마십시오.필터의 위치를 조정하거나 필터 순서를 변경하면 탭 순서가 변경될 수 있습니다.

이 예에서는 제품 카테고리에 대한 단일 값(목록) 필터와 제품 주문 날짜에 대한 다중 값(목록) 필터가 있는 뷰를 보여 줍니다.단일 값(목록) 필터에서는 한 번에 한 가지 제품 유형만 표시할 수 있습니다(모두가 숨겨짐).

![제품 카테고리에 대한 단일 값 목록 필터와 제품 주문 날짜에 대한 다중 값 목록 필터가 있는 뷰](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_filtertolimitmarks.png)

### 도움이 되는 추가 텍스트 표시

뷰에서 제목, 캡션 및 마크 레이블을 표시했는지 확인하십시오.제목 및 캡션을 편집하여 사용자가 뷰를 쉽게 이해할 수 있도록 더 많은 컨텍스트와 세부 정보를 제공할 수 있습니다.

- 뷰의 모든 개체에 정확하고 일관된 이름을 지정하십시오.
- 비주얼리제이션의 구성 요소가 어떤 관계에 있는지 설명하는 텍스트를 제공합니다.
- 의미 중복이 없도록 간결한 텍스트를 사용합니다.

데이터 패널에서 측정값 및 차원의 이름을 변경하여 뷰에서 필드 이름이 의미를 갖게 만들 수도 있습니다.

다음은 뷰에서 표시하고 편집할 수 있는 다양한 요소입니다.

- **제목(워크시트, 필터 및 범례)**.워크시트, 필터 및 범례에 대한 제목을 표시합니다.기본 제목 텍스트는 필터 또는 범례가 참조하는 시트 이름 또는 필드 이름입니다.모든 제목을 편집하여 추가 컨텍스트를 제공할 수 있습니다.
- **캡션(워크시트)**.워크시트에 캡션을 표시합니다.기본 캡션 텍스트는 뷰에 표시된 내용을 요약하여 보여 줍니다.이 텍스트를 추가하여 더 많은 컨텍스트를 제공할 수 있습니다.
- **레이블(마크 카드, 레이블 단추)**.기본적으로 레이블은 뷰에 표시되지 않기 때문에 표시하는 옵션을 선택해야 합니다.

**접근성이 낮음**: 이 예에서는 텍스트가 제한된 뷰를 보여 줍니다.워크시트 캡션, 마크 레이블, 설명적인 제목, 제목 영역의 뷰 관련 추가 텍스트 같은 많은 텍스트 요소가 표시되지 않았습니다.또한 필터 및 범례 제목을 더 많은 컨텍스트를 제공하도록 편집하지 않았습니다.

![제한된 텍스트가 있는 버블 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_lackoftext.png)

**접근성이 높음**: 이 예에서는 더 많은 상세 정보와 컨텍스트를 제공하도록 많은 텍스트 요소가 표시된 동일한 뷰를 보여 줍니다.워크시트에 제목과 캡션이 표시되었습니다.워크시트 제목은 뷰에 데이터가 나타나는 방식을 설명하는 텍스트를 포함하도록 편집되었습니다.워크시트 캡션은 Tableau에서 자동으로 생성된 기본 요약 텍스트를 포함합니다.범례 제목은 이 뷰에서 의미가 있도록 편집되었습니다.마크 레이블이 Profit 값을 표시하므로 사용자가 색상에만 의존하지 않습니다.

![세부 정보를 제공하는 제목과 캡션이 추가된 버블 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_helptextbulbblechart.png)

유사한 데이터를 표시하는 이 예의 텍스트 테이블 뷰와 같이 텍스트만 표시하는 뷰를 작성할 수도 있습니다.

![6개의 열과 하나의 필터가 있는 텍스트 테이블](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_table.png)

워크시트의 제목 및 캡션을 표시하고 편집하려면

1. 워크시트 > 제목 표시를 선택한 다음 워크시트 > 캡션 표시를 선택합니다.
    
    ![제목과 캡션을 표시하도록 옆에 확인 표시가 있는 워크시트 드롭다운 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_showtitlescaptions.png)
2. 뷰 맨 위에 있는 제목 상자에서 드롭다운 메뉴를 클릭한 다음 **제목 편집**을 클릭합니다.
    
    ![제목 편집이 하이라이트된 제목 드롭다운 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_editworksheettitle.png)
    
    텍스트 영역에 텍스트를 입력하고 서식을 지정한 다음 **확인**을 클릭합니다.마크업 텍스트와 함께 텍스트를 추가하거나 마크업 텍스트를 바꿀 수 있습니다.
3. 캡션 상자에서 드롭다운 메뉴를 클릭한 다음 **캡션 편집**을 클릭합니다.
    
    ![캡션 편집이 하이라이트된 캡션 드롭다운 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_editcaption.png)
    
    텍스트 영역에 텍스트를 입력하고 서식을 지정한 다음 드롭다운 메뉴를 클릭하고 **확인**을 클릭합니다.기본 텍스트와 함께 텍스트를 추가하거나 기본 텍스트를 바꿀 수 있습니다.

뷰에 마크 레이블을 표시하려면

- 마크 카드에서 **레이블**을 클릭한 다음 **마크 레이블 표시**를 클릭합니다.
    
    ![레이블 메뉴 메뉴가 확장되고 마크 레이블 표시 확인란이 선택된 마크 카드](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_showmarklabels.png)

데이터 패널에서 필드 이름을 편집하려면

1. 차원 또는 측정값을 마우스 오른쪽 단추로 클릭한 다음 **이름 바꾸기**를 클릭합니다.
    
    ![필드명을 바꾸는 옵션이 표시된 필드 옵션 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_renamefield.png)
2. 이름을 편집하고 Enter 키를 누릅니다.
    
    자세한 내용은 [필드명 바꾸기](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm#Rename)를 참조하십시오.

필터 또는 범례 제목을 편집하려면

범례 및 필터에는 용도를 명확하게 설명하는 텍스트를 연결해야 합니다.필터 및 범례의 기능을 나타내도록 제목을 편집합니다.워크시트 제목 또는 캡션에서 제공하는 모든 지침에서 필터를 이름으로 나타내십시오.

1. 필터의 드롭다운 메뉴를 클릭한 다음 제목 편집을 클릭합니다.
    
    ![필터 제목 편집 옵션이 표시된 필터의 드롭다운 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_editfiltertitle.png)
2. 텍스트를 편집한 다음 **확인**을 선택합니다.
    
    ![제목, 글꼴, 크기 및 글꼴 스타일을 변경하는 옵션이 있는 제목 서식 편집 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_editfiltertitle2.png)

#### 글꼴 크기  

텍스트의 글꼴 크기를 늘리면 접근성을 높일 수 있습니다.서식 > 통합 문서를 선택하여 전체 통합 문서의 기본 텍스트 크기를 변경합니다.자세한 내용은 [작업 서식 지정](https://help.tableau.com/current/pro/desktop/ko-kr/formatting.htm)을 참조하십시오.  
  
![Tableau에 있는 통합 문서 서식 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_wkbkformat1.png)![Tableau Desktop의 통합 문서 수준에 있는 글꼴 서식 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_wkbkformat2_defaults.png)  

또한 워크시트 수준에서 글꼴 크기를 변경할 수도 있습니다.

### 보다 설명적인 방식으로 대체 텍스트 편집(Tableau Cloud 및 Tableau Desktop)

Tableau Cloud 23.2 및 Tableau Desktop 23.3부터 Tableau에서 자동 생성된 대체 텍스트를 사용자 지정하여 대상 사용자에게 도움이 될 수 있도록 더 설명적이고 의미 있게 만들 수 있습니다.대체 텍스트는 웹 페이지에 표시되는 이미지의 모양이나 기능을 설명하는 텍스트이며, 화면 읽기 프로그램에서 소리 내 읽어줍니다.이 텍스트는 웹 페이지의 코드 내에 구현되어 있으며 비주얼리제이션에는 표시되지는 않습니다.

대시보드에서는 상황에 맞는 메뉴를 통해 대체 텍스트 편집기에 액세스할 수 있습니다.

1. 비주얼리제이션을 눌러서 선택하고 기타 옵션 메뉴를 확장한 다음 접근성을 선택합니다.
2. 대체 텍스트 설명 상자에서 대체 텍스트를 업데이트한 다음 확인을 선택합니다.  
      
    ![대시보드에서 비주얼리제이션에 대체 텍스트를 추가하는 프로세스](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/accessibility_dashboard_alttext.gif)

워크시트에서는 툴바나 데이터 가이드 패널을 통해 대체 텍스트 편집기에 액세스할 수 있습니다.

툴바에서:  

1. 워크시트를 선택하고 접근성을 선택합니다.
2. 대체 텍스트 설명 상자에서 대체 텍스트를 업데이트한 다음 확인을 선택합니다.

데이터 가이드 패널에서:

1. 작성 모드에서 데이터 가이드 ![표지판 기호로 표현된 데이터 가이드 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dataguideicon.png) 아이콘을 클릭하여 데이터 가이드 패널을 엽니다.
2. 접근성에서 대체 텍스트 편집을 선택합니다.  
      
    ![대체 텍스트를 편집할 수 있는 데이터 가이드 패널의 접근성 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/accessibility_alttext.png)
3. 대체 텍스트 설명 상자에서 대체 텍스트를 업데이트한 다음 확인을 선택합니다.

**참고:** 대체 텍스트를 편집하려면 작성 모드에 있어야 합니다.데이터 가이드에 대한 액세스 권한이 없으면 관리자에게 문의하십시오.관리자가 조직의 데이터 가이드를 숨겼을 수 있습니다.

## 마크 알림 제어

사용자가 뷰의 마크를 탐색할 때 화면 읽기 프로그램이 읽는 정보를 선택할 수 있습니다.이를 통해 세부 수준을 사용자 지정하고 대상에게 더 맞춤화된 경험을 제공할 수 있습니다.

### 마크 메타데이터 알림(기본값)

기본적으로 화면 읽기 프로그램은 마크의 메타데이터를 알려 주고, 메타데이터에는 필드명과 선택한 마크의 해당 값이 포함됩니다.이 설정을 사용하면 뷰에 대한 도구 설명을 구성하지 않은 경우에도 데이터에 액세스할 수 있습니다.

### 도구 설명 콘텐츠 알림

이 설정을 변경하여 화면 읽기 프로그램이 원시 메타데이터 대신 도구 설명의 콘텐츠를 읽도록 할 수 있습니다.필드 목록보다 이해하기 쉬운 서술이나 특정 컨텍스트를 제공하기 위해 도구 설명을 사용자 지정한 경우 이 방법을 선택하는 것이 가장 좋습니다.

예를 들어 맵 뷰의 경우 도구 설명 알림이 더 이해하기 쉽습니다.맵 메타데이터에는 위도 및 경도 좌표가 포함되는 경우가 많은데, 보조 기술로 소리 내 읽을 경우 이러한 좌표를 따라가기 어려울 수 있습니다.도구 설명을 사용자 지정하지 않은 경우에도 이 옵션을 선택하면 일반적으로 맵 사용자에게 더 읽기 쉽고 의미 있는 환경을 제공할 수 있습니다.

워크시트에서는 툴바나 데이터 가이드 패널을 통해 화면 읽기 프로그램이 소리 내 읽을 콘텐츠를 변경할 수 있습니다.

툴바에서:  

1. 워크시트를 선택하고 접근성을 선택합니다.
2. 마크의 대체 텍스트에 마크 도구 설명을 사용합니다 옆의 확인란을 선택한 다음 확인을 선택합니다.  
      
    ![비주얼리제이션 대체 텍스트를 사용자 지정하는 옵션과 마크의 대체 텍스트에 마크 도구 설명을 사용하는 확인란을 보여주는 접근성 대화 상자입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_mark_tooltips.png)

데이터 가이드 패널에서:

1. 작성 모드에서 데이터 가이드 ![표지판 기호로 표현된 데이터 가이드 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dataguideicon.png) 아이콘을 클릭하여 데이터 가이드 패널을 엽니다.
2. 접근성에서 대체 텍스트 편집을 선택합니다.
3. 마크의 대체 텍스트에 마크 도구 설명을 사용합니다 옆의 확인란을 선택한 다음 확인을 선택합니다.

**참고**: 접근성 설정에서 도구 설명을 사용하는 옵션이 비활성화된 경우(회색으로 표시됨), 해당 워크시트에서 도구 설명을 사용할 수 없음을 의미합니다.보조 기술이 도구 설명 콘텐츠를 읽도록 하려면 먼저 비주얼리제이션에 도구 설명을 사용하도록 설정해야 합니다.

## 신중한 색상 사용 및 대비 제공

마크 카드의 색상에 배치되는 필드의 유형에 따라 다양한 색상표를 사용할 수 있습니다.사용하는 모든 색상표에서 충분한 대비를 제공하고 명암 스펙트럼상에서 서로 구분되는 색상을 할당했는지 확인하십시오.

- 차원(불연속형)의 경우 권장 방법은 색맹 색상표를 사용하는 것입니다.서로 다른 차원 값에 할당되는 색상을 조정해야 할 수도 있습니다.충분한 대비를 제공하고 명암 스펙트럼상에서 서로 구분되는 색상을 할당하십시오.단색화법의 경우 **시애틀의 회색** 색상표를 **단계별 색상**을 5로 설정하여 보십시오.
- 측정값(연속형)의 경우 파란색 또는 주황색-파란색 다중 색상표를 단계별 색상 옵션을 5로 설정해 보십시오.사용되는 단계 수를 조정해야 할 수도 있습니다.단색화법의 경우 **회색** 색상표를 **단계별 색상**을 5로 설정하는 것이 좋습니다.

텍스트 색상에 대한 일반적인 지침은 텍스트 및 텍스트 이미지의 시각적 표현이 최소 4.5:1(큰 텍스트의 경우 3:1)의 대비 비율을 갖는 것입니다.Tableau의 기본 색상 서식은 이러한 사전 기술된 대비 비율을 따릅니다.[대비 분석](https://www.paciellogroup.com/resources/contrastanalyser/) 도구를 사용하여 텍스트 색상과 배경색의 대비 비율을 테스트할 수 있습니다.

**중요**: 뷰에서 색상을 사용하는 경우 마크에 대해 다른 유형의 인코딩(예: 레이블, 크기, 모양 및 위치)도 제공해야 합니다.마크의 차이점을 전달하기 위해 색상에만 의존하지 마십시오.

#### 색상의 차원

**접근성이 낮음**: 이 뷰에서는 Tableau 20 색상표로 설정된 색상에 배치된 불연속형 차원의 예를 보여 줍니다.라인 경로는 유용한 위치 정보를 제공하지만 색상은 라인 마크 간의 차이점을 잘 보여 주지 못합니다.

![Tableau 20 색상표로 설정된 마크 카드의 색상에 불연속형 차원이 배치된 뷰](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_confusingcolor.png)

**접근성이 높음**: 다음 예에서는 색맹 색상표가 사용됩니다.색상에 나타내는 대상을 강조하기 위해 모양도 사용됩니다.

![색맹 색상표로 설정된 마크 카드의 색상에 불연속형 차원이 배치된 뷰.색상에 나타내는 대상을 강조하기 위해 모양에 차원도 배치되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_lessthan10marks.png)

#### 색상의 측정값

**접근성이 낮음**: 이 뷰에서는 파란색-청록색 색상표와 그라데이션 색상으로 설정된 색상에 연속형 측정값을 배치한 예를 보여 줍니다.이 뷰는 색상 간에서 충분한 대비를 제공하지 않으며 명암 스펙트럼상에서 대비가 부족합니다.크기를 사용하면 이 뷰를 이해하는 데 도움이 되지만 이 색상표는 색각 장애가 있는 사람들이 마크 간의 대비 차이를 알기 어렵게 만들 수 있습니다.

![파란색-청록색 색상표를 사용하는 버블 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_bubble_notgoodcolor.png)

**접근성이 높음**: 이 뷰에서는 주황색-파란색 다중 색상표와 단계별 색상을 사용합니다.이 색상표는 마크 간에서 향상된 대비를 제공합니다.

![단계별 색상이 있는 주황색-파란색 다중 색상표를 사용하는 버블 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_bubble_goodcolor.png)

색상표를 선택하려면

뷰의 색상에 측정값 또는 차원이 이미 있어야 이 옵션을 사용할 수 있습니다.

1. 마크 카드의 **색상**을 클릭한 다음 색상 편집을 클릭합니다.
2. 색상표 선택에서 드롭다운 화살표를 클릭하여 색상표를 선택합니다.
    
    이 예에서는 색맹 색상표를 선택하는 것을 보여 줍니다.
    
    ![마크 카드의 색상 편집 메뉴에 표시되는 색맹 색상표](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_colorblindpalette.png)
    
    색맹 색상표의 경우 **색상표 할당**을 클릭한 다음 확인을 클릭합니다.그렇지 않은 경우 **확인**을 클릭합니다.
    
    값의 색상을 변경하려면
    
    1. 왼쪽에 있는 데이터 항목 선택에서 값을 클릭합니다.
    2. 오른쪽에 있는 색상표에서 새 색상을 클릭합니다.견본을 마우스오버하여 색상을 확인합니다.변경하려는 모든 값에 대해 이 과정을 반복합니다.
    3. 확인을 클릭하여 색상 편집 대화 상자를 종료합니다.
    
    다음 예에서는 단계별 색상이 5단계로 설정된 주황색-파란색 다중 색상표를 보여 줍니다.
    
    ![단계별 색상이 5단계로 설정된 주황색-파란색 다중 색상표](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_orangebluepalette.png)
3. 색맹 색상표의 경우 **색상표 할당**을 클릭한 다음 확인을 클릭합니다.그렇지 않은 경우 **확인**을 클릭합니다.
    
    색상 및 색상표에 대한 자세한 내용은 [색상 속성](https://help.tableau.com/current/pro/desktop/ko-kr/viewparts_marks_markproperties.htm#ColorProp)을 참조하십시오.

### 색상 이외의 시각적 큐 제공: 위치, 크기 및 모양

필드 값에 대해 색상을 사용하는 경우 마크에 대해 다른 유형의 인코딩(예: [레이블](#UseText), 위치, 크기 및 모양)을 제공해야 합니다.동일한 필드 값에 대해 위치, 크기 또는 모양을 사용하여 마크 간의 차이점을 강조합니다.이러한 메커니즘은 모두 사용자에게 데이터와 관련된 정보를 전달합니다.

색상을 사용하여 측정값 또는 차원 값을 표시하는 경우 서로 다른 마크에 할당한 색상에 대해 충분한 명암 스펙트럼 대비를 제공했는지 확인하십시오.

**접근성이 낮음**: 이 예에서는 대비를 만들기 위해 색상, 모양 또는 크기를 사용하지 않은 동일한 분산형 차트를 보여 줍니다.마크의 위치가 의미 있는 정보를 제공하지만 뷰에 더 많은 시각적 큐를 사용할 수 있습니다.

![대비를 만들기 위해 색상, 모양 또는 크기를 사용하지 않은 분산형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_suboptimal_scatterplot.png)

**접근성이 높음**: 이 예에서는 색상 및 모양에 사용되는 Quadrant라는 계산된 필드를 보여 줍니다.각 마크를 구분하기 위해 위치, 색상 및 모양이 사용됩니다.축도 마크 위치와 의미를 명확히 표현합니다.

![대비를 만드는 데 사용되는 f 색상, 모양 및 크기와 위치를 명확히 하는 데 사용되는 축이 있는 분산형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_scatterplotstructure.png)

### 모두 함께 사용

다음 예에서는 텍스트, 모양, 색상 및 크기를 모두 함께 사용하여 접근성이 높은 뷰를 만드는 방법을 보여 줍니다.Sales는 각 원(마크)의 크기로 표현됩니다.Profit은 색상 및 텍스트로 표현됩니다.뷰의 제목 및 캡션이 표시되며 더 많은 컨텍스트를 제공하도록 편집되었습니다.필터 및 범례 제목도 더 많은 컨텍스트를 제공하도록 편집했습니다.

![텍스트, 모양, 색상 및 크기를 모두 함께 사용하여 접근성이 높은 뷰를 만드는 버블 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_allinone.png)

## 단계별 과정: 접근성을 높이는 여정

접근성이 낮은 Viz의 접근성을 높여보겠습니다.이 시작 뷰의 데이터는 너무 자세한 세부 수준과 구조를 갖기 때문에 화면 읽기 프로그램에서 인지하기가 어렵습니다.

![마크가 많고 텍스트가 거의 없으며 색상 대비가 거의 없는 가로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_walkthru_originalview.png)

이 뷰는 각 영업 지역의 총 매출과 함께 수익 비율을 표시하도록 설계되었으며, 잘 팔리는 것처럼 보이지만 실제 수익성은 낮은 제품을 확인할 수 있습니다.Profit 및 Profit per Order도 표시됩니다.

이제 앞서 이 문서에서 언급한 [개념 및 최상의 방법에 기반](#BuildAccViews)하여 뷰를 변경하겠습니다.

### 1단계: 뷰의 세부 수준을 줄입니다.

Product Name 차원이 세부 정보에 있기 때문에 데이터 집합의 모든 제품이 뷰에서 마크로 표시됩니다.

- 세부 정보에서 Product Name을 제거합니다.이렇게 변경하면 뷰의 마크 수가 20,000개 이상에서 272개로 줄어듭니다.

뷰의 마크 수를 줄이면 내장된 뷰가 브라우저가 아닌 서버에서 렌더링되게 할 수 있습니다.

![272개의 마크가 있는 가로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_walkthru_limitdetail.png)

### 2단계: 데이터의 집계된 뷰를 더 많이 만듭니다.

1. 열의 측정값 수와 행의 차원 수를 줄입니다.
2. Region을 제거합니다(Region에 대한 필터를 사용할 수 있음).마크 수가 68개로 변경됩니다.
3. Category 및 Sub-Category(Product 계층 구조에 속하는 두 차원)를 Product category 및 Product type이라는 이름의 복사본(계층 구조에 속하지 않음)으로 바꿉니다.Sub-Category 필터를 제거합니다.
    
    이렇게 하면 내장된 뷰에서 계층을 확장할 수 없게 됩니다. 그렇지 않고 계층을 확장할 수 있게 하면 뷰의 마크 수가 증가하여 뷰가 서버가 아닌 브라우저에서 렌더링될 수 있습니다.

![68개의 마크가 있는 가로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_walkthru_limitdimensions.png)

이미 뷰가 집계되고 많이 간소화되었지만 작업을 계속합니다.

- Profit, Profit per Order 및 Profit Ratio를 열 선반에서 **도구 설명**으로 이동합니다.

이제 마크 수가 17개입니다.데이터 보기 창에서 데이터의 기초 세부 정보를 여전히 사용할 수 있지만 마크 수가 줄었기 때문에 브라우저에서 렌더링되어 접근성을 높이게 됩니다.

![17개의 마크가 있는 가로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_walkthru_limitmeasures.png)

### 3단계: 색상표 설정을 확인합니다.

색상표는 주황색-파란색 다중으로 설정되어 있습니다.

- **단계별 색상**을 5로 설정합니다.

![단계별 색상이 5로 설정되고 주황색-파란색 다중 색상표를 사용하는 17개의 마크가 있는 가로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_walkthru_steppedcolor.png)

### 4단계: 뷰를 업데이트하고 텍스트를 표시합니다.

1. 제목을 의미 있는 새 이름으로 변경합니다.
2. 워크시트 캡션을 표시합니다.
3. 마크 레이블을 표시합니다.
4. Profit Ratio를 마크 카드의 레이블로 끌어옵니다.
5. 필터 및 범례 제목을 편집합니다.

![단계별 색상이 5로 설정되고 주황색-파란색 다중 색상표와 제목, 마크 레이블 및 워크시트 캡션과 함께 17개의 마크가 있는 가로 막대형 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_walkthru_text.png)

### 5단계: 데이터 보기 창에서 요약 탭이 열립니다.

이 탭의 내용은 화면 읽기 프로그램이 이 뷰에서 읽는 텍스트입니다.각 제품 유형에 대한 기초 데이터에 4개의 측정값이 포함됩니다.

![비주얼리제이션의 기초 데이터 테이블을 보여주는 데이터 보기 창의 요약 탭](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_walkthru_viewdata_summary.png)

## 뷰 게시 및 공유

뷰를 만들었으면 접근성을 높이기 위해 다음을 수행할 수 있습니다.

- 뷰를 Tableau Server 또는 Tableau Cloud에 게시하고 링크를 공유하거나 액세스 가능한 웹 페이지에 뷰를 내장합니다.뷰를 게시하는 방법에 대한 자세한 내용은 [통합 문서 게시를 위한 전체 단계](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_howto.htm)를 참조하십시오.
- 사용자에게 뷰에 액세스할 수 있는 사용 권한이 있으며 데이터 보기 창에서 기초 데이터를 볼 수 있는지 확인합니다.

### Tableau Public에 게시

통합 문서를 만들고 Tableau Public에 저장한 후 최종 사용자가 데이터 보기 창을 열 수 있도록 "통합 문서 및 해당 데이터를 다른 사용자가 다운로드할 수 있도록 허용" 옵션을 설정해야 합니다.

!["통합 문서 및 해당 데이터를 다른 사용자가 다운로드할 수 있도록 허용" 툴바 설정에 대한 확인란](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/accessibility_public.png)

### 웹 편집 사용 권한 해제

사용자의 뷰 툴바에 편집 옵션이 표시되지 않게 하려면 통합 문서를 게시할 때 웹 편집 사용 권한을 거부로 설정합니다.또한 통합 문서를 게시할 때 사용자가 웹 편집 모드를 액세스할 수 있도록 허용하지 않도록 Tableau Cloud 관리자에게 알려야 합니다.

1. Tableau Desktop에서 서버 > 통합 문서 게시를 선택합니다.
2. 사용 권한에서 편집을 선택하고, 모든 사용자를 선택한 다음 편집을 다시 선택합니다.
    
    ![모든 사용자가 선택된 웹 편집 사용 권한 상자](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/accessibility_web_edit_allusers.png)
3. 웹 편집 사용 권한에서 거부를 선택합니다.적용을 클릭한 다음 확인을 클릭합니다.
    
    ![모든 사용자에 대해 거부로 설정된 웹 편집 라디오 버튼](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/accessible_web_edit_permissions.png)

### 뷰 공유 또는 내장

뷰를 공유할 준비를 마쳤으면 Tableau Server 또는 Tableau Cloud에서 뷰로 이동하고 뷰 툴바에서 공유 단추를 클릭하여 링크를 복사하거나 사이트의 사용자와 공유합니다.뷰 툴바 및 탐색 패널은 규격을 지원하며 키보드 탐색을 위한 "콘텐츠로 건너뛰기" 옵션과 포커스 표시기도 포함합니다.

또는 WCAG 규격 웹 페이지의 HTML 코드에 뷰를 내장할 수 있습니다.뷰를 내장하는 방법에 대한 자세한 내용은 [웹 페이지에 내장된 뷰](https://help.tableau.com/current/pro/desktop/ko-kr/embed.htm)을 참조하십시오.

#### 샘플 내장 코드

<script type='text/javascript' src='http://_Your\_Server_/javascripts/api/viz\_v1.js'></script>
<div class='tableauPlaceholder' style='width: 1256px; height: 818px;'>
  <object class='tableauViz' width='1256' height='818' style='display:none;'>
    <param name='host\_url' value='http%3A%2F%2F_Your\_Server_%2F' /> 
    <param name='site\_root' value='' />
    <param name='name' value='_name of the visualization_' />
    <param name='tabs' value='yes' />
    <param name='showShareOptions' value='true' />
  </object>
</div>

뷰 URL:

`https://myserver/t/Sales/views/MyCoSales/SalesScoreCard?embed=y`

내장된 뷰는 브라우저에서 렌더링되어야 합니다(서버가 아님).

서버에서 렌더링된 뷰는 클라이언트에서 렌더링된 뷰보다 접근성이 낮습니다.브라우저에서 내장된 뷰의 렌더링을 보장하려면 뷰에 1000개 미만의 마크가 있는지 확인하거나 내장된 뷰의 URL에서 _render_를 _true_로 설정하십시오.

예를 들면 다음과 같습니다.

`http://localhost/views/Supplies/MyView?:render=true`

클라이언트 쪽 렌더링은 기본적으로 사용하도록 설정(_true_)됩니다.

### 사용 권한 정보

기초 데이터에 액세스해야 하는 사용자에게는 내장된 뷰를 보고 상호 작용하기 위한 적절한 사이트 역할과 사용 권한이 있어야 합니다.여기에는 뷰가 포함된 프로젝트 및 통합 문서에 대한 액세스 권한이 포함됩니다.최소한, 사용자에게 요약 데이터 보기 및 다운로드 권한이 있어야 합니다.화면 읽기 프로그램 사용자에게는 기초 데이터를 볼 수 있는 기능이 필수적입니다.

내장된 뷰를 보는 사용자에게 필요한 사항:

- Explorer, Viewer(뷰어) 또는 게스트 사이트 역할
    
    **참고**: Viewer(뷰어) 사이트 역할은 더 제한적이며 필터를 사용할 수도, 전체 데이터 탭을 볼 수도 없습니다.
- 통합 문서가 포함된 프로젝트에 대한 **보기** 사용 권한
- 통합 문서 및 해당 뷰에 대한 **보기** 사용 권한
- 데이터 보기 창의 요약 탭에서 뷰의 기초 데이터를 읽기 위한 **요약 데이터 다운로드** 사용 권한
- 사용자가 데이터 보기 창의 전체 데이터 탭에서 데이터 원본의 사용 가능한 모든 데이터를 읽을 수 있어야 하는 경우 **전체 데이터 다운로드** 사용 권한

통합 문서 및 뷰에 대한 사용 권한을 설정하는 방법에 대한 자세한 내용은 Tableau Cloud 도움말에서 [콘텐츠 사용 권한 설정](https://help.tableau.com/current/online/ko-kr/permissions.htm#set-permissions)을 참조하십시오.

### 뷰 테스트

[내장된 뷰의 바로 가기 키](https://help.tableau.com/current/pro/desktop/ko-kr/access_keyboard_navigation.htm)를 사용하여 내장된 뷰를 테스트합니다.사용자에게 사용자 설명서의 이 정보를 제공하십시오.
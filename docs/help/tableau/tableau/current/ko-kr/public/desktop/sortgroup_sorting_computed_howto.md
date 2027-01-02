---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30affb07a7037004d1682aae5e1d60e59805d100391e1b77f14bce988caa61a7
title: 비주얼리제이션의 데이터 정렬
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/sortgroup_sorting_computed_howto.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/sortgroup_sorting_computed_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d95dd6e8968ae968abc1af9614a9588eaafd5c677431b1b85d8ff7dcc2f5e5dd
description: Sort data in a Tableau visualization using axis, header, or toolbar options.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 비주얼리제이션의 데이터 정렬

Tableau에서 여러 가지 방법으로 데이터를 정렬할 수 있습니다.비주얼리제이션을 볼 때 축, 머리글 또는 필드 레이블에서 단일 클릭 옵션을 사용하여 데이터를 정렬할 수 있습니다.작성 환경의 추가 정렬 옵션에는 머리글 및 범례에서 수동으로 정렬, 툴바 정렬 아이콘 사용 또는 정렬 메뉴에서 정렬이 포함됩니다.

> [!TIP]
> 
> **팁**: 직접 살펴보려면 예제에 사용된 [통합 문서](https:\\mkt.tableau.com\Help\Sorting.twbx)를 다운로드하십시오(Tableau Desktop 필요).

## 축, 머리글 또는 필드 레이블에서 빠르게 정렬

정렬 단추를 한 번 클릭하여 비주얼리제이션을 정렬하는 여러 방법이 있습니다.

모든 경우에 **한 번** 클릭하면 내림차순으로 정렬되고, **두 번** 클릭하면 오름차순으로 정렬되고, **세 번** 클릭하면 정렬이 해제됩니다.

![비주얼리제이션의 아이콘 위치를 정렬합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_quicksorticons.png)

필드 레이블(Hue), 머리글(Light Green) 또는 축(Metric A)에 표시된 정렬 아이콘

기초 데이터가 변경되면 정렬이 업데이트됩니다.

### 축에서 정렬

1. 숫자 축을 마우스오버하면 정렬 아이콘이 나타납니다.
2. 아이콘을 클릭하여 정렬합니다.

![축에서 정렬합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_fromaxis.png)

정렬: Color는 Metric A의 내림차순으로 각 Hue 내에서 정렬됩니다.

여기서 정렬은 **Metric A**의 값을 기반으로 **Color**에 적용됩니다(행 정렬). Hue > Color와 같이 계층형 차원이 있는 경우 정렬은 가장 안쪽 차원에 적용됩니다.이 예에서 **Color**는 **Hue** 내부에서 정렬됩니다.Dark magenta는 Purple hue에 대한 패널 내부에 유지되어야 하기 때문에 비주얼리제이션 상단으로 정렬할 수 없습니다.

### 머리글에서 정렬

1. 머리글을 마우스오버하면 정렬 아이콘이 나타납니다.또는 머리글을 클릭하여 정렬 옵션이 포함된 도구 설명을 불러옵니다.
2. 아이콘을 클릭하여 정렬합니다.

![머리글에서 정렬합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_fromheader.png)

정렬: Materials는 Green에 대한 Metric B의 내림차순으로 배열됩니다.

머리글이 정렬에 사용되었기 때문에 이 정렬은 Green의 Metric B 값을 기준으로 **Material**(Paint, Fabric 및 Paper의 열 순서로 정렬)에 적용됩니다.

### 필드 레이블에서 정렬

1. 필드 레이블을 마우스오버하면 정렬 아이콘이 나타납니다.
    
    필드 레이블의 정렬 아이콘은 머리글이나 축과 다소 다릅니다.기본 옵션은 사전순 정렬이지만 뷰의 필드별로 정렬하도록 선택할 수 있는 메뉴도 있습니다.
    
    ![필드 레이블 메뉴에서 정렬합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_fieldlabelmenu.png)
2. A-Z 아이콘 ![A 아래에 Z가 있고 문자 옆에 아래쪽 화살표가 있는 아이콘](/tableau/current/ko-kr/public/desktop/ko-kr/Img/icon_sort_az.png)을 클릭하여 사전순으로 정렬합니다.또는, 메뉴를 클릭하여 정렬 기준이 될 필드를 선택합니다.아이콘이 막대 아이콘으로 전환되고 클릭하여 정렬할 수 있습니다.

![필드 레이블에서 정렬합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_fromfieldlabel.png)

정렬: Hue는 Metric B의 내림차순으로 배열됩니다.

여기서 정렬은 총계 Metric B를 기반으로 가장 바깥쪽 차원(Hue)에 적용됩니다. (Metric B는 각 Hue에 포함된 모든 색상에 대해 집계되고 이 집계 값이 Hue 정렬 기준이 됩니다.따라서 Purple, Green, Blue의 순서로 정렬됩니다.)

### 정렬 아이콘 없음

정렬 아이콘이 나타나지 않는 경우 이 기능이 해제되어 있거나 정렬할 수 없는 뷰일 수 있습니다.분산형 차트의 축이나 테이블 계산에는 정렬 아이콘을 사용할 수 없습니다.예를 들어 분산형 차트는 마크의 위치가 완전히 데이터에 의해 결정되기 때문에 숫자 축에서 정렬할 수 없습니다.

## 작성 중 정렬 옵션

작성 환경에서는 추가 옵션을 사용할 수 있습니다.

### 툴바에서 정렬

1. 정렬하려는 차원을 선택합니다.
    
    정렬하기 전에 필드를 선택하지 않은 경우 기본 동작은 가장 깊은 수준의 차원을 정렬하는 것입니다.
2. 툴바에서 적절한 정렬 단추(오름차순 또는 내림차순)를 선택합니다.

![툴바에서 행을 정렬합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_fromtoolbar.gif)

이 예에서, 정렬하기 전에 **Material** 필드를 선택하지 않는 한 정렬은 **Hue**에 적용됩니다.툴바 정렬은 가장 왼쪽 측정값(이 경우 Metric B)에도 적용됩니다. Metric A로 정렬하려면 먼저 열 선반에서 Metric 순서를 반전하거나 다른 정렬 방법을 사용해야 합니다.이 예는 Material별로 정렬한 결과를 보여줍니다.Hue가 뷰에서 제거됩니다.

### 끌어 놓기 방식으로 정렬

수동으로 정렬하려면 비주얼리제이션이나 범례에서 머리글을 선택하고 올바른 위치로 끌어 놓습니다. 굵은 검은색 라인은 머리글이 놓여질 위치를 나타냅니다.

![끌어 놓기 방식으로 범례를 정렬합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_legend.png)

**참고**: 범례에서 정렬하면 범례가 나타나는 방식만이 아니라 마크의 순서도 변경됩니다.범례에서 맨 아래에 있는 항목이 비주얼리제이션에서 맨 아래에 있는 마크가 됩니다. 즉, 축이나 머리글에 가장 가까이 있는 마크이거나 마크가 겹칠 수 있는 분산형 차트 및 기타 비주얼리제이션 유형에서는 실제로 축이나 머리글 바로 아래에 위치할 수 있습니다.

### 비주얼리제이션 내 특정 필드 정렬

Tableau는 현재 ICU(International Components for Unicode) 라이브러리를 사용하여 정렬 순서를 결정합니다.특정 필드에 대해 정렬 메뉴를 사용하여 정렬을 사용자 지정할 수 있습니다.(연속형 측정값의 경우 정렬 메뉴를 사용할 수 없습니다.)

1. 정렬하려는 필드를 마우스 오른쪽 단추로 클릭(Windows) 또는 Control 클릭(Mac)하고 정렬을 선택합니다.
2. 정렬 기준 옵션을 선택한 후 정렬 동작을 구성합니다.

- 데이터 원본 순서는 데이터가 데이터 원본에서 정렬되는 방식을 기준으로 데이터를 정렬합니다.일반적으로 관계형 데이터 원본의 경우 기본 정렬 순서가 되는 경향이 있습니다.기본 정렬 순서는 여러 자리의 숫자가 단일 문자로 처리되는 사전순 정렬입니다.예를 들어 기본 정렬에서는 2가 19보다 작기 때문에 2를 19 앞에 놓지만 사전순 정렬에서는 1이 2보다 작기 때문에 19를 2 앞에 놓습니다.
    
    다차원 큐브 데이터 원본을 사용하는 경우 데이터 원본 순서는 차원 내 멤버의 계층형 순서로 정의됩니다.
- 사전순은 사전순으로 데이터를 정렬합니다.이 정렬은 대/소문자를 구분하고, \[A-Z\] 순서로 먼저 정렬한 다음 \[a-z\] 순서로 정렬하며 숫자를 개별적으로 처리합니다(즉, 19가 2 앞에 옴).
    
    대/소문자를 구분하지 않는 정렬을 만들려면 UPPER() 또는 LOWER() 함수를 사용해 계산된 필드를 만들어서 대/소문자의 차이를 제거합니다.자세한 내용은 [문자열 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_string.htm)를 참조하십시오.
- 필드를 사용하면 정렬 순서를 결정하는 데 사용할 필드 값을 지정할 수 있습니다.필드가 비주얼리제이션에 사용될 필요는 없습니다.정렬 필드에 대한 집계를 선택할 수도 있습니다.사용할 수 있는 집계 옵션은 필드 유형에 따라 다릅니다.
- 수동을 사용하면 값을 선택하고 목록에서 끌어 놓거나 오른쪽의 화살표를 사용하여 원하는 위치로 값을 이동할 수 있습니다.
- 중첩을 사용하면 정렬 순서를 결정하는 데 사용할 필드 값을 선택할 수 있습니다.필드가 비주얼리제이션에 사용될 필요는 없습니다.정렬 필드에 대한 집계를 선택할 수도 있습니다.사용할 수 있는 집계 옵션은 필드 유형에 따라 다릅니다.

## 중첩된 정렬

정렬할 값이 여러 패널에 나타나는 경우 정렬 방법에는 중첩 정렬과 비중첩(또는 비교) 정렬의 두 가지 방법이 있습니다.다음 이미지에서 **Hue**에 대한 세 값 모두가 세 개 **Materials** 모두에 나타납니다.중첩 정렬에서는 패널 전체에서 집계하는 대신 패널별로 독립적으로 값을 고려합니다.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>중첩</td><td>비중첩</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/sort_nested.png" alt="중첩된 정렬입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/sort_nonested.png" alt="비중첩 정렬입니다."></td></tr><tr><td><p>중첩 정렬은 각 패널을 독립적으로 고려하고 패널별로 행을 정렬합니다.</p><p>Fabric 및 Paper의 경우 Purple이 Green 위에 정렬되지만 Paint의 경우 Green 아래에 정렬됩니다.</p></td><td><p>비중첩 정렬은 전체 패널의 값을 고려하고 모든 패널에서 같은 순서의 값을 사용합니다.</p><p>집계 상태에서 Purple이 Green보다 크기 때문에 Purple은 모든 Materials에서 Green 위에 정렬됩니다.</p></td></tr><tr><td>중첩 정렬은 패널 컨텍스트 내에서 올바르게 보이지만 값이 전체적으로 어떻게 비교되는지에 대한 집계된 정보를 전달하지는 않습니다.</td><td>비중첩 정렬은 단일 패널에서 잘못된 것으로 보일 수 있지만 집계된 값이 전체적으로 비교되는 방식을 일관되게 전달합니다.</td></tr><tr><td>축에서 정렬하면 기본적으로 중첩 정렬이 제공됩니다.</td><td>필드 레이블에서 정렬하면 기본적으로 비중첩 정렬이 제공됩니다.</td></tr></tbody></table>

**참고**: 중첩 정렬을 만드는 경우 정렬은 차원을 드릴다운할 때 상속됩니다.예를 들어 Hue에 대한 중첩 정렬은 Color에 적용됩니다.

차원이 측정값과 동일한 선반에 배치된 경우 해당 측정값은 차원의 각 값에 대한 뷰에서 축을 갖습니다.축 정렬 아이콘을 사용하면 해당 값에 대한 중첩된 정렬이 생성됩니다.

![중첩된 축 정렬입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_nestedaxes.png)

이 시나리오에서는 정렬된 차원에 대한 정렬 메뉴 대화 상자에 추가적인 필드가 추가됩니다.이 값으로 정렬 분석을 중지하려면 필터링 기준 확인란을 선택 취소합니다.

![중첩된 정렬 필터입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_nestedfilterby.png)

## “잘못된” 정렬 이해

실제로 정렬 논리가 명확하지 않은 경우 뷰가 잘못 정렬되었다고 생각하기 쉽습니다.비중첩 정렬이 예상될 때 중첩 정렬이 있는 뷰(또는 그 반대)는 잘못된 것으로 인식될 수 있습니다.여러 패널이 있는 경우 정렬하면 정렬되지 않은 것처럼 보이는 결과가 나타날 수도 있습니다.

예를 들어 이 뷰는 실제로 Metric A를 기준으로 Hue에서 정렬되었지만 정렬되지 않은 것처럼 보일 수 있습니다.

![색조별로 정렬된 뷰입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_incorrect1.png)

뷰를 간소화하면 정렬이 더욱 명확해집니다.

![색조별로 정렬된 간소화된 뷰입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sort_incorrect2.png)

정렬 아이콘을 마우스오버하여 정렬 설명을 표시하거나 임시로 뷰를 간소화하면 진행 상황을 명확하게 알 수 있습니다.

## 정렬 지우기

뷰의 여러 영역에서 데이터를 정렬할 수 있습니다.경우에 따라 모든 정렬을 한 번에 지우는 것이 유용할 수 있습니다.

특정 필드에서 정렬을 제거하려면 마우스 오른쪽 단추를 클릭하여 메뉴를 열고 정렬 지우기를 선택합니다.

뷰에서 모든 정렬을 제거하려면 툴바의 시트 지우기 아이콘 옆에 있는 메뉴를 열고 정렬 지우기를 선택합니다.또는 워크시트 메뉴에서 지우기 > 정렬을 클릭합니다.

## 정렬하는 기능 제거

작성자는 게시된 콘텐츠에서 정렬 아이콘을 해제할 수 있습니다.이렇게 하면 작성할 때의 현재 정렬 상태를 보존하는 데 유용할 수 있습니다.워크시트 메뉴로 이동하고 정렬 컨트롤 표시 옵션을 선택 취소합니다.뷰 사용자가 축, 머리글 또는 필드 레이블을 마우스오버할 때 정렬 아이콘이 나타나지 않습니다.

필드 레이블, 머리글 또는 축 숨기기도 정렬 아이콘을 제거합니다.
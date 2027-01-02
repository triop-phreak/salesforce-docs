---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bf29136899cd93b05a5dcf94af32037066cc5fb546ad33e0b667e7f4e4139ed
title: 선반 및 카드 참조
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildmanual_shelves.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildmanual_shelves.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a3cf58fd82549c0055957f57666a3cab83f4c6cc0d1a85b4d7f5b893d93a6f9
description: Reference of Tableau worksheet shelves and cards-Columns, Rows, Marks, Filters, Pages-and their roles.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 선반 및 카드 참조

Tableau의 모든 워크시트에는 열, 행, 마크, 필터, 페이지, 범례 등과 같은 선반 및 카드가 포함되어 있습니다.

선반 또는 카드에 필드를 배치하여 다음을 수행할 수 있습니다.

- 비주얼리제이션의 구조를 작성할 수 있습니다.
- 세부 수준을 높이고 뷰에서 데이터를 포함하거나 제외하여 마크의 수를 제어할 수 있습니다.
- 색상, 크기, 모양, 텍스트 및 세부 정보로 마크를 인코딩하여 비주얼리제이션에 컨텍스트를 추가할 수 있습니다.

다양한 선반 및 카드에 필드 배치를 실험하여 데이터를 찾는 최적의 방법을 찾을 수 있습니다.

## 뷰를 시작하는 옵션

필드를 배치할 위치를 모를 경우 Tableau가 데이터를 표시하는 가장 좋은 방법을 결정하는 데 도움을 줄 수 있습니다.

- 데이터 패널에서 필드를 끌어 모든 Tableau 워크시트에 포함되는 카드 및 선반에 놓습니다.
- 데이터 패널에서 하나 이상의 필드를 두 번 클릭합니다.
- 데이터 패널에서 하나 이상의 필드를 선택하고 선택한 필드에 해당하는 차트 유형을 식별하는 표현 방식에서 차트 유형을 선택합니다. 자세한 내용은 [표현 방식을 사용하여 뷰 시작](https://help.tableau.com/current/public/desktop/ko-kr/buildauto_showme.htm)을 참조하십시오.
- 필드를 여기에 필드 놓기 격자에 놓아 테이블 형식 큐브 뷰에서 뷰를 만들 수 있습니다.
    
    !['여기에 필드 놓기'라는 레이블이 지정된 세 개의 위치가 있는 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dropFieldHere.png)

## 열 및 행 선반

데이터 패널에서 필드를 끌어 놓아 비주얼리제이션을 위한 구조를 만듭니다.

열 선반은 테이블의 열을 만들고 행 선반은 테이블의 행을 만듭니다. 이 선반에 필드를 원하는 개수만큼 배치할 수 있습니다.

행 또는 열 선반에 차원을 배치하면 해당 차원 멤버의 머리글이 만들어집니다. 행 또는 열 선반에 측정값을 배치하면 해당 측정값의 수량 축이 만들어집니다. 뷰에 필드를 더 추가하면 추가 머리글과 축이 테이블에 포함되며 데이터가 더 자세히 표시됩니다.

아래 표시된 뷰에서 Segment 차원의 멤버는 열 머리글로 표시되고 Profit 측정값은 세로 축으로 표시됩니다.

![뷰의 수량 축과 열 머리글을 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/wwd_shelf_cr1.png)

Tableau는 마크를 사용하여 데이터를 표시하며 각 마크는 데이터 원본의 행(또는 행 그룹)에 해당합니다. 행 및 열 선반의 안쪽 필드는 기본 마크 유형을 결정합니다. 예를 들어 안쪽 필드가 측정값과 차원인 경우 기본 마크 유형은 막대입니다. 마크 카드 드롭다운 메뉴를 사용하여 수동으로 다른 마크 유형을 선택할 수 있습니다. 자세한 내용은 [뷰의 마크 유형 변경](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_marktypes.htm)을 참조하십시오.

행 및 열 선반에 필드를 추가하면 테이블에 행, 열 및 패널이 추가됩니다.

![뷰의 수량 축과 열 머리글을 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/wwd_shelf_cr2.png)

## 행 및 열 숨기기

일반적으로 차원과 측정값을 추가하여 테이블의 행과 열을 만들고 모든 데이터를 포함하거나 필터를 추가하여 하위 집합만 표시합니다. 그러나 데이터를 필터링하는 경우 계산 및 테이블의 요약 데이터에 대한 기타 계산에서도 해당 데이터가 제외됩니다. 데이터를 필터링하는 대신 행 또는 열을 계산에는 포함되지만 뷰에는 표시되지 않도록 숨길 수 있습니다.

> [!TIP]
> 
> **팁**: 특히 이전 또는 다음 날짜 값과 비교하는 테이블 계산을 사용하는 경우 열을 숨기면 유용합니다. 이러한 경우 비교할 데이터가 없기 때문에 데이터를 표시하지 않는 행 또는 열이 생깁니다. 테이블 계산을 그대로 유지하려면 빈 열을 숨깁니다. 테이블 계산에 대한 자세한 내용은 [테이블 계산 유형](https://help.tableau.com/current/public/desktop/ko-kr/calculations_tablecalculations_definebasic_runningtotal.htm)을 참조하십시오.

예를 들어 전년 대비 성장률을 계산할 경우 첫 번째 연도는 비교할 이전 연도가 없으므로 열이 비워져 있습니다. 첫 번째 연도를 필터링하면 빈 열이 뷰에서 제거되고 계산에서도 제거됩니다. 그러면 두 번째 연도도 비교할 이전 연도가 없으므로 열이 비워져 있습니다. 빈 열을 필터링하는 대신 숨기면 계산이 그대로 유지됩니다.

**행 또는 열을 숨기려면 다음을 수행합니다.**

숨기려는 행 또는 열을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 **숨기기**를 선택합니다.

![머리글에서 비주얼리제이션의 열을 숨깁니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/hide_columns1.gif)

**숨겨진 데이터를 표시하려면 다음을 수행합니다.**

숨겨진 열 또는 행이 있는 필드의 필드 메뉴를 열고 **숨겨진 데이터 표시**를 선택합니다.

![열 선반에서 비주얼리제이션의 열을 숨깁니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/hide_columns2.gif)

## 마크 카드

마크 카드는 Tableau의 시각적 분석을 위한 핵심 요소입니다. 마크 카드의 여러 속성에 필드를 끌어 놓으면 뷰의 마크에 컨텍스트 및 세부 정보가 추가됩니다.

마크 카드를 사용하여 마크 유형([뷰의 마크 유형 변경](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_marktypes.htm) 참고)을 설정하고 색상, 크기, 모양, 텍스트 및 세부 정보로 데이터를 인코딩합니다. 마크 설정을 변경하려면 [뷰의 마크 모양 제어](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties.htm)를 참조하십시오.

![Segment(세그먼트), Region(지역), Sum (Quantity)(합계(수량)) 선반이 있는 마크 카드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/build_manual_shelves_marks1.png)

이 예제에서는 마크 카드의 서로 다른 속성에 세 가지 서로 다른 필드를 끌어 놓습니다. Segment는 색상, Region은 모양, Quantity는 크기에 끌어 놓습니다.

필드를 마크 카드에 추가한 후 필드 옆에 있는 아이콘을 클릭하여 마크가 사용 중인 속성을 변경할 수 있습니다. 마크 카드에서 속성 단추를 클릭하여 이러한 설정을 변경할 수도 있습니다.

![Segment(세그먼트), Region(지역), Sum (Quantity)(합계(수량)) 선반이 있는 마크 카드입니다. Sum (Quantity)(합계(수량)) 측정값의 경우 상황에 맞는 메뉴에 색상, 레이블, 도형, 세부 정보 및 도구 설명에 대한 옵션이 표시됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/build_manual_shelves_marks2.png)

필드를 여러 개 가진 속성이 많이 있습니다. 예를 들어 레이블, 세부 정보, 도구 설명 및 색상에 여러 필드를 추가할 수 있습니다. 크기 및 모양은 필드를 한 번에 하나만 가질 수 있습니다. 자세한 내용은 [뷰의 마크 모양 제어](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties.htm)를 참조하십시오.

**참고:** 기본적으로 새 필드를 색상으로 끌어 기존 필드를 바꿉니다. 기존 필드를 바꾸지 않고 색상에 새 필드를 추가하려면 키보드에서 Shift 키를 누른 상태로 새 필드를 마크 카드의 색상으로 끕니다.

## 필터 선반

필터 선반을 사용하여 포함 및 제외할 데이터를 지정할 수 있습니다. 예를 들어 특정 배송 컨테이너 및 배송 시간으로 제한하여 각 고객 세그먼트의 수익을 분석할 수 있습니다. 필터 선반에 필드를 배치하면 해당 뷰를 만들 수 있습니다.

**참고:** 이 섹션에서는 필터링에 대해 간단하게 설명합니다. 필터링에 대한 자세한 내용은 [뷰에서 데이터 필터링](https://help.tableau.com/current/public/desktop/ko-kr/filtering.htm)을 참조하십시오.

측정값, 차원 또는 동시에 둘 다를 사용하여 데이터를 필터링할 수 있습니다. 또한 테이블의 열과 행을 구성하는 필드를 기준으로 데이터를 필터링할 수 있습니다. 이것을 내부 필터라고 합니다. 테이블에 머리글이나 축을 추가하지 않는 필드를 사용하여 데이터를 필터링할 수도 있습니다. 이것을 외부 필터라고 합니다. 필터링된 필드는 모두 필터 선반에 표시됩니다.

필터링의 기본 개념을 이해하기 위해 다음 뷰를 살펴봅니다.

![Segment(세그먼트) 차원이 열 선반에 배치되고 Profit(수익) 측정값은 행 선반에 배치되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/wwd_shelf_cr1.png)

Home Office 데이터에는 관심이 없다고 가정합니다. Segment 차원을 필터링하여 이 열을 뷰에서 제거할 수 있습니다. 이렇게 하려면 필드 메뉴에서 필터를 선택하거나 Segment 차원을 필터 선반으로 끌어 놓습니다. 필터 대화 상자가 열립니다. 기본적으로 모든 멤버가 선택되어 있습니다. Home Office에 대한 확인란을 선택 취소하여 뷰에서 제외합니다. 선택한 모든 멤버가 포함됩니다.

![필터 대화 상자를 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/filter_shelf2.png)

아래 표시된 대로 뷰가 업데이트되고 Home Office 열이 제거됩니다. 필터가 필터 선반에 Segment 필드로 표시됩니다.

![Market Segment(시장 부문) 필드에 적용된 필터를 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/filter_shelf3.png)

제품 한 범주에 대한 수익만 보려 한다고 가정합니다. Category 필드는 행 및 열 선반 또는 마크 카드에서 사용되지는 않지만 필터를 추가할 수 있습니다. Category 차원을 필터 선반으로 끕니다. Category는 뷰에 속하지 않으므로 이것은 외부 필터의 예제입니다.

필터 대화 상자가 자동으로 열립니다. 기본적으로 모든 멤버가 선택되어 있지 않습니다. 뷰에 유지할 멤버를 선택합니다. 선택 취소된 모든 멤버가 제외됩니다. 이 예제에서는 Office Supplies를 선택합니다.

수정된 데이터 뷰는 아래와 같습니다. 마크 레이블에 Consumer 세그먼트의 수익 합계가 $56,330으로 감소했다고 표시됩니다. 이 숫자는 Corporate 시장과 연결되어 있으며 Office Supplies 범주에 속하는 데이터 원본의 모든 행을 합산하여 파생됩니다.

![Market Segment(시장 부문) 및 Ship Container(배송 컨테이너) 필드의 필터를 사용한 막대 차트를 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/filter_shelf5.png)

필터가 독립적이기 때문에 필터 선반에 배치된 필드 순서는 데이터 뷰에 영향을 주지 않습니다. 즉, Customer Segment, Container 순으로 필터링한 결과는 Container, Customer Segment 순으로 필터링한 결과와 같습니다. 필터링 작업 순서에 대한 자세한 내용은 [뷰에서 데이터 필터링](https://help.tableau.com/current/public/desktop/ko-kr/filtering.htm)을 참조하십시오.

## 페이지 선반

특정 필드가 뷰의 나머지 데이터에 미치는 영향을 쉽게 분석할 수 있도록 페이지 선반을 사용하여 뷰를 일련의 페이지로 구분할 수 있습니다. 페이지 선반에 차원을 배치하면 차원의 각 멤버에 대해 새 행이 추가됩니다. 페이지 선반에 측정값을 배치하면 측정값이 불연속형 측정값으로 자동 변환됩니다.

페이지 선반은 각 페이지에 다른 뷰가 포함된 페이지 집합을 만듭니다. 각 뷰는 페이지 선반에 배치된 필드의 멤버를 기반으로 합니다. 페이지 선반에 필드를 이동하면 뷰에 추가되는 컨트롤을 사용하여 뷰를 쉽게 탐색하고 공통 축에서 비교할 수 있습니다. 예를 들어 아래 뷰는 1달 동안 각 날짜의 지역별 수익 및 매출 비교를 지역별로 보여 줍니다. 아래 이미지는 1일, 2일, 3일, 4일을 보여 줍니다. 해당 월의 다른 날을 보려면 아래로 스크롤해야 합니다.

![다양한 지역의 수익과 매출 사이의 상관 관계를 시각화하는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pages_shelf1.png)

이 뷰를 보다 사용자에게 친숙한 뷰로 만들려면 DAY(Order Date)를 페이지 선반으로 이동하고 연결된 컨트롤을 사용하여 페이지(일별 페이지)를 탐색하십시오. 그러면 숨겨진 분석을 빠르게 찾아낼 수 있습니다. 이 예제에서 19일은 West 지역의 매출과 수익 측면에서 특히 중요한 날입니다.

![DAY(Order Date)를 페이지 선반으로 이동하고 연결된 컨트롤을 사용하여 페이지를 탐색합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pages6.gif)

페이지 선반에 필드를 추가하면 뷰 오른쪽에 페이지 컨트롤이 자동으로 추가됩니다.

이 컨트롤을 사용하여 페이지를 탐색할 수 있습니다. 뷰에서는 다음과 같은 세 가지 방법으로 페이지를 탐색할 수 있습니다.

- 특정 페이지로 이동
- 수동으로 페이지 이동
- 자동으로 페이지 이동

### 특정 페이지로 이동

특정 페이지를 표시하려면 드롭다운 목록에서 보려는 멤버 또는 값을 선택하십시오.

![특정 페이지로 이동합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pages_shelf7.gif)

### 수동으로 페이지 이동

다음 중 하나를 수행하여 페이지 시퀀스를 수동으로 이동할 수 있습니다.

- 드롭다운 목록의 양끝에 있는 앞으로 단추와 뒤로 단추를 사용하여 한 번에 한 페이지씩 탐색합니다.
- 페이지 슬라이더를 사용하여 페이지 시퀀스를 앞과 뒤로 빠르게 스크롤합니다.
- 아래의 바로 가기 키 중 하나를 사용하여 페이지 시퀀스를 앞과 뒤로 스크롤합니다.
    
    <table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">앞으로 재생을 시작하고 중지합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Shift+F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">뒤로 재생을 시작하고 중지합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ctrl+.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">한 페이지 앞으로 건너뛰기</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Ctrl+,</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">한 페이지 뒤로 건너뛰기</td></tr></tbody></table>
    
    Mac에서 동등한 바로 가기 키는 다음과 같습니다.
    
    <table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">앞으로 재생을 시작하고 중지합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Shift-F4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">뒤로 재생을 시작하고 중지합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Command-마침표</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">한 페이지 앞으로 건너뛰기</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Command-쉼표</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">한 페이지 뒤로 건너뛰기</td></tr></tbody></table>

### 자동으로 페이지 이동

재생 컨트롤을 사용하여 뷰에서 페이지 슬라이드 쇼를 볼 수 있습니다. 언제든지 앞뒤로 재생하고 재생을 중지할 수 있습니다. 컨트롤의 오른쪽 맨 아래에 있는 속도 컨트롤을 사용하여 재생 속도를 제어할 수 있습니다. 가장 작은 막대가 가장 느린 재생 속도를 나타냅니다.

![비주얼리제이션에서 Order Date(주문 날짜)를 탐색하고 볼 수 있는 단추가 있는 슬라이더입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pages_shelf8.png)

### 페이지 기록 표시

기록 표시 확인란을 사용하여 페이지 기록을 표시합니다. 페이지 기록을 사용하면 이전 페이지의 마크가 현재 페이지에 표시됩니다.

_Tableau Desktop 에서만_: 기록 드롭다운 컨트롤을 열어 표시할 마크와 표시 시기를 지정합니다.

![길이, 유형, 형식 등 데이터 기록을 표시하기 위한 옵션이 있는 양식입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pages7.png)

기록 드롭다운 컨트롤에는 다음과 같은 옵션이 있습니다.

- 다음에 대한 기록을 표시할 마크 - 선택한 마크, 하이라이트된 마크, 기록 표시를 위해 수동으로 선택한 마크 또는 모든 마크에 대한 기록을 표시할 것인지 선택합니다. 마크 기록을 수동으로 표시하려면 뷰에서 마크를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 페이지 기록 메뉴에서 옵션을 선택합니다.
- 길이 - 기록에 표시할 페이지 수를 선택합니다.
- 표시 - 기록 마크, 이전 값을 통한 라인 추적 또는 둘 다를 표시할 것인지 지정합니다.
- 마크 – 색상 밝기 양을 포함하여 기록 마크의 서식을 지정합니다. 색상을 자동으로 설정하면 기본 마크 색상 또는 색상 선반의 색상 인코딩이 마크에 사용됩니다.
- 추적 - 기록 마크를 통해 그려지는 라인의 서식을 지정합니다. 이 옵션은 표시 옵션에서 추적을 선택한 경우에만 사용할 수 있습니다.

페이지에 색상당 마크가 많을 경우 페이지 추적이 표시되지 않을 수도 있습니다. 뷰의 세부 수준은 페이지 선반 및 색상 대상의 세부 수준보다 낮거나 같아야 합니다. 또한 추적은 사각형, 원 또는 모양과 같은 불연속형 마크 유형에 대해서만 지원됩니다. 마크 유형이 자동인 경우에는 지원되지 않습니다.

### 대시보드의 페이지(Tableau Desktop만 해당)

대시보드에 페이지 선반의 동일한 필드를 사용하는 다중 뷰가 포함된 경우 동기화됨 옵션을 선택하여 단일 페이지 컨트롤로 모든 뷰를 제어할 수 있습니다. 이 옵션은 대시보드에 표시된 페이지 컨트롤에서만 사용할 수 있습니다.

![동기화됨 옵션을 선택하면 단일 페이지 컨트롤로 모든 뷰를 제어할 수 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pages9.gif)

## 추가 선반, 범례, 카드 및 컨트롤

일부 선반, 범례, 카드 또는 컨트롤은 뷰를 사용하면서 실행한 작업의 결과로만 표시됩니다. 예를 들어 색상 범례는 색상에 필드가 있는 경우에만 표시됩니다.

![범례에 배송 형태별 색상이 나와 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/color1.png)

Tableau는 이러한 뷰 요소를 이동하거나 다른 방식으로 사용자 지정할 수 있는 컨트롤을 제공합니다.

다음 목록에서는 이러한 선반, 범례, 카드 또는 컨트롤 각각에 대해 설명합니다.

- 측정값 선반 - 측정값은 항상 데이터 패널에 표시되며 한 필드에 수집된 데이터의 모든 측정값을 포함하는 특수한 필드입니다. Tableau에서 여러 측정값이 동일한 축을 공유하는 경우 뷰에 자동으로 측정값이 추가됩니다. 측정값이 뷰에 있는 경우 포함되는 측정값을 표시하는 측정값 선반이 표시됩니다. 이 카드를 통해 측정값을 추가하거나 제거할 수 있습니다. 자세한 내용은 [측정값 및 측정값 이름](https://help.tableau.com/current/public/desktop/ko-kr/datafields_understanddatawindow_meavalues.htm)을 참조하십시오.
- 색상 범례 – 색상에 필드가 있는 경우 색상이 할당된 방식을 표시합니다. 자세한 내용은 [마크에 색상 할당](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties.htm#ColorProp)을 참조하십시오.
- 모양 범례 – 모양에 필드가 있는 경우 모양이 할당된 방식을 표시합니다. 자세한 내용은 [마크 모양 변경](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties.htm#ShapeProp)을 참조하십시오.
- 크기 범례 – 크기에 필드가 있는 경우 크기가 할당된 방식을 표시합니다. 자세한 내용은 [마크 크기 변경](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties.htm#SizeProp)을 참조하십시오.
- 지도 범례 - 맵의 기호 및 패턴에 대한 범례를 표시합니다. 모든 맵 공급자에 지도 범례를 사용할 수 있는 것은 아닙니다.
- 매개 변수 컨트롤 – 통합 문서에 있는 매개 변수마다 별도의 매개 변수 컨트롤이 제공됩니다. 자세한 내용은 [매개 변수 만들기](https://help.tableau.com/current/public/desktop/ko-kr/parameters_create.htm)를 참조하십시오.
- 제목 – 기본적으로 뷰마다 제목이 표시됩니다. 기본 제목은 시트 이름입니다. 제목을 편집하려면 제목을 두 번 클릭(Mac의 경우 Control 클릭)합니다. 자세한 내용은 [뷰의 개별 부분에 대한 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_titlecaption.htm)을 참조하십시오.
- 캡션 – 뷰의 캡션을 표시하려면 워크시트 메뉴에서 캡션 표시를 선택합니다.
- 요약 카드 – 뷰의 요약 카드를 표시하려면 워크시트 메뉴에서 요약 표시를 선택합니다. 자세한 내용은 [요약 카드](https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_summary.htm)를 참조하십시오.
- 페이지 컨트롤 – 페이지 선반에 필드가 있는 경우 페이지를 탐색할 수 있는 옵션을 제공합니다. 자세한 내용은 [페이지 선반](#Pages)을 참조하십시오.
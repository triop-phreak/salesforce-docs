---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc109d67d3374bc0d73448500ec4592e7a1f849ef8f8790f6fb31abbe7a7882d
title: 필드를 뷰로 끌어 비주얼리제이션 작성 시작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/buildmanual_dragging.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/buildmanual_dragging.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea8adc2434bed141e8d0311877f1467a82395343c306cec6d44bf12dff0aeda0
description: Start building a visualization by dragging dimension and measure fields onto Rows, Columns, and Marks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 필드를 뷰로 끌어 비주얼리제이션 작성 시작

모든 뷰의 기본 구조는 행 및 열 선반과 마크 카드의 서로 다른 속성에 배치되는 차원 및 측정값 필드로 구성됩니다.

데이터 패널에서 뷰로 필드를 추가하여 비주얼리제이션을 작성합니다. 비주얼리제이션을 작성할 때 뷰의 서로 다른 영역에 필드를 필요한 수만큼 추가한 다음 데이터를 탐색하면서 이러한 필드를 이동할 수 있습니다.

## 뷰 작성을 시작하는 다양한 방법

뷰를 작성할 때는 데이터 패널의 필드를 추가합니다. 이 작업은 여러 가지 방법으로 수행할 수 있습니다. 예를 들면 다음과 같습니다.

- 데이터 패널에서 필드를 끌어와 모든 Tableau Desktop 워크시트에 포함되는 카드 및 선반에 놓습니다.
- 데이터 패널에서 하나 이상의 필드를 두 번 클릭합니다.
- 데이터 패널에서 하나 이상의 필드를 선택하고 선택한 필드에 해당하는 차트 유형을 식별하는 표현 방식에서 차트 유형을 선택합니다. 자세한 내용은 [표현 방식을 사용하여 뷰 시작](https://help.tableau.com/current/public/desktop/ko-kr/buildauto_showme.htm)을 참조하십시오.
- 필드를 여기에 필드 놓기 그리드에 놓아 테이블 형식 큐브 뷰에서 뷰를 만들기 시작할 수 있습니다.
    
    !['여기에 필드 놓기'라는 레이블이 지정된 세 개의 위치가 있는 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dropFieldHere.png)

Tableau에서 데이터를 탐색하면서 뷰를 작성하는 많은 방법이 있다는 것을 알게 됩니다. Tableau는 매우 유연하며 전혀 까다롭지 않습니다. 뷰를 작성할 때 질문에 대한 답을 얻지 못하는 경로인 경우 언제라도 실행 취소하여 이전 탐색 지점으로 되돌릴 수 있습니다.

- 실행 취소하거나 다시 실행하려면 툴바에서 실행 취소 ![왼쪽을 가리키는 화살표입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/undo.png) 또는 다시 실행 ![다시 실행 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/redo.png)을 클릭합니다.

통합 문서를 연 마지막 시점까지 모든 작업을 실행 취소할 수 있습니다. 원하는 만큼 실행 취소하거나 다시 실행할 수 있습니다.

## 끌기 기본

빈 워크시트에서 새 데이터 뷰를 만들기 시작할 때는 필드를 데이터 패널에서 끌어 선반 대신 뷰에 직접 놓을 수 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/wwd_fieldshelf.png)

Tableau Desktop에서 필드를 끌어오는 동안 뷰의 다양한 영역을 마우스오버하면 필드가 뷰의 구조에 통합되는 방식을 확인할 수 있습니다. 예를 들어 차원은 대체로 뷰에 행 및 열 머리글을 추가하고, 측정값은 연속형 축을 추가합니다. 아래 일부 예제는 필드가 뷰에 추가되는 방식입니다.

- 차원을 사용하여 머리글을 추가한 후 파란색 끌어 놓기 영역에 두기
- 측정값을 사용하여 축을 추가한 후 녹색 끌어 놓기 영역에 두기
- 표현 방식을 사용하여 최상의 방법에 따라 자동으로 필드 추가
    
    ![필드를 끌어 놓는 영역이 있는 세 개의 컨테이너입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dragfields6.png)

차원 및 측정값에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

뷰의 활성 영역 중 하나에 필드를 놓으면 해당 필드가 뷰에 추가되고 선반 또는 카드 중 하나에도 추가됩니다. 예를 들어 아래 뷰에서는 Segment 차원이 행 선반에 추가되고 Profit 측정값이 열 선반에 추가된 후 데이터 값이 합산되도록 자동으로 집계되었습니다.

![가로 막대 차트는 세그먼트별 수익을 표시합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dragfields7.png)

물론 필드를 뷰의 활성 영역으로 끄는 대신 선반으로 직접 끌 수도 있습니다. 한 선반에서 다른 선반으로 필드를 끌어 놓을 수도 있습니다. 선반에서 필드를 제거하려면 선반을 워크시트 바깥쪽으로 끌거나 뷰에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하여 사용 가능한 필드 메뉴에서 제거를 선택합니다. 또한 Tableau Desktop에서 선반을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 선반 지우기를 선택하여 선반에서 여러 필드를 빠르게 제거할 수 있습니다.

## 머리글 추가

기존 머리글의 한쪽이나 축의 왼쪽에 불연속형(파란색) 차원을 끌어 놓아 머리글을 뷰에 추가할 수 있습니다. 예를 들어 아래 뷰에서는 여러 위치에 Region 차원을 끌어 놓는 방법으로 이 차원을 추가할 수 있습니다.

![차원을 여러 영역에 끌어 놓은 결과를 보여주는 gif](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield1_1.gif)

뷰를 마우스오버할 때 표시되는 검정색 점선은 머리글을 추가할 수 있는 활성 영역을 나타냅니다.

## 축 추가

연속형(녹색) 측정값을 뷰의 활성 영역에 끌어 놓으면 축을 추가할 수 있습니다. 뷰에 축이 이미 있는 경우 기존 축을 바꾸거나, 새 측정값을 기존 축과 통합하거나, 보조 축을 추가할 수 있습니다.

### 기존 축 바꾸기

뷰에서 축의 왼쪽 맨 위에 새 측정값을 끌어 놓습니다. 측정값을 놓으면 단일 축이 남게 됨을 나타내기 위해 작은 사각형 끌어 놓기 영역이 나타나고 단일 축 아이콘이 표시됩니다. 여기서는 한 측정값(Sales)을 다른 측정값(Profit)으로 바꿉니다.

![축에 끌어 놓는 방식으로 Sales 측정값을 Profit으로 바꾸는 gif](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield3.gif)

### 단일 축에 측정값 혼합

새 측정값을 기존 축 위에 끌어 놓으면 다중 측정값을 단일 축에 표시할 수 있습니다. 측정값 통합 시 측정값 이름 및 측정값 필드가 사용됩니다. 자세한 내용은 [측정값 및 측정값 이름](https://help.tableau.com/current/public/desktop/ko-kr/datafields_understanddatawindow_meavalues.htm)을 참조하십시오.

아래 이미지에서는 두 번째 측정값(Profit)을 축의 기존 측정값(Sales)에 추가합니다.

![데이터 패널에서 세로 축의 끌어 놓기 영역까지 화살표가 이어져 있는 라인 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield2-1.png)

그 결과, 두 측정값이 모두 단일 축을 따라 그려진 뷰가 생성됩니다. 이 경우 Sales는 주황색으로 표시되고 Profit은 파란색으로 표시됩니다.

![주황색과 파란색의 두 개의 라인이 있는 라인 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield2-2.png)

### 이중 축 추가

필드를 뷰의 오른쪽으로 끌어 측정값을 이중 축으로 추가합니다. 이중 축은 서로 다른 눈금을 사용하는 두 필드를 비교하려는 경우에 유용합니다. 이 경우 두 축을 통합하면 뷰가 왜곡되어 보일 수 있습니다. 대신 이중 축을 추가할 수 있습니다.

![데이터 패널에서 비주얼리제이션의 끌어 놓기 영역 오른쪽 끝까지 화살표가 이어져 있는 라인 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield7_1.png)

그 결과, Profit 축이 파란색 라인에 해당하고 Sales 축이 주황색 라인에 해당하는 이중 축 뷰가 생성됩니다.

![두 개의 라인(하나는 주황색, 하나는 파란색)과 두 개의 축(하나는 왼쪽, 하나는 오른쪽)이 있는 이중 축 라인 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield7_2.png)

### 이중 축 사용

- 열 선반과 행 선반에 각각 두 개씩, 최대 4개의 축을 추가할 수 있습니다.
- 측정값을 이중 축으로 전환하려면 행 또는 **열** 선반에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 이중 축을 선택합니다.
- 이중 축을 동기화하려면(양쪽 세로 축은 유지하되 배율은 동기화), 오른쪽 축(이 경우 Profit)을 마우스 오른쪽 단추로 클릭하고 축 동기화를 선택합니다.
- 마크가 쌓이는 순서를 변경하려면 두 축 중 하나를 마우스 오른쪽 단추로 클릭하고 맨 앞으로 마크 이동 또는 맨 뒤로 마크 이동을 선택합니다.

## 행 및 열 다시 정렬

행 및 열 선반에서 필드의 순서를 변경하거나 머리글 또는 축의 선택 테두리를 끌어 놓아 뷰에서 행 및 열을 다시 정렬할 수 있습니다.

![뷰에서 끌어오고 행 선반에서 필드 순서를 바꾸어 머리글을 다시 정렬](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield8-1.gif)

## 두 번 클릭으로 뷰에 필드 자동 추가

Tableau에서는 자동으로 데이터 뷰를 생성하기 위한 추가 방법인 자동 두 번 클릭을 지원합니다. 이 방법을 사용하려면 데이터 패널에서 원하는 필드를 두 번 클릭합니다. 각 필드가 뷰에 자동으로 추가됩니다. 즉, 두 번 클릭할 때마다 추가 필드가 지능적인 방식으로 선반에 추가됩니다. 표현 방식과 마찬가지로 이 기능은 데이터 표시 방식을 지능적으로 "추측"하는 기능을 활용합니다. 두 번 클릭하면 추가적으로 수정하지 않아도 사용할 수 있는 뷰가 만들어지는 경우도 있습니다. 그러나 이상적인 결과를 얻기 위해 수정할 수 있는 시작점이 제공되는 경우가 더 많습니다.

1. 데이터 패널에서 Profit 측정값을 두 번 클릭하면 해당 필드가 지능적인 방식으로 뷰에 자동으로 추가됩니다.
    
    ![Profit(수익)의 막대 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/doubleclick1.png)
2. 데이터 패널에서 Category차원을 두 번 클릭하면 Profit이 행 선반에 이미 있다는 사실에 기반하여 해당 필드가 뷰에 자동으로 추가됩니다.
    
    ![범주별 수익을 표시하는 막대 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/doubleclick2.png)
3. 데이터 패널에서 Order Date 차원을 두 번 클릭하면 뷰에 있는 다른 필드의 배치를 기반으로 해당 필드가 열 선반에 자동으로 추가됩니다. 여러 필드를 두 번 클릭하면 필드가 연속해서 뷰에 추가됩니다. 필드를 클릭한 순서에 따라 만들어지는 뷰의 유형이 결정됩니다.
    
    ![Furniture(가구), Office Supplies(사무용품), Technology(기술)의 수년간 수익을 표시하는 라인 차트](/tableau/current/ko-kr/public/desktop/ko-kr/Img/doubleclick3.png)

다음 표에서는 데이터 패널에서 필드를 두 번 클릭하여 자동 뷰를 만들 때 사용되는 일부 규칙에 대해 설명합니다.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td>텍스트 테이블</td><td>차원을 먼저 추가하면 텍스트 테이블(또는 크로스탭)이 생성됩니다. 이후에 필드를 클릭할 때마다 텍스트 테이블이 구체화됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>막대</td><td>측정값을 먼저 추가하고 차원을 추가하면 막대 뷰가 생성됩니다. 날짜 차원을 추가하여 뷰가 라인으로 변경된 경우가 아니면 이후에 클릭할 때마다 막대 뷰가 구체화됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>라인</td><td>측정값을 먼저 추가하고 날짜 차원을 추가하면 라인 뷰가 생성됩니다. 이후에 클릭할 때마다 라인 뷰가 구체화됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>연속형 라인</td><td>연속형 차원을 먼저 추가하고 측정값을 추가하면 연속형 라인 뷰가 생성됩니다. 이후 차원을 추가하면 연속형 라인 뷰가 구체화됩니다. 이후 측정값을 추가하면 뷰에 수량 축이 추가됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>분산형</td><td>측정값을 먼저 추가하고 다른 측정값을 추가하면 분산형 뷰가 생성됩니다. 이후 차원을 추가하면 분산형 뷰가 구체화됩니다. 이후 측정값을 추가하면 분산형 행렬이 만들어집니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>맵</td><td>지리적 필드를 추가하면 위도와 경도가 축으로 사용되고 세부 수준 선반에 지리적 필드가 있는 맵 뷰가 생성됩니다. 이후 차원을 추가하면 뷰에 행이 추가되고 이후 측정값을 추가하면 크기 및 색상 인코딩이 추가되어 맵이 구체화됩니다.</td></tr></tbody></table>

  

## 기타 리소스

[데이터를 탐색할 기본 뷰 작성](https://help.tableau.com/current/public/desktop/ko-kr/getstarted_buildmanual_ex1basic.htm)

[데이터 뷰에서 일반적인 차트 유형 작성](https://help.tableau.com/current/public/desktop/ko-kr/dataview_examples.htm)

## 이 섹션의 다른 문서
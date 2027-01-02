---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72238b2c60913310474e8f5fea902fb4094f6262a9b5cc5973a9ae90ec0e23b2
title: 데이터를 탐색할 기본 뷰 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/getstarted_buildmanual_ex1basic.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/getstarted_buildmanual_ex1basic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32ef2d520bcef5273f7e4e9bb5b9d3f81f14b31be0cff43b32a4deaa67a512d2
description: Build a basic view with Sample - Superstore to explore your data in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터를 탐색할 기본 뷰 작성

이 항목에서는 샘플 – 슈퍼스토어 데이터 원본을 사용하여 기본적인 뷰를 만들고 데이터를 탐색하는 방법을 단계별로 안내합니다.또한 탐색하는 과정을 통해 Tableau에서 데이터의 뷰가 발전하는 방식으로 보여 줍니다.

Tableau Cloud 및 Tableau Server를 사용하여 데이터를 탐색하고 뷰를 편집하는 경우 [웹에서 Tableau 사용](https://help.tableau.com/current/pro/desktop/ko-kr/web_author_home.htm)을 참조하십시오.

## 데이터에 연결

첫 번째 단계는 탐색할 데이터에 연결하는 것입니다.이 예에서는 Tableau Desktop의 샘플 – 슈퍼스토어 데이터에 연결하는 방법을 보여 줍니다.

1. Tableau를 열고 샘플 – 슈퍼스토어 Excel 파일에 연결합니다.
    
    - **Tableau Desktop**: 시작 페이지의 연결에서 Microsoft Excel을 선택합니다.열기 대화 상자에서 /문서/내 Tableau 리포지토리/데이터 원본/버전 번호/\[언어\]로 이동하여 샘플 – 슈퍼스토어를 선택한 다음 열기를 선택합니다.
    - **Tableau Studio 기반 Tableau Desktop**: 툴바에서 연결을 선택한 다음 파일을 선택합니다.파일에 연결 대화 상자에서 찾아보기를 선택합니다./문서/내 Tableau 리포지토리/데이터 원본/버전 번호/언어로 이동하여 샘플 – 슈퍼스토어를 선택한 다음 열기를 선택합니다.
    
    **참고**: Tableau Studio에서는 시작 페이지의 커넥터 목록이 연결 메뉴로 대체됩니다.Excel 및 기타 파일 유형은 파일 아래에 있습니다.데이터베이스 및 클라우드 원본은 커넥터 아래에 있습니다.
2. Excel 데이터에 연결한 후 데이터 원본 페이지에 데이터의 시트 또는 테이블이 표시됩니다."Orders" 테이블을 _캔버스_로 끌어 놓아 데이터 탐색을 시작합니다.
    
    ![캔버스에 주문 테이블이 있는 데이터 원본 페이지입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/gs_connect8.png)
    
    데이터 구성 방식에 따라, Tableau에서 데이터 탐색을 시작하기 전에 추가로 데이터를 준비하고 통합해야 할 수 있습니다.데이터 연결에 대한 자세한 내용은 [데이터 연결 및 준비](https://help.tableau.com/current/pro/desktop/ko-kr/data.htm)와 [데이터 작업을 위한 팁](https://help.tableau.com/current/pro/desktop/ko-kr/data_tips.htm)을 참조하십시오.
3. 시트 탭을 선택하여 새 워크시트로 이동하고 분석을 시작합니다.

### 데이터 패널 정보

워크시트에서 데이터 원본의 열은 데이터 패널 왼쪽에 필드로 표시됩니다.데이터 패널에는 테이블에서 구성된 다양한 필드가 포함되어 있습니다.데이터 원본의 각 테이블 또는 폴더에 대해 차원 필드는 회색 라인 위에 나타나고 측정값 필드는 회색 라인 아래에 나타납니다.일반적으로 차원 필드에는 제품 유형, 날짜 등의 범주형 데이터가 포함되고 측정값 필드에는 매출, 수익 등의 숫자 데이터가 포함됩니다.경우에 따라 테이블이나 폴더가 처음에 차원 또는 측정값만 포함할 수 있습니다.자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

데이터 패널에서 필드를 찾는 것에 대한 자세한 내용은 [필드 찾기](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm#Find)를 참조하십시오.작업 영역의 여러 부분에 대한 자세한 내용은 [Tableau 작업 영역](https://help.tableau.com/current/pro/desktop/ko-kr/environment_workspace.htm)을 참조하십시오.

통합 문서에 둘 이상의 데이터 원본이 있는 경우 데이터 패널에서 데이터 원본 연결 이름을 클릭하여 사용하도록 선택합니다.자세한 내용은 [데이터 패널의 데이터 원본으로 이동](https://help.tableau.com/current/pro/desktop/ko-kr/multipleconnections_navigateconnections.htm)을 참조하십시오.

팁: 데이터 패널에서 필드를 사용자 지정할 수 있는 다양한 방법에 대한 자세한 내용은 [데이터 패널의 필드 구성 및 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm), [필드의 기본 설정 편집](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm) 및 [데이터 패널의 데이터 필드 작업](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_understanddatawindow.htm)를 참조하십시오.

관련 차원 필드가 있는 경우 폴더 또는 계층으로 그룹화하려는 경우가 있습니다.예를 들어 이 데이터 원본에서 Country, State, City 및 Postal Code는 Location이라는 계층으로 그룹화되었습니다.필드에서 \[+\] 기호를 선택하여 계층을 드릴다운하거나 필드에서 \[-\] 기호를 선택하여 다시 드릴업할 수 있습니다.

## 뷰 작성

**뷰**는 Tableau에서 만드는 비주얼리제이션(또는 viz)입니다.비주얼리제이션은 차트, 그래프, 맵, 플롯 또는 텍스트 테이블일 수 있습니다.

뷰 작성을 시작하기 전에 데이터에서 얻고 싶은 답변의 질문을 고려하십시오.Tableau에서 작성하는 모든 뷰는 질문에서 시작됩니다.무엇을 알고 싶습니까?

필드를 뷰나 선반에 끌어 놓을 때마다 데이터에 대한 질문을 하게 됩니다.질문은 선택한 필드, 배치 위치 및 뷰에 추가하는 순서에 따라 달라집니다.

질문을 할 때마다 뷰가 변경되어 답을 시각적으로 표시합니다. 이 과정에서 모양, 텍스트, 계층, 테이블 구조, 축, 색상으로 표현되는 마크가 사용됩니다.

### 뷰 작성을 시작하는 다양한 방법

뷰를 작성할 때는 데이터 패널의 필드를 추가합니다.이 작업은 여러 가지 방법으로 수행할 수 있습니다.

예를 들면 다음과 같습니다.

- 데이터 패널에서 필드를 끌어와 모든 Tableau 워크시트에 포함되는 카드 및 선반에 놓습니다.
- 데이터 패널에서 하나 이상의 필드를 두 번 클릭합니다.
- 데이터 패널에서 하나 이상의 필드를 선택하고 선택한 필드에 해당하는 차트 유형을 식별하는 표현 방식에서 차트 유형을 선택합니다.자세한 내용은 [표현 방식을 사용하여 뷰 시작](https://help.tableau.com/current/pro/desktop/ko-kr/buildauto_showme.htm)을 참조하십시오.
- 테이블 형식 뷰를 만들려면 여기에 필드 놓기 그리드에 필드를 놓습니다.
    
    !['여기에 필드 놓기'라는 레이블이 지정된 세 개의 위치가 있는 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dropFieldHere.png)
    
    필드를 사용하여 비주얼리제이션을 작성하는 것에 대한 자세한 내용은 [필드를 뷰로 끌어 비주얼리제이션 작성 시작](https://help.tableau.com/current/pro/desktop/ko-kr/buildmanual_dragging.htm)를 참조하십시오.
    
    Tableau에서 데이터를 탐색하면서 뷰를 작성하는 많은 방법이 있다는 것을 알게 됩니다.Tableau는 매우 유연하며 전혀 까다롭지 않습니다.뷰를 작성할 때 질문에 대한 답을 얻지 못하는 경로인 경우 언제라도 실행 취소하여 이전 탐색 지점으로 되돌릴 수 있습니다.
    
    - 실행 취소하거나 다시 실행하려면 툴바에서 실행 취소 ![왼쪽을 가리키는 화살표입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/undo.png) 또는 다시 실행 ![다시 실행 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/redo.png)을 선택합니다.
    
    통합 문서를 연 마지막 시점까지 모든 작업을 실행 취소할 수 있습니다.원하는 만큼 실행 취소하거나 다시 실행할 수 있습니다.

### 처음부터 뷰 작성

다음 단계에서는 연도별 수익을 보여 주는 기본적인 뷰를 작성하는 방법을 보여 줍니다.

1. 데이터 패널의 **차원** 영역에서 Order Date 필드를 **열** 선반으로 끌어 놓습니다.Order Date를 표시하려면 Order 계층을 확장해야 할 수 있습니다.
    
    필드를 선반 위로 끌 때 더하기 기호가 나타나면 선반에 필드를 배치할 수 있습니다.
    
    ![주문 날짜 차원을 데이터 패널에서 열 선반으로 끌어 놓는 것을 나타내는 화살표가 있는 Tableau 비주얼리제이션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example1a.png)
    
    결과 테이블에는 열 4개와 행 1개가 있습니다.각 열 머리글은 Order Date 필드의 멤버를 나타냅니다(기본 날짜 수준은 YEAR임).각 셀에는 이 뷰의 현재 마크 유형이 텍스트임을 나타내는 자리 표시자인 'Abc' 레이블이 포함됩니다.
    
    ![연도별 주문 날짜를 표시한 테이블입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Example_1b.png)
    
    필드가 _불연속형_임을 나타내는 파란색으로 표시됩니다.자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.
    
    기본 날짜 수준은 둘 이상의 불연속 값(예: 여러 연도 및 여러 달)을 포함하는 가장 높은 수준으로 결정됩니다.즉, \[Order Date\]에 한 연도의 데이터만 포함되어 있지만 여러 월이 있는 경우 기본 수준은 월이 됩니다.필드 메뉴를 사용하여 날짜 수준을 변경할 수 있습니다.  
    ![연도, 분기, 월, 일 등 다양한 날짜 형식이 표시된 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Example_1c.png)
    
    왜 두 가지 날짜 수준(연도부터 일까지)이 있는지 궁금하다면 첫 번째 옵션 집합은 날짜 부분(불연속형 레이블이므로 '5월'은 2024년 또는 2034년과 같은 값)을 사용하고 두 번째 옵션 집합은 날짜 잘림(연속형 값이므로 2024년 5월은 2034년 5월과 다른 값)을 사용하기 때문입니다.자세한 내용은 [날짜 수준 변경](https://help.tableau.com/current/pro/desktop/ko-kr/dates_levels.htm)을 참조하십시오.
    
    **팁:** 시트에서 제목을 숨기려면 제목(시트 1) 오른쪽에 있는 드롭다운을 선택하고 제목 숨기기를 선택합니다.
2. **데이터** 패널에서 Profit 필드를 행 선반으로 끌어 놓습니다.
    
    !['수익'과 '주문 날짜' 필드가 연간 수익을 계산하는 테이블을 구성하고 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Example_1d.png)
    
    Profit 필드가 행 선반에서 연속형임을 나타내는 녹색으로 표시됩니다.또한 필드 이름이 SUM(Profit)으로 변경됩니다.측정값을 뷰에 추가하면 측정값이 자동으로 집계되는데, 이 측정값의 기본 집계가 SUM이기 때문입니다.측정값을 뷰에 추가할 때의 동작과 그 이유에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.
    
    테이블이 라인 차트로 변환되고 측정값에 대한 세로 축이 왼쪽에 만들어집니다.
    
    라인 차트는 시간대별로 데이터를 비교하고 추세를 효과적으로 식별하는 데 유용합니다.
    
    이 라인 차트는 시간대별 수익을 보여 줍니다.라인의 각 요소는 해당 연도의 수익 합계를 보여 줍니다.
    
    ![2021년부터 2024년까지 꾸준한 수익 증가를 나타낸 라인 그래프입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Example_1e.png)
    
    다음 단계에서는 시간 차원을 보다 깊게 살펴봅니다.
    
    ## 데이터 드릴다운
    
    이 단계에서는 연도와 함께 분기를 표시하도록 뷰를 수정하는 방법을 보여 줍니다.계층을 드릴다운하면 뷰가 중첩된 테이블로 변경됩니다.
    
    다음 방법 중 하나를 사용하여 \[Order Date\]를 분기별로 표시할 수 있습니다.
    
    - 열에서 연도(Order Date) 필드의 왼쪽에 있는 더하기 단추 ![더하기 기호입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/symbol_plusminus.png)를 선택합니다.
        
        ![열 선반의 차원 위에 커서를 마우스오버하면 'Order Date 연도'라는 도구 설명이 나타납니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example2a.png)
    - 데이터 패널에서 **Order Date** 필드를 **열** 선반으로 다시 끌어 연도(Order Date) 오른쪽에 놓습니다.
    
    새 차원에 의해 뷰가 각 연도의 개별 패널로 나뉩니다.각 패널에는 분기에 대한 열이 있습니다.이 뷰는 분기를 연도 안에 중첩하여 여러 머리글을 표시하기 때문에 중첩된 테이블이라고 합니다.이 예에서 "머리글"이라는 단어는 약간 오해의 소지가 있습니다. 연도 머리글은 차트 상단에 표시되고 분기 머리글은 하단에 표시되기 때문입니다.
    
    ![2016년부터 2019년까지 분기별 이익을 보여주는 라인 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example2c.png)
    
    ## 소형 다중을 사용하여 세부 수준 높이기
    
    이 단계에서는 중첩된 테이블 뷰를 수정하여 Customer Segment를 추가하는 방법을 보여 줍니다.그러면 _소형 다중_ 뷰라는 것이 생성됩니다.
    
    **데이터** 패널에서 Segment 차원을 끌어서 행의 **SUM(Profit)** 바로 왼쪽에 놓습니다.
    
    ![데이터 패널에서 행 선반으로 Segment(세그먼트) 차원을 끌어다 놓는 것을 나타내는 화살표가 있는 비주얼리제이션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example3c.png)
    
    필드가 행 선반에 추가되고 행 머리글이 만들어집니다.각 머리글은 Segment 필드의 멤버를 나타냅니다.
    
    필요에 따라 Segment를 뷰의 Profit 축 왼쪽으로 끌어도 동일한 결과를 얻을 수 있습니다(아래 이미지에 표시되어 있음).대부분의 경우 Tableau는 뷰에 필드를 추가하는 방법을 여러 개 지원합니다.
    
    ![시간대별 수익을 보여주는 라인 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example3a.png)
    
    **참고:** Tableau에서는 행 또는 열 선반의 측정값 오른쪽에 차원을 배치할 수 없습니다. 이는 이러한 시각적 구조가 뷰에서 의미가 없기 때문입니다.
    
    새 차원에 의해 뷰가 연도와 세그먼트의 각 조합에 대해 하나씩, 12개 패널로 나뉩니다.이 뷰는 중첩된 테이블의 보다 복잡한 예입니다.이와 같이 개별 차트의 그리드가 포함된 뷰를 소형 다중 뷰라고 합니다.
    
    ![2016년부터 2019년까지의 세그먼트별 및 분기별 수익을 나타낸 라인 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example3b.png)
    
    이는 뷰에 적합한 세부 수준을 보여줄 수 있습니다.이 시점에서 사용할 수 있는 또 다른 옵션은 뷰에서 일부 데이터를 필터링하여 단순화하는 것입니다.
    
    ## 탐색에 집중하도록 뷰 필터링
    
    이 섹션에서는 데이터 하위 집합만 표시하여 탐색의 집중도를 높이는 방법을 보여 줍니다. 예를 들어 2018 및 2019년의 주문에 대한 데이터만 표시하도록 뷰를 수정합니다.
    
    1. **데이터** 패널에서 **Order Date** 측정값을 끌어와 필터 선반에 놓습니다.
        
        ![주문 날짜를 기준으로 필터링할 수 있는 옵션이 있는 필터 필드 대화 상자와 연도 측정값이 하이라이트된 모습입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example4a.png)
    2. 필터 필드 대화 상자에서 필터링할 날짜 수준인 연도를 선택합니다.다음을 클릭합니다.
    3. 다음 패널에서 뷰에 포함하지 않을 두 연도(여기서는 2021 및 2022)를 지웁니다.
    4. 작업을 마쳤으면 확인을 선택합니다.
    
    뷰가 업데이트되고 Order Date가 2023년 또는 2024년인 데이터 행만 표시됩니다.이제 관심 있는 데이터를 표시할 공간을 확보할 수 있습니다.
    
    ![2018년과 2019년의 세그먼트별 및 분기별 수익을 나타내는 라인 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example4f.png)
    
    다음으로, 필드를 마크 카드의 색상 속성으로 끌어 데이터 탐색의 세부 수준을 높입니다.
    
    ## 마크 카드를 사용하여 분석 수준 높이기
    
    이 단계에서는 지역을 기반으로 마크에 색상을 지정하여 뷰를 수정하는 방법을 보여 줍니다.
    
    1. **데이터** 패널에서 Region 차원을 끌어와 색상에 놓습니다.
        
        색상에 차원을 배치하면 차원의 멤버에 따라 마크가 구분되고 각 멤버에 고유한 색상이 할당됩니다.색상 범례에는 각 멤버 이름과 관련 색상이 표시됩니다.
        
        ![데이터 패널에서 마크 카드의 색상 섹션으로 Region(지역) 차원을 끌어다 놓는 것을 나타내는 화살표가 있는 비주얼리제이션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example5a.png)
        
        이제 각 패널에 지역별로 하나씩, 4개의 라인이 있습니다.이제 비주얼리제이션에 지역 세부 수준을 요약한 수익 데이터가 표시됩니다.
        
        이제 뷰에 2018년 및 2019년에 대한 각 고객 세그먼트와 지역의 수익이 표시됩니다.
        
        ![2018년과 2019년의 지역별 및 분기별 수익 추세를 표시한 라인 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/example5b.png)
        
        마크 카드와 세부 수준에 대한 자세한 내용은 [선반 및 카드 참조](https://help.tableau.com/current/pro/desktop/ko-kr/buildmanual_shelves.htm#Mark), [마크](https://help.tableau.com/current/pro/desktop/ko-kr/view_parts.htm#Marks) 및 [차원이 뷰의 세부 수준에 영향을 미치는 방식](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm#DimLOD)을 참조하십시오.또한 Tableau Tim의 [데이터의 세부 수준 이해(영문)](https://www.tableautim.com/playlist-video/understanding-the-grain-of-your-data-in-tableau)를 참조하십시오.

## 추가적인 리소스

또한 관련 항목 및 사이트에 대해서는 다음을 참조하십시오.

- 심화 Tableau Desktop 자습서: [Tableau Desktop 시작하기](https://help.tableau.com/current/guides/get-started-tutorial/ko-kr/get-started-tutorial-home.htm)
- 온디맨드 웹 세미나: [Secrets of Visual Analytics(시각적 분석의 비밀)](https://www.tableau.com/ko-kr/learn/series/secrets-of-visual-analytics)
- 기본적인 차트 유형 작성: [데이터 뷰에서 일반적인 차트 유형 작성](https://help.tableau.com/current/pro/desktop/ko-kr/dataview_examples.htm) 및 [데이터에 맞는 차트 유형 선택](https://help.tableau.com/current/pro/desktop/ko-kr/what_chart_example.htm)
- 맵 작성: [Tableau의 맵 및 지리적 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/maps.htm)
- Tableau Cloud 및 Tableau Server를 사용하여 데이터를 탐색하고 뷰를 편집하는 경우: [웹에서 Tableau 사용](https://help.tableau.com/current/pro/desktop/ko-kr/web_author_home.htm)

**동영상 시청**: [Tableau Tim 웹 사이트](https://www.tableautim.com/playlist-video/pie-chart-in-tableau-tableau-charts) 및 [YouTube 채널](https://www.youtube.com/@TableauTim/videos)에서 논의 및 시연된 다양한 Tableau 개념 및 제품 기능을 볼 수 있습니다.
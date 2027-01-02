---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 250a62d034861bfe428c32b52563be30a4beea03a7765620d13ceaced67504c5
title: 테이블 및 셀 크기 조정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3d22daedcab5a64d73accdd1a994d16e8e4e528788bbab28fc06ad338a0520a
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 테이블 및 셀 크기 조정

테이블을 구성하는 행, 열 및 셀의 크기를 변경할 수 있습니다. 테이블 크기를 조정하는 최상의 방법은 뷰 유형 및 크기를 조정할 테이블 구성 요소에 따라 달라집니다.

## 명령을 사용하여 행 및 열 크기 조정

1. Tableau Desktop 워크시트에서 서식 \> 셀 크기를 선택합니다.  
    Tableau Cloud 또는 Tableau Server 워크시트에서 맞춤 메뉴를 확장하고 셀 크기를 선택합니다.  
    ![웹 맞춤 옵션의 메뉴입니다.](https://help.tableau.com/current/public/desktop/ko-kr/Resources/Images/Formatting_web_fit_menu.png "셀 크기 옵션이 있는 확장된 맞춤 메뉴")
2. 길게, 짧게, 넓게 또는 좁게 명령을 선택합니다. 이러한 명령을 빠르게 적용하려면 [행 및 열 크기 조정에 대한 바로 가기(Tableau Desktop)](https://help.tableau.com/current/public/desktop/ko-kr/shortcut.htm#Shortcuts_rows_columns)를 참조하십시오.

예를 들어 아래 뷰에서는 넓게와 길게 명령을 사용하여 뷰의 가독성을 높였습니다.

![지역 및 분기별로 분류된 매출 데이터를 표시하는 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/cellsize1.png)

**참고:** 지정된 필드의 모든 멤버는 동일한 너비와 높이를 갖습니다. 개별 필드 멤버의 크기를 조정할 수 없습니다.

## 수동으로 행 및 열 크기 조정

행과 열 머리글 또는 축의 너비나 높이를 수동으로 조정하려면 다음을 수행합니다.

1. 머리글이나 축의 세로 또는 가로 테두리 위에 커서를 놓습니다.
2. 크기 조정 커서 ![가로 끌기 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/symbol_horizdrag.png)가 표시되면 테두리를 클릭하고 왼쪽 및 오른쪽이나 위쪽 및 아래쪽으로 끌어옵니다.

![테두리를 오른쪽 또는 왼쪽으로 끌어 열 크기를 수동으로 조정하는 방법을 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_manual1.png)

**참고**: 웹 편집 시 데이터가 너무 많은 테이블에는 크기 조정 커서가 표시되지 않습니다. 이를 해결하고 열 크기를 조정하려면 데이터를 필터링(예: 마우스 오른쪽 단추를 클릭하고 단일 값만 유지)하고 원하는 대로 열 크기를 조정한 다음 필터를 제거하면 됩니다.

## 전체 테이블 크기 조정

셀 크기 메뉴에서 크게 또는 작게를 선택하여 전체 테이블의 크기를 늘리거나 줄일 수 있습니다. 예를 들어 아래 표시된 뷰의 열 너비와 행 높이를 늘리려면 셀 크기 > 크게를 선택할 수 있습니다. 이 옵션은 시각적으로 적절한 방식으로 패널의 너비와 높이를 모두 늘립니다. 테이블 크기를 조정할 때 행 머리글의 크기는 가로로 증가합니다.

## 셀 크기 조정

Tableau에서 만들 수 있는 모든 테이블에는 셀이 기본 구성 요소로 포함됩니다. 텍스트 테이블의 경우 셀이 필요합니다. 셀은 행과 열의 교차 부분이며 텍스트가 표시되는 곳입니다.

그러나 구성하는 뷰에 따라 분산형 차트의 경우처럼 셀 식별이 항상 가능하거나 유용한 것은 아닙니다.

행 선반과 열 선반의 안쪽 필드가 모두 차원인 경우 셀을 조작하여 데이터 뷰를 향상시키면 도움이 됩니다. 이 경우 서식 > 셀 크기 메뉴에서 선택할 수 있는 다음 두 개의 바로 가기가 있습니다.

- 사각형 셀 – 셀의 가로 세로 비율이 1:1이 되도록 뷰를 조정합니다. 이렇게 하면 히트 맵에 유용한 사각형 셀이 생성됩니다.
- 텍스트 셀 – 셀의 가로 세로 비율이 3:1이 되도록 뷰를 조정합니다. 이 셀은 텍스트 테이블에 유용합니다.

예를 들어 사각형 셀과 텍스트 셀을 적용하여 아래 텍스트 테이블을 표시할 수 있습니다. 텍스트 셀을 사용하면 셀의 가로 세로 비율이 3:1이 되고 읽기 쉬운 간소한 테이블이 생성됩니다.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>사각형 셀</b></td><td><b>텍스트 셀</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/cellsize4.png" alt="세그먼트별 및 주문 연도별 매출을 표시한 테이블입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/cellsize6.png" alt="다양한 세그먼트와 연도에 따른 매출 데이터를 표시하는 테이블입니다."></td></tr></tbody></table>

아래 표시된 히트 맵은 서식 > 셀 크기 메뉴에서 사각형 셀을 선택하여 수정합니다. 이렇게 하면 셀의 가로 세로 비율이 1:1이 되고 분석하기 쉬운 압축 테이블이 생성됩니다. 마크 카드의 크기 슬라이더를 사용하여 각 마크의 크기를 조정할 수도 있습니다.

![2012년부터 2015년까지의 세그먼트와 분기별 매출을 표시하는 히트 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/cellsize5.png)

셀 크기를 변경한 후 Ctrl+B 및 Ctrl+Shift+B를 사용하여 셀의 가로 세로 비율을 유지하면서 테이블 크기를 줄이거나 늘릴 수 있습니다. Mac에서 키 입력은 Command-B 및 Shift-Command-B입니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67fe9b91443eafee7552cbe655368f9517915eb8539862b8a5daf989efe68269
title: 주석 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e37e09217e05c6b0372527de98644931149dccc40f09ec5e5d0cbe192b7640cc
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 주석 추가

비주얼리제이션에 주석을 추가하여 특정 마크, 맵상의 위치와 같은 특정 요소 또는 분산형 마크 클러스터의 클러스터와 같은 영역에 설명선을 표시할 수 있습니다.

**참고**: 웹 작성에서 (워크시트 또는 대시보드의) 뷰를 마우스 오른쪽 단추로 클릭하고 점 또는 마크 주석을 선택하여 주석을 만들고 삭제할 수 있습니다. 주석을 편집하거나 제거하려면 주석을 다시 마우스 오른쪽 단추로 클릭합니다. 현재 주석 서식 지정 및 이동은 웹에서 지원되지 않습니다.

비주얼리제이션에서 다른 텍스트 요소를 추가하고 서식을 지정하려면 [뷰의 개별 부분에 대한 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_titlecaption.htm)을 참조하십시오.

## 주석 추가

비주얼리제이션에 주석을 추가하려면

1. 워크시트에서 비주얼리제이션에서 주석을 추가하려는 데이터 요소 또는 지점을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 주석 추가를 선택한 다음 추가할 주석 유형을 선택합니다.
    
    Tableau에는 세 가지 유형의 주석이 있습니다.
    
    - 마크 - 선택한 마크와 연결된 주석을 추가하려면 이 옵션을 선택합니다. 이 옵션은 데이터 요소(마크)를 선택한 경우에만 사용할 수 있습니다.
    - 지점 - 뷰의 특성 요소에 주석을 추가하려면 이 옵션을 선택합니다.
    - 영역 - 비주얼리제이션의 한 영역(예: 이상값 클러스터 또는 대상 영역)에 주석을 추가하려면 이 옵션을 선택합니다.
2. 주석 편집 대화 상자가 열리면 주석에 표시할 텍스트를 입력합니다.  
      
    삽입 메뉴를 사용하여 주석 텍스트에 동적 변수를 삽입할 수 있습니다. 예를 들어 주석에서 기초 데이터가 변경될 때 업데이트되는 데이터 값을 표시할 수 있습니다. 사용 가능한 동적 변수는 마크, 요소, 영역 중 어디에 주석을 추가하는지에 따라 결정됩니다.
3. 작업을 마쳤으면 확인을 클릭합니다.
    
    비주얼리제이션이 주석과 함께 업데이트됩니다.
    
    ![마크에 주석을 추가하는 프로세스입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/annotate1.gif)

## 주석 편집

주석을 편집하려면

1. 비주얼리제이션에서 주석을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 편집을 선택합니다.
2. 주석 편집 대화 상자가 열리면 주석 텍스트를 편집한 후 **확인**을 클릭합니다.
    
    ![마크 주석을 편집하는 프로세스입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/annotate2.gif)

## 주석 다시 정렬

주석을 추가한 후 이동하거나, 크기를 조정하거나, 라인을 조정하거나, 텍스트를 이동할 수 있습니다. 각 유형의 주석을 다른 방식으로 다시 정렬하고 수정할 수 있습니다. 이 섹션에서는 각 유형의 주석을 다시 정렬하고 크기를 조정하고 수정하는 방법에 대해 설명합니다.

마크 주석

마크 주석을 선택하면 본문과 라인이 선택되며 여러 개의 크기 조정이 표시됩니다. 이 조정을 사용하여 본문과 라인의 크기를 조정할 수 있습니다.

![선택된 상자에서 마크 크기를 조정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark1.png)

#### 본문의 위치를 조정하려면 다음을 수행합니다.

- 선택한 주석의 본문을 클릭하고 새 위치로 끕니다.
    
    ![선택된 상자에서 마크 크기를 조정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark2.png)

#### 본문의 크기를 조정하려면 다음을 수행합니다.

- 본문 크기 조정 핸들을 클릭하고 왼쪽이나 오른쪽으로 끕니다. 텍스트와 높이는 본문의 너비에 맞게 자동으로 조정됩니다.
    
    ![선택된 상자에 상자 크기 조정 핸들 아이콘이 있으며, 상자를 왼쪽이나 오른쪽으로 크기를 조정할 수 있는 옵션이 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark4.png)

#### 라인의 크기를 조정하려면 다음을 수행합니다.

- 라인 크기 조정을 클릭하고 끕니다 ![텍스트 핸들 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark5.png)
    
    ![선택된 상자의 크기를 조정하고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark6.png)

요소 주석

요소 주석은 뷰의 특정 요소(예: 참조선 또는 축의 값)를 마크합니다. 요소 주석은 라인이 있는 텍스트로 표시됩니다. 요소 주석을 선택하면 여러 개의 크기 조정이 표시됩니다. 이 조정을 사용하여 본문과 라인의 위치 및 크기를 조정할 수 있습니다.

![요소 주석 상자가 있는 비주얼리제이션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_point1.png)

#### 본문의 위치를 조정하려면 다음을 수행합니다.

- 선택한 주석의 본문을 클릭하고 새 위치로 끕니다. 본문을 이동하면 라인이 계속해서 선택한 특정 요소를 가리키도록 라인의 크기가 자동으로 조정됩니다.
    
    ![상자의 본문 위치를 조정하는 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_point2.png)

#### 본문의 크기를 조정하려면 다음을 수행합니다.

- 측면 크기 조정 핸들 ![상자 크기 조정 핸들 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark3.png)을 클릭하고 왼쪽이나 오른쪽으로 끕니다. 텍스트와 높이는 본문의 너비에 맞게 자동으로 조정됩니다.
    
    ![본문의 크기를 조정하고 있는 텍스트 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_point3.png)

#### 라인 끝점을 이동하려면 다음을 수행합니다.

- 라인의 끝점 ![상자 크기 조정 핸들 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark3.png)을 클릭하고 새 위치를 가리키도록 끕니다
    
    ![라인의 끝점에 맞춰 크기가 조정되는 텍스트 상자입니다. ](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_point4.png)

영역 주석

영역 주석은 뷰의 한 영역에 설명선을 추가하거나 하이라이트하는 한 방법입니다. 영역 주석은 특정 마크와 연결되지 않으며, 사실상 이 주석은 여러 마크에 설명선을 추가하는 데 주로 사용됩니다. 영역 주석을 선택하면 여러 개의 크기 조정과 두 개의 텍스트 조정이 표시됩니다. 이 조정을 사용하여 상자와 텍스트의 위치 및 크기를 조정할 수 있습니다.

![한 클러스터의 데이터 요소를 하이라이트하는 빨간색 상자가 있는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_area1.png)

#### 상자의 위치를 조정하려면 다음을 수행합니다.

- 선택한 주석의 상자를 클릭하고 새 위치로 끕니다.

![한 클러스터의 데이터 요소를 하이라이트하는 영역 주석의 다이어그램입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_area2.png)

#### 상자의 크기를 조정하려면 다음을 수행합니다.

- 상자 크기 조정 중 하나를 클릭하고 끕니다 ![상자 크기 조정 핸들 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark3.png)

![한 클러스터의 데이터 요소를 하이라이트하는 빨간색 상자가 있는 분산형 차트이며, 오른쪽 맨 아래에서 상자의 크기가 조정되고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_area3.png)

#### 텍스트 위치를 조정하려면 다음을 수행합니다.

- 가운데 텍스트 조정 ![텍스트 핸들 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark5.png)을 클릭하고 새 위치로 끕니다.

![한 클러스터의 데이터 요소를 하이라이트하는 빨간색 상자가 있는 분산형 차트이며, 끌어서 크기 조정할 수 있는 지점이 상자에 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_area4.png)

#### 텍스트 너비의 크기를 조정하려면 다음을 수행합니다.

- 오른쪽 텍스트 조정 ![텍스트 핸들 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_mark5.png)을 클릭하고 왼쪽 및 오른쪽으로 끕니다. 텍스트 높이는 너비에 맞게 자동으로 조정됩니다.

![한 클러스터의 데이터 요소를 하이라이트하는 빨간색 상자가 있는 분산형 차트이며, 제목 상자를 오른쪽으로 끌어 크기 조정하고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/resize_area5.png)

## 주석 서식 지정

주석의 텍스트, 본문 및 라인을 수정할 수 있습니다. 예를 들어 본문을 상자 또는 단일 가장자리로 표시할 것인지, 아니면 전혀 표시하지 않을 것인지를 지정할 수 있습니다. 또한 마크 및 요소 주석의 라인을 화살표, 점 또는 단순 라인으로 끝낼 것인지를 지정할 수 있습니다.

**주석 서식을 지정하려면 다음을 수행합니다.**

1. 하나 이상의 주석을 선택하고 선택한 주석 중 하나를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)한 다음 서식을 선택합니다.
    
    통합 문서의 왼쪽에서 **데이터** 패널 위에 서식 패널이 열립니다.
2. 서식 패널에서 드롭다운을 사용하여 글꼴 속성, 텍스트 맞춤, 라인 스타일 및 음영을 지정합니다.
    
    ![마크 주석을 편집하는 프로세스입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/annotate3.gif)

## 주석 제거

비주얼리제이션에서 주석을 제거하려면

1. 비주얼리제이션에서 하나 이상의 주석을 선택합니다.
2. 선택한 주석 중 하나를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)한 다음 제거를 선택합니다.

## 참고 항목

[마크 레이블 표시, 숨기기 및 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/annotations_marklabels_showhideworksheet.htm)
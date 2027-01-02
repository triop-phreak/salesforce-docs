---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b271857098651cabae3669fc37c5f6add6d31a85cdd66b173078a03818438b4
title: 맵의 지리적 계층 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/maps_marks_layers.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/maps_marks_layers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f69dbe45564d00421bdad89c5b3fdee66dca3ce71bd0ba5d5c1559f65d3ab503
description: Create geographic marks layers to overlay multiple layers of data on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵의 지리적 계층 만들기

맵에 여러 계층의 지리적 데이터를 추가해야 하는 경우 마크 카드에서 마크 계층을 사용합니다. 마크 계층은 투명 오버레이처럼 작동합니다. 각 계층은 독립적으로 작동하며 고유한 마크 유형, 캡션 및 색상을 가질 수 있습니다.

참고:

- 마크 계층은 지리적 데이터에만 사용할 수 있습니다.
- 마크 계층 간에서 필드를 공유할 수 있지만 필드에 적용하는 모든 필터는 모든 마크 계층에 적용됩니다.

## 마크 계층을 사용하여 뷰 작성

맵을 작성하는 동안 뷰에 다른 지리적 필드를 추가할 때 마크 계층을 만드는 옵션을 사용할 수 있습니다.

### 마크 계층 추가

1. 뷰에서 첫 번째 맵을 작성합니다. 이것을 기본도 계층으로 생각하십시오.
2. 뷰에 지리적 필드를 끌어옵니다. 뷰의 왼쪽 상단에서 마크 계층 추가 컨트롤을 사용할 수 있게 됩니다.
3. 마크 계층 추가 컨트롤 위에 지리적 필드를 놓습니다. 새 마크 계층이 마크 카드에 추가되고 해당 계층이 뷰에 표시됩니다.
    
    ![맵에 마크 레이어를 추가합니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_3.gif)

### 예: 마크 계층 작업

다음 단계별 설명에서는 샘플 통합 문서 [Marks Layers Example](https://help.tableau.com/samples/en-us/map_layers/Marks_Layers_Example.twbx)을 사용합니다.

1. Marks Layers Example 통합 문서를 엽니다. 이 통합 문서는 지리적 데이터 원본에 대한 연결을 사용합니다.
2. Neighborhood(근교) 기하 도형 필드를 뷰로 끌어옵니다. 뷰에 맵이 만들어집니다.
3. Neighborhood Names(근교 이름) 필드를 마크 카드의 색상으로 끌어옵니다.
4. Building(건물) 기하 도형 필드를 뷰로 끌어옵니다. 마크 계층 추가 놓기 대상이 뷰의 왼쪽 맨 위에 표시됩니다.
    
    ![맵에 마크 레이어를 추가합니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_3.gif)
    
    이제 마크 카드에 Boston\_Buildings.Building 기하 도형 및 Boston\_Neighborhoods.Neighborhood 기하 도형이라는 레이블이 붙은 두 개의 계층이 포함되어 있습니다.
    
    ![마크 카드의 두 번째 마크 레이어입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_5_250x361.png)
5. 뷰에 또 다른 데이터 계층을 추가합니다. Community Centers(지역 센터) 기하 도형을 뷰로 끌어옵니다. 참고: 바로 가기로 지리적 필드를 마우스 오른쪽 단추로 클릭하고 드롭다운 메뉴에서 새 계층에 추가를 클릭할 수 있습니다.
    
    ![레이어나 시트를 추가하고, 레이어 이름을 바꾸고, 레이어를 숨기고, 레이어를 만드는 옵션을 표시하는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_4_250x291.png)
6. 샘플 통합 문서에서 새 계층을 클릭하여 마크 옵션을 연 다음 Community Centers Name(지역 센터 이름) 필드를 색상으로 끌어옵니다.
7. 마크 유형을 변경하려면 마크 유형 드롭다운 화살표를 클릭한 다음 모양을 선택합니다. 이 계층의 마크 카드에서 모양 필드를 클릭한 다음 굵은 'X'를 선택합니다.
    
    ![보스턴 동네의 이중 축입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_6_600x422.png)

각 계층의 마크 유형, 색상 및 서식을 독립적으로 구성할 수 있습니다. 계층의 모양을 변경하려면 해당 계층을 클릭하여 마크 카드를 확장한 다음 지리적 필드를 색상과 같은 마크 카드 속성 중 하나로 끌어옵니다.

## 계층에서 마크 선택 제어

뷰에 계층을 추가한 후 사용자가 계층과 상호 작용하는 방식을 제어할 수 있습니다. 계층이 하나인 경우 캡션이나 텍스트 레이블과 같은 추가 정보를 얻기 위해 단일 마크를 선택하는 것은 쉽습니다. 그러나 계층이 여러 개인 경우 사용자가 모든 계층의 모든 마크를 선택할 수 있도록 허용하는 것이 최상의 사용자 환경이 아닐 수 있습니다. 마크 계층 설정에서 사용자가 계층과 상호 작용하는 방식을 제어할 수 있습니다.

사용자가 뷰에서 계층을 선택하는 방식을 제어하는 두 가지 방법이 있습니다.

### 마크 선택 사용 안 함

마크 카드에서 계층의 드롭다운 화살표를 클릭한 다음 선택 사용 안 함을 선택합니다. 이렇게 하면 사용자가 뷰의 해당 계층에서 마크를 선택할 수 없습니다.

![드롭다운 메뉴의 "선택 사용 안 함" 옵션을 보여주는 이미지](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_7_250x394.png)

### 계층 숨기기

계층의 모든 마크를 숨기려면

1. 마크 카드에서 계층 이름 왼쪽에 있는 컨트롤 계층 표시 유형 아이콘을 클릭합니다.
    
    마크 카드에서 계층을 선택하면 아이콘이 표시되고 계층 표시 유형이 사용 안 함인 경우 계속 표시됩니다.
2. 계층을 표시하려면 아이콘을 다시 클릭합니다.

![계층 숨기기를 묘사하는 애니메이션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_8.gif)

## 계층 설정 변경

여러 계층이 있는 맵을 만든 후 계층 순서를 변경하거나, 계층 이름을 바꾸거나, 계층을 제거하거나, 계층을 숨길 수 있습니다.

### 계층 순서 변경

Tableau는 마크 카드의 순서에 따라 계층을 렌더링합니다. 목록 맨 위에 있는 계층의 마크는 목록에서 아래에 있는 계층의 마크보다 위에 표시됩니다. 계층 순서를 변경하려면

1\. 마크 카드에서 계층 이름을 클릭하고 주황색 표시 화살표가 나타날 때까지 끌어옵니다. 주황색은 계층을 이동할 수 있는 위치를 나타냅니다.

2\. 계층을 새 순서 위치에 놓습니다. 참고: 계층을 끌어오는 도중 이동을 취소하려면 뷰의 다른 부분(주황색 표시 화살표가 표시되지 않는 곳)에 계층을 놓으면 됩니다.

![마크 메뉴의 계층 순서 변경을 묘사하는 애니메이션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_9.gif)

### 계층 이름 바꾸기

새 계층이 만들어지면 Tableau는 테이블 이름과 필드명을 기반으로 이름을 자동으로 할당합니다. 데이터 원본이 크면 서로 다른 많은 계층을 관리하기가 어려울 수 있습니다. 계층의 이름을 바꿔 각 계층에 고유한 이름을 지정하면 관리가 더 쉬워질 수 있습니다. 계층 이름을 바꾸려면

1\. 마크 카드에서 계층을 클릭한 다음 계층 이름 오른쪽에 있는 드롭다운 화살표를 클릭합니다.

2\. 이름 바꾸기를 선택하고 새 이름을 입력한 다음 Enter 키를 누릅니다.

![드롭다운 메뉴의 "이름 바꾸기" 옵션을 묘사하는 이미지](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_10_250x392.png)

### 계층 제거

계층이 더 이상 유용하지 않은 경우 제거할 수 있습니다.

계층을 제거하려면:

1. 마크 카드에서 계층을 클릭합니다.
2. 계층 이름 오른쪽에 있는 드롭다운 화살표를 클릭한 다음 제거를 선택합니다.

![드롭다운 메뉴의 "제거" 옵션을 묘사하는 이미지](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_11_250x392.png)

### 확대 범위에 추가

기본적으로 맵에 새 계층을 추가하면 Tableau가 뷰에 모든 마크를 포함합니다. 예를 들어 근교의 모든 가로등을 보여주는 한 계층과 전국의 전력망을 보여주는 다른 계층과 같이 마크의 배율 간에 큰 차이가 있는 경우 원하는 세부 정보가 손실될 수 있습니다.

이 문제를 해결하려면 계층 이름의 드롭다운 화살표를 선택한 다음 확대 범위에 추가를 선택 취소하여 계층별로 이 기능을 사용하지 않도록 설정할 수 있습니다.

![확대 범위에 추가를 선택 취소할 때 요소의 포커스를 변경하는 뷰를 묘사하는 애니메이션](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/maps_marks_layers_12.gif)

## 사용자가 계층 컨트롤로 뷰를 사용자 지정하도록 허용

맵의 지리적 계층을 사용하면 밀하고 정보가 풍부한 뷰를 만들 수 있습니다. 그러나 계층과 마크의 수가 늘어나면 이러한 뷰를 탐색하기가 어려울 수 있습니다.

계층 컨트롤은 선택하면 뷰에서 확장되며 모든 지리적 데이터 계층을 표시하고 각 마크 계층에 빠르게 액세스할 수 있는 패널입니다.

![맵 위젯의 뷰](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Marks_Layers_Widget_01.png)

계층 컨트롤을 사용하면 각 계층에서 상호 작용을 숨기거나 사용하지 않도록 설정할 수 있을 뿐 아니라 게시된 통합 문서로 작업하는 경우 해당 선택 항목을 사용자 지정 뷰로 저장할 수도 있습니다.

### 계층 컨트롤을 사용하도록 설정

작성자는 통합 문서를 게시하기 전에 계층 컨트롤을 사용하도록 설정할 수 있습니다.

- 맵 > 맵 옵션을 선택하고 "계층 컨트롤"을 선택하거나 선택 취소합니다.

기본적으로 계층 컨트롤은 선택되어 있으므로 통합 문서가 게시되면 사용자가 패널에 액세스하고 마크 레이어를 숨기거나 표시할 수 있습니다.

![맵 검색, 레이어 제어, 뷰 툴바, 이동 및 확대/축소를 표시하기 위한 확인란이 있는 맵 옵션 메뉴입니다. 맵 배율을 표시하는 확인란이 선택 취소되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Marks_Layers_Widget_02.png)

### 계층 컨트롤 사용

계층 컨트롤이 사용되도록 설정된 경우 계층 컨트롤 아이콘이 뷰의 왼쪽 위에 있는 맵 컨트롤에 나타납니다. 아이콘을 클릭하면 뷰에서 모든 마크 레이어를 볼 수 있는 패널이 확장됩니다.

![마크 계층 컨트롤입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Marks_Layers_Widget_03.gif)

계층 컨트롤은 자유롭게 뷰 주위로 끌 수 있지만 뷰가 다시 로드될 때마다 위치가 재설정됩니다.

패널의 각 계층에는 상호 작용 아이콘과 표시 유형 설정/해제라는 아이콘 쌍이 옆에 습니다. 컨트롤을 사용하여 변경한 내용은 마크 계층에 반영됩니다. 컨트롤 함수를 사용하여 계층을 숨기는 것은 마크 계층 카드에서 계층을 숨기는 것과 정확히 같습니다.

상호 작용 아이콘을 선택하면 해당 계층의 마크를 선택하거나 상호 작용할 수 있는 기능이 꺼집니다. 이 기능은 예를 들어 자유형 선택을 할 때 배경 요소가 선택되지 않도록 하는 데 매우 유용합니다.

![마크 계층 컨트롤입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Marks_Layers_Widget_04_500x360.gif)

표시 유형을 끄면 계층의 모든 마크가 숨겨지고, 이 기능을 켜면 계층의 모든 마크가 표시됩니다. 숨겨진 마크도 선택 항목에서 제거됩니다.

![마크 계층 컨트롤입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Marks_Layers_Widget_05_500x357.gif)

### 계층 컨트롤을 사용하는 사용자 지정 뷰

계층 컨트롤을 사용하도록 설정한 상태로 뷰를 게시하면 사용자가 계층 컨트롤을 사용하여 계층에 변경한 내용은 유지되지 않습니다. 그러나 사용자는 [사용자 지정 뷰 사용](https://help.tableau.com/current/pro/desktop/ko-kr/customview.htm)하여 변경 사항을 그대로 유지할 수 있습니다.
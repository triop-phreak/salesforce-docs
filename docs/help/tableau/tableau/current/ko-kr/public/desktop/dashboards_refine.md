---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff6e2b85fb56b063d023130b9e67ad9dc36c665bccdccda96a7c0015ccb97770
title: 대시보드 구체화
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dashboards_refine.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dashboards_refine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e62182fcea5ac91739d8f2f4b544de01cacfdd6e7aefb789a1ac71760a1a351b
description: Refine a dashboard by checking placement, label readability, sizing, and image display.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드 구체화

대시보드를 만들어 배치했으면 잠시 시간을 내어 작업을 검토하고 대시보드를 평가합니다.이 항목에는 검사하고 구체화할 몇 가지 영역이 나와 있습니다.

## 모든 항목이 올바른 위치에 있습니까?

### 배치 확인

핵심 사항이나 주요 질문이 포함된 뷰가 대시보드의 왼쪽 상단을 차지하는지 확인하십시오.뷰에서 가장 중요한 데이터는 X축이나 Y축에 있어야 하고 덜 중요한 데이터는 색상, 크기 또는 모양에 있어야 합니다.

![대시보드에 탐색 기능을 추가하는 방법을 보여주는 화살표입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dashboard_placement.png)

### 레이블 방향 및 가독성 확인

중요한 레이블은 Viewer(뷰어)가 쉽게 읽을 수 있도록 가로로 배치해야 합니다.

![다양한 대중교통 정류장에서의 승차율에 대한 동일한 데이터를 보여주는 두 개의 막대 차트이며, 한 차트에는 세로 축 레이블이 있고 다른 차트에는 가로 축 레이블이 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/label_swap.png)

## 크기 및 레이아웃 검토

### 작업 테스트 및 크기 조정

대시보드를 완성한 후에는 사용자의 입장에서 테스트하는 것이 좋습니다.예를 들어 사용자가 랩톱에서 대시보드를 보기 위해 Tableau Reader를 사용하거나, 대시보드가 Tableau Server에 게시되거나, 대시보드가 웹 응용 프로그램에 내장되어 태블릿에서 표시될 수 있습니다.

대시보드를 테스트한 후 변경해야 할 몇 가지 사항을 찾을 수 있으며, 대개 크기 조정과 항목이 배치되는 방식 및 위치가 여기에 포함됩니다.

Tableau 대시보드는 일반적인 데스크톱에서 잘 작동하도록 설계된 고정된 기본 크기로 설정됩니다.하지만 웹, 블로그, 프레젠테이션 등에 사용하기 위해 대시보드를 게시하는 경우에는 제한이 많아집니다.

왼쪽에 있는 대시보드 영역에서 크기 아래에 있는 설정을 사용하여 대시보드의 전체 크기를 지정할 수 있습니다.드롭다운 메뉴를 사용하여 새 크기를 선택합니다.

![고정된 크기나 상대적인 크기를 선택하기 위한 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sizing1.png)

- 자동 - 표시되는 창에 맞게 대시보드 크기가 자동으로 조정됩니다.
- 고정된 크기 - 대시보드가 항상 특정 크기를 유지합니다.대시보드가 창보다 크면 대시보드를 스크롤할 수 있게 됩니다.
- 범위 - 지정한 최소 크기와 최대 크기 사이에서 대시보드 배율이 지정되며, 이 범위를 벗어나면 스크롤 막대 또는 공백이 표시됩니다.

### 이미지 표시 사용자 지정(Tableau Desktop만 해당)

대시보드에 이미지 개체를 추가할 때 이미지 메뉴에서 옵션을 선택하여 이미지가 표시되는 방법을 사용자 지정할 수 있습니다.예를 들어 이미지 맞추기를 선택할 수 있습니다. 이 옵션은 대시보드에서 이미지 개체의 크기에 맞게 이미지 배율을 조정합니다.

기본적으로 대시보드에서 사용하는 고해상도 이미지는 표준 해상도로 표시되고 표준 디스플레이나 레티나 디스플레이 중 어디에서 보더라도 동일한 크기를 유지합니다.

레티나 디스플레이에서 표시하기 위해 대시보드에 고해상도 이미지를 사용하려면 @2x 이름 지정 규칙을 사용할 수 있습니다.

1. 레티나 디스플레이의 컴퓨터에서 고해상도 이미지로 이동합니다.
2. <image-name>@2x<file-extension> 형식을 사용하여 고해상도 이미지의 이름에 @2x 한정자가 포함되도록 수정합니다.예를 들면 logo@2x.png와 같이 지정합니다.
3. 통합 문서에서 이미지 개체를 클릭하고 대시보드에 끌어 놓습니다.
4. 메시지가 나타나면 방금 @2x 이름 지정 규칙을 사용하여 이름을 변경한 이미지를 선택하고 열기를 클릭합니다.

참고: EMF 이미지 파일 형식은 Mac의 Tableau Desktop과 호환되지 않습니다.

### 레이아웃 컨테이너 사용

레이아웃 컨테이너를 사용하면 서로 다른 뷰가 필터링될 때 대시보드 개체를 다시 배치하고 크기를 조정할 수 있으므로 원활한 사용 환경을 만들 수 있습니다.

아래 이미지에서는 두 뷰가 세로 레이아웃 컨테이너에 배치되었을 때와 레이아웃 컨테이너 없이 배치되었을 때 대시보드가 동작하는 방식을 보여 줍니다.이제 레이아웃 컨테이너를 사용하는 대시보드에서 다양한 필터를 적용할 때마다 뷰가 세로 방향으로 조정됩니다.

![레이아웃 컨테이너가 있는 경우와 없는 경우의 Tableau 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/layout_container2_with.gif)  
이미지를 클릭하면 재생됩니다.

레이아웃 컨테이너를 추가하려면

1. 가로 또는 세로 레이아웃 컨테이너를 대시보드에 끌어 놓습니다.
    
    ![가로 및 세로 옵션이 하이라이트되어 있는 대시보드 패널의 개체 섹션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/layout_container1.png)
2. 레이아웃 컨테이너에 시트와 개체를 추가합니다.레이아웃 컨테이너를 가리킬 때 파란색 상자는 해당 개체를 레이아웃 컨테이너의 흐름에 추가하는 중임을 나타냅니다.
    
    ![비주얼리제이션의 레이아웃 컨테이너로 끌어온 개체입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/layout_container2.png)
3. 항목을 균등하게 배치하려면 레이아웃 컨테이너의 바로 가기 메뉴에서 균등 분할을 선택합니다.
    
    ![균등 분할 옵션이 하이라이트되어 있는 대시보드 컨테이너의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dashboards_layout_container_evendistr.png)
    
    균등 분할 명령은 명시적으로 대시보드에 추가한 레이아웃 컨테이너에만 사용할 수 있습니다.항목을 추가할 때 자동으로 추가되는 레이아웃 컨테이너에는 사용할 수 없습니다.

### 부동형 레이아웃으로 공간 확보

Tableau에서는 대시보드에 기본적으로 바둑판식 레이아웃을 사용하기 때문에 각 뷰, 범례 및 개체가 타일이 깔린 바닥과 유사하게 단일 계층 격자에 배치됩니다.

![바둑판식 범례가 있는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/layout_container_float1.png)

이러한 항목이 서로 겹칠 수 있게 하려면 하나 이상의 항목에 부동형 레이아웃을 사용합니다.

![비주얼리제이션의 항목에 대한 상황에 맞는 메뉴이며, '부동' 옵션이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/layout_container_float2.png)

![분산형 차트의 범례에 대한 상황에 맞는 메뉴가 확장되어 '부동' 옵션이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/layout_container_float2_web.png)

범례는 바둑판식으로 표시하는 대신 부동형으로 다른 항목 위에 올릴 수 있는 경우가 많습니다.

![부동형 범례가 있는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/layout_container_float3.png)

자세한 내용은 [대시보드 크기 및 레이아웃](https://help.tableau.com/current/public/desktop/ko-kr/dashboards_organize_floatingandtiled.htm)을 참조하십시오.

Tableau Desktop만 해당: 대시보드에 대한 기기 레이아웃을 만드는 경우 바둑판식 레이아웃을 사용합니다.이 레이아웃을 사용해야 개체 표시 위치를 가장 포괄적으로 제어할 수 있습니다.단계에 대해서는 [서로 다른 기기 유형에 대한 대시보드 레이아웃 만들기](https://help.tableau.com/current/public/desktop/ko-kr/dashboards_dsd_create.htm)를 참조하십시오.

## 필수 정보 하이라이트

### 사용자에게 필요한 정보 표시

Viewer(뷰어)에게 범례, 제목, 캡션 및 필터가 도움이 될 수 있습니다.사용자에게 필요한 정보만 제공하는지 확인하십시오.

사용자에게 표시되는 내용을 변경하려면

1. 대시보드에서 뷰를 선택합니다.
2. 선택한 뷰의 오른쪽 위에 있는 드롭다운 메뉴를 클릭하고 표시할 항목을 선택합니다.예를 들어 제목, 캡션, 범례 및 다양한 필터를 표시할 수 있습니다.
    
    ![제목, 캡션, 범례 등 맵의 다양한 요소를 표시하기 위한 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/organizing1.png)
    
    대시보드 패널의 레이아웃 섹션에서 항목을 마우스 오른쪽 단추로 클릭하여 동일한 모든 명령에 액세스할 수도 있습니다.
    
    ![시트, 제목, 캡션, 범례, 필터, 하이라이터, 매개 변수, 페이지 컨트롤, 툴바, 필터로 사용에 대한 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/organizing4.png)

**참고:** 필터는 원래 뷰에 사용된 필드에만 사용할 수 있습니다.

### 복잡한 화면 요소 제거

일반적으로 단일 대시보드에서 두 개 이상의 색상표를 사용해서는 안 됩니다. 데이터가 수량인 경우 색상표 하나로 충분합니다.Viewer(뷰어)에게 실행 가능한 정보를 제공하지 않는 불필요한 텍스트, 선, 음영을 제거하십시오.제공하는 모든 범례가 정말 필요한지 확인하십시오. 대시보드의 최종적인 게시 크기를 고려해야 합니다.

![복잡한 비주얼리제이션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/declutter.gif)  
이미지를 클릭하면 재생됩니다.
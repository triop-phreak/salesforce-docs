---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c047bb57f62c941a910a5682ff11898297f8766d0db2cc7d6891e321c6928db
title: 마크 레이블 표시, 숨기기 및 서식 지정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/annotations_marklabels_showhideworksheet.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/annotations_marklabels_showhideworksheet.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7864452c262d9de2918cbda2d127f5319b9a7666c437eba7312e91434c96f0e
description: Show, hide, and format mark labels to display field values directly on marks in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 마크 레이블 표시, 숨기기 및 서식 지정

비주얼리제이션의 마크에 레이블을 추가할 수 있습니다. 레이블은 해당 마크가 이미 나타내는 데이터를 표시할 수 있습니다. 또는 마크 카드의 레이블 선반에 별도의 필드를 추가할 수 있습니다.

레이블은 주석과 완전히 동일하지 않습니다. 주석은 레이블이라기보다는 댓글에 더 가깝습니다.주석에 대한 자세한 내용은 [주석 추가](https://help.tableau.com/current/public/desktop/ko-kr/annotations_annotations_add.htm)를 참조하십시오.

## 레이블 설정 또는 해제

비주얼리제이션에서 마크 레이블을 표시하려면 다음 작업 중 하나를 수행합니다.

- 툴바에서 마크 레이블 단추 선택![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/icon_label_text.png)
- 마크 카드에서 레이블을 선택한 다음 마크 레이블 표시를 선택합니다.
- 필드를 마크 카드의 레이블 선반으로 끌어 옵니다.
    
    **참고**: 마크 유형이 텍스트(자동 텍스트 포함)인 경우 레이블 선반에 **레이블** 대신 **텍스트**가 표시될 수 있습니다.  
    ![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/label_as_text.png)

레이블을 해제하려면 마크 레이블 단추를 다시 선택하거나 마크 레이블 표시 옵션을 선택 취소합니다.

### 특정 필드를 레이블로 사용

레이블로 사용할 필드를 지정하지 않은 경우 Tableau는 기본 필드를 사용합니다.특정 필드를 레이블로 설정하려면 원하는 필드를 마크 카드의 **레이블** 선반으로 끌어옵니다.

## 표시되는 레이블 변경

기본적으로 레이블이 겹치지 않는 한 모든 마크에 레이블이 지정됩니다.근처에 마크가 너무 많으면 겹쳐져서 읽을 수 없는 경우가 많지만 필요한 경우 레이블을 켤 수 있습니다.

마크 카드에서 **레이블**을 클릭합니다.레이블이 다른 마크와 겹치도록 허용 옵션을 선택합니다.

### **레이블 지정할 마크** 구성

**레이블 지정할 마크** 섹션에서는 표시되는 레이블에 대한 보다 미묘한 설정을 제공합니다.

모든 옵션을 항상 사용할 수 있는 것은 아닙니다.라인 끝과 같은 일부 옵션은 비주얼리제이션의 구조가 지원하는 경우에만 나타납니다.대화 상자의 모양은 브라우저에서 Tableau Desktop을 사용하는지 아니면 웹 편집을 사용하는지에 따라 다릅니다.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>의 레이블 옵션: 전체</td><td>웹 편집의 레이블 옵션: 최소/최대</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/label_options.png" alt=""></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/label_options_webeditmaxmin.png" alt=""></td></tr></tbody></table>

마크 카드에서 **레이블**을 클릭합니다.옵션을 선택합니다. 

- **전체**.비주얼리제이션의 모든 마크에 레이블을 지정합니다. 이것이 기본값입니다.
- **최소/최대**.비주얼리제이션의 필드에 대한 최소값과 최대값에만 레이블을 지정합니다. 이 설정에는 추가 옵션이 나타납니다.
    - 범위: 전체 테이블, 패널별, 셀별 또는 라인/파이 차트별로 최소/최대 레이블을 지정할 수 있습니다.
    - 필드: 최소/최대를 사용할 필드를 설정합니다.
    - 옵션: 최소, 최대 중 하나의 레이블만 지정하거나 둘 다 레이블을 지정하도록 선택할 수 있습니다.
- **라인 끝**.모든 줄의 끝에 레이블을 지정합니다.시작 또는 끝 부분에만 레이블을 지정하려면 추가 옵션을 사용하십시오.
- **선택됨**.비주얼리제이션에서 하나 이상의 마크를 선택하면 레이블이 나타납니다.
- **하이라이트됨**.뷰에서 하이라이트한 마크에만 레이블을 지정합니다.하이라이트는 여러 가지 방법으로 수행할 수 있습니다.
    - 범례에서 멤버 선택
    - 비주얼리제이션에서 마크 선택(선택됨 옵션과 동일한 동작)
    - 하이라이터 사용.하이라이터 사용 방법에 대한 자세한 내용은 [컨텍스트에 맞는 데이터 요소 하이라이트](https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight_highlighter.htm)를 참조하십시오.
- **가장 최근**.뷰에서 가장 최근의 마크에만 레이블을 지정합니다.뷰에 날짜 필드가 있는 경우 뷰에서 가장 최근 날짜 또는 시간에 해당하는 모든 마크에 레이블을 지정할 수 있습니다.최소/최대와 마찬가지로 이 설정에도 범위 옵션이 있습니다.

### 개별 마크 레이블 표시 및 숨기기

개별 마크에 대해서만 레이블을 표시하거나 겹치는 특정 마크 레이블을 숨길 수 있습니다.

비주얼리제이션에서 마크 레이블을 표시하거나 숨기려는 마크를 마우스 오른쪽 단추로 클릭하고 마크 레이블을 선택한 후 다음 옵션 중 하나를 선택합니다.

- 자동: 레이블 드롭다운 메뉴의 설정과 뷰에 따라 레이블을 설정 및 해제하려면 이 옵션을 선택합니다.
- 항상 표시: 마크 레이블을 표시하려면 이 옵션을 선택합니다.
- 표시 안 함: 마크 레이블을 숨기려면 이 옵션을 선택합니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/label_marklabel_intheview.png)

마크 표시 및 숨기기는 해당 마크에만 적용됩니다.마크는 특정 차원 멤버의 교차점을 나타냅니다.비주얼리제이션에서 차원이 추가되거나 제거되면 마크가 변경되고 레이블 설정이 재설정됩니다.이는 TODAY()와 같이 멤버가 변경되는 계산을 기반으로 작성된 마크에도 영향을 미칠 수 있습니다.

## 마크 레이블 서식 지정

레이블 모양을 조정하는 데 도움이 되는 여러 가지 서식 옵션이 있습니다.텍스트를 사용자 지정하고, 글꼴 속성을 조정하며, 맞춤을 설정할 수 있습니다.이러한 옵션은 Tableau Desktop에서만 사용할 수 있습니다.

### 레이블 텍스트 편집

**참고**: 레이블 텍스트를 편집하려면 먼저 필드가 레이블 선반에 있어야 합니다.

1. 마크 카드에서 레이블을 클릭합니다.
2. 대화 상자가 열리면 **레이블 모양**에서 **텍스트** 옆에 기타 옵션 단추 \[![](https://help.tableau.com/tableau/current/ko-kr/public/desktop/ko-kr/Img/prep_moreoptions_icon.png)\]를 클릭합니다.
3. 텍스트를 편집합니다.
    - 이 텍스트 편집기에서 글꼴 및 맞춤 설정을 편집할 수 있지만 전체 옵션을 보려면 레이블 대화 상자 자체를 사용하십시오(다음 섹션 참조).
    - 편집기에서 삽입 단추를 사용하여 레이블에 더 많은 필드를 추가할 수 있지만 레이블 선반에 추가된 필드만 해당 드롭다운에서 사용할 수 있습니다.
4. 확인을 선택합니다.

### 레이블 글꼴 편집

1. 마크 카드에서 레이블을 클릭합니다.
2. 대화 상자가 열리면 **레이블 모양**에서 **글꼴** 드롭다운을 클릭합니다.여기서 수행할 수 있는 작업:
    - 글꼴 유형, 크기 및 강조를 선택합니다.
    - 레이블의 색상을 선택합니다.
        - 특정 색상을 선택하려면 옵션에서 색상을 클릭합니다.
        - 레이블을 해당 마크 색상과 일치시키려면 **마크 색상 일치**를 클릭합니다.
    - 메뉴 맨 아래에 있는 슬라이더를 이동하여 레이블의 불투명도를 조정합니다.

### 레이블 맞춤 편집

1. 마크 카드에서 레이블을 클릭합니다.
2. 대화 상자가 열리면 **레이블 모양**에서 **맞춤** 드롭다운을 클릭합니다.여기서 수행할 수 있는 작업: 
    - 레이블을 가로(왼쪽, 가운데, 오른쪽)로 정렬합니다.
    - 텍스트의 방향을 변경합니다.
    - 레이블을 세로(아래쪽, 가운데, 위쪽)로 정렬합니다.
    - 줄 바꿈을 자동, 설정 또는 해제로 설정합니다.

#### 수동으로 마크 레이블 이동

레이블이 나타나면 이를 새 위치로 끌어올 수 있습니다.예를 들어 누적 막대 차트에서는 마크 레이블이 자동으로 각 막대의 가운데에 배치됩니다.그러나 긴 레이블과 겹치지 않도록 레이블을 지그재그로 배치할 수도 있습니다.

마크 레이블을 선택하고 마우스 단추를 누른 채 레이블을 원하는 위치로 끌어 옵니다.

![라인 그래프의 요소에 대한 6개의 데이터 레이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/datalabels8.png)
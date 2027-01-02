---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d93eb750a3c8e62ad3786f692ce18391e38e4ea33ad21ba456f448f08c9edd39
title: 색상표 및 효과
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/viewparts_marks_markproperties_color.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties_color.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bfaa1716be114606c69e9fcfdc8d3c292c68101c9d26dbf0472132a37c00885
description: Understand color palettes and effects for marks in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 색상표 및 효과

모든 마크에는 기본 색상이 있으며, 마크 카드의 색상에 필드가 없을 때에도 마찬가지입니다.대부분의 마크에서 파란색이 기본 색상이며, 텍스트의 경우 검은색이 기본 색상입니다.[마크에 색상 할당](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties.htm#ColorProp) 및 [예제 – 색상의 여러 필드](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties_color_ex1.htm)도 참조하십시오.

## 범주형 색상표

불연속형 값(대개 차원)을 포함하는 필드를 마크 카드의 색상에 끌어 놓으면 Tableau가 범주형 색상표를 사용하여 필드의 각 값에 색상을 할당합니다.범주형 색상표에는 부서나 배송 방법과 같이 기본 순서가 없는 값을 포함하는 필드에 적합한 여러 색상이 포함되어 있습니다.

필드 값의 색상을 변경하려면 색상 범례의 오른쪽 위를 클릭합니다.Tableau Desktop에서는 상황에 맞는 메뉴에서 색상 편집을 선택합니다.Tableau Server 또는 Tableau Cloud에서는 색상 편집 대화 상자가 자동으로 열립니다.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 버전</b></td><td><b>웹 버전</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color4.png" style="text-align: center;" alt="데이터 항목을 선택하고 색상표를 적용할 수 있는 색상 편집 창입니다.보라색이 선택되어 있습니다."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color4_web.png" alt="데이터 항목을 선택하고 색상표를 적용할 수 있는 색상 편집 창입니다."></p></td></tr></tbody></table>

### 값의 색상 변경

1. 왼쪽에 있는 데이터 항목 선택에서 항목을 클릭합니다.
2. 오른쪽에 있는 색상표에서 새 색상을 클릭합니다.Tableau Desktop에서 견본을 마우스오버하면 색상을 확인할 수 있습니다.
3. 변경하려는 모든 값에 대해 이 과정을 반복합니다.
4. Tableau Desktop에서 확인을 클릭하여 색상 편집 대화 상자를 종료합니다.Tableau Server 또는 Tableau Cloud에서는 대화 상자를 닫으면 됩니다.

### 다른 색상표 선택

색상 편집 대화 상자의 색상표 선택 드롭다운 목록에는 불연속형 필드에 사용할 수 있는 색상표가 있습니다.이 목록에는 범주형 색상표와 서수 색상표가 모두 포함되어 있습니다.

목록 위쪽에는 _Tableau 10_ 같은 범주형 색상표가 있습니다.위에서 설명한 것처럼 범주형 색상표는 기본 순서가 없는 불연속형 필드에 적합합니다.

목록 아래쪽에는 _주황색_ 같은 서수 색상표가 있습니다.서수 색상표에는 관련 색상 범위가 포함되며, 날짜 및 번호와 같은 관련 순서가 있는 필드에 적합합니다.

색상표를 선택한 후 색상/모양 할당을 클릭하면 필드에 있는 멤버에 새 색상표 색상이 자동으로 할당됩니다.

자동 색상표 및 기본 색상 할당으로 되돌리려면 색상 편집 대화 상자에서 재설정을 클릭합니다.

## 수량 색상표

연속형 값(대개 측정값)이 있는 필드를 마크 카드에 놓으면 Tableau가 연속적인 색상 범위를 사용하여 수량 범례를 표시합니다.

![매출 범례 항목의 합계는 545달러부터 시작하는 연한 파란색에서 105,643달러로 끝나는 진한 파란색까지 파란색 범위로 표시됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/color5.png)

범위에 사용되는 색상, 색상 분포 및 기타 속성을 변경할 수 있습니다.색상을 편집하려면 색상 범례의 오른쪽 위를 클릭합니다.Tableau Desktop에서는 상황에 맞는 메뉴에서 색상 편집을 선택합니다.Tableau Server 또는 Tableau Cloud에서는 색상 편집 대화 상자가 자동으로 열립니다.

필드에 양수 값과 음수 값이 모두 있는 경우 값의 기본 범위로 두 가지 색상 범위가 사용되고 필드의 색상 편집 대화 상자에는 두 범위의 양쪽 끝이 정사각형 색상 상자에 나타납니다.이 상자를 다중 색상표라고 합니다.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 버전</b></td><td><b>웹 버전</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color6.png" style="text-align: center;" alt="자동 색상표가 선택된 수익 측정값 창의 색상 편집 메뉴입니다."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color6_web.png" alt="자동 색상표가 선택된 수익 측정값 창의 색상 편집 메뉴입니다."></p></td></tr></tbody></table>

_다중 색상표의 색상 편집 대화 상자_

모든 값이 양수 또는 음수이면 값의 기본 범위로 단일 색상 범위가 사용되고 필드의 색상 편집 대화 상자에는 범위의 오른쪽 끝만 정사각형 색상 상자에 나타납니다.이 상자를 단일 색상표라고 합니다.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 버전</b></td><td><b>웹 버전</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color7.png" style="text-align: center;" alt="자동 색상표가 선택된 매출 측정값 창의 색상 편집 메뉴입니다."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color7_web.png" alt="자동 색상표가 선택된 매출 측정값 창의 색상 편집 메뉴입니다."></p></td></tr></tbody></table>

_단일 색상표의 색상 편집 대화 상자_

Tableau에서 색상의 연속형 필드에 대해 다중 색상표를 사용할지, 아니면 단일 색상표를 사용할지를 지정할 수 있으며 필드의 값에 대한 색상 범위를 구성할 수도 있습니다.

색상표 드롭다운 목록은 선택 가능한 색상표 범위를 제공합니다.연속형 필드에 사용할 수 있는 두 가지 유형의 수량 색상표가 있습니다.

- 이름에 _다중_이 있는 모든 색상표는 다중 수량 색상표입니다(예: _주황색-파란색 다중_).모든 연속형 필드에 대해 다중 색상표를 선택할 수 있습니다. 값 범위가 반드시 양수와 음수를 모두 포함할 필요는 없습니다.
    
    다중 색상표의 색상을 변경하려면 색상표 스펙트럼의 양쪽 끝에서 정사각형 색상 상자 중 하나를 클릭합니다.Tableau Desktop에서 작성하는지 또는 웹에서 작성하는지에 따라 다음 중 하나를 수행합니다.
    
    - Tableau Desktop의 경우 색상 구성 대화 상자(컴퓨터 운영 체제의 일부)에서 색 선택의 색상을 선택하거나 사용자 지정 값을 입력합니다.
    - Tableau Server 또는 Tableau Cloud에서는 사용자 지정 색상 필드에 사용자 지정 16진수 값을 입력합니다.값이 올바르지 않은 경우 변경이 수행되지 않습니다.
- 다른 모든 색상표는 단일 수량 색상표입니다.단일 색상표의 색상을 변경하려면 색상표 스펙트럼의 오른쪽 끝에 있는 정사각형 색상 상자를 클릭하여 컴퓨터 운영 체제의 일부인 색상 구성 대화 상자를 열거나(Tableau Desktop) 사용자 지정 색상 필드에 사용자 지정 16진수 값을 입력합니다(Tableau Server 또는 Tableau Cloud).

### 수량 색상표의 옵션

연속형 필드의 색상 편집 대화 상자에서 다음과 같은 옵션을 사용할 수 있습니다.

**참고**: Tableau Server와 Tableau Cloud의 경우 명시된 옵션이 다릅니다.

#### 단계별 색상

값을 균일한 구간차원으로 그룹화하고, 각 구간을 한 색상에 연결하려면 단계별 색상을 선택합니다.회전 컨트롤을 사용하여 만들 단계(구간차원)의 수를 지정합니다.예를 들어 0부터 100까지의 값 범위에 5개 단계를 지정하여 값을 5개 구간차원(0-20, 20-40 등)으로 정렬할 수 있습니다.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 버전</b></td><td><b>웹 버전</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color8.png" style="text-align: center;" alt="자동 색상표와 5단계 색상 구성표가 선택된 수익 측정값 창의 색상 편집 메뉴입니다."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color8_web.png" alt="자동 색상표와 5단계 색상 구성표가 선택된 수익 측정값 창의 색상 편집 메뉴입니다."></p></td></tr></tbody></table>

다중 색상표를 선택하면 색상표에서 색이 변하는 지점이 작은 검정색 눈금이 있는 색상 램프에 표시됩니다.단계 수가 홀수이면 눈금이 변화 단계의 가운데에 배치됩니다.단계 수가 짝수이면 중심점이 가운데에 있는 두 단계의 경계에 배치됩니다.

#### 반전

범위의 색상 순서를 반전시키려면 반전을 선택합니다.예를 들어 단일 색상표에서 낮은 값에 더 진한 강도를 사용하려는 경우 색상표를 반대로 지정합니다.다중 색상표의 경우 색상표를 반전시키는 것은 색상표에서 두 색상이 서로 바뀌고 각 색상 범위의 음영이 반전된다는 의미입니다.

#### 전체 색상 범위 사용

다중(두 가지 색상) 색상표를 사용하는 경우 전체 색상 범위 사용을 선택할 수 있습니다.그러면 시작 번호와 끝 번호에 각각 두 색상 범위의 전체 강도가 할당됩니다.범위가 -10에서 100 사이인 경우 음수를 나타내는 색상의 음영이 양수를 나타내는 색상보다 훨씬 급격히 바뀌도록 조정됩니다.전체 색상 범위 사용을 선택하지 않으면 음영의 변화가 0의 양쪽에서 동일하도록 값 범위가 -100에서 100 사이인 것처럼 색상 강도가 할당됩니다.이것은 실제 값이 -10부터 0 사이에서만 변하는 음수 쪽이 0부터 100 사이에서 값이 변하는 양수 쪽보다 훨씬 적게 변한다는 의미입니다.

왼쪽 아래에 있는 이미지에서는 -858에서 72,986 사이의 값에 대한 빨간색-녹색 다중 색상표를 보여 줍니다.전체 색상 범위를 사용하지 않으면 -858(차트의 오른쪽 아래에 있는 작은 상자에 연결된 값)이 회색으로 표시됩니다. 이것은 양수 쪽이 72,986일 때 -858은 음수 쪽으로 약 1%에 불과하기 때문입니다.전체 색상 범위를 사용하면 오른쪽에 있는 이미지처럼 -858이 최대 양수 값과 동일한 강도의 진한 빨간색으로 표시됩니다.

![전체 색상 범위 사용 옵션의 영향을 보여주는 두 개의 트리맵에서 음수 값이 녹색 양수 값에 비해 밝은 빨간색으로 표시됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/viewparts_marks_markproperties_color_fullrange.png)

#### 총계 포함

총계, 소계 및 총합계를 색상 인코딩에 포함하려면 총계 포함을 선택합니다.이 옵션은 총계 값이 뷰에 포함되는 경우에만 적용됩니다.

#### 색상 범위 제한

Tableau Desktop의 색상 편집 대화 상자에서 고급을 클릭하면 확인란을 선택하고 필드에 새 값을 입력하여 범위의 시작, 끝 및 가운데 값을 지정할 수 있습니다. 그러면 색상 램프가 그에 따라 조정됩니다.

시작 값은 범위의 하한이고, 끝 값은 상한이며, 가운데 값은 다중 색상표에서 중간색이 있는 위치입니다.

**참고**: 현재 Tableau Server 또는 Tableau Cloud에서는 이 옵션을 사용할 수 없습니다.

#### 색상 범위 재설정

자동 색상표 및 기본 색상 할당으로 되돌리려면 색상 편집 대화 상자에서 재설정을 클릭합니다.

**참고**: 웹 작성 모드에서 재설정을 클릭하면 색상표가 기본 설정으로 되돌아갑니다.고급 옵션에서 설정한 모든 옵션도 재설정됩니다.이 작업을 실행 취소하려면 상단 메뉴에서 실행 취소를 클릭하면 됩니다.변경 내용이 이미 저장된 경우 Tableau Desktop에서 고급 옵션을 변경하고 뷰를 다시 게시해야 합니다.

## 색상 효과 구성

마크 카드에서 색상 드롭다운을 클릭하여 표시된 실제 색상과 관련이 없는 추가 색상 설정을 구성할 수 있습니다.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 버전</b></td><td><b>웹 버전</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color9.png" style="text-align: center;" alt="색상 옵션이 하이라이트된 마크 카드입니다."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/color9_web.png" alt="색상 옵션이 하이라이트된 마크 카드입니다."></p></td></tr></tbody></table>

### 불투명도

슬라이더를 이동하여 마크의 불투명도를 수정합니다.

불투명도 조정 기능은 조밀한 분산형 차트에서 또는 맵이나 배경 이미지와 겹치는 데이터를 볼 때 특히 유용합니다.슬라이더를 왼쪽으로 밀면 마크가 더 투명해집니다.

### 마크 테두리

기본적으로 모든 마크는 테두리 없이 표시됩니다.텍스트, 라인 및 모양을 제외한 모든 마크 유형에 대해 마크 테두리를 설정할 수 있습니다.색상 드롭다운 컨트롤에서 마크 테두리 색상을 선택합니다.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 버전</b></td><td><b>웹 버전</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/viewparts_marks_markproperties_borders.png" style="text-align: center;" alt="마크 테두리를 설정하고 마크 테두리 색상을 선택하는 메뉴 옵션입니다."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/viewparts_marks_markproperties_borders_web.png" alt="마크 테두리를 설정하고 마크 테두리 색상을 선택하는 메뉴 옵션입니다."></p></td></tr></tbody></table>

테두리는 서로 가까이 배치된 마크를 시각적으로 구분하는 데 유용합니다.예를 들어 아래 뷰에서는 마크 테두리가 설정(왼쪽) 및 해제(오른쪽)된 분산형 차트를 보여 줍니다.테두리를 설정하면 마크가 복잡하게 클러스터된 영역에서 마크를 쉽게 구분할 수 있습니다.

![마크 테두리가 설정되었을 때와 해제되었을 때 마크가 어떻게 다르게 나타나는지 보여주는 두 개의 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/viewparts_marks_markproperties_borders2.png)

**참고:** 불투명도 설정을 사용하여 마크의 밀도를 표시할 수도 있습니다.

색상 인코딩된 많은 수의 작은 마크를 볼 때는 일반적으로 마크 테두리를 해제하는 것이 더 좋습니다.그렇지 않으면 뷰에서 테두리가 두드러지기 때문에 색상 인코딩을 확인하기 어려울 수 있습니다.

예를 들어 아래 뷰에서는 다수의 색상 인코딩된 차원 멤버로 분할된 막대를 보여 줍니다.마크 테두리를 설정(오른쪽)하면 일부 좁은 마크는 색상으로 식별하기 어렵습니다.테두리를 해제(왼쪽)하면 마크를 쉽게 구분할 수 있습니다.

![각 마크를 구분하는 검은색 라인이 있는 마크 테두리의 영향을 보여주는 두 개의 누적 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/wwd_markborder9.png)

### 마크 후광

배경 이미지 또는 맵과 함께 볼 때 마크가 더 선명하게 표시되도록 각 마크를 후광이라는 단색 대비색으로 둘러쌀 수 있습니다.마크 후광은 배경 이미지 또는 배경 맵이 있을 때 사용할 수 있습니다.색상 드롭다운 컨트롤에서 마크 후광 색상을 선택합니다.

![빨간색 후광 효과로 서식이 지정된 보라색 마크가 있는 맵 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/wwd_markhalo1.png)

### 마커

Tableau Desktop에서 라인 마크 유형을 사용하는 경우 마커 효과를 추가하여 라인의 요소를 표시하거나 숨길 수 있습니다.택한 요소 또는 모든 요소를 표시하거나 아무 요소도 표시하지 않을 수 있습니다.색상 드롭다운 컨트롤에서 효과 섹션에 있는 마커를 선택합니다.

**참고**: 현재 Tableau Server 또는 Tableau Cloud에서는 이 옵션을 사용할 수 없습니다.

![라인 차트에 대한 시장 효과를 선택하는 메뉴 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/viewparts_marks_markproperties_markers1.png)

## 이 섹션의 다른 문서
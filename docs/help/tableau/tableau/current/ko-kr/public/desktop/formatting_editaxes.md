---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 324742f5f687afcd8e8bc814f01ff328f5a12af4d74c006e594829f2dc62c1fd
title: 축 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/formatting_editaxes.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/formatting_editaxes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e93d1cc191b43256eb9447a985ce545b6fff1055ec5be3b31d0d637d0e74ffd
description: Edit axis range, scale, and appearance for continuous fields in a view.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 축 편집

열 또는 행 선반에 연속형 필드(녹색 배경이 있는 필드)를 추가하면 뷰에 축이 추가됩니다. 축은 값 범위 내에 있는 데이터 요소를 표시합니다. 각 축에 대해 범위, 배율 및 눈금선 속성을 지정할 수 있습니다.

축을 두 번 클릭하여 **축 편집** 대화 상자를 열고 축 구성 및 서식을 변경합니다. 축을 편집할 수 없는 경우 [축을 편집할 수 없는 이유](#Why)를 참조하십시오.

![축 서식 지정입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_editaxes_img_102.png)

_이 예에서 행 선반의 Profit(수익) 필드 (연속형 측정값)는 세로 축을 만들고 열 선반의 Order Date(주문 날짜) 필드(연속형 날짜 차원)는 가로 축을 만듭니다._

**참고**: 머리글 및 필드 레이블 서식 지정에 대한 자세한 내용은 [워크시트 수준에서 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_worksheet.htm) 및 [필드 및 필드 레이블 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_fields.htm)을 참조하십시오. 연속형 및 불연속형 필드에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

## 축 범위 편집

축 범위를 편집하려면 편집할 축을 두 번 클릭합니다.

![시간 경과에 따른 수익을 보여주는 라인 차트이며, 상황에 맞는 메뉴에는 축 편집 옵션이 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/axes5.png)

**참고**: Tableau Desktop에서 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 편집을 선택할 수 있습니다. 웹 작성에서 축의 화살표 단추를 클릭하고 축 편집을 선택합니다.

축을 선택할 때 축과 연관된 마크가 선택되지 않기 때문에 마크를 수정하지 않고도 축을 편집하고 서식을 지정할 수 있습니다.

**축과 연관된 마크를 선택하려면** 축을 마우스 오른쪽 단추로 클릭하고 **마크 선택**을 선택합니다. 각 마크를 개별적으로 선택할 수도 있습니다. 자세한 내용은 [마크 선택](https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_pan_zoom.htm#Select)을 참조하십시오.

## 축을 편집할 수 없는 이유

축을 편집할 수 없다면 축이 아니라 머리글일 가능성이 큽니다.

- 행 및 열 선반의 연속형 필드(녹색 배경)는 뷰에 축을 만듭니다. 축을 마우스 오른쪽 단추로 클릭하면 이 메뉴가 표시됩니다.
    
    ![소비자, 기업, 홈 오피스라는 세 가지 주요 세그먼트에 대한 시간에 따른 매출 추세를 보여주는 라인 차트입니다. 상황에 맞는 메뉴에는 머리글을 표시하거나 숨기는 옵션이 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/axes_headers_continuous.png)
- 행 및 열 선반의 불연속형 필드(파란색 배경)는 축이 아닌 머리글을 만듭니다. 머리글을 마우스 오른쪽 단추로 클릭하면 이 메뉴가 표시됩니다.
    
    ![소비자, 기업, 홈 오피스라는 세 가지 주요 세그먼트에 대한 시간에 따른 매출 추세를 보여주는 라인 차트입니다. 상황에 맞는 메뉴에는 머리글을 표시하거나 숨기는 옵션이 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/axes_headers_discrete.png)

머리글을 마우스 오른쪽 단추로 클릭한 다음 서식을 선택하여 머리글의 서식을 편집할 수 있습니다.

머리글 및 필드 레이블 서식 지정에 대한 자세한 내용은 [워크시트 수준에서 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_worksheet.htm) 및 [필드 및 필드 레이블 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_fields.htm)을 참조하십시오. 연속형 및 불연속형 필드에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

## 축 및 머리글 숨기기와 다시 표시

뷰에서 축 또는 머리글을 숨긴 경우 뷰의 관련 필드에서 축 또는 머리글을 다시 표시할 수 있습니다.

축을 숨기려면

뷰에서 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 머리글 표시 옵션 옆의 확인 표시를 지웁니다.

**이전에 숨긴 축을 표시하려면**

뷰에서 표시하려는 축과 연결된 연속형 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 드롭다운 메뉴를 클릭한 다음 머리글 표시를 클릭합니다.

![머리글을 숨기거나 표시합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/hide_reshow_axis.gif)

관련된 자세한 정보는 [뷰의 요소](https://help.tableau.com/current/public/desktop/ko-kr/view_parts.htm)에서 [축](https://help.tableau.com/current/public/desktop/ko-kr/view_parts.htm#Axes)을 참조하십시오.

**머리글을 숨기려면**

뷰에서 머리글을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 머리글 표시 옵션 옆의 확인 표시를 지웁니다.

**이전에 숨긴 머리글을 표시하려면**

뷰에서 표시하려는 머리글과 연결된 불연속형 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 드롭다운 메뉴를 클릭한 다음 머리글 표시를 클릭합니다.

![머리글을 숨기거나 표시합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/hide_reshow_header.gif)

관련된 자세한 정보는 [뷰의 요소](https://help.tableau.com/current/public/desktop/ko-kr/view_parts.htm)에서 [머리글](https://help.tableau.com/current/public/desktop/ko-kr/view_parts.htm#Headers)을 참조하십시오.

연속형 및 불연속형 필드에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

## 축 범위 변경

뷰에서 특정 데이터 요소에 집중할 수 있도록 축 범위를 제한할 수 있습니다.

예를 들어 뷰가 4년 동안의 매출을 보여준다고 가정합니다. 자동 축은 0에서 $750,000까지의 범위를 보여 줍니다. 매출이 $470,000 이하로 떨어지지 않는다면 데이터 요소가 실제로 어디에 위치하는지에 집중할 수 있도록 축 범위를 $470,000에서 시작하도록 조정할 수 있습니다.

**축 범위를 변경하려면**

1. 편집할 축을 두 번 클릭합니다. 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 편집을 선택할 수도 있습니다.
2. 축 편집 대화 상자에서 다음 옵션 중 하나를 선택합니다.
    
    - 자동. 뷰에 사용되는 데이터의 축 범위를 자동으로 조정합니다.
    - 모든 행 또는 열에서 균일한 축 범위. 뷰에 있는 모든 패널의 최대 데이터 범위에 맞게 균일한 축 범위를 설정합니다.
    - 각 행 또는 열에 독립적인 축 범위. 독립된 축 범위를 설정합니다. 뷰에 있는 각 패널의 축 범위는 해당 패널의 데이터 범위에 따라 달라집니다.
    - 고정. 축의 시작 및/또는 끝을 특정 값으로 지정합니다. 축의 양쪽 끝을 고정하거나 한쪽만 고정할 수도 있습니다. 축의 양쪽 끝을 고정하면 축 범위는 사용자가 지정한 값에 따라 결정됩니다. 축의 한쪽 끝만 고정하면 축의 다른 쪽 끝을 자동, 균일 또는 독립으로 설정해야 합니다.
3. 0을 포함할지 여부를 지정할 수도 있습니다. 0 포함 확인란을 선택 취소한 경우 축 범위가 데이터의 값 범위만 표시하도록 조정됩니다.
4. 확인을 클릭합니다.
    
    ![범위 옵션이 있는 축 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_editaxes_img_201.png)

## 축 배율을 반전 또는 로그로 변경

축 배율 옵션에는 반전과 로그가 포함됩니다.

로그를 선택하면 양수 또는 대칭을 지정할 수 있습니다. 대칭은 양수, 0 또는 음수 값을 포함하는 데이터를 로그 배율 축에 표시하며 큰 음수 값, 큰 양수 값 또는 둘 다를 로그 배율에 시각화하기에 가장 적합합니다. 관련 세부 정보는 [대칭 로그 축 변환 정보](#Transform)를 참조하십시오.

**축 배율을 변경하려면 다음을 수행합니다.**

1. 편집할 축을 두 번 클릭합니다. 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 편집을 선택할 수도 있습니다.
2. 축 편집 대화 상자의 일반 탭에서 반전 또는 로그를 축 배율로 선택합니다.
    
    대칭 또는 양수를 선택하는 옵션은 축 범위가 폐구간\[-10, 10\] 밖으로 연장되는 경우에만 사용할 수 있습니다.
    
    **로그**: 로그 배율에 대해 양수 또는 대칭을 선택합니다. 대칭 옵션은 양수, 0 및 음수 값을 포함하는 데이터를 로그 배율 축에 표시합니다. 기본적으로 눈금선은 10의 거듭제곱으로 그려지지만 1보다 큰 밑을 임의로 지정할 수 있습니다.
    
    ![매출과 수익 간의 상관 관계를 보여주는 분산형 차트이며, 축 편집 대화 상자에서 눈금 옵션이 하이라이트되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/editaxis_symlog.png)
3. 눈금선 탭을 클릭하고 다음 옵션 중 하나를 선택합니다.
    
    - 자동 - 주 눈금선이 10의 거듭제곱으로 그려집니다.
    - 고정 - 주 눈금선이 지정한 지수로 그려집니다. 거듭제곱의 밑 텍스트 상자에 숫자를 입력합니다.
    - 없음 - 주 눈금선이 표시되지 않습니다.
4. 작업을 마쳤으면 확인을 클릭합니다.

축 편집 대화 상자의 일반 탭에 있는 배율 영역에서 반전을 선택하여 축을 반전할 수도 있습니다.

### 대칭 로그 축 변환 정보

대칭 로그 축은 축에 면적 쌍곡선 사인 변환을 적용합니다.

`asinh(x) = ln(x + √(x^2 +1))`

큰 값(|x| >> 1)의 경우,

`asinh(x)~ln(x), x > 0`

`asinh(x)~-ln(x), x < 0`

_asinh_는 모든 실제 값(특히 음수)에 대해 정의되므로 이 변환을 사용하면 큰 음수 값과 큰 양수 값 또는 둘 다를 로그 배율에 시각화할 수 있습니다.

그러나 로그 축은 아주 작은 값의 배율을 시각화하는 데 사용될 수 있지만 대칭 로그 축은 아주 작은 값의 배율을 시각화하는 데 사용될 수 없습니다.

작은 값(|x| < 1)의 경우,

`asinh(x) ≈ x`

대칭 로그 축 배율을 작은 값에 사용하면 선형 배율(일반적인 수량 축)을 사용하는 것과 유사한 효과가 있습니다.

## 축 모양 변경

각 축에는 뷰의 필드를 기준으로 자동 생성되는 제목이 있습니다. 사용자 지정 축 제목을 지정하고 축 편집 대화 상자를 사용하여 부제목을 추가할 수 있습니다. 또한 로그 배율 사용 여부, 축 반전 여부 등 축의 배율을 지정할 수 있습니다.

**축 모양을 변경하려면**

1. 편집하려는 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 편집을 선택합니다.
2. 축 편집 대화 상자의 제목 텍스트 상자에 새 제목을 입력합니다.
    
    ![축 제목을 편집하기 위한 설정이 하이라이트된 축 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/axis_appearance1.png)
3. 사용자 지정 부제목을 추가하려면 자동 확인란을 선택 취소합니다.
4. 축 배율을 변경하려면 다음 옵션 중 하나를 선택합니다.
    
    - 반전 - 축의 값 순서를 반전하려면 이 옵션을 선택합니다.
    - 로그 - 축에 로그 배율을 사용하려면 이 옵션을 선택합니다.
        
        ![축 눈금(반전 및 로그)을 편집하기 위한 설정이 하이라이트된 축 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/axis_appearance3.png)
5. 확인을 클릭합니다.

## 눈금 서식 지정

축에 눈금선이 표시되는 빈도를 지정할 수 있습니다. Tableau에서는 주 눈금선과 보조 눈금선을 모두 수정할 수 있습니다. 주 눈금선에는 단위 레이블이 있는 반면, 보조 눈금선은 주 눈금선 사이의 더 작은 증분만 나타냅니다. 자동 또는 고정 눈금선을 사용하도록 선택하거나 눈금선을 사용하지 않도록 선택할 수 있습니다.

**눈금선에 형식을 지정하려면 다음을 수행합니다.**

1. 편집하려는 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 편집을 선택합니다.
2. 축 편집 대화 상자에서 눈금선 탭을 선택합니다.
3. 주 눈금선과 보조 눈금선에 대해 다음 옵션 중 하나를 선택합니다.
    
    - 자동 - 뷰의 데이터를 기준으로 눈금선을 자동 표시하려면 이 옵션을 선택합니다.
    - 고정 - 눈금선이 표시되는 빈도와 시작 값을 지정하려면 이 옵션을 선택합니다.
    - 없음 - 눈금선을 완전히 숨기려면 이 옵션을 선택합니다.
4. 확인을 클릭합니다.
    
    ![범위 옵션이 있는 축 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_editaxes_img_301.png)

## 예: 다양한 축 범위(균일, 독립, 고정) 사용

이 예에서는 동일한 데이터를 사용하여 세 개의 뷰를 작성합니다. 하지만 각 뷰마다 다른 축 범위 형식을 사용할 것입니다. 이러한 뷰는 **Sample-Superstore** 데이터 원본을 사용하여 4년 동안 세 가지 제품 범주에 대해 집계된 매출 합계를 표시합니다.

[균일 축 범위를 사용하여 뷰 작성](#UniformAxis)

[독립 축 범위를 사용하여 뷰 작성](#IndiependentAxis)

[고정 축 범위를 사용하여 뷰 작성](#FixedAxis)

### 균일 축 범위를 사용하여 뷰 작성

균일 축 범위란 뷰의 각 행 또는 열에 동일한 범위가 적용됨을 의미합니다. 범위는 기초 데이터 값을 기준으로 자동 생성됩니다.

1. Order Date 차원을 열 선반에, **Category** 차원을 행 선반에 각각 배치합니다.
2. Sales 측정값을 행 선반에 배치합니다.
    
    측정값이 합계로 자동 집계되고 축이 뷰에 추가됩니다. 기본적으로 이 뷰는 균일 축 범위를 사용합니다. 각 제품 범주의 축 범위가 0에서 250,000 사이로 동일합니다.
    
    ![축 범위가 균일한 뷰를 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_range1.png)

### 독립 축 범위를 사용하여 뷰 작성

독립 축 범위를 사용하는 경우 기초 데이터 값을 기준으로 각 행 또는 열에 고유한 축 범위가 지정됩니다.

1. 뷰에서 SUM(Sales) 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 편집을 선택합니다.
    
    ![머리글 표시 옵션이 하이라이트된 머리글의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_range5.png)
2. 축 편집 대화 상자에서 각 행 또는 열에 독립적인 축 범위를 선택합니다.
    
    ![축 범위 편집 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_range6.png)
3. 현재 설정 상태로 대화 상자를 닫으려면 X를 클릭합니다.
    
    이제 각 제품 범주의 축 범위가 서로 독립적입니다. Technology 및 Office Supplies 범주는 여전히 0에서 250,000 범위지만 Furniture 범주는 0에서 200,000을 약간 초과하는 값 범위입니다.
    
    ![축 범위가 독립적인 뷰를 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_range2.png)

### 고정 축 범위를 사용하여 뷰 작성

뷰에 표시할 데이터 양을 사용자 지정하기 위해 축의 한쪽 또는 양쪽 끝을 고정할 수 있습니다.

첫 번째 예에는 축의 양쪽 끝을 고정하는 방법이 나와 있습니다. 두 번째 예에는 축의 한쪽 끝만 고정한 후 뷰에 있는 모든 패널에 대해 축 범위를 정의하는 방법이 나와 있습니다.

**축의 양쪽 끝을 고정하려면:**

1. 뷰에서 SUM(Sales) 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 편집을 선택합니다.
2. 축 편집 대화 상자에서 고정을 선택한 다음 텍스트 상자에 입력하거나 슬라이더를 끌어 시작 값과 끝 값을 정의합니다. 이 예제에서는 시작 값으로 **0**을 입력하고 끝 값으로 **200,000**을 입력합니다.
    
    ![측정값의 서식 필드 대화 상자를 묘사하는 그래픽 축 범위 탭이 선택되어 있으므로 고정(사용자 지정) 축 범위를 정의할 수 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_range3.png)
3. 현재 설정 상태로 대화 상자를 닫으려면 X를 클릭합니다.
    
    범주가 이제 매출 $200,000까지 표시됩니다. 축에 핀 기호 ![축 잠금 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/axes_lock.png)가 표시되어 있으며, 이는 축 범위가 제한되었으며 일부 데이터가 표시되지 않을 수도 있음을 나타냅니다.
    
    ![축 범위가 고정(사용자 지정)인 뷰를 묘사하는 그래픽](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_range4.png)

**축의 한쪽 끝을 고정하려면**:

1. 뷰에서 SUM(Sales) 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 편집을 선택합니다.
2. 축 편집 대화 상자에서 고정을 선택하고 고정된 끝 드롭다운 메뉴를 클릭한 후 독립을 선택합니다.

![축 범위 편집 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_range7.png)

4. 현재 설정 상태로 대화 상자를 닫으려면 X를 클릭합니다.
    
    이제 범주의 축 범위가 약간씩 서로 다릅니다. 예를 들어 Office Supplies의 축 범위는 0 ~ 250,000달러이고 Furniture의 축 범위는 0 ~ 200,000달러입니다.
    
    ![시간 경과에 따른 범주별 매출을 표시하는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_range8.png)
    
    자동, 균일 및 독립 축 범위의 차이점에 대한 자세한 내용은 [축 편집](#AxisRange)을 참조하십시오.
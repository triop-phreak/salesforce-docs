---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5604c107a10c83067780819cb0847be0655f8b79a63dc871a5d85620d33d3adf
title: 뷰에서 다중 측정값에 대한 축 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/multiple_measures.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/multiple_measures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43c68bb5d8951a39d5537fc5ce0b79d806e89f81c1d5ce2a4186868e90a57db7
description: Add individual, blended, or dual axes to compare multiple measures in a view.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰에서 다중 측정값에 대한 축 추가

단일 뷰에서 다중 측정값을 비교하는 여러 가지 방법이 있습니다. 다음을 수행할 수 있습니다.

- 각 측정값에 대해 개별 축을 만들 수 있습니다.
- 두 측정값을 혼합하여 축을 공유할 수 있습니다.
- 동일한 패널에 겹친 두 개의 독립 축이 있는 경우 이중 축을 추가할 수 있습니다.

어떤 경우든지 각 축의 마크를 사용자 지정하여 다중 마크 유형을 사용하고 다른 세부 수준을 추가할 수 있습니다. 사용자 지정 마크가 있는 뷰를 혼합형 차트 또는 콤보 차트라고 합니다.

**참고**: 축을 편집하는 방법에 대한 자세한 내용은 [축 편집](https://help.tableau.com/current/public/desktop/ko-kr/formatting_editaxes.htm)을 참조하십시오.

## 측정값에 대한 개별 축 추가

각 측정값에 대한 개별 축을 추가하려면 측정값을 행 및 열 선반에 끌어 놓습니다.

- 행 선반에 연속형 필드를 추가하면 테이블 행에 추가 축이 추가됩니다.
- 열 선반에 연속형 필드를 추가하면 테이블 열에 추가 축이 추가됩니다.

아래 예에서는 분기별 매출과 수익을 보여 줍니다. Sales 및 Profit 축은 테이블의 개별 행이며 독립 배율을 사용합니다.

열 선반의 Order Date(주문 날짜) 필드는 불연속형 날짜 차원입니다. 필드가 불연속형이므로 축이 아닌 머리글이 생성됩니다. 축을 편집하는 방법에 대한 자세한 내용은 [축 편집](https://help.tableau.com/current/public/desktop/ko-kr/formatting_editaxes.htm)을 참조하십시오.

![행 선반에 두 개의 필드가 있는 비주얼리제이션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/multiple_measures1.png)

## 여러 측정값에 대한 축을 단일 축으로 혼합

모든 마크가 단일 패널에 표시되도록 측정값이 단일 축을 공유할 수 있습니다.

여러 측정값을 혼합하려면 하나의 측정값 또는 축을 끌어 기존 축에 놓습니다.

![비주얼리제이션으로 필드를 끌어다 놓고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield2.gif)

뷰에 행과 열을 추가하는 대신 측정값을 혼합하면 단일 행 또는 열이 있으며, 각 측정값의 모든 값이 하나의 연속형 축에 표시됩니다. 예를 들어 아래 뷰에서는 분기별 매출 및 수익이 공유 축에 표시됩니다.

![측정값 카드에 두 개의 측정값이 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/multiple_measures2.png)

**참고:** 측정값을 캔버스에 끌어 놓으면 아래에 표시된 이중 눈금자 표시기 대신 단일 눈금자 표시기만 나타나는 경우 Tableau에서 혼합 축 대신 이중 축이 만들어집니다. 이중 축을 만드는 방법에 대한 자세한 내용은 [이중 축을 사용하여 두 측정값 비교](#Dual)을 참조하십시오.

측정값을 혼합하는 경우 측정값 이름 및 측정값 필드가 사용됩니다. 이 두 필드는 데이터 원본의 모든 측정값 이름 및 모든 측정값을 포함하도록 생성된 필드입니다. 공유 축은 측정값 필드를 사용하여 생성됩니다. 각 측정값에 대한 라인이 그려지도록 측정값 이름 필드가 마크 카드의 색상에 추가됩니다. 마지막으로 측정값 이름 필드가 혼합하려는 측정값만 포함하도록 필터링됩니다.

**참고:** 유사한 배율과 단위를 가진 측정값을 비교할 때는 축을 혼합하는 것이 더 좋습니다. 두 측정값의 배율이 전혀 다른 경우 추세가 왜곡되어 보일 수 있습니다.

## 이중 축을 사용하여 두 측정값 비교

서로 겹쳐진 두 개의 독립 축인 이중 축을 사용하여 다중 측정값을 비교할 수 있습니다. 이중 축은 서로 다른 배율을 사용하는 두 측정값을 분석할 때 유용합니다.

측정값을 이중 축으로 추가하려면 필드를 뷰의 오른쪽으로 끌어 검은색 점선이 표시될 때 놓습니다.

행 또는 열 선반에서 측정값을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 이중 축을 선택합니다.

![비주얼리제이션으로 필드를 끌어다 놓고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield7.gif)

그 결과, Profit 축이 파란색 라인에 해당하고 Sales 축이 주황색 라인에 해당하는 이중 축 뷰가 생성됩니다.

열 선반과 행 선반에 각각 두 개씩, 최대 4개의 겹친 축을 추가할 수 있습니다.

## 동일한 배율을 사용하도록 축 동기화

이중 축 차트에서 두 축을 정렬하여 동일한 배율을 사용하게 하려면 보조 축을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 축 동기화를 선택합니다. 그러면 보조 축의 눈금과 주 축의 눈금이 정렬됩니다.

이 예에서 Sales 축이 보조 축이고 Profit 축이 주 축입니다.

**참고:** 두 축을 동기화하려면 두 측정값의 데이터 유형이 같아야 합니다. 사용하는 측정값의 데이터 유형이 다른 경우 아래 섹션을 참조하십시오.  
  
일치하지 않는 수치 데이터 유형에 대해 이중 축을 동기화할 수 있습니다. 예를 들어 정수 데이터 유형을 사용하는 축과 실수 데이터 유형을 사용하는 축을 동기화할 수 있습니다.

주 축인 축과 보조 축인 축을 변경하려면 열 또는 행 선반에서 보조 축에 해당하는 필드를 선택하고 선반의 주 필드 앞으로 끌어 주황색 삼각형이 나타나면 놓습니다.

이 예에서는 행 선반에서 SUM(Sales) 필드를 선택하여 SUM(Profit) 필드 앞으로 끕니다. 이제 Sales 축이 주 축이고 Profit 축이 보조 축입니다.

![행 선반에 추가된 필드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/addfield11.png)

## 데이터 유형이 서로 다른 측정값으로 축 동기화

**축 동기화** 옵션을 사용하면 이중 축 차트에서 배율을 조정하여 정확한 비교를 할 수 있습니다. 하지만 이 옵션을 사용할 수 없는 경우도 있습니다(회색으로 표시됨). 이는 축 중 하나의 데이터 유형이 다른 축과 다르기 때문입니다.

**참고**: 버전 2018.1부터 이중 축이 있는 차트에서 일치하지 않는 수치 데이터 유형에 대해 이중 축을 동기화할 수 있습니다. 예를 들어 정수 데이터 유형을 사용하는 축과 실수 데이터 유형을 사용하는 축을 동기화할 수 있습니다.

이 문제를 해결하려면 축 중 하나의 데이터 유형을 변경해야 합니다. 아래 예제에 따라 축의 데이터 유형을 변경합니다.

1. 새 워크시트 ![새 워크시트 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/newworksheet_syncaxis.png) 아이콘을 클릭하여 새 워크시트를 엽니다.
2. Order Date를 열로 끈 다음 선반의 필드에 있는 드롭다운 화살표를 클릭하고 상황에 맞는 메뉴에서 개월을 선택합니다.
3. Sales를 행으로 끈 다음 Quantity를 뷰의 오른쪽으로 끌고 검정색 점선이 표시되면 놓아 이중 축을 만듭니다.
    
    Quantity 축을 마우스 오른쪽 단추로 클릭하면 **축 동기화** 옵션이 회색으로 표시되는 것을 알 수 있습니다.
4. 데이터 창에서 Quantity 필드의 드롭다운 화살표를 클릭하고 상황에 맞는 메뉴에서 데이터 유형 변경 > 숫자(실수)를 선택합니다. 그러면 이 필드의 데이터 유형이 변경됩니다.

![숫자(실수)가 선택된 상태에서 측정값의 데이터 유형을 변경하기 위한 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/changedatatype_syncaxis.png)

6. 뷰의 Quantity 측정값을 바꿉니다.
7. 보조 축을 마우스 오른쪽 단추로 클릭한 다음 **축 동기화**를 선택합니다.

## 측정값에 대한 마크 사용자 지정

1. 사용자 지정할 측정값에 대한 마크 카드를 선택합니다. 행 및 열 선반에는 측정값별로 하나의 마크 카드가 있습니다.
    
    ![두 개의 축에 대한 두 가지 측정값이 있는 마크 카드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/multiple_measures5.png)
2. 측정값에 대한 새 마크 유형을 선택합니다.
    
    ![여러 개의 마크 카드에서 마크 유형을 변경합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/multiple_measures5a.gif)
    
    마크 유형, 모양, 크기, 색상, 세부 정보 및 기타 마크 속성을 변경하면 선택한 측정값에 모두 적용됩니다.
    
    예를 들어 아래 뷰에서는 Sales 마크 카드가 활성화됩니다. 마크 유형을 막대로 변경하고 Product Type을 Sales 마크 카드의 색상에 배치하면 인코딩과 세부 수준이 Sales 마크에만 적용됩니다. Budget Sales 마크는 Product Type으로 분류되지 않습니다.
    
    ![다양한 커피와 차 제품의 매출과 매출 예산을 표시하는 막대 차트와 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/multiple_measures7.png)

### 팁

- 마크 카드에서 필드를 선택하면 해당 속성만 수정할 수 있습니다.
- 모든 측정값에 대한 속성을 한 번에 수정하려면 모두 마크 카드를 선택합니다.
- 뷰에서 필드의 마크 순서를 변경하려면 축을 마우스 오른쪽 단추로 클릭한 다음 **맨 앞으로 마크 이동**을 선택합니다.

## 콤보 차트 만들기(측정값에 서로 다른 마크 유형 할당)

뷰에서 다중 측정값으로 작업하는 경우 각 고유 측정값의 마크 유형을 사용자 지정할 수 있습니다. 각 측정값에 사용자 지정 마크가 있을 수 있으므로 각 마크의 세부 수준, 크기, 모양 및 색상 인코딩도 사용자 지정할 수 있습니다.

![행 선반에 있는 두 측정값입니다. 하나는 매출액 합계이고, 다른 하나는 수익 합계입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/multiple_measures4.png)

예를 들어 이중 축에서 두 측정값을 사용하는 뷰를 만들 수 있습니다. 한 측정값은 라인 마크로 수익을 보여 주고 다른 측정값은 막대 마크로 매출을 보여 줍니다. 또한 측정값을 개별 축 또는 혼합 축으로 표시하도록 선택할 수 있습니다.

이 예제와 같은 콤보 차트를 만들려면

1. 샘플 – 슈퍼스토어 데이터 원본에 연결합니다.
2. Order Date(주문 날짜) 측정값을 열 선반에 끌어 놓은 다음 Order Date(주문 날짜)를 클릭하고 년을 월로 변경합니다.
    
    ![주문 날짜 알약 모양을 선택하고 연도를 월로 변경하는 메뉴를 확장합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combochart_1.gif)
3. Sales(매출) 측정값을 행 선반으로 끌어 놓습니다.
    
    ![매출 합계를 끌어와 행 선반에 놓습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combochart_2.gif)
4. Profit(수익) 측정값을 뷰의 오른쪽으로 끌어 검은색 점선이 표시될 때 놓습니다.
    
    ![Profit(수익) 측정값을 뷰의 오른쪽으로 끌어 검은색 점선이 표시될 때 놓습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combochart_3.gif)
5. Sales(매출) 카드를 클릭합니다. Sales(매출) 마크 유형을 막대로 변경합니다.
    
    ![Sales(매출) 마크 유형을 막대로 변경합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/combochart_4.gif)
    
    **선택 사항**: Sales(매출) 및 Profit(수익) 마크에 사용되는 색상을 조정하려면
    
    1. **전체** 카드를 클릭하고 색상을 클릭한 다음 색상 편집을 클릭합니다.
    2. Profit(수익) 데이터 항목을 클릭한 다음 색상표에서 다른 색상을 클릭합니다. Sales(매출) 데이터 항목을 클릭한 다음 색상표에서 다른 색상을 클릭합니다.
    3. 적용을 클릭한 다음 확인을 클릭합니다.
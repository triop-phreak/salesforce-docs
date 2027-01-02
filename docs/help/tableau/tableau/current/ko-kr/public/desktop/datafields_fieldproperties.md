---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae631e8e2ff3e4d6423ca0da815a06d25032b845668dabf472a5bb36ce914175
title: 필드의 기본 설정 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/datafields_fieldproperties.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/datafields_fieldproperties.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfd081480798f2ca39514b205d24de8f7e035b8618b7ebb449da89d4576f1ff6
description: Edit default field settings like aggregation, number format, color, shape, and sort order.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 필드의 기본 설정 편집

필드를 선반에 끌어 놓으면 데이터가 뷰에 마크로 표시됩니다. 필드 및 해당 마크는 처음에 기본 설정에 따라 표시됩니다. 필드의 드롭다운 화살표를 클릭하여 이러한 기본 설정을 제어할 수 있습니다.

기본 속성 메뉴에는 집계, 댓글, 숫자 형식, 색상, 모양 및 총계에 대한 기본 설정이 포함됩니다(필드의 유형에 기반함).

## 측정값에 대한 기본 집계 설정

모든 측정값에 기본 집계를 지정할 수 있습니다. 기본 집계는 뷰에서 측정값을 처음 합산할 때 자동으로 사용됩니다.

1. 데이터 패널에서 측정값을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 기본 속성 > 집계를 선택합니다.
2. 집계 목록에서 집계를 선택합니다.
    
    ![평균, 합계, 카운트와 같은 데이터 집계 옵션이 표시된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/default_aggregation1.png)
    
    선반에 있는 필드의 집계를 지정하는지, 아니면 데이터 패널에서 기본 집계를 지정하는지에 따라 여러 집계 중에서 선택할 수 있습니다. 각 집계 유형에 대한 자세한 내용은 [Tableau의 데이터 집계](https://help.tableau.com/current/public/desktop/ko-kr/calculations_aggregation.htm)를 참조하십시오.

## 특정 필드에 기본 댓글 추가

필드에 각 필드를 설명하는 댓글을 지정할 수 있습니다. 설명은 데이터 패널의 도구 설명과 계산된 필드 대화 상자에 표시됩니다. 필드 댓글을 통해 데이터 원본의 데이터에 추가 컨텍스트를 제공할 수 있습니다. 댓글은 특히 다른 사람들이 사용할 통합 문서를 작성하는 경우에 유용합니다.

### 필드에 기본 댓글을 추가하려면

1. 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 기본 속성\>설명을 선택합니다.
2. 이후 대화 상자에서 댓글을 작성합니다. 댓글에 서식을 지정할 수 있으며, 해당 서식은 도구 설명에 표시됩니다.
    
    ![고객 이름에 대한 편집 가능한 텍스트 필드가 있는 댓글 편집 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/comment2.png)
3. 작업을 마쳤으면 확인을 클릭합니다.
    
    이제 데이터 패널에서 필드를 마우스오버하면 댓글이 표시됩니다.
    
    ![고객 이름 알약 위에 커서를 마우스오버하면 고객 이름이라는 설명이 표시됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/comment3.png)

필드의 댓글에 추가할 수 있는 다양한 기능이 있습니다(예: 관련성 정보 및 테이블 계산). 이러한 모든 정보가 하나의 통합 도구 설명에 표시됩니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/unified_tooltip.png "관련성, 테이블 계산 및 사용자 댓글에 대한 정보가 있는 필드의 도구 설명")

## 기본 숫자 형식 설정

날짜 및 숫자 필드의 기본 숫자 형식을 설정할 수 있습니다. 예를 들어 Sales 값은 미국 달러 기호와 소수점 이하 2자릿수를 사용하여 항상. 통화로 표시하고 Discount는 항상 비율로 표시할 수 있습니다.

기본 형식을 설정하려면 날짜 또는 숫자 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 기본 속성 메뉴에서 날짜 형식 또는 숫자 형식을 선택합니다. 기본 형식을 지정할 수 있는 대화 상자가 열립니다.

![필드의 기본 속성을 변경합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/field_defaultnumberformat.gif)

## 기본 색상 설정

차원을 사용하여 뷰의 색상을 인코딩하는 경우 필드 값에 기본 색상이 할당됩니다. 일관성 있는 데이터 표시를 만드는 데 유용하도록 동일한 데이터 원본을 사용하는 다중 워크시트에서 색상 인코딩이 공유됩니다. 예를 들어 West 지역을 녹색으로 정의하면 통합 문서의 다른 모든 뷰에서 자동으로 녹색이 됩니다. 필드의 기본 색상 인코딩을 설정하려면 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 기본 속성 > 색상을 선택합니다.

색상 속성에 대한 자세한 내용과 Tableau에서 색상을 구성하고 사용자 지정하는 방법에 대해서는 [색상표 및 효과](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties_color.htm)을 참조하십시오,

## 기본 모양 설정

차원을 사용하여 뷰의 모양을 인코딩하는 경우 필드 값에 기본 모양이 할당됩니다. 일관성 있는 데이터 표시를 만드는 데 유용하도록 동일한 데이터 원본을 사용하는 다중 워크시트에서 모양 인코딩이 공유됩니다. 예를 들어 Furniture 제품이 사각형 마크로 표시되도록 정의하면 통합 문서의 다른 모든 뷰에서 자동으로 사각형 마크로 변경됩니다.

필드의 기본 모양 인코딩을 설정하려면 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 기본 속성 > 모양을 선택합니다.

## 범주형 필드 내에서 값의 기본 정렬 순서 설정

뷰에서 필드를 사용할 때마다 값이 올바르게 정렬되도록 범주형 필드 내의 값에 대해 기본 정렬 순서를 설정할 수 있습니다. 예를 들어 High, Medium 및 Low 값이 포함된 Order Priority 필드가 있다고 가정합니다. 이러한 값을 뷰에 배치하면 사전순으로 표시되기 때문에 기본적으로 High, Low, Medium으로 나열됩니다. 값이 항상 올바르게 나열되도록 기본 정렬을 설정할 수 있습니다.

기본 정렬 순서를 설정하려면 차원을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 기본 속성 > 정렬을 선택합니다. 그런 다음 정렬 대화 상자를 사용하여 정렬 순서를 지정합니다.

**참고:** 기본 정렬 순서는 뷰의 필터에 필드 값이 나열되는 방식도 제어합니다.

## 이 섹션의 다른 문서
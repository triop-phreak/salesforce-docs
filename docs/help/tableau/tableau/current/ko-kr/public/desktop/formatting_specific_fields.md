---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2608151442fe66c37d8336271e2e6d277ea984d21959a61ed84c793243ca860d
title: 필드 및 필드 레이블 서식 지정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/formatting_specific_fields.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_fields.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfd249951093c1589f6dbe9d4f20f2d84ae80883f5be0028384390a15acaf94e
description: Format a specific field or field label scoped to where it appears in a view.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 필드 및 필드 레이블 서식 지정

개별 필드 레이블뿐만 아니라 뷰의 특정 필드에도 서식을 지정할 수 있습니다. 이 방식으로 서식을 지정하는 경우 서식 변경 사항은 뷰에서 필드가 나타나는 영역이나 개별 레이블만으로 제한되어 적용됩니다.

## 필드 서식

아래 뷰에서 월(Order Date) 필드는 머리글이 파란색 Tableau Semibold 글꼴을 사용하도록 서식이 지정되었습니다. Profit 축의 머리글 값은 영향을 받지 않습니다.

![필드에 파란색 옵션이 선택된 색상 선택기 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/field1.png)

**특정 필드에 서식을 지정하려면**

1. 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 서식을 선택합니다.
    
    ![행 선반의 필드를 서식 지정하는 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/field2.png)
    
    서식 패널이 선택한 필드에 대한 설정으로 열립니다.
2. 서식 패널의 설정을 변경합니다.
    
    Region 또는 Customer Name과 같은 불연속형 필드의 경우 머리글과 패널 영역 모두에 글꼴 및 맞춤 속성을 지정할 수 있습니다. Profit 또는 Sales와 같은 연속형 필드의 경우 패널 및 축의 글꼴 속성, 숫자 및 눈금선 색상의 서식을 지정할 수 있습니다. 다른 축 옵션에 대한 자세한 내용은 [축 편집](https://help.tableau.com/current/public/desktop/ko-kr/formatting_editaxes.htm)을 참조하십시오. 변경 시 뷰가 업데이트되므로 뷰에 어울리는 색상과 서식을 빠르게 확인할 수 있습니다.

## 필드 레이블 서식

필드 레이블은 뷰를 만드는 데 사용된 데이터 필드를 나타내는 행 및 열 머리글입니다. 기본적으로 Tableau는 필드 레이블을 표시하지만 숨기도록 선택할 수도 있습니다. 필드 레이블이 표시되는 경우 뷰의 세 부분(행, 열, 모퉁이)에 나타납니다. 아래 뷰는 각 필드 레이블 유형의 예를 보여 줍니다.

![비주얼리제이션에서 하이라이트된 범주 및 지역/주문 날짜 필드 레이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/field_label1.png)

각 필드 레이블 유형에 대해 글꼴, 음영, 맞춤 및 구분 기호 서식을 지정할 수 있습니다.

**특정 필드 레이블에 서식을 지정하려면**

1. 필드 레이블을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 서식을 선택합니다.
2. 서식 패널에서 필드 레이블의 글꼴, 음영 및 맞춤 설정을 지정합니다.

**참고:** 행 또는 열 선반에 여러 차원이 있는 경우 필드 레이블이 테이블의 서로 인접한 곳에 나타납니다. 각 필드 레이블이 슬래시 기호로 구분됩니다. 서식 패널에서 다른 구분 기호를 지정합니다.
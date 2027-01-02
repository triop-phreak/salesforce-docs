---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89afe2b3bf8d3db0f92a26775a84513c3d7a8a13d630b95b9118263b0b636839
title: 측정값을 차원으로 변환
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/datafields_typesandroles_convertdimtomeas.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles_convertdimtomeas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52d7c459597a7f419ddbda96a54bb2c0fc8c475b31b10fe0051120cc05ddfc06
description: Convert a measure to a dimension in the view or across the workbook in the Data pane.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 측정값을 차원으로 변환

현재 뷰에서 필드를 측정값에서 차원으로 변환할 수 있습니다. 또는 통합 문서의 모든 향후 필드 사용에 변경 사항을 적용할 경우 데이터 패널의 필드를 측정값에서 차원으로 변환할 수 있습니다. 차원 및 측정값에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

[불연속형과 연속형 간에서 필드 변환](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles_convertdisctocont.htm)할 수도 있습니다.

## 뷰의 측정값을 불연속형 차원으로 변환

데이터 패널에서 측정값 필드를 끌어와 뷰에서 차원으로 사용할 수 있습니다. 예를 들어 각각의 가능한 할인율에 대해 집계된 매출 합계를 알고 싶다고 가정합니다. 목표로 하는 뷰는 다음과 같습니다.

![할인별 매출을 표시하는 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/fieldTypes3.png)

Discount 필드는 숫자 데이터를 포함하기 때문에 데이터 원본에 연결한 경우 데이터 패널의 측정값 영역에 할당됩니다. Tableau Desktop에 포함된 샘플 – 슈퍼스토어 데이터 원본에서 Discount의 값은 0% ~ 80% 사이입니다.

다음은 위에 표시된 뷰를 생성하는 단계입니다.

1. Sales를 행으로, Discount를 열로 끕니다. 한 측정값을 행에 배치하고 다른 측정값을 열에 배치할 경우 기본 차트 유형인 분산형 차트가 표시됩니다.
    
    ![단일 데이터 요소에서 매출 및 할인 수준이 상승한 것을 보여주는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/fieldTypes1.png)
    
    Discount가 AVG로 집계되고 Sales가 SUM으로 집계됩니다. 두 필드 모두 연속형이므로 뷰의 아래쪽과 왼쪽에 축이 표시됩니다(열 또는 행 머리글은 표시되지 않음).
2. Discount를 차원으로 처리하려면 열 선반에서 필드의 드롭다운 화살표를 클릭하고 상황에 맞는 메뉴에서 차원을 선택합니다. 더 이상 Discount 값이 집계되지 않으며 선으로 표시됩니다. 하지만 Discount 값은 여전히 연속형이기 때문에 두 필드 모두 연속형 축을 계속 표시합니다.
    
    ![할인과 매출 간의 반비례 관계를 보여주는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/fieldTypes2.png)
3. 프로세스를 완료하려면 Discount의 드롭다운 화살표를 다시 클릭하고 상황에 맞는 메뉴에서 불연속형을 선택합니다. Discount 변환이 완료되었습니다. 이제 이 항목의 처음 부분에 있는 초기 이미지와 같은 막대 차트가 표시됩니다. 아래쪽에는 축 대신 열 머리글(0%, 10%, 20% 등)이 표시됩니다.
    
    지금까지의 내용을 복습하겠습니다.
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>동작</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>결과</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Discount</span>를 측정값에서 차원으로 변환...</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Sales 값이 더 이상 할인율에 따라 집계되지 않기 때문에 분산형 차트 대신 라인 차트가 나타납니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Discount</span>를 연속형에서 불연속형으로 변환...</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">뷰 아래쪽에 연속형 축 대신 머리글이 표시됩니다.</td></tr></tbody></table>
    
    남은 할 일은 Sales를 레이블로 끌어 놓은 다음 레이블에 읽기 쉬운 서식을 지정하는 것입니다.

이 결과 차트는 데이터 원본에서 Discount의 고유 값 12개만 표시하기 때문에 훨씬 유용합니다. 숫자 필드의 경우 드문 일은 아니지만 각 행의 값이 고유한 경우 결과 뷰에서 개별 막대의 수가 데이터 원본의 행 수와 동일하게 되며, 대게 이러한 시각화는 유용하지 않습니다.

## 데이터 패널의 측정값을 차원으로 변환

데이터 원본에 처음 연결할 때 Tableau가 수량적인 수치 정보를 포함하는 대부분의 필드, 즉 값이 숫자인 필드를 데이터 패널의 측정값 필드로 할당합니다. Year 또는 Month처럼 이름에서 데이터 유형을 나타내는 필드(날짜 차원으로 인식됨) 또는 “ID” 및 “Key” 같은 단어를 포함하는 필드(숫자이더라도 차원으로 분류됨)는 예외됩니다.

그러나 실제 측정값으로 분류된 이러한 필드 중 일부를 차원으로 분류해야 하는 경우가 있습니다. 우편 번호가 고전적인 예입니다. 우편 번호는 숫자로만 구성된 경우가 많지만 이 정보는 연속형이 아니라 범주형입니다. 우편 번호를 더하거나 평균을 구해 집계하지는 않을 것입니다. 마찬가지로 개인의 나이가 포함된 필드는 숫자 데이터를 포함하기 때문에 Tableau에서 기본적으로 측정값으로 분류될 수 있습니다. 나이를 더하거나 평균을 구하는 경우도 있지만 개인의 나이를 구간차원이나 범주로 취급하고 싶은 경우도 있을 것입니다. Tableau에서 필드에 대해 축 대신 머리글을 생성하고 싶은 경우를 예로 들 수 있습니다. 뷰에서 나이를 이런 방식으로 사용하고 싶다면 해당 필드를 차원으로 변환할 수 있습니다.

데이터 패널에서 측정값을 차원으로 변환하려면 다음 작업 중 하나를 수행합니다.

- 데이터 패널의 측정값 영역에서 필드를 클릭하고 차원 영역(라인 위)으로 끌어 놓습니다.
    
    ![측정값 필드를 차원 섹션으로 끌어서 차원으로 변환합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_model_datapane_intro.gif)
- 데이터 패널에서 측정값을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 차원으로 변환을 선택합니다.

측정값에서 차원으로 변환된 필드를 선반에 배치하면 축이 아니라 머리글이 생성됩니다.

![측정값에서 차원으로 변환된 필드가 이제 축 대신 머리글로 표시됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/schema_convert7.png)

## 필드 놓기 대화 상자 사용

일부 사용 사례에서는 작업 속도를 높이기 위해 데이터 패널에서 뷰로 필드를 마우스 오른쪽 단추로 클릭하여 끌어올 수 있습니다(Mac의 경우 Option 키를 누른 채 끌어오기). 이렇게 하면 다양한 형태의 필드가 있는 필드 놓기 대화 상자가 열립니다. 사용할 수 있는 옵션은 끌어오는 필드의 데이터 유형에 따라 달라집니다. 이 대화 상자의 주 목적은 집계를 선택하는 것이지만, 차원에서 측정값으로 변경하거나 연속형과 불연속형 중에서 선택하는 옵션을 제공할 수도 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dropfield_string.png "문자열 차원에 대한 필드 놓기 대화 상자")

사용할 옵션을 선택하고 확인을 클릭하여 끌기 동작을 완료합니다.
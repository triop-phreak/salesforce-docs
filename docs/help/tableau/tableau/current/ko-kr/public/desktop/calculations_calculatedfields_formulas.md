---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 299acc5388e845a222f4cd502c03aa0ed4ecabe96792eee5501959598f1945d5
title: 간단한 계산된 필드 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65e15225db3c9c30d4cfde159f5700a32a6fadfde0f2c6b68cb7c7a8fc88a88f
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 간단한 계산된 필드 만들기

데이터 원본에 분석에 필요한 필드(또는 열)가 포함되지 않은 경우가 있습니다. 예를 들어 데이터 원본에 Sales 및 Profit 값에 대한 필드는 포함되지만 Profit Ratio에 대한 필드는 포함되지 않는다고 가정합니다. 이 경우 Sales 및 Profit 필드의 데이터를 사용하여 Profit Ratio에 대한 계산된 필드를 만들 수 있습니다.

이 항목에서는 예제를 사용하여 간단한 계산된 필드를 만드는 방법을 보여 줍니다.

## 1단계: 계산된 필드 만들기

1. Tableau의 워크시트에서 분석 > 계산된 필드 만들기를 선택합니다.
2. 계산 에디터가 열리면 계산된 필드에 이름을 지정합니다. 이 예에서 계산된 필드 이름은 **Profit Ratio**입니다.

## 2단계: 수식 입력

1. 계산 에디터에서 다음 수식을 입력합니다.
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    수식에서는 함수, 필드 및 연산자 조합을 사용합니다. Tableau의 수식 만들기에 대한 자세한 내용은 [Tableau에서 계산 작성](https://help.tableau.com/current/public/desktop/ko-kr/functions_operators.htm) 및 [Tableau의 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions.htm)를 참조하십시오.
2. 작업을 마쳤으면 **확인**을 클릭합니다. 계산된 필드임을 나타내기 위해 데이터 유형 아이콘 앞에 =가 표시된 상태로 새 계산된 필드가 데이터 패널에 추가됩니다.

이제 뷰에서 계산된 필드를 사용할 준비가 되었습니다.

## 작업 확인! 간단한 계산된 필드를 만드는 방법을 실제로 보기:

## 참고 항목

[Tableau 계산 시작하기](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_create.htm)

[Tableau에서 계산 작성](https://help.tableau.com/current/public/desktop/ko-kr/functions_operators.htm)

[Tableau의 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions.htm)

[Tableau에서 세부 수준 식 만들기](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_lod.htm)

[테이블 계산으로 값 변환](https://help.tableau.com/current/public/desktop/ko-kr/calculations_tablecalculations.htm)
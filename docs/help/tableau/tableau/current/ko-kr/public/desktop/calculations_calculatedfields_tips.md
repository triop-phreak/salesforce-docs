---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0177dfaed907d6ccb5204214212339447edbd003c5dac5957721c630d170910
title: Tableau의 계산된 필드 작업을 위한 팁
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_calculatedfields_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b6b6aebfcd5cc249931d82c376f883622e4919918711a6740b81dab54f6f76b
description: Tips for working efficiently in the Tableau calculation editor, including drag-and-drop and auto-complete.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau의 계산된 필드 작업을 위한 팁

Tableau에서 계산된 필드를 만들고 편집할 때 보다 효율적으로 작업할 수 있도록 이 문서에서는 계산 에디터 작업에 대한 몇 가지 팁을 제공합니다.

**참고**: 이 항목의 GIF는 이전 버전의 UI를 보여줍니다. **데이터** 패널에서 차원 및 측정값이 더 이상 표시되지 않습니다.

## 계산 에디터에 필드 끌어 놓기

계산 에디터에서 필드를 만들 때 언제든지 데이터 패널에서 편집기로 기존 필드를 끌어 놓을 수 있습니다.

![Tableau에서 계산된 필드를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_tips1.gif)

## 계산 에디터에서 데이터 패널로 수식 끌어 놓기

계산 에디터에서 계산을 입력할 때 수식의 전체 또는 일부를 하이라이트하고 이를 데이터 패널로 끌어 놓아 새 계산된 필드를 만들 수 있습니다. 그런 다음 이름을 입력하여 필드명을 바꿀 수 있습니다. 자세한 내용은 [임시 계산](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_adhoc.htm)을 참조하십시오.

![Tableau에서 계산된 필드를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_tips2.gif)

## 계산 에디터에서 함수 참조 사용

계산 에디터에서 계산을 입력할 때 함수 참조를 사용하여 Tableau에서 사용할 수 있는 모든 함수를 찾아 볼 수 있습니다.

**함수 참조를 열려면**

계산 에디터에서 편집기 오른쪽에 위치한 삼각형 아이콘을 클릭합니다.

![Tableau에서 연산자를 사용하여 계산된 필드를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_tips7.gif)

참조에서 수식으로 함수를 추가하려면

함수 참조에서 함수를 두 번 클릭합니다.

![Tableau에서 연산자를 사용하여 계산된 필드를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_tips3.gif)

## 수식 자동 완성 기능 활용

계산 에디터에서 수식을 입력할 때 수식의 항목을 완성하는 추천 옵션이 나타납니다. Tableau는 입력하는 문자열로 시작하거나 해당 문자열이 포함된 함수, 데이터 원본의 필드, 매개 변수, 집합 및 구간차원을 추천 항목으로 제안합니다. 입력을 계속하면 추천 항목 목록이 업데이트됩니다.

자동 완성에서 수식으로 항목을 추가하려면

키보드의 Enter 키를 눌러 하이라이트된 추천 항목을 선택합니다. 키보드의 위/아래 화살표를 사용하여 자동 완성 목록의 항목 사이를 이동할 수 있습니다.

![Tableau에서 연산자를 사용하여 계산된 필드를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_tips4.gif)

## 테이블 계산을 계산 에디터에 끌어 놓아 편집하기

테이블 계산을 만들 때 계산 에디터로 끌어 놓아 수식을 검토하거나 변경할 수 있습니다.

**계산 에디터에서 테이블 계산을 편집하려면**

1. **분석** 메뉴에서 **계산된 필드 만들기...**를 선택합니다.
2. 워크시트에서 테이블 계산을 계산 에디터에 끌어 놓습니다.
3. 작업을 마쳤으면 확인을 클릭합니다.

![Tableau에서 계산된 필드를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_tips5.gif)

## 계산 에디터에서 텍스트 크기 조정

계산을 만들거나 편집할 때 계산 에디터에서 텍스트의 크기를 조정할 수 있습니다.

**계산 에디터에서 텍스트 크기를 늘리려면**

키보드에서 `CTRL` 및 `+`(Mac의 경우 `Command +`) 키를 누릅니다.

**계산 에디터에서 텍스트 크기를 줄이려면**

키보드에서 `CTRL` 및 `-`(Mac의 경우 `Command -`) 키를 누릅니다.

**참고**: 텍스트 크기는 편집기를 닫을 때까지 유지됩니다. 다음번에 편집기를 열면 텍스트가 기본 크기로 표시됩니다.

## 계산된 필드를 사용하는 시트 확인

계산된 필드를 편집할 때 **영향을 받는 시트**를 클릭하여 해당 필드를 사용하는 다른 시트를 확인할 수 있습니다. 이러한 시트는 변경 내용을 커밋하면 함께 업데이트됩니다.

![계산을 변경하면 시트 2와 4가 변경될 수 있다는 경고와 함께 수익 계산이 표시됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_tips6.png)

## 숫자 및 날짜 서식 지정

> [!TIP]
> 
> **팁**: 계산이 필요하지 않고 일부 서식만 적용되는 경우도 있습니다.

숫자나 날짜 값은 정확하지만 원하는 대로 표시되지 않는 경우가 있습니다. 예를 들어 날짜가 27년 2월 2일 대신 2027/02/02로 표시될 수 있습니다. 이 문제를 해결하기 위해 날짜 계산이 필요하지는 않습니다. 대신에, 원하는 시각적 표현으로 [날짜 서식을 지정](https://help.tableau.com/current/pro/desktop/ko-kr/dates_custom_date_formats.htm)할 수 있습니다.  

마찬가지로, 데이터 원본의 세부 사항으로 인해 `ROUND()` 함수의 결과가 때때로 이상하게 표시될 수 있습니다. 결과가 표시되는 방식을 제어하려면 [숫자 형식을 설정](https://help.tableau.com/current/pro/desktop/ko-kr/formatting_specific_numbers.htm)하여 소수점 자릿수를 지정하면 됩니다.
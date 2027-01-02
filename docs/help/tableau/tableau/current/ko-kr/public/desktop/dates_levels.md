---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aac80bccf17ba36152f7b56f90767cb25ba8d15a3bde7b1ad299eee378472ce5
title: 날짜 수준 변경
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df5cab4eac6dffb1ed6961464cd5539d00ebf72e76c231643e654ee842906aea
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 날짜 수준 변경

필드의 날짜 수준을 변경하려면 필드를 행 또는 열(또는 다른 선반)으로 끌어 놓고 해당 컨텍스트 메뉴를 클릭한 다음 수준을 선택합니다.

각 수준에는 설정의 효과를 보여 주는 미리 보기가 있습니다.

![데이터 수준을 선택합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/date_level_selection.gif)

**자세한 내용**: 날짜와 관련된 개념에 대해서는 Tableau Visionary인 Josh Milligan이 운영하는 [VizPainter](https://vizpainter.com/) 블로그에서 [내 머리를 쥐어뜯게 만드는 Tableau의 날짜!(영문)](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/)를 참조하십시오. 날짜 부분 및 날짜 값의 작동 방식에 대한 심층적인 데모를 보려면 [시대를 뛰어넘는 위대한 분석: 날짜 계산 정복(영문)](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations)(58분) 무료 동영상 프레젠테이션을 시청하십시오.

Tableau Desktop의 큐브(다차원) 데이터 원본은 Windows에서만 지원됩니다. 큐브(다차원) 날짜의 경우 상황에 맞는 메뉴에서 사용할 수 있는 수준은 날짜 계층에 정의된 수준에 의해 지정됩니다.

## 날짜 수준 설정

날짜 수준 설정은 날짜 부분 및 날짜 값에 대한 섹션별로 구성됩니다.

날짜 부분은 날짜의 특정 부분 수준으로 집계된 데이터를 제공합니다. 예를 들어, 모든 연도의 5월 또는 모든 월의 8일입니다.

![연도, 분기, 월, 일 등의 날짜 옵션이 하이라이트된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/date_level_date_part.png)

_날짜 부분_

날짜 값은 2015년 5월 또는 2015년 5월 8일과 같이 특정 수준으로 잘린 실제 날짜를 제공합니다.

![연도, 분기, 월, 주 번호, 일 등의 날짜 값이 하이라이트된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/date_level_date_value.png)

날짜 값(잘린 날짜 또는 Date Truncs)

행 수준 또는 레코드 수준 데이터라고도 하는 가장 자세한 세부 수준을 얻으려면 정확한 날짜를 선택할 수 있습니다.

![정확한 날짜 옵션이 하이라이트된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/date_level_exact.png)

정확한 날짜

특정 수준을 선택하면 날짜 필드가 계산됩니다. 데이터 원본의 특정 행에 01/23/16의 날짜 항목이 있다고 가정합니다. 연도는 2016이고, 분기는 1월이 1사분기에 해당하므로 1이며, 주 번호는 1월 23일이 네 번째 주이기 때문에 4입니다.

날짜 수준의 계산 방법은 데이터 원본에 대해 날짜 속성이 구성된 방식에 따라 달라집니다. 자세한 내용은 [데이터 원본의 날짜 속성](https://help.tableau.com/current/public/desktop/ko-kr/date_properties.htm)을 참조하십시오.

**참고:** 모든 날짜 수준이 항상 관련이 있는 것은 아닙니다. 예를 들어 날짜 형식에 시간, 분, 초 등의 시간 정보가 포함되어 있지 않으면 이러한 옵션은 뷰에 데이터를 추가하지 않습니다.

## 동일한 비주얼리제이션에서 여러 날짜 수준 사용

동시에 여러 세부 수준에서 날짜 작업을 할 수 있습니다. 이렇게 하려면 뷰의 날짜 필드에서 ![더하기 기호입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/symbol_plusminus.png) 컨트롤을 클릭합니다. 그러면 하위 수준 날짜가 표시됩니다. 예를 들어 불연속형 날짜인 YEAR(Order Date)로 드릴다운하면 처음 날짜 오른쪽에 두 번째 필드인 QUARTER(Order Date)가 추가됩니다. 사용 가능한 가장 상세한 날짜 필드 수준에 도달할 때까지 계속 하위 수준 날짜를 표시할 수 있습니다.

날짜 필드를 중첩하고 여러 세부 수준의 필드로 드릴다운하기 위해 날짜 필드를 행 또는 열 선반에 여러 번 끌어 놓을 수도 있습니다.

예를 들어 이 뷰는 연도 수준으로 드릴다운하여 분기 수준도 표시합니다.

![2012년부터 2015년까지 분기별 수익과 매출을 표시한 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dates_3.png)

날짜 필드 중 하나를 제거한 다음 남은 날짜 필드의 상황에 맞는 메뉴에서 월을 선택하면 모든 연도의 각 월을 표시할 수 있습니다.

![월별 수익과 매출을 표시한 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dates_4.png)

더 세부 수준의 데이터를 표시하려면 필드의 상황에 맞는 메뉴 하단의 연속형 섹션에서 월을 선택합니다.

![월, 분기, 연도 등의 기준으로 데이터를 필터링할 수 있는 옵션이 있는 필드의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dates_4point5.png)

그러면 사용 가능한 연도 범위의 날짜가 월별 수준으로 자세히 표시됩니다.

![수익과 매출 추세를 표시하는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dates_5.png)
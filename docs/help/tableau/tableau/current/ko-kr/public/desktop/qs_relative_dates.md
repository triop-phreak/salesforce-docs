---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb929c3b7ea2d0eb6e705d8ae577c0f31ca6e8c5e48dea6cd273ea29e8e29e9d
title: 기준 날짜 필터 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 906db2b7167f7b17647d6df66651ccccfcfcecf8a6fe230323a5eff0ed28add4
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 기준 날짜 필터 만들기

기준 날짜 필터는 현재 주, 연간 누계 또는 지난 10일과 같이 뷰를 연 시간을 기준으로 동적으로 기간을 표시합니다. 기준 날짜 필터를 사용하면 항상 최신 데이터를 표시하는 뷰를 쉽게 만들 수 있습니다.

### 1단계: 필터 선반에 날짜 필드 끌어 놓기

데이터 패널에서 필터 선반으로 날짜 필드를 끌어 놓습니다. 필터 필드 대화 상자에서 기준 날짜를 선택한 후 다음을 선택합니다.

![기준 날짜 또는 날짜 범위로 필터링할 수 있는 옵션이 있는 필터 필드 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/qs_relative_dates1.png)

### 2단계: 시간 단위 선택

필터 대화 상자에서 기준 날짜를 선택한 다음 필터에 사용할 시간 단위를 선택합니다. 예를 들어 마지막 3주만 표시하려면 주를 선택합니다.

![날짜를 필터링하는 옵션이 있는 대화 상자입니다. 이번 주, 지난주, 다음 주와 같이 구체적인 날짜나 기준 날짜로 필터링할 수 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/qs_relative_dates2.png)

### 3단계: 날짜 기간 정의

필터 대화 상자 아래쪽에 있는 옵션을 사용하여 뷰에 포함할 날짜 기간을 지정합니다. 예를 들어 지난 3주를 표시하려면 지난을 선택하고 숫자 3을 입력합니다.

![이전, 향후 또는 현재 주를 포함하여 기준 날짜로 필터링할 수 있는 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/qs_relative_dates3.png)

선택한 특정 시간 범위는 필터 대화 상자 오른쪽 위에 표시됩니다.

![2015년 4월 26일부터 2015년 5월 2일까지의 기준 날짜로 필터링된 비주얼리제이션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/qs_relative_dates4.png)

**참고:** '마지막' 날짜 기간에는 일부 날짜가 아직 지나지 않은 경우에도 전체 현재 시간 단위가 포함됩니다. 예를 들어, 마지막 월을 선택하고 현재 날짜가 1월 7일이면 Tableau에는 1월 1일부터 1월 31일까지의 날짜가 표시됩니다.

### 4단계: 뷰 업데이트 확인

이제 뷰가 업데이트되어 항상 선택한 기준 날짜 범위를 표시합니다.

![주문 날짜별 수익 추세를 표시하는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/qs_relative_dates5.png)

만든 후에는 뷰의 기준 날짜 필터를 카드로 표시할 수 있습니다. 자세한 내용은 [뷰에 대화형 필터 표시](https://help.tableau.com/current/public/desktop/ko-kr/filtering.htm#ShowFilter)를 참조하십시오. 특정 날짜 범위를 확인하려면 사용자가 필터 카드의 메뉴를 선택할 수 있습니다.

![2018년 1월 1일부터 2020년 12월 31일까지의 기준 날짜로 필터링된 비주얼리제이션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/qs_relative_dates6.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6393a6c8f82eb3ab7137ad3f180c159b89bf03648c43ecc67329baf4a6f74ebd
title: 예측 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/forecast_troubleshoot.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/forecast_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 671d4ff9f863fd1322703f9a8753956a928b5e5aa6f88fbf016fd2fb0bf7eb74
description: Troubleshoot forecasting issues, including null forecasts.
products:
  - Tableau Desktop
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 예측 문제 해결

이 항목에서는 Tableau에서 예측을 사용할 때 발생할 수 있는 몇 가지 문제점에 대해 설명합니다.

## Null 예측

null 예측은 예측을 사용하는 중에 예측과 호환되지 않는 방법으로 뷰를 수정한 경우에 발생합니다. 예측 데이터가 뷰에 표시되지 않거나 예측 없음이라는 텍스트가 표시되면 널 예측이 있다는 의미입니다. 이 메시지 위로 마우스오버하면 예측을 만들 수 없는 이유가 표시됩니다.

!['누락된 값을 0으로 채우기' 옵션이 선택되지 않았으므로 예측을 계산할 수 없습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/forecast_null_indicator2.png)

또는 마크 카드의 예측 표시기 필드에 실제 값이 표시되고 측정값은 없는 것을 보고 알 수 있습니다.

![파란색 사각형은 예측 지표의 실제 데이터를 나타냅니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/forecast_null_indicator.png)

null 예측을 진단하려면 분석 메뉴에서 예측 설명 대화 상자를 열어서(**분석 >** **예측 >** 예측 설명) 오류 메시지를 확인합니다. 그런 다음 [예측 오차 확인](https://help.tableau.com/current/public/desktop/ko-kr/forecast_resolve_errors.htm)에서 제안되는 해결 방법을 참조하십시오.

Tableau의 예측 옵션 대화 상자(**분석 >** **예측 >** 예측 옵션)에도 오류 메시지가 표시됩니다.

null 날짜 값이 중간에 포함된 시계열에 대해서는 예측을 계산할 수 없으므로 데이터를 필터링하는 동작에서 null 예측을 명시적 또는 암시적으로 트리거할 수 있습니다. 데이터를 암시적으로 필터링하는 동작의 예를 들면 도구 설명의 이 항목만 포함 및 제외 명령이 있습니다. 예측이 표시될 때 이러한 명령이 제거되는 경우도 있습니다. 예를 들어 2008년부터 2012년까지 각 분기에 대한 매출 시계열이 있고 2010년 2/4분기에 대한 매출 값을 제외할 경우 시계열이 불규칙하므로 Null 예측이 발생합니다. 대신 2008년 1/4분기를 제외할 경우에는 시계열이 단축되지만 일정하게 유지됩니다. 따라서 유효한 예측이 가능합니다.
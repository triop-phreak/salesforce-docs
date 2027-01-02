---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db2bee59bc0d847a25efd14ae25afcfcafe30c5e76f60810a24940875419d330
title: 예측 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90bcc09cc8cbb737f614596abfbf2fc13a3c72fd86be1fae59455a11f68d7fde
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 예측 만들기

예측을 만들려면 뷰에 하나 이상의 날짜 차원과 한 개의 측정값이 사용되어야 합니다.

예측을 설정하려면 비주얼리제이션을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 예측 > 예측 표시를 선택하거나 분석 > 예측 > 예측 표시를 선택합니다.

다음의 각 예는 예측 만들기를 지원하는 구조를 나타냅니다.

- 예측하려는 필드는 행 선반에 있고 연속형 날짜 필드는 열 선반에 있습니다.
- 예측하려는 필드는 열 선반에 있고 연속형 날짜 필드는 행 선반에 있습니다.
- 예측하려는 필드는 행 또는 열 선반에 있고 불연속형 날짜는 행 또는 열 선반에 있습니다. 포함된 날짜 수준 중 하나 이상은 연도여야 합니다.
- 예측하려는 필드는 마크 카드에 있고 연속형 날짜 또는 불연속형 날짜 집합은 행, 열 또는 마크에 있습니다.

**참고**: 날짜 차원이 없을 때에도 뷰에 정수 값을 갖는 차원이 있으면 예측을 생성할 수 있습니다. [뷰에 날짜가 없을 경우 예측](https://help.tableau.com/current/public/desktop/ko-kr/forecast_no_date.htm)을 참조하십시오.

예측이 설정된 경우 실제 기록 값 이외에 측정값의 예측된 미래 값을 시각화합니다. 기본적으로 추정된 값은 기록 데이터에 사용된 것보다 밝은 색으로 표시됩니다.

![2011년부터 2016년까지의 매출 추세를 나타내는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/forecast.png)

## 예측 구간

위 이미지의 음영 영역은 예측에 대해 95% 예측 구간을 보여줍니다. 즉, 이 모델은 예측 기간 동안 음영 영역 내에 매출 값이 있을 확률이 95%라고 판단한 것입니다. 예측 옵션 대화 상자의 예측 구간 표시 설정을 사용하여 예측 구간에 대한 신뢰 수준 백분위수와 예측 구간이 예측에 포함되는지 여부를 구성할 수 있습니다.

![90%, 95%, 99% 예측 간격에 대한 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/forecast_prediction_intervals.png)

예측에 예측 구간을 표시하지 않으려면 확인란 선택을 취소합니다. 예측 구간을 설정하려면 값 중 하나를 선택하거나 사용자 지정 값을 입력합니다. 신뢰 수준에 대해 설정한 백분위수가 낮을수록 예측 구간은 더 좁아집니다.

예측 구간의 표시 방법은 예측된 마크의 마크 유형에 따라 달라집니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>예측 마크 유형</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>예측 구간 표시 방법</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">라인</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">구간</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">모양, 사각형, 원, 막대 또는 파이</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">수염</td></tr></tbody></table>

다음 예에서 예측 데이터는 밝은 음영 원으로 표시되고 예측 구간은 끝에 수염이 있는 라인으로 표시됩니다.

![2010년부터 2015년까지의 회계 연도 매출별 수익을 표시한 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/forecast_scatterplot.png)

## 예측 개선

각 예측 값에 대해 예측 측정값의 다른 인스턴스를 데이터 패널에서 마크 카드의 세부 정보 선반으로 끈 다음 필드를 마우스 오른쪽 단추로 클릭하여 상황에 맞는 메뉴를 열고 사용 가능한 옵션 중 하나를 선택하여 예측 품질이나 정밀도를 확인할 수 있습니다.

![예측 수식 편집, 예측 결과 보기, 도구 설명 제어를 위한 옵션을 표시하는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ForecastEnhance2.png)

이러한 옵션에 대한 설명은 [예측 필드 결과](https://help.tableau.com/current/public/desktop/ko-kr/forecast_field_results.htm)를 참조하십시오.

프로세스를 반복하여 각 예측 값에 대한 결과 유형을 더 추가할 수 있습니다. 결과 유형 변경에대한 자세한 내용은 [예측 필드 결과](https://help.tableau.com/current/public/desktop/ko-kr/forecast_field_results.htm)의 "예측 결과 유형 변경"을 참조하십시오.

이러한 결과 유형을 세부 정보 선반에 추가하면 예측된 데이터를 기반으로 하는 모든 마크에 대한 도구 설명에 예측 정보가 추가됩니다.

![54,753달러의 매출을 보여주는 2015년 4월 매출 예측 도구 설명입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/ForecastEnhance.png)
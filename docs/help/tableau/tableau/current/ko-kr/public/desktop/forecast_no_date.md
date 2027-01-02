---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c4839eeef275b183aa6a05e2f7d0f10323e7b67d23354dc42582832c86cc1a9
title: 뷰에 날짜가 없을 경우 예측
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ab3959c65ced47ad7c74100f60544af9024b61b9e6eb393450bd1d8cec77c3f
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰에 날짜가 없을 경우 예측

뷰에 유효한 날짜가 없는 경우 Tableau는 뷰에서 정수 값이 있는 차원을 찾습니다. 그와 같은 차원이 발견되면 해당 차원을 사용하여 뷰의 측정값에 대한 추가적인 값을 예측합니다. 날짜를 사용하는 경우와 마찬가지로, 예측할 측정값을 정렬하기 위해 정수 차원을 선택한 경우 해당 차원은 더 이상 데이터 파티셔닝에 사용되지 않습니다. 정수 차원이 두 개 이상 있는 경우 다음 순서로 사용됩니다.

- 열 선반에 있는 정수 차원. 이와 같은 차원이 두 개 이상 있는 경우에는 첫 번째 차원(선반에서 맨 왼쪽에 있는 차원)이 사용됩니다.
- 행 선반에 있는 정수 차원
- 페이지 선반에 있는 정수 차원
- 마크 차원에 있는 정수 차원

Tableau가 예측에 정수 차원을 사용하는 경우 예측 옵션 및 예측 설명 대화 상자에서 기간별로 예측을 집계하도록 자동으로 지정됩니다.

![예측 기간, 원본 데이터 집계 및 예측 모델을 설정하는 옵션이 있는 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/forecast_integer1.png)
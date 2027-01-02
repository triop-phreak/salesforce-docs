---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5d34b7a7cf8239feaff210579ce1150f0e4f471253b3c43cec494f7bb99aa1f
title: 예제 - 스포트라이트 사용 계산
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba4357002b0e7f8db94abdce16c38be12717ba3719a26ad9c3233317e1567ed5
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 예제 - 스포트라이트 사용 계산

스포트라이트는 측정값을 기준으로 불연속형 임계값을 표시하는 기법입니다. 예를 들어 10,000 초과 매출은 녹색으로, 10,000 미만 매출은 빨간색으로 표시되도록 매출의 색상을 코딩할 수 있습니다. 스포트라이트 계산은 불연속형 측정값을 생성하는 계산의 한 특수 유형입니다. 불연속형 측정값은 종속 변수(및 측정값)지만 연속형 결과가 아니라 불연속형 결과를 생성하는 계산입니다. 그래서 이름도 불연속형 측정값입니다. 예를 들면 다음과 같습니다.

![IIF 함수를 사용하는 수식을 보여주는 계산 대화 상자입니다. 이 함수는 조건이 충족되는지 여부를 확인하여, true이면 첫 번째 값을 반환하고, false이면 두 번째 값을 반환하며, 알 수 없는 값일 경우 선택적 입력 값인 세 번째 값 또는 NULL을 반환합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calc_spotlight1.png)

이 예제의 수식은 Sales Spotlight라는 불연속형 측정값을 정의합니다. 불연속형 측정값은 데이터 패널에서 항상 파란색 abc 아이콘으로 나타납니다. Sales Spotlight는 다른 측정값의 함수이기 때문에 Tableau에서 측정값으로 분류되지만, 실제로 불연속형 값(“Good” 및 “Bad”)을 생성하므로 불연속형입니다. 이 범주형 측정값의 사용 예제는 다음과 같습니다.

![소비자, 기업, 홈 오피스의 세 부문에 걸쳐 여러 범주와 그 하위 범주의 매출을 보여주는 비주얼리제이션 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calc_spotlight2.png)

여기서 Sales Spotlight는 마크 카드의 색상에 있습니다. 또한 집계 계산이기 때문에 AGG 접두사가 표시됩니다. 10,000 초과 값과 10,000 미만 값에 다른 색상이 할당되었습니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 755aed68aa6a7bc49b5727015a6347e01ee396b4cf0cfab100b9f3897912d731
title: 동적 축 제목 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e916406299b10ddbddd17f6a3fdde99909f8c59641388b60032354b4ad32e24
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 동적 축 제목 사용

Tableau는 다양한 데이터 집합을 빠르게 분석하고 심층 분석을 위해 서로 다른 방식으로 데이터를 시각화할 수 있는 유연성을 제공합니다. 그러나 이 유연성에는 비주얼리제이션에 사용되는 데이터를 정확하게 전달해야 하는 책임이 따릅니다. 예를 들어 매개 변수 값에 따라 변경되는 측정 단위를 전달하는 것이 중요합니다. 예를 들어 25도를 예측하는 날씨 비주얼리제이션을 보고 있다고 가정해보겠습니다. 화씨에서 이 예측은 스키 여행에 좋은 날씨일 수 있습니다. 그러나 섭씨에서는 해변으로 놀러가기에 좋은 날씨일 수 있습니다.

동적 축 제목을 사용하면 매개 변수 또는 단일 값 필드(예: LOD 계산)의 값에 따라 축 제목을 업데이트할 수 있습니다. [swap 매개 변수](https://help.tableau.com/current/pro/desktop/ko-kr/parameters_swap.htm)를 사용하면 축 제목이 사용된 데이터와 일치하는 제목으로 업데이트됩니다.

## 지원되는 필드 유형

동적 축 제목으로 사용하려는 필드는 다음 유형이어야 합니다.

- 단일 값 및 [FIXED LOD 계산](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_lod_fixed.htm)
- 매개 변수
- 상수 계산된 필드
- 상위 1개 집합

## 동적 축 제목 구성

1. Tableau 시트에서 연속형 필드를 선반으로 끌어옵니다.
2. 축을 두 번 클릭하여 축 편집 대화 상자를 엽니다.
3. 축 제목 섹션의 목록에서 축 제목에 사용할 필드를 선택합니다.
4. 축 편집 대화 상자를 닫습니다.

좀 더 복잡한 사용 사례의 경우 [예제: 매개 변수를 사용하여 측정값 바꾸기](https://help.tableau.com/current/pro/desktop/ko-kr/parameters_swap.htm)의 단계를 먼저 따르십시오. 그런 다음 아래 단계를 따릅니다.

1. X축을 두 번 클릭하여 축 편집 대화 상자를 엽니다.
2. 축 제목 섹션에서 매개 변수를 선택한 다음 Placeholder 2 Selector를 선택합니다.
3. 축 편집 대화 상자를 닫습니다.
4. 자리 표시자 1을 사용하여 Y축에 이 단계를 반복합니다.

이제 매개 변수가 변경되면 표시되는 데이터를 반영하도록 축 제목이 업데이트됩니다.

## 제한 사항 및 드문 사례 이해

표현 방식을 사용하여 비주얼리제이션 유형을 변경하면 동적 축 제목이 지워집니다. 또한 부제목을 사용하는 경우 사용자 지정 제목과 마찬가지로 동적 축 제목 다음에 부제목이 표시됩니다. 자동 부제목은 연속형 날짜 값 축이 최소 2개의 기간이 포함된 단일 연도로 필터링되는 경우에만 채워집니다. [스토리](https://help.tableau.com/current/pro/desktop/ko-kr/stories.htm)(정보를 전달하기 위해 함께 작동하는 일련의 비주얼리제이션)에서 워크시트를 사용할 때는 동적 축 제목 기능이 작동하지 않습니다.
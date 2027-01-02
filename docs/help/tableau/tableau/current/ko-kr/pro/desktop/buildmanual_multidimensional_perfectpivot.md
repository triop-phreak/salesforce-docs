---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a055f7ecfac4b8c37f20902e74fbf0c5fed49e953497af4353d1f5d75b40d481
title: 완벽한 피벗 기능
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67fefe242b029e79e017ffaf138521667dfcfc2b6f77ae37cccd48509b9b297b
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 완벽한 피벗 기능

**참고**: 다음은 특정 다차원 데이터 원본에만 적용됩니다.

Tableau에서 완벽한 피벗 기능이란 다음 방식의 계층 작업을 가리킵니다.

- 수준 건너뛰기를 포함한 다양한 세부 수준 사용(예: 국가와 구/군/시는 포함하고 시/도는 제외)
- 여러 워크시트 선반에서 동시에 다른 세부 수준 사용(예: 열 선반에는 제품군, 색상 선반에는 제품 부서 사용)
- 순서에 관계없이 다양한 세부 수준 사용(예: 연도 앞에 분기 사용)

예를 들어 다음 뷰에서는 State 수준을 행으로 표시하고 Region 수준을 색상으로 표시하도록 Market 계층이 구분되어 있습니다.

![시장별로 구분된 시/도 및 제품별 수익을 표시하는 차트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/pivot1.png)
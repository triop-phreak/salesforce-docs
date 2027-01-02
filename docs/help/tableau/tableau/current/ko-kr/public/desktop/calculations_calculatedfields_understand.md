---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4077f75d8d89ece059b0b3ebf07e9b9611b28400bd14497a4929fb9ea93b23c
title: Tableau의 계산 이해
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e881cd0caed29877dfd6705cc1990d9c8ed1c1e554fa8210d888d8a330b2da92
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau의 계산 이해

이 시리즈에서는 Tableau의 계산을 이해하기 위한 기본 사항을 소개합니다. 이 항목에서는 계산을 사용하는 이유와 사용 시기를 배우게 됩니다.

## 계산을 사용하는 이유

계산을 사용하면 데이터 원본에 이미 존재하는 데이터에서 새 데이터를 만들 수 있을 뿐만 아니라 데이터에 대한 계산을 수행할 수 있습니다. 이를 통해 복잡한 분석을 수행하고 데이터 원본에 고유한 필드를 즉석에서 추가할 수 있습니다.

## 계산을 사용하는 시기

Tableau의 계산을 배울 때 첫 번째 장애물은 실제로 계산을 사용해야 하는 시기를 파악하는 것입니다. 계산을 사용하는 이유는 매우 다양합니다. 몇 가지 예는 다음과 같습니다.

- 데이터 분할
- 필드의 데이터 유형 변환(예: 문자열을 날짜로 변환)
- 데이터 집계
- 결과 필터링
- 비율 계산

다음은 몇 가지 일반적인 시나리오입니다.

- 분석에 필요한 데이터가 데이터 원본에서 누락되었습니다.
    
    예를 들어 데이터 원본에 Sales 및 Profit 필드가 있지만 비용을 계산하려는 경우 다음과 유사한 수식을 사용하여 Cost 필드를 _만들 수 있습니다_.
    
    `[Sales] - [Profit]`
    
    ![수식을 사용하여 Cost(비용) 필드를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_understand_when2.gif)
- 비주얼리제이션에서 값을 변환하고 싶습니다.
    
    예를 들어 각 연도의 수익 간 차이를 계산하고 싶습니다. 퀵 테이블 계산을 사용하여 비주얼리제이션에 수익의 차이를 표시할 수 있습니다.
    
    ![퀵 테이블 계산을 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_understand_when3.gif)
- 데이터를 빠르게 분류하고 싶습니다.
    
    예를 들어 비주얼리제이션에서 색상을 사용하여 데이터를 수익성이 있는 것과 수익성이 없는 것으로 빠르게 분류하고 싶습니다. 다음과 유사한 계산을 사용하여 계산된 필드를 만들고 마크 카드의 색상에 추가할 수 있습니다.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Tableau에서 계산된 필드를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/calcs_understand_when1.gif)

  

## 이 섹션의 다른 문서
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c539f3650a4280d0570dc91ad186c2b73464dbcca1bfd7bb051b885255acb45c
title: 날짜 및 시간
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/dates.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fb646e888ce46315eaf26db747e7bbeb26a5f9926ea10e326201db2c8aaa719
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 날짜 및 시간

Tableau의 날짜 작업은 관계형 또는 큐브(다차원) 데이터 원본을 사용하는지에 따라 달라집니다. 이 섹션에서는 이러한 차이점에 대해 설명합니다.

## 관계형 데이터 원본의 날짜

관계형 데이터 원본의 경우 날짜와 시간은 차원이며, 날짜 ![날짜 값 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/symbol_date.png) 또는 날짜/시간 ![날짜 및 시간 값입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/symbol_datetime.png) 아이콘으로 구별됩니다. 예를 들어 Excel 데이터 원본의 Order Date 및 Ship Date 차원은 다음과 같습니다.

![주문 테이블 아래에 Order Date(주문 날짜)와 Ship Date(배송 날짜)라는 두 개의 필드가 하이라이트된 데이터 패널입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dates_2.png)

관계형 날짜를 선반에 배치하면 필드명이 기본 날짜 수준을 반영하여 자동으로 수정됩니다. 기본 날짜 수준은 여러 인스턴스가 있는 수준으로 정의됩니다. 예를 들어 날짜 필드에 여러 연도가 포함되어 있으면 기본 수준은 연도입니다. 그러나 날짜 필드에 한 연도의 데이터만 포함되어 있지만 여러 월이 있는 경우 기본 수준은 월입니다.

Tableau에서 날짜 수준이 자동으로 선택되는 것을 피하려 하고 연속형 필드를 선호하는 경우 데이터 패널에서 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 연속형으로 변환을 선택합니다. 해당 차원이 데이터 패널에서 녹색으로 바뀌고 이제 뷰에서 차원을 사용할 때마다 연속형이 됩니다. 필드의 상황에 맞는 메뉴에서 불연속형으로 변환을 선택하면 데이터 패널에서 쉽게 되돌릴 수 있습니다. 필드가 선반에 있을 때 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하여 표시되는 상황에 맞는 메뉴에서 연속형을 선택하여 뷰의 필드를 연속형으로 변환할 수도 있습니다. 이 경우 선반에 있는 필드는 녹색으로 바뀌지만 데이터 패널의 필드는 여전히 불연속형입니다.

## 큐브(다차원) 데이터 원본의 날짜

Tableau Desktop의 큐브(다차원) 데이터 원본은 Windows에서만 지원됩니다.

큐브 데이터 원본의 경우 날짜 차원이 일반적으로 연도, 분기, 월 등의 수준을 포함하는 계층으로 구성되어 있습니다. 또한 일부 다차원 데이터 원본에서는 시간 인텔리전스를 사용하여 분기별 월, 주말 등의 데이터 수준을 다양한 방법으로 살펴볼 수 있습니다. 이러한 수준은 계층의 특성으로 표현됩니다. 계층과 특성은 큐브를 만들 때 정의되며 Tableau에서 수정할 수 없습니다. 예를 들어 Oracle Essbase 데이터 원본의 Year 차원은 다음과 같습니다.

![시나리오, 시장, 제품 및 연도에 대한 옵션이 있는 차원 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dates_1.png)

다차원 날짜를 선반에 배치하면 필드가 다른 차원과 동일하게 처리됩니다. 예를 들어 드릴다운, 드릴업 등을 수행할 수 있습니다.

## 이 섹션의 다른 문서
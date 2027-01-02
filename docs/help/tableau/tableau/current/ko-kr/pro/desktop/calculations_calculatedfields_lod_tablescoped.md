---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22888d85d1e4d882291f724da50be7cb655ee934c68ae332fc0c52d98142332a
title: 테이블 범위 세부 수준 식
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11a8fe10d9df3c7d58a3174f57e8eb42329a9e686597667bdf328ef61cd13a59
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 테이블 범위 세부 수준 식

범위 지정 키워드를 사용하지 않고 테이블 수준에서 세부 수준 식을 정의할 수 있습니다. 예를 들어 다음 식은 전체 테이블에서 최소(가장 빠른) 주문 날짜를 반환합니다.

`{MIN([Order Date])}`

이 식은 차원 선언이 없는 다음과 같은 FIXED 세부 수준 식과 동일합니다.

`{FIXED : MIN([Order Date])}`
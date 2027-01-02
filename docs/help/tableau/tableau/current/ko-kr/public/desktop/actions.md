---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07b8e1d6fe76639b5bb04c8cea502ceeb9f26c4e5ce5d42ec7a6224c519c073e
title: 동작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/actions.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3b8b3feaf3508ce0674f9352e04302a015ddf1bb2afd4a6824980c09997c4cd
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 동작

동작을 사용하여 데이터에 컨텍스트와 상호 작용을 추가합니다. 사용자는 마크를 선택하거나 마우스오버하는 방식이나 도구 설명 메뉴의 링크를 선택하는 방식으로 비주얼리제이션과 상호 작용할 수 있습니다. 동작을 설정하면 뷰에서 탐색 및 변경으로 반응이 나타날 수 있습니다.

예를 들어 지역별 주택 매매를 표시하는 대시보드에서 동작을 사용하여 선택한 지역 관련 정보를 표시할 수 있습니다. 한 뷰에서 지역을 선택하면 맵이 하이라이트되고, 주택 목록이 필터링되며, 관련 인구 조사 데이터의 웹 페이지가 열릴 수 있습니다. 관련 정보 및 예제에 대해서는 Tableau Public 블로그에서 [A Rough Guide to Dashboard Actions](https://public.tableau.com/ko-kr/s/blog/2015/06/rough-guide-dashboard-actions)(대시보드 작업에 대한 간략한 안내)를 참조하십시오.

## 동작 유형

각각 목적이 다른 여러 유형의 동작이 있습니다.

- **필터**. 한 뷰의 데이터를 사용하여 다른 뷰의 데이터를 필터링할 수 있습니다.
- **하이라이트**. 다른 모든 마크를 흐리게 표시하여 해당 마크를 강조할 수 있습니다.
- **URL로 이동**. 웹 페이지, 파일 등 외부 리소스로 연결되는 하이퍼링크를 만들 수 있습니다.
- **시트로 이동**. 간편하게 같은 통합 문서에 있는 여러 워크시트, 대시보드 또는 스토리를 탐색할 수 있습니다.
- **매개 변수 변경**. 사용자가 비주얼리제이션의 마크와 직접 상호 작용하여 매개 변수 값을 변경할 수 있습니다.
- **집합 값 변경**. 사용자가 비주얼리제이션의 마크와 직접 상호 작용하여 집합에 속하는 값을 변경할 수 있습니다.

## 작업 순서

Tableau는 특정 순서에 따라 동작을 실행합니다.

1. 매개 변수
2. 집합
3. 필터
4. 시트로 이동
5. 하이라이트
6. URL로 이동

각 유형 내에서 동작은 사전순으로 수행됩니다. 즉, 필터 동작이 두 개 있는 경우 _'A Filter Action'_이 _'This is a Filter'_보다 먼저 수행됩니다.

## 이 섹션의 다른 문서
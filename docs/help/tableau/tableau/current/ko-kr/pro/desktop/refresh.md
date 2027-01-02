---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df3d6da63822c344bf5b80011e812a1f9ddc5d019374c274f874feb50a68e590
title: 데이터 새로 고침 또는 자동 업데이트 일시 중지
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/refresh.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7cacdd6fed61ce694811a3f8aa28c93c9ac93556dd7df3410696a6a8dc2a8d3
description: Refresh data or pause automatic updates while interacting with a view on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 새로 고침 또는 자동 업데이트 일시 중지

Tableau Server 및 Tableau Cloud에서는 데이터 원본에서 뷰가 상호 작용하는 방식을 제어할 수 있으므로 데이터를 최신 상태로 유지하고 성능을 향상시킬 수 있습니다.

## 데이터 새로 고침

데이터 원본이 변경된 경우(예: 새 필드, 필드명 또는 데이터 값 사용) 다음에 사용자가 페이지를 로드할 때 뷰에 이러한 변경 내용이 반영됩니다. 각 동작 간에 업데이트하지 않고 한 번에 여러 동작을 수행하는 것과 같이 뷰와 상호 작용하는 동안 데이터를 수동으로 업데이트하려면 툴바에서 새로 고침 아이콘을 클릭합니다.

![추출 새로 고침 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/refreshdata1_92.png)

데이터를 새로 고치면 Tableau Server와 Tableau Cloud에서 모든 캐시가 지워지고 데이터 원본에서 최신 데이터가 검색됩니다. 복잡한 뷰나 큰 데이터 원본으로 작업하는 경우 데이터 새로 고침에 시간이 많이 걸릴 수 있습니다.

## 자동 업데이트 일시 중지

뷰와 상호 작용할 때 뷰를 업데이트하기 위해 서버가 데이터 원본을 쿼리해야 하는 경우가 있습니다. 뷰에서 빠르게 상호 작용할 수 있도록 이러한 업데이트를 일시적으로 중지하려면 툴바에서 일시 중지 아이콘을 클릭합니다.

![데이터 원본 새로 고침 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/pause1_92.png)

필요에 따라 자동으로 데이터 원본을 쿼리하려면 다시 시작 아이콘을 클릭합니다.

![데이터 원본 재생 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/pause2_92.png)

## 장기 실행 동작 중지

상호 작용을 로드하는 데 시간이 오래 걸리면 동작을 중지할 수 있는 대화 상자가 나타납니다. 중지하면 자동 업데이트 일시 중지와 유사하게 비주얼리제이션이 일시 중지 상태가 됩니다.

동작을 중지한 후 다음 중에서 선택할 수 있습니다.

- 동작을 취소하고 이전 상태로 돌아갑니다. 이렇게 하려면 툴바에서 **실행 취소** 단추를 사용합니다.
- 동작이 완료되도록 허용합니다. 이렇게 하려면 툴바에서 **자동 업데이트 다시 시작** 단추를 사용합니다.
- 비주얼리제이션을 업데이트하지 않고 계속 작업합니다. 동작은 자동 업데이트 일시 중지와 동일합니다. 비주얼리제이션을 업데이트할 준비가 되면 툴바에서 **자동 업데이트 다시 시작** 단추를 사용합니다.

자동 업데이트를 다시 시작하면 동작을 완료하는 데 시간이 걸릴 수 있습니다.
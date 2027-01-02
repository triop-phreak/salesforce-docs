---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a316866b0420baeebc12e9f8891c1db08beaa47c79811a5bf4f8e4f39eed79e4
title: 자동 업데이트를 해제하여 성능 개선
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/queries_autoupdates.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/queries_autoupdates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dccfd9d7c4d01b34490911d38a80d00fbfac8c1c4c759f3fbb042b4b484220be
description: Turn off automatic updates to boost performance while building views.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 자동 업데이트를 해제하여 성능 개선

선반에 필드를 배치하면 Tableau가 데이터 원본을 쿼리하여 결과 뷰를 생성합니다. 필드가 많은 복잡한 데이터 뷰를 만들 경우 이러한 쿼리에 많은 시간이 소모될 수 있습니다. 성능을 향상시키려면 뷰를 구성하는 동안 자동 업데이트 해제하고 완료된 경우 데이터 원본을 쿼리할 수 있습니다.

## 워크시트 자동 업데이트

워크시트의 업데이트를 해제하려면 툴바에서 자동 업데이트 일시 중지 단추 ![선택된 자동 쿼리 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/autoqueries_selected.png)를 클릭합니다. 키보드에서 F10 키(Mac의 경우 Option-Command-0)를 눌러 자동 업데이트를 설정하거나 해제할 수도 있습니다.

자동 업데이트가 해제된 동안에는 툴바에서 업데이트 실행![새로 고침 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/runquery.png) 단추를 클릭하거나 F9 키(Mac의 경우 Shift-Command-0)를 눌러 언제든지 뷰를 업데이트할 수 있습니다.

### 자동 업데이트가 해제된 경우 잘못된 상태 식별

자동 업데이트가 해제된 경우 잘못된 상태가 입력될 수 있습니다. 이 경우 뷰의 채도가 감소하며 잘못된 명령이 비활성화됩니다. 툴바에서 업데이트 실행을 클릭하면 뷰와 명령을 다시 사용할 수 있습니다.

예를 들어 아래 뷰에서는 자동 업데이트가 해제되어 있습니다. Profit의 집계를 합계에서 평균으로 변경하면 뷰의 채도가 감소하여 현재 뷰가 유효하지 않음을 알립니다.

![자동 업데이트가 해제된 뷰와 수익에 대한 집계가 합계에서 평균으로 변경된 후의 동일한 뷰를 비교합니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/manage_queries1.png)

## 필터 자동 업데이트

필터를 변경한 경우에는 워크시트에 대한 자동 업데이트를 해제하더라도 데이터 원본에 대한 쿼리가 계속되고 뷰가 업데이트됩니다. 대규모 데이터 집합을 작업하는 경우 이 지속적인 쿼리 동작으로 인해 성능이 저하될 수 있습니다. 이 경우 필터에 대한 자동 업데이트를 일시 중단하는 옵션을 사용할 수 있습니다. 필터에 대한 자동 업데이트를 일시 중지하면 매번 필터가 업데이트될 때까지 기다리지 않고 원하는 만큼 필터를 변경할 수 있습니다.

필터에 대한 자동 업데이트를 일시 중지하려면 툴바에서 자동 업데이트 일시 중지 단추의 드롭다운 화살표를 클릭하고 필터 자동 업데이트를 선택하여 확인 표시를 지웁니다.

필터에 대한 자동 업데이트를 다시 시작하려면 툴바에서 자동 업데이트 일시 중지 단추의 드롭다운 화살표를 클릭하고 필터 자동 업데이트를 다시 선택합니다. 언제든지 툴바의 업데이트 실행 ![새로 고침 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/runquery.png) 단추를 클릭하여 수동으로 뷰를 업데이트할 수도 있습니다.

## 자동 업데이트가 대시보드 및 스토리에 미치는 영향

뷰마다 자동 업데이트를 구성합니다. 즉, 대시보드의 일부 뷰는 자동으로 업데이트되고 일부는 그렇지 않도록 구성할 수 있습니다. 마찬가지로 스토리의 일부 스토리포인트는 자동으로 업데이트되고 일부는 그렇지 않도록 구성할 수 있습니다. 그러나 대시보드 또는 스토리가 Tableau Server에 게시되지만 자동 업데이트가 스토리 또는 대시 보드의 어떤 뷰에도 영향을 주지 않거나 모든 뷰에 영향을 줍니다.
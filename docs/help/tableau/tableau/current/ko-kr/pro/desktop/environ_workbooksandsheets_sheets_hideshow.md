---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb183957245f6e14be263c050dc599824251478c7555ae0b59a2b293bee1a4a4
title: 대시보드 및 스토리에서 시트 관리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/environ_workbooksandsheets_sheets_hideshow.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/environ_workbooksandsheets_sheets_hideshow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c3124a80e1ae0965796f01f7f623ab209ad6696a742d908d4fd67cf7e2fbce7
description: Hide, show, and navigate sheets to manage workbooks and design dashboards.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드 및 스토리에서 시트 관리

시트 숨기기, 표시 및 탐색을 사용하면 쉽게 통합 문서를 관리하고 대시보드를 설계할 수 있습니다.

## 시트 숨기기 및 표시

대규모 통합 문서의 편집 프로세스를 간소화하려면 작업할 때 시트를 숨기고 표시하십시오.

도구 설명 비주얼리제이션에 대해서는 [도구 설명 비주얼리제이션 워크시트 숨기기 또는 표시](https://help.tableau.com/current/pro/desktop/ko-kr/viz_in_tooltip.htm#Hide)를 참조하십시오.

### 어떤 시트를 숨길 수 있습니까?

통합 문서를 편집하는 동안 대시보드 또는 스토리에 포함된 시트를 숨길 수 있습니다. (여기에는 스토리의 대시보드 시트도 포함됩니다.)

대시보드 또는 스토리에 포함되지 않는 시트는 통합 문서를 편집할 때 항상 표시됩니다. 하지만 Tableau Cloud 또는 Tableau Desktop에 게시한 통합 문서에서는 모든 시트를 숨길 수 있습니다. 자세한 내용은 [통합 문서 게시를 위한 전체 단계](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_howto.htm)를 참조하십시오.

### 모든 시트 숨기기 또는 숨기기 취소

대시보드 또는 스토리의 시트를 모두 숨기려면 화면 맨 아래에 있는 대시보드 탭을 마우스 오른쪽 단추로 클릭(Windows)하거나 Control 클릭(macOS)하고 모든 시트 숨기기를 선택합니다. 나중에 필요한 경우 모든 시트 숨기기 취소를 선택할 수 있습니다.

![모든 시트 숨기기가 하이라이트된 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/understanding4_web.png)

### 개별 시트 숨기기

1. 화면 하단의 탭에서 시트를 찾습니다. 대시보드 또는 스토리가 표시된 경우에는 왼쪽에 있는 시트 목록에서 찾습니다.
    
    ![대시보드에서 사용할 수 있는 워크시트 목록입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sheet_viewer.png)
2. 시트 이름을 마우스 오른쪽 단추로 클릭(Windows)하거나 Control-클릭(macOS)한 다음 시트 숨기기를 선택합니다.
    
    ![대시보드에서 시트를 숨기는 옵션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sheet_viewer_show.png)
    
    **참고:** 대시보드 또는 스토리 왼쪽에 있는 시트 목록에서는 해당 특정 대시보드 또는 스토리에 사용된 시트만 숨길 수 있습니다. 이러한 시트는 시트 아이콘에 있는 파란색 확인 표시로 구분할 수 있습니다.

### 개별 시트 숨기기 취소

1. 화면 하단에서 시트가 포함된 대시보드 또는 스토리의 탭을 클릭합니다. 대시보드와 스토리는 각각 격자와 책 아이콘으로 구분할 수 있습니다.
    
    ![대시보드 스토리 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tabs_dashboard_story.png)
    
    **참고:** 스토리에 숨겨진 대시보드가 있는 경우, 즉 숨겨진 시트가 있는 경우 먼저 스토리에서 숨겨진 대시보드로 이동한 다음, 대시보드에서 숨겨진 시트로 이동합니다.
2. 왼쪽의 목록에서 시트를 마우스 오른쪽 단추로 클릭(Windows)하거나 Control-클릭(macOS)한 다음, 시트 숨기기 확인란 선택을 취소합니다.
    
    ![대시보드에서 시트를 숨기는 옵션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sheet_viewer_hide.png)

## 시트, 대시보드 및 스토리 간 전환

Tableau에서는 시트와 관련 대시보드 및 스토리 간을 빠르게 전환할 수 있으므로 각각의 디자인을 더 쉽게 최적화할 수 있습니다.

### 대시보드 또는 스토리에서 포함된 시트로 전환

**팁:** 시트가 숨겨진 경우 이 기법은 시트를 자세히 살펴볼 수 있도록 일시적으로 시트를 표시합니다. 다른 시트로 전환하면 시트가 다시 숨겨집니다.

다음 중 하나를 수행합니다.

- 대시보드 자체에서 숨겨진 시트를 참조하는 항목을 선택합니다. 그런 다음 왼쪽 또는 오른쪽 상단에서 드롭다운 화살표를 클릭하고 시트로 이동을 선택합니다.
    
    ![시트로 이동 옵션을 보여주는 대시보드입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sheet_goto.png)
- 대시보드 왼쪽에 있는 시트 목록에서 시트 이름 오른쪽에 있는 아이콘을 클릭합니다.
    
    ![시트로 이동 옵션을 보여주는 대시보드입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sheet_goto_list.png)

### 시트에서 관련 대시보드 및 스토리로 전환

시트가 포함된 대시보드 및 스토리로 빠르게 전환하려면 시트 탭을 마우스 오른쪽 단추로 클릭하고 사용 위치 메뉴를 엽니다.

![사용 위치가 선택된 상태에서 서식 옵션을 표시하는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/used_in.png)
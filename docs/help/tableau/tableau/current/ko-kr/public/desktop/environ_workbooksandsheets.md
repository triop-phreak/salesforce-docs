---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b6f4177ee64469a6a380bf78a04b9f924bb6c64d0e3a82db3c74d7af7d6d4e1
title: 통합 문서 및 시트
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/environ_workbooksandsheets.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/environ_workbooksandsheets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1dd2363fdfc8c40e015134a8b34b6af7c0cc20833cd76870d80d58cb5bf73d69
description: Understand the Tableau workbook and sheet structure of worksheets, dashboards, and stories.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 통합 문서 및 시트

Tableau에서는 Microsoft Excel과 유사한 통합 문서 및 시트 파일 구조가 사용됩니다. 통합 문서에는 시트가 포함되어 있습니다. 시트는 워크시트, 대시보드 또는 스토리일 수 있습니다.

- **워크시트**에는 사이드 바의 선반, 카드, 범례, 데이터 패널 및 분석 패널과 함께 단일 뷰가 포함됩니다. 워크시트 작업 영역에 대한 자세한 내용은 [Tableau 작업 영역](https://help.tableau.com/current/public/desktop/ko-kr/environment_workspace.htm)을 참조하십시오.
- 대시보드는 여러 워크시트의 뷰 모음입니다. 대시보드 및 레이아웃 패널은 사이드 바에서 사용할 수 있습니다. 대시보드 만들기에 대한 자세한 내용은 [대시보드](https://help.tableau.com/current/public/desktop/ko-kr/dashboards.htm)를 참조하십시오.
- 스토리는 정보를 전달하기 위해 함께 사용되는 일련의 워크시트 또는 대시보드를 포함합니다. 스토리 및 레이아웃 패널은 사이드 바에서 사용할 수 있습니다. 스토리 만들기에 대한 자세한 내용은 [스토리](https://help.tableau.com/current/public/desktop/ko-kr/stories.htm)를 참조하십시오.

통합 문서 또는 도구 설명 비주얼리제이션에서 시트를 숨기거나 표시하는 것에 대한 자세한 내용은 [대시보드 및 스토리에서 시트 관리](https://help.tableau.com/current/public/desktop/ko-kr/environ_workbooksandsheets_sheets_hideshow.htm) 및 [도구 설명 비주얼리제이션 워크시트 숨기기 또는 표시](https://help.tableau.com/current/public/desktop/ko-kr/viz_in_tooltip.htm#Hide)를 참조하십시오. 시트 구성에 대한 자세한 내용은 [시트 탐색 및 구성](https://help.tableau.com/current/public/desktop/ko-kr/environ_workbooksandsheets_sheets_organize.htm)을 참조하십시오. 통합 문서 만들기 및 열기에 대한 자세한 내용은 [통합 문서 만들기 또는 열기](https://help.tableau.com/current/public/desktop/ko-kr/environ_workbooksandsheets_workbooks.htm)를 참조하십시오.

## 시트 정보

각 통합 문서는 뷰(워크시트라고도 함), 대시보드, 스토리 등 다양한 시트를 포함할 수 있습니다.

- 워크시트는 필드를 선반에 끌어 놓아 데이터 뷰를 작성하는 곳입니다.
- 대시보드는 프레젠테이션 또는 모니터링을 위해 정렬할 수 있는 여러 뷰의 조합입니다.
- 스토리는 정보를 전달하기 위해 다 함께 작동하는 뷰 또는 대시보드의 시퀀스입니다.

시트는 통합 문서 맨 아래에 탭으로 표시됩니다. 워크시트 또는 대시보드인지에 관계없이 시트는 통합 문서 맨 아래에 있는 탭처럼 표시됩니다. 이 섹션에서는 시트를 만들고, 열고, 복제하고, 숨기고, 삭제하는 방법은 물론 통합 문서의 시트를 구성하는 방법에 대해 설명합니다.

통합 문서 내에서 새 시트를 만들고, 전체 워크시트를 지우고, 시트를 복제하고, 워크시트를 숨기거나 표시하고, 시트를 삭제할 수 있습니다. Tableau에서는 여러 가지 방법으로 통합 문서의 시트를 보고 구성할 수 있습니다.

## 새 워크시트, 대시보드 또는 스토리 만들기

통합 문서, 대시보드 또는 스토리에서 새 시트를 만드는 방법은 여러 가지입니다. 통합 문서에서 시트를 원하는 개수만큼 만들 수 있습니다.

**새 통합 문서, 대시보드 또는 스토리를 만들려면** 통합 문서 맨 아래에 있는 새 워크시트, 새 대시보드 또는 새 스토리 단추를 클릭합니다.

![새 워크시트 단추입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/environ_workbookandsheets_sheets_newsheet.png)

**새 워크시트** 단추입니다.

**새 워크시트, 대시보드 또는 스토리의 이름을 바꾸려면** 탭을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)한 다음 이름 바꾸기 명령을 선택합니다.

### 새 워크시트를 만드는 다른 방법

다음 작업 중 하나를 수행하여 새 워크시트를 만듭니다.

- 워크시트 \> 새 워크시트를 선택합니다.
- 통합 문서에서 열려 있는 탭을 마우스 오른쪽 단추로 클릭하고 메뉴에서 새 워크시트를 선택합니다.
- 툴바에서 새 워크시트 ![새 워크시트 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/newsheet.png) 단추의 드롭다운 화살표를 클릭한 다음 새 워크시트를 선택합니다.
- 키보드에서 Ctrl + M(Mac의 경우 Command-M)을 누릅니다.

### 새 대시보드를 만드는 다른 방법

다음 작업 중 하나를 수행하여 새 대시보드를 만듭니다.

- 대시보드 > 새 대시보드를 선택합니다.
- 통합 문서 맨 아래에 있는 새 대시보드 단추를 클릭합니다.
    
    ![새 대시보드 단추입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/environ_workbookandsheets_sheets_newdashboard.png)
- 통합 문서에서 열려 있는 탭을 마우스 오른쪽 단추로 클릭하고 메뉴에서 새 대시보드를 선택합니다.
- 툴바에서 새 워크시트 ![새 워크시트 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/newsheet.png) 단추의 드롭다운 화살표를 클릭한 다음 새 대시보드를 선택합니다.

### 새 스토리를 만드는 다른 방법

다음 작업 중 하나를 수행하여 새 스토리를 만듭니다.

- 스토리 > 새 스토리를 선택합니다.
- 통합 문서 맨 아래에 있는 새 스토리 단추를 클릭합니다.
    
    ![새 스토리 단추입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/environ_workbookandsheets_sheets_newstory.png)
- 통합 문서에서 열려 있는 탭을 마우스 오른쪽 단추로 클릭하고 메뉴에서 새 스토리를 선택합니다.
- 툴바에서 새 워크시트 ![새 워크시트 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/newsheet.png) 단추의 드롭다운 화살표를 클릭한 다음 새 스토리를 선택합니다.

## 시트 실행 취소, 다시 실행 또는 지우기

각 Tableau 통합 문서에는 현재 작업 세션에 대해 통합 문서의 워크시트, 대시보드 및 스토리에서 수행한 단계의 기록이 포함되어 있습니다.

**기록을 뒤로 이동하려면** 툴바에서 실행 취소 ![왼쪽을 가리키는 화살표입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/undo.png)를 클릭하거나 키보드에서 Ctrl+Z(Mac의 경우 Command-Z)를 누릅니다.

**기록을 앞으로 이동하려면** 툴바에서 다시 실행 ![다시 실행 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/redo.png)을 클릭하거나 키보드에서 Ctrl + Y(Mac의 경우 Command-Y)를 누릅니다.

**시트의 모든 필드, 서식, 크기 조정 내용, 축 범위, 필터, 정렬 및 컨텍스트 필터를 제거하려면** 툴바에서 시트 지우기 ![모퉁이에 x가 표시된 작은 막대 차트 이미지를 보여주는 지우기 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/clear.png)를 클릭합니다.

**뷰의 특정 측면을 지우려면** 시트 지우기 드롭다운 메뉴를 사용합니다.

참고: 툴바에서 지우기 명령을 사용하는 경우 기록은 지워지지 않습니다. 시트를 지우지 않으려면 실행 취소 단추를 클릭합니다.

## 시트 복제

다양한 탐색을 위해 기존 시트를 새로운 출발점으로 사용하려면 해당 시트를 복제할 수 있습니다. 복제된 시트에는 동일한 필드와 설정이 모두 포함되어 있어 새로운 분석을 위한 시작점으로 사용할 수 있습니다.

복제는 워크시트, 대시보드 또는 스토리의 새 버전을 만들며, 원래 시트에 영향을 주지 않고 이러한 새 버전을 수정할 수 있습니다.

활성 시트를 복제하려면 시트 탭을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 복제를 선택합니다.

**참고**: 대시보드를 복제할 경우 대시보드의 새 버전이 만들어지지만, 새 버전은 여전히 대시보드를 만드는 데 사용된 원래 워크시트를 참조합니다.

### 크로스탭으로 복제

크로스탭(피벗 테이블이라고도 함)은 텍스트 행과 열에 데이터를 요약하는 테이블로. 데이터 뷰와 연결된 숫자를 표시하는 편리한 방법입니다.

현재 시트의 데이터를 기반으로 새 크로스탭 시트를 만들려면 시트 탭을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 크로스탭으로 복제를 선택합니다. 또는 워크시트 > 크로스탭으로 복제를 선택합니다.

이 명령은 통합 문서에 새 워크시트를 하나 이상 삽입하고 원래 워크시트의 크로스탭 데이터 뷰로 시트를 채웁니다. 대시보드 및 스토리는 크로스탭으로 복제할 수 없습니다.

## 시트 이름 바꾸기

활성 시트의 이름을 바꾸려면 통합 문서 맨 아래에 있는 시트 탭에서 시트를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 시트 이름 바꾸기를 클릭합니다.

또는 시트 탭에서 시트 이름을 두 번 클릭하고 새 이름을 입력한 다음 Enter 키를 누릅니다.

## 시트의 기초 데이터 보기

뷰에서 마크 이면에 있는 숫자를 보려면

마크를 마우스오버하거나 클릭하여 도구 설명에 관련 데이터를 표시합니다. 도구 설명이 열린 상태에서 기초 데이터를 보려면 도구 설명 맨 위에 있는 데이터 보기 명령을 클릭합니다.

(선택된 마크가 없는 상태에서) 뷰를 마우스 오른쪽 단추로 클릭한 다음 데이터 보기를 클릭합니다.

데이터를 복사하여 Excel 또는 다른 응용 프로그램으로 붙여 넣을 수 있습니다. 기초 데이터를 내보내려면 모두 내보내기를 클릭합니다.

## 시트 삭제

시트를 삭제하면 통합 문서에서 해당 시트가 제거됩니다. 통합 문서에는 항상 하나 이상의 워크시트가 있어야 합니다.

활성 시트를 삭제하려면 통합 문서 맨 아래에 있는 시트 탭에서 시트를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)한 다음 삭제를 클릭합니다.

대시보드 또는 스토리에 사용된 워크시트는 삭제할 수 없지만 대신 워크시트를 숨길 수 있습니다.

도구 설명 내 비주얼리제이션으로 사용되는 워크시트를 숨기거나 삭제할 수 있습니다.

## 이 섹션의 다른 문서
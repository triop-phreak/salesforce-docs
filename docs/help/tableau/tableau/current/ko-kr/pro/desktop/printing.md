---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d64d85faeb6fa61f53f92339662e9dd80247d9c74bb2b798210e72f488f2e89
title: Tableau Desktop에서 뷰 인쇄
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/printing.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/printing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ec4a3fca9d90aac249a46b2e4d3e985e7eee883cd34b13dfaf8fd90633ceb84
description: Set up the page to print or create PDFs from Tableau Desktop.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop에서 뷰 인쇄

인쇄 전에 페이지 설정 대화 상자를 사용하여 인쇄된 페이지의 모양을 지정해야 합니다.그런 다음 프린터 또는 PDF로 인쇄합니다.

## 페이지 설정

통합 문서의 각 워크시트에 대해 다른 페이지 설정 옵션을 적용할 수 있습니다. 예를 들어 워크시트 제목을 표시하거나 숨겨서 인쇄하거나 고유한 페이지 방향으로 인쇄할 수 있습니다.

시작하려면 파일 > 페이지 설정을 선택합니다.

### 일반 설정(대시보드가 아닌 개별 시트에서 사용할 수 있음)

- 표시 - 제목, 뷰, 캡션, 색상 범례, 모양 범례, 크기 범례 및 지도 범례를 표시하거나 숨깁니다.
- 머리글 및 나누기 - 이러한 테이블 요소의 모양을 제어합니다.
    
    - 각 페이지에서 머리글 및 범례 반복 - 뷰를 여러 페이지로 나눌 때 각 인쇄된 페이지의 맨 위에 테이블 행 및 열 머리글을 추가합니다.
    - 패널 경계에서 페이지 나누기 - 테이블의 셀 가운데에서 페이지가 나뉘지 않게 합니다.
- 페이지 선반 - 뷰에서 페이지 선반을 사용하는 경우 현재 페이지만 인쇄할지, 아니면 모든 페이지를 인쇄할지 지정합니다.

### 레이아웃 설정

- **범례 레이아웃** - 하나 이상의 범례를 포함하는 경우 인쇄된 페이지에 범례가 표시되는 방식을 선택합니다.
- **여백** - 텍스트 상자에 값을 입력하여 위쪽, 아래쪽, 왼쪽 및 오른쪽 여백을 지정합니다.
- **가운데로** - 필요에 따라 뷰를 가로로, 세로로 또는 둘 모두로 페이지 가운데에 표시할지를 선택합니다.

### 인쇄 배율 설정

이러한 설정은 내보낸 이미지나 PDF가 아닌 인쇄된 문서에만 영향을 줍니다.그러나 페이지 방향 설정은 통합 문서를 Tableau Cloud나 Tableau Server에 게시할 때 기본값으로 사용됩니다.

- **인쇄 배율** - 단일 페이지에 맞추거나 여러 페이지 전체에 인쇄되도록 뷰의 배율을 지정합니다.다음 옵션 중에서 선택합니다.
    
    - 자동 – 용지 크기를 기준으로 뷰의 배율을 자동으로 지정합니다.
    - 다음에 맞게 크기 조정 - 원본 크기의 지정된 비율로 뷰의 배율을 지정합니다.
    - 다음에 맞춤 - 지정한 영역에 맞게 뷰의 배율을 지정합니다.가로 및 세로로 인쇄된 페이지 수를 선택합니다.예를 들어 너비만 크고 높이는 크지 않은 뷰가 있는 경우 가로 3페이지와 세로 1페이지를 지정할 수 있습니다.
- **페이지 방향** - 인쇄된 페이지의 뷰 방향을 지정합니다.다음 옵션 중에서 선택합니다.
    
    - 프린터 설정 사용 - 이미 프린터에서 지정된 페이지 방향을 사용합니다.
    - 세로 - 인쇄된 페이지에 세로로 표시되도록 뷰를 제공합니다.
    - 가로 - 인쇄된 페이지에 가로로 표시되도록 뷰를 제공합니다.
    
    다음 다이어그램은 세로 및 가로 페이지 방향의 차이점을 보여 줍니다.
    
    ![가로 및 세로 페이지 방향의 차이점을 묘사하는 그래픽](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/portrait_vs_landscape.gif)

## 뷰 인쇄

[페이지 설정](#pagesetup)의 설정을 구성한 후 **파일** > 인쇄를 선택합니다.인쇄 대화 상자의 다음 옵션은 Tableau에 고유합니다.

### 선택 내용 표시

이 옵션을 선택하면 뷰의 선택 내용이 인쇄 시 유지됩니다.

### 인쇄 범위 변경

다중 워크시트가 포함된 통합 문서에서 인쇄하는 경우 페이지 설정에 따라 각 워크시트가 하나 이상의 인쇄된 페이지를 나타냅니다.

다음 인쇄 범위에서 선택합니다.

- 전체 통합 문서 - 통합 문서에 있는 모든 워크시트를 인쇄합니다.
- 활성 시트 - 현재 통합 문서에 표시된 시트만 인쇄합니다.
- 선택한 시트 - 선택한 시트를 인쇄합니다.

Ctrl 또는 Shift 키(또는 Mac의 경우 z 키)를 누른 상태로 선택할 워크시트 탭을 클릭하면 통합 문서에서 여러 개의 워크시트를 선택할 수 있습니다.

## PDF로 인쇄

**참고:** Tableau Cloud 또는 Tableau Server를 사용하는 경우 [뷰 및 통합 문서 다운로드](https://help.tableau.com/current/pro/desktop/ko-kr/export.htm)와 [뷰의 PNG, PDF 또는 CSV에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/link_view.htm)이 대신 표시됩니다.

Tableau Desktop에서 뷰를 하드 카피로 인쇄하는 대신 PDF 파일로 저장할 수 있습니다.컴퓨터에 Adobe Acrobat이 설치되어 있지 않아도 됩니다.

개별 시트를 PDF로 인쇄할 때 뷰의 필터는 포함되지 않습니다.필터를 표시하려면 시트를 포함하는 대시보드를 만들고 해당 대시보드를 PDF로 내보냅니다.

### Windows 컴퓨터를 사용하여 PDF로 인쇄

1. 통합 문서의 각 시트에 대해 [페이지 설정](#pagesetup) 옵션을 지정합니다.
2. 파일 > PDF로 인쇄를 선택합니다.
    
    ![PDF로 인쇄 대화 상자입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/pdf3.png)
3. PDF로 인쇄 대화 상자에서 인쇄 범위를 선택합니다.
    
    - 전체 통합 문서 - 통합 문서에 있는 모든 시트를 게시합니다.
    - 활성 시트 - 통합 문서에서 현재 표시된 시트만 게시합니다.
    - 선택한 시트 - 선택한 시트를 게시합니다.Tableau 통합 문서에서 여러 시트를 선택하려면 Ctrl 키를 누른 채로 Tableau 통합 문서 아래쪽에 있는 시트 탭을 선택합니다.
4. 용지 크기를 선택합니다.지정되지 않음을 선택하면 용지 크기가 단일 페이지의 전체 뷰에 맞게 필요한 크기로 확장됩니다.
    
    ![PDF로 인쇄하는 옵션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/printing_pdf1.png)
5. PDF를 만든 후 자동으로 PDF를 열려면 인쇄한 후 PDF 파일 보기를 선택합니다.이 옵션은 컴퓨터에 Adobe Acrobat Reader 또는 Adobe Acrobat이 설치되어 있는 경우에만 사용할 수 있습니다.
6. 선택 내용 표시 여부를 선택합니다.이 옵션을 선택하면 뷰의 선택 내용이 PDF에서 유지됩니다.
7. 확인을 클릭하고 PDF를 저장할 위치를 지정합니다.그런 다음 저장을 클릭합니다.

### Mac 컴퓨터를 사용하여 PDF로 인쇄

1. 통합 문서의 각 시트에 대해 [페이지 설정](#pagesetup) 옵션을 지정합니다.
2. 파일 > 인쇄를 선택합니다.
3. 인쇄 대화 상자에서 **세부 정보 표시**를 선택합니다.
    
    - 전체 통합 문서 - 통합 문서에 있는 모든 시트를 게시합니다.
    - 활성 시트 - 통합 문서에서 현재 표시된 시트만 게시합니다.
    - 선택한 시트 - 선택한 시트를 게시합니다.Tableau 통합 문서에서 여러 시트를 선택하려면 Command 키를 누른 채로 Tableau 통합 문서 아래쪽에 있는 시트 탭을 선택합니다.
4. **PDF** > **PDF로 저장**을 클릭합니다.
    
    ![PDF 드롭다운 메뉴에 PDF로 저장 옵션이 동그라미로 표시되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/mac_print_pdf1.png)
5. PDF를 저장할 위치를 지정한 후 저장을 클릭합니다.
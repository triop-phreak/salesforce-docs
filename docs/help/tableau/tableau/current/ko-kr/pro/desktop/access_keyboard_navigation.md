---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 446cdf9a80a4f9949babbb75800b2171cdae46fc7382a7860ffcf5737bbdd609
title: 웹 기반 Tableau의 키보드 접근성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/access_keyboard_navigation.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/access_keyboard_navigation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f087bc388a6be1d37dbf40047e07fd3cb1d37715050aae0d9554054075879924
description: Reference of keyboard shortcuts and WAI-ARIA navigation patterns for interacting with web-rendered Tableau views.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹 기반 Tableau의 키보드 접근성

## 뷰 및 대시보드 작성

사용자는 일반적으로 지원되는 WAI-ARIA 키보드 탐색 표준을 사용하여 Tableau Cloud 또는 Tableau Server에서 비주얼리제이션 및 대시보드를 만들고 상호 작용할 수 있습니다.

### 비주얼리제이션 작성 키 입력

다음 키보드 컨트롤을 사용하여 마우스 없이 비주얼리제이션을 작성할 수 있습니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">동작</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">키 입력</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">비주얼리제이션 요소에서 포커스를 앞으로 이동</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">비주얼리제이션 요소에서 포커스를 뒤로 이동</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Shift + Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>상황에 맞는 메뉴를 선택하여 열기</p><p>카드 확장 또는 축소</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">상황에 맞는 메뉴 열기</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Enter</span> 또는 <span class="uicontrol">Shift + F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">스키마에서 항목을 선택 또는 선택 취소</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">스페이스바</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">왼쪽의 알약 모양으로 이동</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + 왼쪽 화살표</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">오른쪽의 알약 모양으로 이동</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl + 오른쪽 화살표</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">동작을 취소하고 마지막 위치로 복귀</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span></td></tr></tbody></table>

### 끌어 놓기 키 입력

다음 키보드 컨트롤을 사용하여 마우스 없이 항목을 끌어다 놓을 수 있습니다.

| 동작 | 키 입력 |
| --- | --- |
| 끌어 놓기 모드 시작 | 상황에 맞는 메뉴에 있는 대상(예: 열)에서 Enter 키 누르기 |
| 앞으로 이동 | 오른쪽 또는 아래쪽 화살표 |
| 뒤로 이동 | 왼쪽 또는 위쪽 화살표 |
| 항목 놓기 | 스페이스바 |
| 취소 | Esc |

### 대시보드 작성 키 입력

다음 키보드 컨트롤을 사용하여 대시보드에서 워크시트를 추가 및 제거하고, 대시보드를 탐색하고, 대시보드의 상황에 맞는 메뉴에 액세스할 수 있습니다.

| 동작 | 키 입력 |
| --- | --- |
| 영역, 구역, 끌기 핸들 및 구역 메뉴 간 이동 | Tab 또는 Shift+Tab |
| 구역 선택 또는 선택 취소, 포커스가 있는 단추 활성화 | 스페이스바 |
| 구역 콘텐츠로 이동, 포커스가 있는 단추 활성화 | Enter |
| 구역 콘텐츠에서 나간 다음 구역 선택 취소 | Esc |
| 구역 콘텐츠 내에서 이동 또는 구역 메뉴 단추 간 이동 | 화살표 키 |
| 구역의 상황에 맞는 메뉴 열기 | Ctrl+Enter |

## 뷰 상호 작용

Tableau Cloud 또는 Tableau Server에서 WCAG 규격 비주얼리제이션으로 연결되는 링크를 받은 사용자는 키보드 탐색을 위해 일반적으로 지원되는 WAI-ARIA 표준을 사용하여 상호 작용할 수 있습니다.또한 다음과 같은 키보드 탐색이 내장된 뷰에 적용됩니다.

### 모든 구성 요소

| 수행할 동작 | 키 입력 |
| --- | --- |
| 다음 탐색 구성 요소로 포커스 이동 | Tab |
| 이전 탐색 구성 요소로 포커스 이동 | Shift+Tab |
| 단추 활성화 | 스페이스바 또는 Enter |

### 탐색 패널 및 툴바

탐색 패널 및 툴바를 건너뛰려면 콘텐츠로 건너뛰기를 선택하십시오.

| 수행할 동작 | 키 입력 |
| --- | --- |
| 탐색 패널에서 다음 구성 요소로 포커스를 이동 | Tab |
| 툴바에서 다음 항목으로 포커스를 이동 | 오른쪽 화살표 |
| 툴바에서 이전 항목으로 포커스를 이동 | 왼쪽 화살표 |
| 선택한 툴바 단추를 활성화 | Enter |
| 툴바 단추 창에서 나가기 | Esc |
| 툴바 단추 창의 구성 요소 간에서 포커스를 이동 | Tab |
| 툴바 단추 창의 드롭다운 메뉴에서 포커스를 이동 | 화살표 키 |
| 드롭다운 메뉴에서 새 메뉴 항목를 선택 | Enter |
| 사용자 선택 상자의 사용자 또는 그룹 간에서 포커스를 이동 | 위/아래 |
| 선택한 툴바 창에서 추가 항목을 삭제하거나 제거 | Delete |

### 사용자 지정 뷰 툴바 창

| 수행할 동작 | 키 입력 |
| --- | --- |
| 사용자 지정 뷰 이름 바꾸기 | Ctrl+R |
| 기본 사용자 지정 뷰 설정 | Ctrl+D |
| 다른 사용자가 볼 수 있도록 설정/해제 | Ctrl+P |
| 선택한 사용자 지정 뷰 삭제 | Windows: Delete  
Mac OS: Fn+Delete |

### 댓글 패널

| 수행할 동작 | 키 입력 |
| --- | --- |
| 뷰에 댓글 스냅샷 적용 | Enter 또는 스페이스바 |
| 댓글 삭제 | Delete 또는 Backspace |

### 시트 탭

| 수행할 동작 | 키 입력 |
| --- | --- |
| 이전으로 포커스 이동 | 왼쪽/위 |
| 다음으로 포커스 이동 | 오른쪽/아래 |
| 포커스가 있는 탭으로 이동 | Enter |

### 범례

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>수행할 동작</th><th>키 입력</th></tr></thead><tbody><tr><td>이전으로 포커스 이동</td><td>위로</td></tr><tr><td>다음으로 포커스 이동</td><td>아래로</td></tr><tr><td>(단일 열) 포커스를 이전으로 이동, (다중 열) 포커스를 왼쪽으로 이동</td><td>왼쪽 화살표</td></tr><tr><td>(단일 열) 포커스를 다음으로 이동, (다중 열) 포커스를 오른쪽으로 이동</td><td>오른쪽 화살표</td></tr><tr><td>첫 번째 항목으로 포커스 이동</td><td>Home</td></tr><tr><td>마지막 항목으로 포커스 이동</td><td>End</td></tr><tr><td>항목 선택 설정/해제</td><td>스페이스바</td></tr><tr><td><p>하이라이트 설정/해제</p><p class="note"><b>참고</b>: 이것은 <span class="uicontrol">선택된 항목 하이라이트</span>에 해당하는 바로 가기 키입니다.</p></td><td>Enter</td></tr><tr><td><p>모든 항목 선택 지우기</p><p class="note"><b>참고</b>: 범례 항목 텍스트를 대비를 높여 표시하려면 개별 범례 항목을 선택한 다음 하이라이트 설정 및 해제 간을 전환합니다.</p></td><td>Esc</td></tr></tbody></table>

### 필터

| 수행할 동작 | 키 입력 |
| --- | --- |
| 이전 항목으로 포커스 이동 | 왼쪽/위 |
| 다음 항목으로 포커스 이동 | 오른쪽/아래 |
| 첫 번째 항목으로 포커스 이동 | Home |
| 마지막 항목으로 포커스 이동 | End |
| 선택 설정/해제(확인란 선택/해제, 라디오 단추 선택/해제) | 스페이스바 |
| 변경 내용 적용, 취소 또는 적용 단추를 사용할 수 있는 경우 | Enter |
| 변경 내용을 기본 설정으로 되돌리기 | Esc |

### 필터 컨트롤 및 검색

| 수행할 동작 | 키 입력 |
| --- | --- |
| 필터 항목에서 필터 컨트롤 단추(검색, 단일 값(목록)/다중 값(목록), 단일 값(드롭다운)/다중 값(드롭다운), 값 포함/제외)로 포커스를 이동합니다.스페이스바를 눌러 단추를 선택합니다. | Shift+Tab |
| 드롭다운 메뉴에서 포커스 이동 | 화살표 키 |
| 메뉴 항목 선택 | Enter |
| 검색 단추를 누르고 검색어 입력 | 스페이스바 |
| 검색 입력을 지우려면 누릅니다.검색을 해제하려면 Esc 키를 한 번 더 누릅니다. | Esc |

### 매개 변수 컨트롤

#### 단일 값(목록)

| 수행할 동작 | 키 입력 |
| --- | --- |
| 이전 항목으로 포커스 이동 | 왼쪽/위 |
| 다음 항목으로 포커스 이동 | 오른쪽/아래 |
| 선택 내용 커밋 및 매개 변수 값 업데이트 | 스페이스바 |

#### 단일 값(드롭다운)

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>수행할 동작</th><th>키 입력</th></tr></thead><tbody><tr><td><p>드롭다운 목록 축소 상태: 이전 항목으로 포커스를 이동하고 값 커밋</p><p>드롭다운 목록 확장 상태: 이전 항목으로 포커스를 이동하고 값 커밋 또는 값 커밋 안 함</p></td><td>위로</td></tr><tr><td><p>드롭다운 목록 축소 상태: 다음 항목으로 포커스를 이동하고 값 커밋</p><p>드롭다운 목록 확장 상태: 다음 항목으로 포커스를 이동하고 값 커밋 안 함</p></td><td>아래로</td></tr><tr><td><p>드롭다운 목록 축소 상태: 도메인 목록 열기 또는 닫기</p><p>드롭다운 목록 확장 상태: 포커스가 있는 항목의 선택 내용 커밋</p></td><td>스페이스바</td></tr><tr><td>드롭다운 목록 확장 상태: 선택하지 않고 도메인 목록 축소</td><td>Esc</td></tr></tbody></table>

#### 슬라이더

| 수행할 동작 | 키 입력 |
| --- | --- |
| 도메인의 이전 항목을 표시하고 커밋 | 왼쪽/위 |
| 도메인의 다음 항목을 표시하고 커밋 | 오른쪽/아래 |

### 데이터 보기 창

**참고:** 데이터 보기 바로 가기 키는 Tableau Cloud, Tableau Server 및 Tableau Desktop에서 사용할 수 있습니다.

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>수행할 동작</th><th>키 입력</th></tr></thead><tbody><tr><td>비주얼리제이션(viz)으로 포커스 이동</td><td>대시보드 또는 통합 문서 안에서 Enter 키 누르기</td></tr><tr><td><p>포커스를 비주얼리제이션에 두고 <span class="uicontrol">데이터 보기</span> 창 열기</p><p class="note"><b>참고</b>: 사용하는 화면 읽기 프로그램에 Enter 키와 함께 몇 가지 보조 키(Shift, Ctrl, Alt, Cmd) 조합이 필요할 수 있습니다.화면 읽기 프로그램의 설명서를 참조하십시오.</p></td><td>Shift+Enter</td></tr><tr><td>데이터 그리드 안의 셀로 포커스 이동</td><td>화살표 키</td></tr><tr><td>그리드 형식의 셀과 상호 작용</td><td>셀 간에 이동하려면 화살표 키를 사용합니다.셀 내의 요소에 포커스를 두려면 Enter 키를 누릅니다.그런 다음 Enter 키 또는 스페이스바와 같은 키보드 탐색을 사용하여 요소와 상호 작용합니다.탐색 모드로 돌아가려면 Esc 키를 누릅니다.</td></tr><tr><td>열 이동</td><td>데이터 그리드 안에서 화살표 키를 사용하여 원하는 열의 셀로 포커스를 이동합니다.Enter 키를 누르고 아래쪽 화살표 키를 사용하여 <span class="uicontrol">왼쪽으로 이동</span> 또는 <span class="uicontrol">오른쪽으로 이동</span>을 선택한 다음 Enter 키를 누릅니다.</td></tr><tr><td>열 기준 정렬</td><td>데이터 그리드 안에서 화살표 키를 사용하여 원하는 열의 셀로 포커스를 이동합니다.Enter 키를 누르고 아래쪽 화살표 키를 사용하여 <span class="uicontrol">오름차순 정렬</span> 또는 <span class="uicontrol">내림차순 정렬</span>을 선택한 다음 Enter 키를 누릅니다.</td></tr><tr><td>열 제거</td><td>데이터 그리드 안에서 화살표 키를 사용하여 원하는 열의 셀로 포커스를 이동합니다.Enter 키를 누르고 아래쪽 화살표 키를 사용하여 <span class="uicontrol">제거</span>를 선택한 다음 Enter 키를 누릅니다.</td></tr><tr><td>다른 데이터 테이블로 포커스 이동</td><td>Tab 키를 눌러 포커스를 <span class="uicontrol">요약</span> 탭으로 이동합니다.아래쪽 화살표 키를 사용하여 <span class="uicontrol">탭</span> 패널 안의 원하는 데이터 테이블로 포커스를 이동합니다.</td></tr><tr><td>행 수 편집</td><td>Tab 키를 눌러 포커스를 행 수 필드로 이동합니다.원하는 행 수를 입력한 다음 Enter 키를 누릅니다.</td></tr><tr><td>별칭 표시 또는 숨기기</td><td>Tab 키를 눌러 포커스를 <span class="uicontrol">설정</span> 단추로 이동합니다.Enter 키를 눌러 별칭을 표시하거나 Enter 키를 다시 눌러 별칭을 숨깁니다.</td></tr><tr><td>필드 추가 또는 제거</td><td>Tab 키를 눌러 포커스를 <span class="uicontrol">필드 표시</span> 단추로 이동합니다.Enter 키를 눌러 데이터 원본의 필드 목록을 표시합니다.화살표 키를 사용하여 포커스를 각 필드명으로 이동합니다.Enter 키를 눌러 원하지 않는 필드를 데이터 그리드에서 제거합니다.필드를 데이터 그리드에 다시 추가하려면 원하는 필드에서 Enter 키를 눌러 다시 선택합니다.</td></tr><tr><td><span class="uicontrol">데이터 보기</span> 창에 표시되는 데이터 다운로드</td><td>Tab 키를 눌러 포커스를 <span class="uicontrol">다운로드</span> 단추로 이동한 다음 Enter 키를 누릅니다.데이터의 사용자 지정 뷰가 포함된 CSV 파일이 브라우저에 다운로드됩니다.</td></tr><tr><td><span class="uicontrol">데이터 보기</span> 탐색기를 닫습니다.</td><td>Windows: ALT+F4<br>Mac OS: Cmd+W</td></tr></tbody></table>

데이터 보기 창에는 표시되는 데이터를 사용자 지정하는 데 사용할 수 있는 여러 탭 정지가 있습니다.

![데이터 보기 창에 표시된 예제 테이블과 탭 정지의 순서를 보여주는 설명선](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_viewdata_tabstops.png)

- **A** - 데이터 그리드 안에서 선택한 셀
- **B** - 탭 패널, 확장/축소
- **C** - 탭 패널, 현재 선택
- **D** - 행 수 필드
- **E** - 설정 단추
- **F** - 필드 표시 단추
- **G** - 다운로드 단추

### 비주얼리제이션 머리글

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>수행할 동작</th><th>키 입력</th></tr></thead><tbody><tr><td>비주얼리제이션(viz)으로 포커스 이동</td><td>대시보드 또는 통합 문서 안에서 Enter 키 누르기</td></tr><tr><td>포커스를 비주얼리제이션에 두고 왼쪽, 오른쪽 또는 맨 아래 머리글로 이동</td><td>화살표 키</td></tr><tr><td>머리글로 이동</td><td>Enter</td></tr><tr><td><p>단일 머리글 또는 중첩된 머리글 안에서 이동</p></td><td>화살표 키</td></tr><tr><td>머리글 하이라이트 켜기/끄기 전환</td><td>스페이스바</td></tr><tr><td>머리글에서 나가기</td><td>Esc</td></tr></tbody></table>

### 예: Tableau Cloud 또는 Tableau Server에서 뷰 이동

이 예에서는 키보드 탐색을 사용하여 뷰에서 이동하고 뷰와 상호 작용하는 방법을 보여 줍니다.

1. Tab 키를 눌러 포커스를 비주얼리제이션으로 이동합니다.
    
    **참고:**콘텐츠로 건너뛰기 단추를 사용하면 탐색 패널 및 툴바를 건너뛸 수 있습니다.뷰 페이지로 바로 이동하려면 Enter 키를 눌러 콘텐츠로 건너뛰기를 선택합니다.
    
    ![콘텐츠로 건너뛰기 단추](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/Skip_to_content.png)
    
    **참고:** 여러 시트 탭이 있는 통합 문서에서 Tab 키를 눌러 포커스를 탭 패널로 이동하고 화살표 키를 사용하여 탭 간에 포커스를 이동합니다.그런 다음 Enter 키 또는 스페이스바를 눌러 특정 시트를 엽니다.
    
    ![포커스가 비주얼리제이션에 있음을 나타내는 비주얼리제이션 주위의 파란색 테두리](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_vizfocus.png)
    
    이 이미지에서는 시트의 비주얼리제이션 영역을 보여 줍니다.파란색 테두리는 포커스를 나타냅니다.
2. Tab 키를 눌러 뷰의 필터 및 범례로 이동합니다.
    
    필터 설정을 변경하려면 Tab 키를 눌러 포커스를 필터로 이동한 다음 화살표 키를 눌러 항목 간을 이동합니다.
    
    - 스페이스바를 눌러 항목 선택을 전환합니다.
    - 드롭다운 필터의 경우 Enter 키를 눌러 필터 변경 내용을 적용합니다.변경 내용을 기본 설정을 되돌리려면 Esc 키를 누릅니다.
    
    범례 항목을 하이라이트하려면 Tab 키를 눌러 포커스를 범례로 이동한 다음 화살표 키를 눌러 항목 간을 이동합니다.
    
    - 스페이스바를 눌러 항목 선택을 전환합니다.
        
        **참고**: 범례 항목 텍스트를 대비를 높여 표시하려면 개별 범례 항목을 선택한 다음 하이라이트 설정 및 해제 간을 전환합니다.
    - 뷰에서 선택한 범례 항목을 하이라이트하려면 Enter 키를 누릅니다.하이라이트를 해제하려면 Enter 키를 다시 누릅니다.
    - 모든 항목 선택을 지우려면 Esc 키를 누릅니다.
    
    범례 및 필터의 키 입력 옵션 목록에 대해서는 이 문서의 시작 부분에 있는 키 입력 표를 참조하십시오.
3. 화면 읽기 프로그램으로 읽을 수 있는 기초 데이터에 액세스하려면 Tab 키를 눌러 포커스를 비주얼리제이션 영역으로 이동한 다음 Enter 키를 누릅니다.
    
    **참고**: 화면 읽기 프로그램에 Enter 키와 함께 몇 가지 수정자 키(Shift, Ctrl, Alt, Cmd) 조합이 필요할 수 있습니다.자세한 내용은 화면 읽기 프로그램의 설명서를 참조하십시오.
    
    ![포커스가 비주얼리제이션에 있음을 나타내는 비주얼리제이션 주위의 파란색 테두리](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_viewfocus.png)
    
    새 브라우저 창에 **데이터 보기** 창이 열립니다.
    
    ![데이터 보기 창의 요약 탭에 표시되는 예제 테이블](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_viewdata_summary.png)
    
    데이터 보기 창에서 포커스는 데이터 그리드의 첫 번째 셀에 있습니다.화살표 키를 사용하여 데이터 그리드 안의 셀로 포커스를 이동합니다.
    
    셀에 포커스를 두고 Enter 키를 눌러 컨텍스트 메뉴를 열고 열을 이동하거나 정렬하거나 제거합니다.
    
    ![데이터 보기 창의 요약 탭에 표시되는 예제 테이블과 컨텍스트 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_viewdata_columncontext.png)
    
    포커스를 탭 패널로 이동하려면 Tab 키를 누릅니다.Enter 키를 눌러 패널을 확장하거나 축소합니다.
    
    테이블 안에 표시된 데이터를 변경하려면 Tab 키를 눌러 탭 패널 안에서 포커스를 이동합니다.화살표 키를 사용하여 특정 데이터 테이블로 포커스를 이동하고 Enter 키를 누릅니다.
    
    Tab 키를 눌러 포커스를 행 수 필드로 이동합니다.행 수를 편집하려면 원하는 행 수를 입력하고 Enter 키를 누릅니다.
    
    Tab 키를 눌러 포커스를 설정 단추로 이동합니다.Enter 키를 눌러 별칭을 표시하거나 Enter 키를 다시 눌러 별칭을 숨깁니다.
    
    Tab 키를 눌러 포커스를 필드 표시 단추로 이동합니다.Enter 키를 눌러 데이터 원본의 필드 목록을 표시합니다.화살표 키를 사용하여 포커스를 각 필드명으로 이동합니다.Enter 키를 눌러 데이터 그리드의 필드 선택을 전환합니다.
    
    ![데이터 보기 창의 요약 탭에 표시되는 예제 테이블과 필드 표시 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/access_viewdata_showfields.png)
    
    Tab 키를 눌러 포커스를 다운로드 단추로 이동합니다.Enter 키를 누릅니다.사용자 지정된 데이터가 포함된 CSV 파일이 브라우저에 다운로드됩니다.
    
    **참고:** 사용 중인 웹 브라우저에 따라 다운로드된 파일을 열 때 다른 키 조합이 필요할 수 있습니다.웹 브라우저의 설명서를 참조하십시오.
    
    ALT+F4(Windows) 또는 Cmd+W(Mac OS) 키를 눌러 데이터 보기 창을 닫습니다.
4. 툴바에서 단추에 액세스하려면 Tab 키를 사용하여 툴바 영역으로 포커스를 이동한 다음 오른쪽 화살표를 사용하여 다음 툴바 단추로 이동합니다.
    
    Enter 키를 눌러 툴바의 댓글 단추를 활성화합니다.
    
    댓글 추가 필드에 댓글을 입력합니다.댓글에 스냅샷을 추가하려면 Tab 키를 눌러 포커스를 스냅샷 단추로 이동합니다.Enter 키를 눌러 스냅샷을 추가합니다.Tab 키를 눌러 포커스를 게시 단추로 이동합니다.Enter 키를 눌러 댓글을 추가합니다.
    
    Tab 키를 눌러 단추 창에서 창 종료를 비롯한 옵션 사이를 이동합니다.

## 콘텐츠 관리

다음 키보드 상호 작용을 사용하여 Tableau Server 또는 Tableau Cloud에서 콘텐츠를 관리합니다.

### 즐겨찾기 또는 모음 구성

자신의 즐겨찾기 페이지 또는 모음에서 콘텐츠가 그리드 뷰에 표시될 때 항목을 이동할 수 있습니다.항목을 정렬하는 순서는 정렬 기준 메뉴 아래에 사용자 지정 순서로 표시됩니다.자세한 내용은 [즐겨찾기 표시](https://help.tableau.com/current/pro/desktop/ko-kr/favorites.htm)를 참조하십시오.

| 수행할 동작 | 키 입력 |
| --- | --- |
| 항목 선택 | Windows: Alt+위쪽 화살표 Mac OS: Option+위쪽 화살표 |
| 왼쪽으로 항목 이동 | 왼쪽 화살표 |
| 오른쪽으로 항목 이동 | 오른쪽 화살표 |
| 이동 실행 취소 | Esc 또는 Tab |
| 항목 놓기 | Windows: Alt+아래쪽 화살표 Mac OS: Option+아래쪽 화살표 |

## Tableau Pulse와의 상호 작용

### Tableau Pulse 정의 편집

Tableau Pulse에서 메트릭 정의를 만들거나 편집할 때 키보드를 사용하여 단계 내에서 탐색하고 단계를 건너뛸 수 있습니다.

![Tableau Pulse 정의 단계](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/pulse_edit_definition_stepper.png)

| 수행할 동작 | 키 입력 |
| --- | --- |
| 단계 목록에서 다음 단계로 이동 | 오른쪽/아래 |
| 단계 목록에서 이전 단계로 이동 | 왼쪽/위 |
| 선택한 단계 열기 | Enter |
| 단계 목록으로 돌아가기 | Esc |
| 저장 또는 다음 단추로 건너뛰기 | Windows: Ctrl+Shift+Enter  
Mac OS: Cmd+Shift+Enter |
| 취소 단추로 건너뛰기 | Windows: Ctrl+Shift+Backspace  
Mac OS: Cmd+Shift+Delete |
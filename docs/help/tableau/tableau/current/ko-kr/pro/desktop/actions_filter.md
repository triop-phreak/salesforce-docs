---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c68e7b0992d9a7351c75a90f7f5d8df3ad85b77c02dd53ad961ea7aceb274da
title: 필터 동작
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aae2a89bdd4e37d61aa88a3acdecf0161b4f278b4c5a5e2755a22f6ea116b206
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 필터 동작

필터 작업은 워크시트 간에 정보를 보냅니다. 일반적으로 필터 작업은 선택한 마크의 정보를 관련 정보가 표시된 다른 시트로 보냅니다. 필터 작업은 백그라운드에서 관련 원본 필드의 데이터 값을 대상 시트에 필터로 보냅니다.

예를 들어 주택 매매 가격을 표시하는 뷰가 있다고 가정합니다. 특정 주택을 선택하는 경우 필터 동작을 사용하면 매매 가격과 면적을 기준으로 비교 가능한 모든 주택을 다른 뷰에 표시할 수 있습니다.

**작업의 실제 예제를 보려면 동영상을 시청하십시오. 필터 작업은 2:20 마크에서 다뤄집니다.** 이 동영상에서 이전 버전의 UI가 사용되며 다운로드할 수 있는 통합 문서가 없지만 내용은 여전히 유용합니다.

## 필터 동작 만들기 또는 편집

1. 다음 중 하나를 수행합니다.
    
    - 워크시트에서 워크시트 \> 동작을 선택합니다.
    - 대시보드에서 대시보드 > 작업을 선택합니다.
        
        대시보드 시트의 드롭다운 메뉴에서 필터로 사용을 선택할 수도 있습니다. 동작 대화 상자에서 이 방식으로 만들어진 동작의 기본 이름에는 "생성됨"이 나타납니다.
        
        ![차트를 필터로 사용하는 옵션이 있는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/filter_actions1.png)
2. 동작 대화 상자에서 동작 추가를 클릭하고 필터를 선택합니다. 또는 기존 동작을 선택하고 편집을 선택합니다.
    
    ![시트에 동작을 추가, 편집, 제거하는 옵션이 있는 동작 창입니다. 동작 추가 메뉴가 확장되어 있고 필터 옵션이 선택되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/filteraction1.png)
3. 동작의 이름을 지정합니다.
    
    ![필터 이름이 있는 필터 동작 추가 대화 상자의 일부입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/filteraction2.png)
    
    **팁:** 도구 설명 메뉴에서 동작을 열려는 경우 사용자가 동작의 목적을 이해할 수 있도록 설명적인 이름을 사용하십시오. 이름 상자 오른쪽에 있는 메뉴에서 [선택한 필드의 값에 따라 채워지는 변수를 삽입](https://help.tableau.com/current/pro/desktop/ko-kr/actions_fieldvalues_names.htm)할 수 있습니다.
4. 원본 시트 또는 데이터 원본을 선택합니다. 데이터 원본 또는 대시보드를 선택할 때 동작을 열 관련 시트를 선택할 수 있습니다.
    
    ![원본 시트 옵션이 하이라이트된 필터 동작 추가 대화 상자의 일부입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/filteraction3.png)
5. 작업을 실행하는 방법을 지정합니다.
    
    - 마우스오버 - 뷰에서 마크를 마우스오버하면 실행됩니다.
    - 선택 - 뷰에서 마크를 클릭하면 실행됩니다. 여러 마크가 선택되어 있을 때 동작이 실행되지 않게 하려면 단일 선택만 해당도 선택합니다.
    - 메뉴 - 뷰의 마크를 마우스 오른쪽 단추로 클릭(Windows)하거나 Control 클릭(macOS)한 다음 도구 설명 메뉴에서 옵션을 클릭하면 실행됩니다.
6. 대상 시트를 선택합니다. 대시보드를 선택하는 경우 대시보드 안에서 하나 이상의 시트를 선택할 수 있습니다.
    
    ![필터 동작 추가 대화 상자의 대상 시트 섹션입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/filteraction5.png)
7. 뷰에서 선택을 취소할 때 수행할 작업을 지정합니다.
    
    - **필터 유지** - 필터링된 결과를 대상 시트에 계속 표시합니다. (웹 작성 모드에서는 이 레이블이 필터링된 값 유지입니다.)
    - **모든 값 표시** - 모든 값을 포함하도록 필터를 변경합니다.
    - **모든 값 제외** - 모든 값을 제외하도록 필터를 변경합니다. 이 옵션은 다른 시트에서 값이 선택된 경우 일부 시트만 표시하는 대시보드를 작성하는 경우에 유용합니다.
8. 대상 시트에 표시할 데이터를 지정합니다. 모든 필드 또는 선택한 필드를 필터링할 수 있습니다.
9. 선택한 필드를 고른 경우 원본 필드 열의 드롭다운 메뉴를 클릭하고 필드를 선택합니다. 그런 다음 대상 데이터 원본과 필드를 선택합니다.
    
    ![원본 필드, 대상 데이터 원본, 대상 필드에 대한 열이 있는 테이블입니다. 테이블의 빈 셀이 하이라이트되어 있고 '추가하려면 클릭'이라는 텍스트가 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/filteraction_web.png)
    
    **참고**: USERNAME() 같은 [사용자 함수](https://help.tableau.com/current/pro/desktop/ko-kr/functions_functions_user.htm)에 의존하는 필터 동작은 [행 수준 보안](https://help.tableau.com/current/pro/desktop/ko-kr/publish_userfilters.htm)이 데이터에 대한 액세스를 제한하기 때문에 작동하지 않습니다.

## 사용 가능한 대상 필드 이해

필터 추가 대화 상자에서 대상 필드 드롭다운 목록에 제공되는 필드는 원본 필드의 데이터 유형으로 제한됩니다. 예를 들어 원본에서 텍스트 필드를 선택하는 경우 텍스트 필드만 대상으로 사용할 수 있습니다.

관계형 데이터 원본에 연결된 경우필드명이 일치하지 않아도 데이터 원본 간에 시트 링크를 추가할 수 있습니다. 예를 들어 한 데이터 원본에 Latitude(위도) 필드가 있고 다른 데이터 원본에 Lat 필드가 있는 경우 필터 추가 대화 상자의 드롭다운 목록을 사용하여 이들 필드를 연결할 수 있습니다. 다차원 데이터 원본을 사용하는 경우 대상 시트에서 원본 시트와 동일한 데이터 원본을 사용해야 하고 원본 필드와 대상 필드가 일치해야 합니다. Tableau에서 다차원 데이터 원본은 Windows에서만 지원됩니다.
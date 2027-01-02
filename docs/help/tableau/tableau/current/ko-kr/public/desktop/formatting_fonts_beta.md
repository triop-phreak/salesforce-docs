---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 580286d3ec0d913ab27ce15dc2772560784479b3d44771144853962ba2a707a3
title: 텍스트 서식 지정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/formatting_fonts_beta.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/formatting_fonts_beta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a618d7edbd7c548ffc342cceea6c9e920f7061527d0635d177137ca1c21a3ca4
description: Format text including fonts, alignment, tooltips, titles, and captions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 텍스트 서식 지정

올바른 글꼴 선택을 통해 비주얼리제이션을 크게 개선할 수 있습니다. 글꼴의 크기, 위치, 색상 또는 방향을 변경할 때 Tableau는 텍스트에 대한 다양한 사용자 지정 옵션을 제공합니다.

이 수준에서 서식을 변경하면 작업하는 뷰에만 변경 사항이 적용됩니다. 통합 문서의 모든 뷰에 적용되는 변경을 수행하는 방법을 확인하려면 [통합 문서 수준에서 서식 지정](https://help.tableau.com/current/public/desktop/ko-kr/formatting_workbook.htm)을 참조하십시오.

워크시트 수준 서식 설정에 액세스하려면 서식 메뉴를 선택한 다음 뷰에서 서식을 지정할 부분(글꼴 또는 테두리)을 선택합니다.

> [!TIP]
> 
> **팁**: 이 내용은 텍스트 서식에만 적용됩니다. 텍스트 내용을 조작해야 하는 경우 [문자열 함수](https://help.tableau.com//current/pro/desktop/ko-kr/functions_functions_string.htm "Tableau 도움말의 문자열 함수 링크")를 참조하십시오.

## 글꼴 서식

Tableau Server 또는 Tableau Cloud에서 작업하는 경우 서식을 선택한 다음 메뉴에서 서식을 지정할 요소를 선택합니다. 개별 제목, 캡션, 범례, 필터 및 집합, 하이라이터 및 매개 변수의 서식을 지정할 수 있습니다. 서식 메뉴에서 워크시트 서식 지우기를 사용할 수도 있습니다.

Tableau Desktop에서 작업하는 경우 서식 > 글꼴을 선택합니다. 글꼴 서식 제어판이 열립니다. 이 제어판을 사용하여 뷰의 텍스트를 사용자 지정할 수 있습니다.

워크시트

워크시트 수준에서 글꼴을 편집하면 변경 내용이 머리글 및 도구 설명 필드를 제외한 뷰의 모든 텍스트 필드에 적용됩니다.

참고: Tableau는 워크시트 서식을 새로운 기본값으로 취급하며 다른 필드(제목, 패널 또는 머리글)를 변경하면 워크시트 서식이 재정의됩니다.

![워크시트의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_worksheet.gif)

패널

여기에서 글꼴을 조정하면 Tableau가 비주얼리제이션 결과를 표시하는 패널 보기에 적용됩니다.  
![패널의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_pane-.gif)  

헤더

뷰에서 머리글의 글꼴을 조정하려면 이 옵션을 선택합니다. 머리글은 비주얼리제이션에 사용된 차원을 표시합니다.

![머리글의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_header.gif)

도구 설명

여기에서 글꼴을 조정하면 뷰의 마크를 마우스오버하면 팝업되는 필드인 도구 설명의 모든 텍스트에 변경 내용이 적용됩니다. 도구 설명의 필드를 보다 세밀하게 제어하려면 [텍스트 서식 지정](#Format_tooltips)을 참조하십시오.

![도구 설명의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_tooltip.gif)

제목

제목의 모양을 빠르게 조정하려면 이 서식 지정 옵션을 선택합니다. 자세한 내용은 [텍스트 서식 지정](#Format_titles,_captions,_and_legend_titles)을 참조하십시오.

![제목의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_title.gif)

총계 패널

패널 수준에서 총계에 대한 글꼴을 조정하면 소계와 총합계가 모두 변경됩니다. 총계 설정에 대한 자세한 내용은 [비주얼리제이션에서 총계 표시](https://help.tableau.com/current/public/desktop/ko-kr/calculations_totals_grandtotal_turnon.htm)를 참조하십시오.

![총계 패널의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_Total_pane.gif)

총계 머리글

머리글에서 총계에 대한 글꼴을 조정하면 뷰의 총계 및 총합계 레이블의 모양이 바뀝니다.

![총계 머리글의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_total_header.gif)

총합계 패널

뷰에서 총합계 결과의 글꼴을 조정하려면 이 옵션을 선택합니다.

![총합계 패널의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_grandtotal_pane.gif)

총합계 머리글

뷰에서 총합계 레이블의 글꼴을 조정하려면 이 옵션을 선택합니다.

![총합계 머리글의 글꼴을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_grandtotal_header.gif)

행 및 열 텍스트 서식 지정

행 및 열 선반 모두에 차원이 있는 경우 서식 지정 패널의 행 및 열 탭을 통해 글꼴 서식을 독립적으로 지정할 수 있습니다.

![행과 열 글꼴을 서식 지정하는 옵션이 있는 글꼴 서식 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/format_fonts_rows_columns.png)

글꼴 서식 옵션은 머리글, 총계 및 총합계 선택 항목으로 제한됩니다.

## 텍스트 맞춤 서식

Tableau에서는 시각화를 위한 최상의 방법을 사용하여 뷰에서 텍스트 맞춤을 결정하지만 텍스트 맞춤을 사용자 지정할 수도 있습니다. 예를 들어 머리글 텍스트의 방향을 변경하여 텍스트를 세로(위)가 아닌 가로(기본값)로 만들 수 있습니다.

텍스트 맞춤 서식을 지정하려면 서식 \> 맞춤을 선택하여 텍스트 맞춤 패널을 엽니다.

![글꼴 맞춤을 서식 지정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_alignment2.gif)  

각 텍스트 영역에 대해 다음과 같은 맞춤 옵션을 지정할 수 있습니다.

**가로** - 텍스트를 왼쪽, 오른쪽 또는 가운데에 맞출지를 제어합니다.

**세로 맞춤** - 텍스트를 위쪽, 가운데 또는 아래쪽에 맞출지를 제어합니다.

**방향** - 가로(기본값), 위 아래(위로) 또는 아래 위(아래로) 방향으로 텍스트를 회전합니다.

**줄 바꿈** - 긴 머리글을 축약할지 아니면 다음 라인으로 줄 바꿀지를 제어합니다. 비주얼리제이션의 텍스트 마크는 제어하지 않습니다.

참고: 텍스트가 한 줄을 넘을 정도로 길지 않을 경우 줄 바꿈 설정이 효과가 없습니다. 이런 경우 양쪽 화살표가 나타날 때까지 셀 위에 커서를 올려 놓은 후 클릭하고 끌어서 셀 크기를 확대할 수 있습니다.

Tableau는 줄 바꿈을 시작하거나 끝낼 때 지역 표준을 준수합니다.

## 도구 설명 서식

도구 설명은 뷰에서 하나 이상의 마크를 마우스오버할 때 나타나는 세부 정보입니다. 도구 설명도 빠르게 선택 항목을 필터링 또는 제거하거나, 값이 동일한 마크를 선택하거나, 기초 데이터를 볼 수 있는 편리한 도구를 제공합니다. 정적 텍스트와 동적 텍스트를 모두 포함하도록 도구 설명을 편집할 수 있습니다. 자동 도구 설명에 포함되는 필드를 수정할 수도 있습니다.

**도구 설명을 편집하려면**

1. 워크시트 > 도구 설명을 선택합니다. 도구 설명은 각 시트에 대해 지정되며, 도구 설명 편집 대화 상자 맨 위에 있는 서식 도구를 사용하여 서식을 지정할 수 있습니다. 대화 상자 맨 위에 있는 삽입 메뉴를 사용하여 필드 값, 시트 속성 등의 동적 텍스트를 추가할 수 있습니다.
    
    ![도구 설명 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/richtext2.png)
2. 도구 설명 편집 대화 상자 맨 위에 있는 서식 도구를 사용합니다.
3. (선택 사항) 대화 상자 맨 위에 있는 삽입 드롭다운 목록을 사용하여 필드 값, 시트 속성 등의 동적 텍스트를 추가할 수 있습니다.
    
    삽입 메뉴의 모든 필드 옵션은 뷰에 사용된 모든 필드명과 값을 추가합니다. 모든 필드 매개 변수를 삽입하면 뷰를 변경할 때 도구 설명이 업데이트됩니다. 모든 필드 옵션을 사용하여 필드를 제외할 수도 있습니다.
4. (선택 사항) 도구 설명에 필터링과 뷰 데이터 옵션을 나타나게 하려면 명령 단추 포함 옵션을 선택합니다. 예를 들어 명령 단추를 포함할 때 도구 설명의 하단에 유지, 제외 및 뷰 데이터 단추가 추가됩니다. 이들 명령 단추는 Tableau Desktop에서, 그리고 뷰가 웹에 게시되거나 이동 기기에 보여질 때에도 사용 가능합니다.
5. (선택 사항) 범주로 선택 허용 확인란을 선택하면 도구 설명에서 불연속형 필드를 클릭하여 뷰에서 값이 동일한 마크를 선택할 수 있습니다. 자세한 내용은 [도구 설명](https://help.tableau.com/current/public/desktop/ko-kr/view_parts.htm#Tooltips)을 참조하십시오.

## 워크시트 제목, 캡션 및 범례 제목 편집

1. 다음 작업 중 하나를 수행합니다.
    
    - Tableau Server 또는 Tableau Cloud에서 변경하려는 항목을 두 번 클릭합니다.
    - Tableau Desktop에서 변경하려는 항목을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 <항목> 편집(예: 제목 편집)을 선택합니다.
    - 워크시트에서 제목을 마우스오버하고 오른쪽에 있는 드롭다운 화살표를 클릭한 후 상황에 맞는 메뉴에서 제목 편집 또는 캡션 편집을 선택합니다.
2. 편집 대화 상자에서 텍스트를 수정하고 글꼴, 크기, 스타일, 색상 및 맞춤 서식을 지정합니다. 삽입 메뉴를 사용하여 시트 속성 및 필드 값과 같은 동적 텍스트를 추가할 수 있습니다. **확인**을 클릭합니다.
    
    ![시트 이름을 편집할 수 있는 텍스트 필드가 있는 '제목 편집'이라는 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/title3.png)
    
    제목을 기본값으로 재설정하려면 재설정을 클릭합니다.
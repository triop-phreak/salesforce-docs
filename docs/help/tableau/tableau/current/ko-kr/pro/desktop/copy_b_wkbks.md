---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86271a1d851cf27013987e8dc4d0214882f24a038cd2667ac24204f0c642145f
title: 통합 문서 간 시트 및 데이터 원본 복사
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/copy_b_wkbks.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/copy_b_wkbks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3dbeb00e1705ec5798eaa6beaa45f4119ad3f38b9f255ad0b1d42ace67374559
description: Copy and paste or import sheets and data sources between workbooks in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 통합 문서 간 정보 복사

Tableau Desktop에서는 통합 문서 간에 개별 시트, 대시보드 및 스토리를 복사하고 붙여 넣을 수 있습니다(웹 작성에서는 불가). 이 기능을 사용하면 분석을 손쉽게 복사하고 데이터 원본을 다른 통합 문서로 이식할 수 있습니다. 전체 통합 문서를 현재 통합 문서로 가져오는 것도 가능합니다.

## 선택한 시트로 복사 또는 저장되는 내용

선택한 시트를 복사, 저장 또는 내보내면 해당 시트에 사용된 데이터 원본도 복사됩니다. 여기에는 모든 계산, 매개 변수, 집합 등이 포함됩니다. 사용자 지정 모양 및 색상도 포함됩니다. 복사하는 시트가 대시보드 또는 스토리인 경우 해당 대시보드에 사용된 모든 시트도 표시 여부와 관계없이 복사됩니다.

사용자 지정 색상과 모양은 복사되거나 가져온 시트에서 사용할 수 있지만 Tableau 리포지토리에 추가되지는 않습니다. 다른 통합 문서에서 이러한 특성을 유지하려는 경우 [사용자 지정 색상표 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/formatting_create_custom_colors.htm) 및 [사용자 지정 모양 사용](https://help.tableau.com/current/pro/desktop/ko-kr/viewparts_marks_markproperties.htm#use-custom-shapes)을 참조하십시오.

시트 간에 서식을 복사하려는 경우 [워크시트 서식 복사 및 붙여넣기](https://help.tableau.com/current/pro/desktop/ko-kr/formatting_worksheet.htm#copy-and-paste-worksheet-formatting)를 참조하십시오.

## Tableau가 중복 항목을 처리하는 방법

다른 통합 문서의 시트를 붙여 넣거나 가져올 때 일부 항목이 이미 대상 통합 문서에 존재하거나 일부 항목의 이름이 이 두 통합 문서 모두에서 동일한 경우가 있습니다. 데이터 패널에 계산 등 정확히 중복되는 항목이 있으면 해당 항목을 대상 통합 문서로 붙여 넣거나 가져오지 않습니다. 그러나 데이터 패널에 있는 항목이 이름은 같지만 다르게 정의된 경우 Tableau는 이를 가져온 다음 이름을 바꿉니다.

또한 Tableau는 이름만 동일한지, 아니면 이름과 콘텐츠가 동일한지에 관계없이 이름이 중복된 시트 및 데이터 원본을 붙여 넣거나 가져오고 새 복사본의 이름을 바꿉니다.

## 통합 문서 간에서 시트 복사 및 붙여넣기

시트 복사 및 붙여넣기는 여러 통합 문서의 정보를 통합하거나 새 통합 문서를 만들 때 사용할 수 있는 간단한 방법입니다. 데이터 원본을 사용하는 모든 시트가 아닌 단일 시트의 [데이터 원본을 바꾸는 것](https://help.tableau.com/current/pro/desktop/ko-kr/connect_basic_replace.htm)도 유용한 해결 방법입니다. 탭으로 구분된 시트 뷰, 슬라이드 뷰 또는 시트 정렬 도구 뷰에서 하나 이상의 시트를 복사할 수 있습니다. 여러 시트를 선택하려면 Shift 또는 Ctrl 키를 누른 채로 클릭합니다.

슬라이드 뷰를 사용하여 워크시트를 복사하고 붙여 넣으려면 다음을 수행합니다.

1. 통합 문서를 열고 상태 표시줄에서 슬라이드 뷰 단추를 클릭합니다.
    
    ![상태 표시줄의 슬라이드 뷰 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/copy_b_wkbks_paste2_10.0.png)
2. 복사할 시트의 축소판을 선택하고 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)한 다음 복사를 선택합니다.
    
    ![시트 축소판 이미지의 상황에 맞는 메뉴에 복사 옵션이 표시되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/copy_b_wkbks_paste1_10.0.png)
    
    정보가 통합 문서의 파일 형식(.twb 또는 .twbx)으로 복사됩니다.
3. 대상 통합 문서를 열거나 새 통합 문서를 만듭니다. 시트의 탭을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 붙여넣기를 선택합니다.
    
    붙여 넣은 시트는 기존 워크시트, 대시보드 및 스토리 뒤에 배치됩니다.  
      
    
    **참고:** 활성 시트가 스토리인 경우 붙여넣기 옵션을 사용할 수 없습니다.
4. 변경 내용을 저장합니다.

## 통합 문서 간에 시트 내보내기 및 가져오기

대형 통합 문서에서 정보의 일부를 추출하여 독립형 파일로 관리하려는 경우 선택한 시트를 새 통합 문서로 내보내거나 저장할 수 있습니다. 그런 다음 해당 통합 문서를 기존 통합 문서로 가져와서 시트와 기타 개체를 기존 통합 문서에 통합할 수 있습니다.

**참고:** 다음 단계는 Tableau 통합 문서 간에 작업을 공유하는 방법을 설명합니다. 또한 Tableau 외부에서 사용할 수 있도록 뷰를 내보낼 수 있습니다. 자세한 내용은 [Tableau Desktop에서 다른 응용 프로그램으로 뷰 내보내기](https://help.tableau.com/current/pro/desktop/ko-kr/save_export_image.htm)를 참조하십시오.

1. 새 파일로 내보낼 시트가 포함된 통합 문서를 엽니다.
2. 탭으로 구분된 워크시트, 슬라이드 뷰 또는 또는 시트 정렬 도구 뷰를 사용하여 시트 탭 또는 축소판 뷰를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)한 다음 내보내기를 선택하여 단일 시트를 내보냅니다. 여러 시트를 선택하려면 Shift 또는 Ctrl 키를 누른 채로 클릭합니다.
3. 다른 이름으로 저장 대화 상자에서 저장할 파일 형식(.twb 또는 .twbx)을 지정하고, 새 통합 문서 파일에 대한 위치를 선택하고, 해당 파일의 이름을 지정하고, 저장을 클릭합니다.

![워크시트의 상황에 맞는 메뉴에 내보내기 옵션이 표시되어 있습니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/copy_b_wkbks_export1_10.0.png)

## 전체 Tableau 통합 문서 가져오기

선택한 시트를 새 통합 문서(.twb) 파일로 저장하거나 내보낸 다음 해당 정보를 다른 통합 문서로 가져올 수 있습니다.

1. 기존 통합 문서를 열고 파일 > 통합 문서 가져오기를 선택합니다.
2. 다른 통합 문서에서 저장한 시트가 포함된 통합 문서를 선택하고 열기를 클릭합니다.

다음 이미지에서는 기존 통합 문서의 시트와 이름이 같은 시트가 포함된 통합 문서를 가져온 결과를 보여 줍니다. Tableau에서는 가져온 시트의 이름 다음에 숫자가 추가됩니다.

![시트 이름 뒤에 숫자가 있으면 기존 통합 문서의 시트와 같은 이름의 시트가 포함된 통합 문서를 가져왔음을 나타냅니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/copy_b_wkbks_import1_10.0.png)
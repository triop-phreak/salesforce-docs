---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51ef25ccab190b39566d09ba0d532f4d7e62c8d969f3423ed1eebae530d2ace6
title: 대시보드에 대한 시트 선택 메뉴 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d28b4aebe3636f1341323ce6841e1c7d4aea1cd8148737690b4a9e18e0b12e37
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드에 대한 시트 선택 메뉴 만들기

매개 변수와 계산된 필드의 조합을 사용하면 사용자가 개별 뷰를 선택하여 대시보드를 해당 뷰로 채우도록 자동으로 확장할 수 있는 드롭다운 메뉴를 만들 수 있습니다.

**팁:** 단일 메뉴가 아닌 별도의 단추를 사용하여 시트를 표시하려면 대신 [표시/숨기기 단추](https://help.tableau.com/current/public/desktop/ko-kr/dashboards_create.htm#Show)를 사용합니다. 각 단추가 별도의 개체를 표시하지만 이것이 훨씬 간단한 접근 방식입니다. 대시보드는 그대로 두고 완전히 다른 시트를 열려면 [탐색 개체](https://help.tableau.com/current/public/desktop/ko-kr/dashboards_create.htm#Add)를 사용합니다.

![전체, 맵, 막대 차트, 라인 차트에 대한 옵션이 표시되는 뷰 선택 드롭다운입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CreatingSheetSelector_Main.png)

1. 개별 워크시트에서 왼쪽에 있는 데이터 패널의 빈 영역을 마우스 오른쪽 단추로 클릭하고 **매개 변수 만들기**를 선택합니다.
    
    ![워크시트에서 매개 변수를 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sheet_selector_parameter.png)
2. 매개 변수 만들기 대화 상자에서 다음을 수행합니다.
    
    - 메뉴 위에 나타날 이름(예: **뷰 선택**)을 입력합니다.
    - 데이터 유형에 대해 **문자열**을 선택합니다.
    - 허용 가능한 값에 대해 목록을 선택합니다.
    - 값 목록 아래에서 첫 번째 값으로 **전체**를 입력한 다음 대시보드에 있는 각 뷰의 이름을 값으로 추가합니다.
        
        ![이름 필드가 표시된 매개 변수 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CreatingSheetSelector_Parameter.png)
3. **확인**을 클릭합니다.
4. 아무 시트에서나 왼쪽에 있는 데이터 패널의 빈 영역을 마우스 오른쪽 단추로 클릭하고 **계산된 필드 만들기**를 선택합니다.
5. 계산에 쉽게 알 수 있는 이름을 지정합니다(예: 시트 표시). 수식 텍스트 상자에 위에서 만든 매개 변수의 이름을 입력합니다. 그런 다음 확인을 클릭합니다.
    
    ![계산의 유효성을 확인하는 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CreatingSheetSelector_CalcParameter.png)
6. 대시보드에 추가할 시트를 열고 새 계산을 필터 선반에 끌어 놓습니다. 그런 다음 필터 대화 상자에서 다음을 수행합니다.
    
    - **사용자 지정 값 목록**을 선택합니다.
    - 텍스트 상자에 **전체**를 입력하고 **항목 추가** 단추를 클릭합니다.
    - 텍스트 상자에 현재 뷰의 이름(예: “맵”)을 입력하고 **항목 추가** 단추를 클릭합니다.
    
    작업을 마쳤으면 확인을 클릭합니다.
    
    ![사용자 지정 값 목록을 만들기 위한 항목 추가 아이콘이 표시된 필터 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CreatingSheetSelector_FilterBarChart.png)
7. 대시보드에 추가할 모든 시트에 대해 6단계를 반복합니다.
8. **대시보드** > **새 대시보드**를 선택합니다.
9. 왼쪽 아래에 있는 개체 섹션에서 **세로** 또는 가로 레이아웃 컨테이너를 대시보드에 끌어 놓습니다.
    
    ![대시보드로 개체를 끌어 놓습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sheet_selector_layout_container.png)
10. 이제 각 시트를 짙은 파란색 외곽선으로 식별되는 레이아웃 컨테이너로 끌어 놓습니다.
    
    ![워크시트를 모두 대시보드로 끌어 놓습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sheet_selector_layout_container_addto.png)
11. 시트 선택기를 표시하려면 뷰 맨 위에 있는 드롭다운 메뉴에서 매개 변수 > \[새 매개 변수 이름\]을 선택합니다.
    
    ![대시보드에 매개 변수를 적용합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/sheet_selector_parameter_apply.png)
12. 선택한 뷰가 대시보드를 채우는지 확인하려면 다음을 수행합니다.
    
    - 각 뷰 맨 위에 있는 드롭다운 메뉴에서 너비 고정이 선택되지 _않은_ 상태인지 확인합니다.
    - 대시보드에서 각 뷰의 제목 영역을 마우스 오른쪽 단추로 클릭하고 제목 숨기기를 선택합니다.

시트 선택기를 사용할 준비가 되었습니다! 유사한 예를 보려면 [매개 변수를 사용하여 대화형 기능이 향상된 뷰 만들기](https://help.tableau.com/current/public/desktop/ko-kr/changing-views-using-parameters.htm)를 참조하십시오.
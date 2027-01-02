---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87e67d41765ffb37d6acc05f1761c720e54b2da00c161c58edde7176e68a007b
title: 대시보드 개체 서식
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/Formatting_Dashboard_Objects.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/Formatting_Dashboard_Objects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5437187f2877e6f84ae45c272b8449c7f4b5c9cec9d0488eb7d05c6acc7babc3
description: Format dashboard objects with padding, borders, background shading, and rounded corners.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드 개체 서식

대시보드 개체에 서식을 지정하여 대시보드를 현대적이고 세련된 모양으로 만들 수 있습니다.여백을 사용하여 대시보드 개체 안팎에 공백을 추가할 수 있습니다.테두리 및 배경 음영을 사용하여 관련 항목을 쉽게 구분하고 그룹화하면 대시보드를 더 쉽게 탐색할 수 있습니다.Tableau 2026.1부터 모퉁이 반경 설정을 사용하여 워크시트, 텍스트 상자 및 이미지와 같은 개별 항목에 둥근 모퉁이를 적용할 수 있습니다.

![둥근 모퉁이가 적용된 대시보드 개체입니다.A: 왼쪽 위 및 오른쪽 위 모퉁이 반경은 12로 설정되고 왼쪽 아래 및 오른쪽 아래 모퉁이 반경은 0으로 설정되어 있습니다.B: 모든 모퉁이가 같고 12로 설정되어 있습니다.C: 모든 모퉁이가 같고 300으로 설정되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_roundedcorners.png)  
둥근 모퉁이가 적용된 대시보드 개체입니다.  
**A:** 왼쪽 위 및 오른쪽 위 모퉁이 반경은 12로 설정되고 왼쪽 아래 및 오른쪽 아래 모퉁이 반경은 0으로 설정되어 있습니다.**B**: 모든 모퉁이가 같고 12로 설정되어 있습니다.**C**: 모든 모퉁이가 같고 300으로 설정되어 있습니다.

![대시보드 컨테이너 주변의 안쪽 여백, 테두리 및 배경색입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dashboard_spacing_concepts.png)  
테두리와 여백이 적용된 대시보드 개체입니다.  
**A**: 바깥쪽 여백, **B**: 파란색 테두리, **C**: 연한 파랑 배경색(음영)이 적용된 안쪽 여백.  

## 대시보드 항목의 둥근 모퉁이 만들기

1. Tableau에서 대시보드를 엽니다.Tableau Desktop을 사용하는 경우 Tableau 버전 2026.1 이상을 사용하는지 확인하십시오.
2. 서식을 지정하려는 대시보드 개체를 선택합니다.
3. 레이아웃 패널에서 모퉁이 반지름 설정을 찾습니다.

드롭다운 메뉴를 확장하고 모퉁이 반지름 값을 입력하거나 화살표를 사용하여 값을 높이거나 낮춥니다.

- 모든 모퉁이에 동일한 반경을 제공하려면 모든 모퉁이 동일을 선택합니다.
- 각 모퉁이에 다른 값을 지정하려면 모든 모퉁이 동일을 선택 취소하고 왼쪽 위, 오른쪽 위, 왼쪽 아래 및 오른쪽 아래 모퉁이에 대해 개별 값을 입력합니다.  
      
    ![왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래에 대한 값을 편집하거나 모든 모퉁이를 동일하게 유지하는 옵션이 있는 모퉁이 반지름 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_cornerradiusmenu.png)
    
    Tableau는 개체의 콘텐츠를 잘라내어 둥근 모퉁이 내에서 유지함으로써 명확한 모양을 만듭니다.

### 둥근 모퉁이를 위한 디자인 팁

- **간결함 유지**: 대부분의 대시보드에서는 모든 개체의 모퉁이 반지름이 적당하고 일관적일 때 가장 보기 좋습니다.
- **컨테이너 확인**: 세로 또는 가로 컨테이너 내에 항목이 있는 경우 해당 항목이 컨테이너의 둥근 모퉁이 모양대로 잘리지 않습니다.컨테이너 내부의 개별 항목에 직접 둥근 모퉁이를 적용해야 합니다.
- **잘린 콘텐츠에 안쪽 여백 추가:** 둥근 모퉁이로 인해 너무 많은 콘텐츠가 잘리는 경우 안쪽 여백을 추가하여 공간을 복원할 수 있습니다.
- **대시보드 수준에서 스타일 우선 지정:** 개체 수준 스타일 대신 대시보드 서식 지정 메뉴를 사용합니다.그러면 전체 레이아웃에서 더 깔끔하고 통일된 모양이 보장됩니다.
- **내보내기 확인**: 대시보드를 PDF 또는 이미지로 내보낼 때 둥근 모퉁이가 브라우저 또는 데스크톱에 표시되는 것과 일치함을 확인합니다.

## 대시보드 항목에 여백 추가

바깥쪽 여백은 대시보드 개체 사이에 공간을 만들어 비주얼리제이션을 시각적으로 분리하고 대시보드를 깔끔하게 정리합니다.

안쪽 여백은 컨테이너의 테두리와 비주얼리제이션 사이에 공간을 만듭니다.이렇게 하면 마크가 잘리거나 테두리가 가려지지 않습니다.

1. Tableau에서 대시보드를 엽니다.
2. 수정하려는 대시보드 개체를 선택합니다.
3. 레이아웃 패널에서 바깥쪽 여백 및 안쪽 여백 설정을 찾습니다.
4. 여백 값을 입력하거나 화살표를 사용하여 값을 높이거나 낮춥니다.

- 모든 변에 동일한 여백을 제공하려면 드롭다운 메뉴를 확장하고 모든 변이 동일을 선택합니다.
- 각 변에 대해 다른 값을 지정하려면 모든 변이 동일을 선택 취소하고 위쪽, 아래쪽, 왼쪽 및 오른쪽에 대해 개별 값을 입력합니다.  
    !['모든 변이 동일' 확인란과 위쪽, 아래쪽, 왼쪽 및 오른쪽 여백에 대한 숫자 입력 필드가 있는 바깥쪽 여백 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_paddingsettings.png)

### 대시보드 항목 간격에 대한 디자인 팁

- **정밀도를 위해 측면 여백 사용자 지정:** '모든 변이 동일'을 선택 취소하여 한 면의 여백을 조정하면 픽셀 단위의 정확도로 개체를 정렬할 수 있습니다.
- **빈틈을 제거하여 매끄럽게 디자인**: 인접하는 항목의 바깥쪽 여백을 0으로 설정하여 레이아웃 요소 간에 통일되고 연속적인 모양을 만듭니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_innerpadding0.png)  
안쪽 여백이 0으로 설정되어 있습니다.  

![안쪽 여백이 50으로 설정된 대시보드 개체입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_innerpadding20_299x390.png)  
안쪽 여백이 50으로 설정되어 있습니다.

![바깥쪽 여백이 모두 0으로 설정되어 나란히 배치된 대시보드 개체입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_outerpadding0.png)  
두 대시보드 개체의 모든 변에서 바깥쪽 여백이 0으로 설정되어 있습니다.

![두 대시보드 개체의 모든 변에서 바깥쪽 여백이 20으로 설정되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_outerpadding20_-_Copy.png)  
두 대시보드 개체의 모든 변에서 바깥쪽 여백이 20으로 설정되어 있습니다.

## 대시보드 항목에 테두리 및 배경 음영 추가

여백은 대시보드에서 항목을 정확한 위치에 배치하는 데 도움이 되고, 테두리 및 배경색은 시각적으로 돋보이는 데 도움이 됩니다.

**참고:** 특정 대시보드 항목의 테두리나 배경색을 변경할 수 없는 경우 [워크시트 수준에서 항목의 서식](https://help.tableau.com/v0.0/pro/desktop/ko-kr/formatting_worksheet.htm)을 변경하십시오.

1. Tableau에서 대시보드를 엽니다.
2. 수정하려는 대시보드 개체를 선택합니다.
3. 레이아웃 패널에서 테두리 및 배경 설정을 찾습니다.
    
    - 원하는 테두리 스타일, 굵기 및 색상을 선택합니다.
    - 원하는 배경색과 불투명도를 선택합니다.
    
    ![테두리 및 배경에 대한 대시보드 레이아웃 서식 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_dashboard_border_background.png)
    
    대시보드 개체의 크기를 조정하고 세련되고 전문적인 대시보드를 만드는 방법에 대해 자세히 알아보려면 [대시보드 크기 및 레이아웃](https://help.tableau.com/v0.0/pro/desktop/ko-kr/dashboards_organize_floatingandtiled.htm)을 참조하십시오.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1232d54bdc3cabda2365860fb4f5e32a37cd1750c92984897a7cf0271eb80204
title: 별칭을 만들어 뷰의 멤버 이름 바꾸기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2069adc227876d4c7529b1da04fbc9377ee30e2d540c3bacf6733eed272346c8
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 별칭을 만들어 뷰의 멤버 이름 바꾸기

뷰에서 레이블이 서로 다르게 표시되도록 차원의 멤버에 대해 별칭(대체 이름)을 만들 수 있습니다.

불연속형 차원의 멤버에 대해서만 별칭을 만들 수 있습니다. 연속형 차원, 날짜 또는 측정값에 대해서는 별칭을 만들 수 없습니다.

## 별칭 만들기

1. 데이터 패널에서 차원을 마우스 오른쪽 단추로 클릭하고 별칭을 선택합니다.
    
    ![시트에 추가, 복제, 이름 바꾸기, 숨기기, 별칭 만들기, 측정값으로 변환, 데이터 유형 변경, 지리적 역할 할당 등의 옵션을 제공하는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/datasource_edit_alias.png)
    
    **팁**: **별칭** 옵션이 대화 상자에 표시되지 않는 경우 게시된 데이터 원본에 연결되어 있고 별칭을 지정하려는 필드가 불연속형 차원인지 확인하십시오.
2. 별칭 편집 대화 상자의 **값(별칭)** 아래에서 멤버를 선택하고 새 이름을 입력합니다.
    
    ![값(별칭) 열이 하이라이트되어 있고 세 개의 값에 대한 별칭이 입력된 별칭 편집 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/datasaource_edit_alias3.png)
    
    **팁**: 멤버 이름을 원래 이름으로 재설정하려면 별칭 지우기를 클릭합니다.
3. 변경 내용을 저장하려면:
    
    - Tableau Desktop에서 **확인**을 클릭합니다.
    - Tableau Server 또는 Tableau Cloud에서 대화 상자 오른쪽 위에 있는 **X** 아이콘을 클릭합니다.

뷰에 필드를 추가하면 별칭 이름이 뷰에 레이블로 표시됩니다. 예를 들면 다음과 같습니다.

![세그먼트별 매출에 대한 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/datasource_edit_alias2.png)

## 별칭 옵션을 사용할 수 없는 경우

### 측정값의 별칭을 변경할 수 없음

Tableau에서는 데이터 값 자체를 수정해야 하기 때문에 측정값의 별칭을 변경할 수 없습니다. 데이터에 값이 _0_ 및 _1_인 필드가 포함되어 있지만 실제로 _no_ 및 _yes_와 같은 정보를 인코딩하는 경우 Tableau는 이를 연속형 측정값으로 해석합니다. 이를 불연속형 차원으로 전환한 다음 값의 별칭을 변경할 수 있습니다. 불연속형 및 연속형과 차원 및 측정값에 대한 자세한 내용은 다음을 참조하십시오.

- [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles.htm)
- [측정값을 차원으로 변환](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles_convertdimtomeas.htm)
- [불연속형과 연속형 간에서 필드 변환](https://help.tableau.com/current/public/desktop/ko-kr/datafields_typesandroles_convertdisctocont.htm)

### 게시된 데이터 원본

게시된 데이터 원본에 연결되어 있는 경우 불연속형 차원에 대한 별칭 옵션이 누락될 수 있습니다. 게시된 데이터 원본을 사용할 경우 별칭을 만들거나 편집할 수 없습니다. 자신의 통합 문서에서 직접 만든 필드의 별칭만 변경할 수 있습니다. 게시하기 전에 별칭을 설정하지 않은 경우 게시된 데이터 원본의 측정값 이름 필드에 대한 별칭을 편집할 수 있습니다. 데이터 원본을 게시하지 않은 경우 필드를 복제(마우스 오른쪽 단추 클릭 > **복제**)하고 복제 필드의 별칭을 제한 없이 편집할 수 있습니다.
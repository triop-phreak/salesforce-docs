---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a1f1c51af56b2b79f9ad2a6d071acf3822674a7d3996cb8e1dd1667908b8677
title: 주 별칭 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f1240e6369a144a218edd652feb1b9c39b876f0f4218ca5a4913a11aa72aafb
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 혼합을 사용한 필드 값 별칭 지정

데이터 혼합은 데이터를 결합하는 한 가지 방법입니다. 데이터 혼합은 주 데이터 원본의 데이터를 보조 데이터 원본의 데이터로 보완하는 방식으로 작동합니다.

별칭은 차원 필드의 값에 할당할 수 있는 대체 이름입니다. 별칭을 사용하여 차원 내에서 특정 값의 이름을 바꿀 수 있습니다. 뷰에 원래 데이터가 제공하는 차원 값보다 훨씬 설명적이고 이해하기 쉬운 차원 값을 표시하려는 경우 이 기능이 유용합니다.

다른 데이터 원본의 필드 값을 사용하여 데이터 원본의 값에 대한 별칭을 변경하는 방법으로 데이터 혼합을 사용할 수도 있습니다. 이를 수행하려면 보조 데이터 원본에 주 데이터 원본의 필드에 대한 별칭을 포함하는 필드가 있어야 합니다.

예를 들어 과일에 대한 정보가 포함된 주 데이터 원본이 있다고 가정합니다. 이 데이터 원본에는 과일 이름과 과일에 연결된 코드 값이 포함되어 있습니다. 보조 데이터 원본에는 보다 설명적인 코드 값이 포함된 필드가 있습니다.

<table><colgroup></colgroup><tbody><tr><td><b>주 데이터 원본</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Fruit</b></td><td><b>Fruit ID</b></td></tr><tr><td>Apple</td><td>A</td></tr><tr><td>Banana</td><td>B</td></tr></tbody></table></td><td><b>보조 데이터 원본</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>Alternate ID</b></td></tr><tr><td>APP</td></tr><tr><td>BAN</td></tr></tbody></table></td></tr></tbody></table>

주 데이터 원본의 필드 별칭을 변경하면 원래 코드 값을 보다 설명적인 코드 값으로 바꾸는 뷰를 만들 수 있습니다.

**참고:** 주 데이터 원본의 별칭을 제공하기 위해 보조 데이터 원본을 사용한 후에는 더 이상 필요하지 않은 보조 데이터 원본을 닫을 수 있습니다.

### 필드 값 별칭을 지정하려면

1. 주 및 보조 데이터 원본을 설정하고 두 데이터 원본 간의 관계를 설정합니다. 자세한 내용은 [데이터 혼합](https://help.tableau.com/current/public/desktop/ko-kr/multiple_connections.htm#step4relationships)을 참조하십시오. 이 예제에서 사용되는 데이터 원본은 Fruit Stand와 Alternate ID입니다.
    
    ![Fruit Stand(과일 판매대) 값이 선택된 데이터 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_editprimaryalias_ex_main.png)
2. 데이터 패널에서 주 데이터 원본을 선택하고 별칭을 지정하려는 필드를 뷰로 끌어 놓습니다.
    
    이 예에서는 Fruit Stand가 주 데이터 원본입니다.
3. 데이터 패널에서 보조 데이터 원본을 선택하고 별칭 정보가 포함된 필드를 뷰로 끌어 놓습니다.
    
    이 예에서는 Alternate ID가 보조 데이터 원본입니다. **참고:** 주 데이터 원본과 보조 데이터 원본을 연결할 때 사용하는 연결 필드는 주 데이터 원본의 필드 값에 대한 별칭을 지정하는 용도로 사용할 수 없습니다.
    
    이 예에서 보조 데이터 원본의 Alternate ID에는 주 데이터 원본의 Fruit Stand 필드에 필요한 별칭 정보가 포함되어 있습니다.
    
    ![과일 ID와 대체품 ID를 표시하는 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. 보조 데이터 원본의 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 주 별칭 편집을 선택합니다.
    
    보조 데이터 원본에는 주 데이터 원본의 값에 해당하는 별칭 값이 있어야 합니다. 별칭 있음 아래에 있는 별표는 데이터 원본에 해당하는 별칭 값이 있다는 의미입니다.
    
    ![과일 ID의 별칭을 편집하기 위한 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_editprimaryalias_ex_dialog.png)

**참고:** 별칭 있음 아래에 별표가 표시되지 않는 경우 주 데이터 원본의 필드 값에 일치하는 별칭이 보조 데이터 원본에 없거나 보조 데이터 원본에서 동일한 별칭을 가지는 필드 값이 주 데이터 원본에 2개 이상임을 나타냅니다. 이와 같은 경우에는 주 데이터 원본의 필드 값 별칭을 보조 데이터 원본의 데이터로 지정하는 것이 불가능합니다.

6. 확인을 클릭합니다. 주 데이터 원본의 필드 값의 보조 데이터 원본의 별칭 값으로 바뀝니다. 이 예제에서는 Fruit ID 필드의 값이 Alternate ID 필드의 보다 설명적인 코드 값으로 바뀝니다.
    
    ![과일 ID와 대체품 ID 행이 있는 대시보드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/blending_editprimaryalias_ex_aliased.png)
7. (선택 사항) 데이터 메뉴에서 보조 데이터 원본을 선택하고 닫기를 선택합니다.
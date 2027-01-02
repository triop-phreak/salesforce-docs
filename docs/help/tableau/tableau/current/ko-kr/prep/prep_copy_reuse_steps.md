---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9729b9983780c139d6692500fd0cbab21c21b42edbf86b2fad448c2aa2495a3
title: 단계, 작업 및 필드 복사
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/prep/prep_copy_reuse_steps.md
canonical_url: https://help.tableau.com/current/prep/ko-kr/prep_copy_reuse_steps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 629e99e8b83a5952685142a94a6c1dcd49818184333f86f53e8b02632cf32845
description: Copy and reuse steps, actions, and fields across Tableau Prep flows.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 단계, 작업 및 필드 복사

**참고**: 버전 2020.4.1부터 Tableau Server 및 Tableau Cloud에서 흐름을 만들고 편집할 수 있습니다. 이 항목의 내용은 특별히 언급하지 않는 한 모든 플랫폼에 적용됩니다. 웹에서 흐름을 작성하는 것에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_web_auth.htm) 및 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_web_auth.htm) 도움말에서 **웹에서의 Tableau Prep**을 참조하십시오.

데이터를 정리할 때 흐름 전체에서 반복적으로 동일한 정리 작업이나 동작을 수행하는 경우가 많습니다. 데이터 정리 및 변형 작업을 보다 효율적으로 수행할 수 있도록 흐름 전체에서 작업이나 동작을 복사하여 붙여 넣을 수 있을 뿐만 아니라 선택한 단계 또는 그룹을 복사하여 저장할 수 있으므로, 이제 정리 작업이나 동작을 한 번 수행한 후 필요할 때 다시 사용할 수 있습니다. 다른 정리 작업을 실험해보기 위해 필드를 복제할 수도 있습니다.

흐름에서 그룹을 만드는 방법에 대한 자세한 내용은 [단계 그룹화](https://help.tableau.com/current/prep/ko-kr/prep_build_flow.htm#group_steps)를 참조하십시오.

## 단계 복사 및 붙여넣기

하나 이상의 단계를 복사하여 동일한 흐름의 다른 영역에서 사용합니다. 이 옵션은 입력 단계에서 유니온을 포함하는 입력 단계에는 사용할 수 없습니다.

1. 흐름 패널의 흐름에서 하나 이상의 단계 또는 그룹을 선택하십시오.
2. 선택한 단계를 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)한 다음 복사를 선택합니다.
    
    ![Tableau Prep 흐름 패널에서 단계의 마우스 오른쪽 클릭 메뉴이며, 복사 옵션이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_copy1.png)
3. 복사한 단계를 붙여 넣으려면 다음 중 하나를 수행합니다.
    
    - 단계 또는 흐름선을 마우스오버하여 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘이 나타나면 해당 아이콘을 클릭하고 메뉴에서 붙여넣기를 선택합니다.
    - 캔버스의 빈 공간에서 마우스 오른쪽 단추를 클릭하거나 Ctrl-클릭(MacOS)하고 붙여넣기를 클릭합니다.
    
    ![흐름을 만들 때의 붙여넣기 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_paste1.png)
4. 흐름의 빈 공간에 단계를 붙여 넣은 경우 단계를 흐름에서 배치하려는 위치로 끌어 놓습니다. 흐름 단계의 끝에 단계를 추가하는 경우 단계가 자동으로 기존 단계의 끝에 추가됩니다. 기존 흐름 단계 사이에 단계를 삽입하는 경우 흐름에서 단계를 배치하려는 위치로 단계를 이동하고 오류가 있으면 수정합니다.
    
    필요에 따라 흐름선을 제거하거나 단계를 이동해야 할 수도 있습니다. 예를 들어, 단계를 복사된 단계에 연결하려면 기존 흐름선이 있으면 제거하고 기존 단계를 새 단계로 끌어서 추가에 놓으십시오.
    
    ![흐름선이 제거됩니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_paste_fix.png)
    
    흐름 구성에 대한 자세한 내용은 [흐름 레이아웃 재구성](https://help.tableau.com/current/prep/ko-kr/prep_build_flow.htm#move_steps)을 참조하십시오.

## 정리 작업을 복사하여 붙여넣기

다음 옵션 중 하나를 사용하면 동일한 흐름에서 정리 작업을 복사하고 붙여 넣어 작업을 재사용할 수 있습니다.

- 한 단계의 변경사항 패널에서 작업을 복사하고 동일한 단계 또는 다른 단계의 변경사항 패널에 붙여 넣어 해당 단계에 동일한 작업을 적용합니다.
- 변경사항 패널에서 작업을 끌어서 해당 단계의 프로필 패널에 있는 다른 필드에 놓아 해당 작업을 여러 필드에 적용합니다. 이 옵션은 계산된 필드와 같이 여러 필드에 영향을 미치는 작업에는 사용할 수 없습니다.

한 단계의 변경 사항을 복사하여 동일한 단계나 다른 단계에 붙여 넣으려면 다음을 수행합니다.

1. 변경사항 패널에서 복사하려는 변경 내용을 선택합니다.
2. 변경 항목을 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)한 다음 메뉴에서 복사를 선택합니다.
    
    ![변경사항 패널의 마우스 오른쪽 클릭 메뉴이며, 복사 옵션이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_copy_changes1.png)
3. 변경 내용을 붙여 넣을 변경사항 패널에서 마우스 오른쪽 단추를 클릭하거나 Ctrl-클릭(MacOS)하고 붙여넣기를 선택합니다. 변경 내용을 선택하고 편집을 클릭하여 필요에 따라 조정합니다.
    
    ![붙여넣기 옵션이 표시된 변경사항 패널입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_paste_change1.png)

단계에서 다른 필드로 변경 내용을 끌어 놓으려면 다음을 수행하십시오.

1. 변경사항 패널에서 복사하려는 변경 내용을 선택합니다.
2. 적용하려는 필드 위로 변경 내용을 끌어서 놓습니다. 필요에 따라 이 작업을 반복합니다.
    
    ![막대 차트를 끌어서 놓을 수 있는 화면입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_paste_change_drag.png)

## 필드 복사

Tableau Prep Builder 버전 2019.2.3 이상 및 웹에서, 필드에 대한 정리 작업을 실험하고 싶지만 원래 데이터가 변경되어서는 안 되는 경우 필드를 복사할 수 있습니다.

1. 프로필 패널, 데이터 그리드, 결과 패널 또는 목록 뷰에서 복사하려는 필드를 선택합니다.
2. 기타 옵션 메뉴에서 필드 복제를 선택합니다.
    
    ![흐름에서 프로필 카드의 기타 옵션 메뉴에 있는 필드 복제 메뉴 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_duplicate_field.png)

동일한 이름과 수정자를 사용하여 새 필드가 만들어집니다. 예를 들어 "Ship Date -1"이 만들어집니다.

![필드 복제 옵션의 결과로 새 필드 'Ship Date -1'이 생성된 것이 나타납니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_duplicate_field2.png)

## 재사용 가능한 흐름 단계 만들기

_Tableau Prep Builder 버전 2019.3.2 이상에서 지원됩니다._

**참고**: 재사용 가능한 흐름 단계는 웹에서 만들 수 없지만 웹 흐름에서 사용할 수는 있습니다. 파일 기반 입력 단계를 포함하는 재사용 가능한 단계는 아직 웹에서 지원되지 않습니다.

데이터를 사용하여 일반적으로 동일한 작업을 반복해서 수행하고 다른 흐름에 이러한 동일한 단계를 적용하려는 경우 Tableau Prep Builder 버전 2019.3.2 이상에서 하나 이상의 흐름 단계 또는 그룹 및 관련 동작을 선택하거나 전체 흐름을 선택하여 컴퓨터의 로컬 파일로 저장할 수 있습니다. 또한 이 파일을 Tableau Server 또는 Tableau Cloud에 게시하여 다른 사용자와 공유할 수 있습니다.

흐름 단계를 서버에 게시하면 저장된 단계 태그가 자동으로 추가되므로 흐름에 추가할 때 쉽게 검색하고 찾을 수 있습니다.

버전 2022.1.1부터 매개 변수가 포함된 재사용 가능 단계를 만들 수 있습니다. 단계를 저장하면 매개 변수가 매개 변수의 현재 값을 사용하여 정적 값으로 변환됩니다. 흐름에서 매개 변수를 사용하는 방법에 대한 자세한 내용은 [매개 변수 만들기 및 흐름에서 사용](https://help.tableau.com/current/prep/ko-kr/prep_parameters.htm)을 참조하십시오.

### 재사용 가능한 단계 만들기

1. 하나 이상의 단계를 선택합니다.
2. 선택한 단계를 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)하고 단계를 흐름으로 저장을 선택합니다.
    
    ![단계를 흐름으로 저장하거나 서버에 게시하는 기능을 보여주는 순서도입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_saved_steps_menu.png)
3. 파일에 저장을 선택하여 흐름을 로컬로 저장하거나 서버에 게시를 선택하여 흐름을 Tableau Server 또는 Tableau Cloud에 게시합니다.
4. 흐름을 Tableau Server 또는 Tableau Cloud에 게시하는 경우 필요에 따라 서버에 로그인한 다음 흐름 게시 대화 상자의 필드를 작성하고 게시를 클릭합니다.
    
    ![Tableau Server에 흐름 게시 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_saved_steps_publish.png)

### 흐름에서 재사용 가능한 단계 삽입

1. 흐름을 엽니다.
2. 흐름 패널에서 다음 중 하나를 수행합니다.
    
    - 단계 또는 흐름선을 마우스오버하여 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘이 나타나면 해당 아이콘을 클릭하고 흐름 삽입을 선택합니다.
    - 캔버스의 흰색 영역에서 마우스 오른쪽 단추로 클릭하거나 Ctrl 키를 누른 채로 클릭(MacOS)한 다음 흐름 삽입을 클릭하거나 상단 메뉴에서 편집 > 흐름 삽입을 클릭합니다.<table style="width: 100%;"><colgroup><col style="width: 393px;"><col></colgroup><tbody><tr><th>흐름 단계 메뉴</th><th>캔버스 메뉴</th></tr><tr><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_flow_menu.png" alt="흐름 캔버스의 더하기 메뉴입니다."></td><td><p><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_saved_steps_add.png" alt="흐름 삽입 메뉴를 보여주는 주문 처리 흐름입니다."></p></td></tr></tbody></table>
3. 흐름 추가 대화 상자에서 로컬 파일 또는 서버에 저장된 흐름을 선택한 다음 추가를 클릭합니다. 흐름 목록이 자동으로 필터링되고 저장된 단계로 태그가 지정된 흐름이 표시됩니다. 다른 흐름을 삽입하려면 흐름 유형을 모든 흐름으로 변경합니다.
    
    Tableau Prep Builder 버전 2019.4.2 이상 및 웹에서 흐름 보기를 클릭하여 로그인한 서버의 게시된 흐름을 열고 볼 수 있습니다.
    
    ![흐름 추가 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_saved_steps_insert.png)
4. 흐름은 흐름 패널에 추가됩니다. 흐름 단계의 끝에 흐름을 추가하는 경우 흐름 단계가 자동으로 기존 단계의 끝에 추가됩니다. 기존 흐름 단계 사이에 흐름 단계를 삽입하는 경우 흐름에서 단계를 배치하려는 위치로 단계를 이동하고 오류가 있으면 수정합니다.
    
    ![일부 오류 플래그가 포함된 흐름입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_saved_steps_add2.png)
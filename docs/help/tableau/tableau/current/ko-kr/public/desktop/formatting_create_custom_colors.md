---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22685fa8488f28f8cc003d1c0bdcf8a6c11fe7b4119e4b4488c39509c7e1c4b0
title: 사용자 지정 색상표 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5cc9eaafc05b7109ea3a5d5012007ccb62e079f6f64c71627a21b1f16b68942
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사용자 지정 색상표 만들기

Tableau Desktop에는 데이터 시각화에 효과적인 미리 설계된 여러 색상표가 설치되어 있습니다.또한 고유한 사용자 지정 색상표를 만들어 사용할 수 있으며, 이는 브랜드 형성에 유용합니다.

Tableau 버전 2025.3 이상에서는 Tableau Desktop의 작업 흐름에서 직접 사용자 지정 색상표를 만들 수 있습니다.이전 버전의 Tableau Desktop에서는 Tableau 버전과 함께 제공되는 preferences.tps 파일을 수정하여 사용자 지정 색상표를 만들 수 있습니다.

Tableau 버전 2026.1 이상에서 Tableau Agent를 사용하는 사이트의 사용자는 자연어 설명을 사용하여 사용자 지정 색상표를 생성할 수 있습니다.예를 들어, '일출'과 같은 특정 테마를 기반으로 색상표를 만들도록 Tableau Agent에 요청할 수 있습니다.

Tableau는 세 가지 유형의 색상표를 제공합니다.

범주형: 고유한 순서가 없는 불연속형 필드(예: 제품 이름 및 범주)에 각 항목마다 고유한 색상을 할당합니다.

다중: 연속형 필드에 대해 중립적인 중간점(예: 흰색 또는 밝은 회색)에서 방사형으로 퍼지는 두 가지 대비되는 색상을 사용하여 양수 및 음수 값을 가진 정량적 데이터 또는 기준선으로부터의 편차를 표시합니다.색상 강도는 크기를 나타냅니다.

단일: 연속형 필드에는 다양한 강도의 단일 색상을 사용하여 정량적 값의 범위를 표현하며, 자연스러운 진행 양상을 보이는 데이터(예: 낮음에서 높음, 모두 양수 또는 모두 음수)에 적합합니다.

## Tableau 통합 문서에서 직접 사용자 지정 색상표 만들기(Tableau 버전 2025.3 이상)

Tableau Desktop에서 사용자 지정 색상표는 여러 방법으로 만들 수 있습니다.가장 자주 사용되는 방법은 마크 카드의 색상 인코딩 상자를 사용하거나, 툴바를 통해 액세스하는 통합 문서 서식 메뉴를 사용하는 것입니다.

### 마크 카드의 색상을 통해 사용자 지정 색상표에 액세스

Tableau 워크시트에서 필드를 마크 카드의 색상으로 끌어 놓습니다.

마크 카드에서 색상을 선택합니다.

색상 편집...을 선택합니다.  
![마크 카드의 색상 편집 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_EditColors.png)  

색상 편집 대화 상자에서 색상표 드롭다운을 확장하고 맨 아래로 스크롤한 다음 사용자 지정 색상표 만들기를 선택합니다.

#### Tableau Agent로 사용자 지정 색상표 생성(Tableau 버전 2026.1 이상)

사이트에서 Tableau Agent를 사용하도록 설정한 경우 자연어 프롬프트를 사용하여 사용자 지정 색상표를 생성할 수 있습니다.

사이트를 Tableau Agent와 연결하는 방법에 대해 자세히 알아보려면 [Tableau Agent로 뷰 작성 및 데이터 탐색](https://help.tableau.com/current/pro/desktop/ko-kr/desktop_einstein.htm#get-started-with-tableau-agent)을 참조하십시오.

1. 사용자 지정 색상표를 만들려면 아래 단계를 수행합니다.

1. 사용자 지정 색상표 만들기 대화 상자에서 자동 생성을 선택합니다.
2. 추가하려는 색상표를 자연어로 설명합니다.예를 들어 '산 위로 떠오르는 아침 해'라고 합니다.
3. 색상표 생성을 선택합니다.

색상표의 설명을 기반으로 Tableau가 색상 견본을 자동으로 생성합니다.끌어 놓는 방식으로 견본의 순서를 변경하거나, 견본을 마우스오버하고 나타나는 "X" 아이콘을 클릭하여 색상표에서 견본을 제거할 수 있습니다.2~4단계에서 설명한 프로세스를 반복하여 기존 집합에 새 견본을 추가합니다.

1. 견본 생성을 마쳤으면 견본 추가를 선택합니다.  
      
    ![사용자 지정 색상표 만들기 워크플로우의 견본 자동 생성 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/formatting_colorpalette_AI.png)
2. 사용자 지정 색상표에 이름을 지정합니다.
3. 저장을 누릅니다.

##### Tableau Agent로 색상표를 생성하기 위한 팁

사용자 지정 색상표에 대한 프롬프트를 Tableau Agent에 입력할 때 최상의 결과를 얻으려면 다음 지침을 따르십시오.

- **구체적이고 명확한 설명:** 프롬프트에서 한 단어 대신 자세한 테마나 색 구성표를 사용하여 Agent에 더 많은 컨텍스트를 제공합니다.
- **시각적 언어에 집중:** 색상과 직접 관련된 언어를 사용하고 모호한 설명을 피해야 합니다.
- **글자 수 제한 확인:** 프롬프트는 최대 1,024자로 제한됩니다.
- **액세스 확인:** Tableau Agent 기능은 Agent를 지원하는 사이트에 로그인한 경우에만 사용할 수 있습니다. 액세스 오류가 발생하는 경우 관리자에게 문의하여 사이트에서 해당 기능이 활성화되어 있는지 그리고 올바르게 로그인되어 있는지 확인하십시오.

**중요 검토 참고 사항:** AI가 생성한 색상표를 추가하기 전에 항상 검토해야 합니다.이러한 색상표가 접근성 표준, 색상 대비 요구 사항 또는 특정 상표 지침을 자동으로 준수하는 것은 아닐 수 있습니다.견본이 원하는 브랜딩 및 가시성 요구 사항을 충족하는지 확인하십시오.

#### 볌주형 사용자 지정 색상표 만들기

범주형 색상표는 불연속형 차원에 할당할 수 있는 여러 색상을 제공합니다.예를 들어 Region(지역)과 같은 불연속형 차원이 색상 카드에 배치되면 Tableau가 범주형 색상 범례를 적용합니다.  
![범주형 색상표에 대한 사용자 지정 색상표 만들기 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_CreateCategorical.png)  

1. 사용자 지정 색상표에 이름을 지정합니다.
2. 미리 로드된 색상표를 기반으로 색상표를 만들거나 없음을 선택합니다.
3. 견본 붙여넣기를 선택하여 여러 16진수 코드 또는 RGB 값을 입력하거나 견본 추가를 선택하여 색상을 개별적으로 추가합니다.

견본 추가 대화 상자에서 다음을 수행할 수 있습니다.

- 어둡게 또는 밝게 색상표에서 색상 선택
- 16진수 코드 입력
- 더하기 기호를 선택하여 시스템의 색상 선택기에서 색상 추가  
      
    ![견본 추가를 선택하면 열리는 색상 추가 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_AddColorSwatch.png)

색상 선택기 대화 상자에서 다음을 수행할 수 있습니다.

- 16진수 코드 입력
- RGB(적/녹/청) 및 HSV(색상/채도/명도) 값 입력
- 색상 선택기 스펙트럼에서 색상 선택  
    ![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_ColorPicker.png)

1. 확인을 선택합니다.
2. 사용자 지정 색상표를 작성하고 작업을 저장할 때까지 견본을 계속 추가합니다.

마크 카드에서 색상 인코딩 상자로 이동하면 사용자 지정 색상표의 색상을 비주얼리제이션의 필드에 할당할 수 있습니다.

#### 단일 사용자 지정 색상표 만들기

단일 색상표에는 단일 색상이 다양한 색상 강도로 표시됩니다.연속적인 색상 범위에서 최소한 두 개의 끝 색상을 지정해야 합니다.Tableau는 그 사이의 색조를 추론합니다.  
  
![단일 색상표에 대한 사용자 지정 색상표 만들기 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_CreateSequential.png)

1. 사용자 지정 색상표에 이름을 지정합니다.
2. 미리 로드된 색상표를 기반으로 색상표를 만들거나 없음을 선택합니다.
3. 16진수 코드 필드에 16진수 코드(# 기호 제외)를 입력하거나, 빈 견본을 선택하여 색상 선택기를 사용하거나, 견본 붙여넣기를 선택하여 여러 16진수 코드 또는 RGB 값을 입력합니다.

#### 다중 사용자 지정 색상표 만들기

다중 색상표는 두 개의 단일 색상표를 결합하여 중심 색상을 공유하지만 양극단에서 차이를 보이는 조합입니다.이 색상표 유형은 색상 강도(밝음 또는 어두움)를 사용하여 수치적 크기를 나타내고 특정 색상(예: 주황색 또는 파란색)은 값의 범위를 나타냅니다.다중 색상표는 양수와 음수 값 간의 차이를 설명하는 데 자주 사용됩니다.  
  
![다중 색상표에 대한 사용자 지정 색상표 만들기 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_CreateDiverging.png)

1. 사용자 지정 색상표에 이름을 지정합니다.
2. 미리 로드된 색상표를 기반으로 사용자 지정 색상표를 만들거나 없음을 선택합니다.
3. 16진수 코드 필드에 16진수 코드(# 기호 제외)를 입력하거나, 빈 견본을 선택하여 색상 선택기를 사용하거나, 견본 붙여넣기를 선택하여 여러 16진수 코드 또는 RGB 값을 입력합니다.

#### 견본 붙여넣기

여러 개의 16진수 코드 또는 RGB 값은 쉼표로 구분하여 붙여 넣으면 한 번에 여러 색상 견본을 추가할 수 있습니다.  
  
![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_ImportSwatches.png)

### 서식 메뉴를 통해 사용자 지정 색상표에 액세스

1. 서식 메뉴에서 통합 문서를 선택합니다.
2. 통합 문서 서식 지정 패널은 왼쪽에 있는 데이터 패널을 대체하며 통합 문서의 글꼴, 선 스타일, 색상표를 변경할 수 있는 일련의 드롭다운 목록을 제공합니다.
3. 색상표까지 스크롤하고 추가하려는 색상표 유형(범주형, 다중 또는 단일) 옆에 있는 메뉴를 확장합니다.  
      
    ![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_ColorPalettes.png)
4. 사용 가능한 모든 색상표를 맨 아래로 스크롤하고 사용자 지정 색상표 만들기를 선택합니다.

### 사용자 지정 색상표 삭제 또는 수정

1. Tableau 워크시트의 마크 카드에서 색상을 선택합니다.
2. 색상 편집...을 선택합니다.
3. 색상 편집 대화 상자에서 색상표 드롭다운을 확장하고, 삭제하거나 수정하려는 색상표를 선택합니다.
4. 범주형 색상표의 경우 색상표를 수정하려면 연필 아이콘을 선택하거나, 색상표를 삭제하려면 휴지통 아이콘을 선택합니다.  
    다중 또는 단일 색상표의 경우 선택한 색상표 오른쪽의 메뉴를 확장한 다음 사용자 지정 색상표 편집 또는 색상표 삭제를 선택합니다.  
      
    ![범주형 색상표의 편집 및 삭제 기능을 표시하도록 확대된 색상 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_Categorical.png)  
      
    ![사용자 지정 색상표를 수정하거나 삭제할 수 있는 옵션이 있는 정성적 색상표의 색상 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **주의**: 삭제된 사용자 지정 색상표는 복원할 수 없습니다.색상표는 Tableau의 기본 설정 파일에 저장되어 있습니다.Tableau Desktop 내에서 사용자 지정 색상표를 삭제하면 기본 설정 파일에서도 삭제됩니다.

1. 사용자 지정 색상표 편집 대화 상자에서 견본을 선택하여 색상을 변경할 수 있습니다.색상표에서 색상을 제거하려면 색상표 위로 마우스오버할 때 나타나는 X를 선택합니다.  
      
    ![사용자 지정 색상표에서 견본을 삭제하는 기능입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CustomColor_AddSwatch.png)

## 기본 설정 파일을 수정하여 사용자 지정 색상표 만들기(Tableau Desktop 2025.2 이하)

Tableau Desktop 2025.2 이하 버전에서는 Tableau와 함께 제공된 Preferences.tps 파일을 수정하여 사용자만의 사용자 지정 색상표를 만들고 사용할 수 있습니다.

Preferences.tps를 수정하여 색상을 추가할 때 새 색상에 표준 HTML 형식(16진수 코드 #RRGGBB 또는 RGB(Red Green Blue) 형식)을 사용합니다.통합 문서를 저장하고 Tableau Desktop을 다시 시작하면 Preferences.tps에 추가한 색상표 이름이 색상표 선택 드롭다운 목록에 나타납니다(색상 편집 대화 상자).사용자 지정 색상표는 다른 색상표와 같은 방식으로 사용할 수 있습니다.

### 기본 설정 파일 정보

Preferences.tps 파일에 원하는 만큼 사용자 지정 색상표를 얼마든지 추가할 수 있으며, 각 색상표에 사용할 수 있는 색상의 수에도 제한이 없습니다.각 사용자 지정 색상표에 추가할 수 있는 생산 수에는 제한이 없지만 색상 편집 대화 상자에는 색상이 20개만 표시됩니다.20개를 초과하는 색상을 데이터 항목에 수동으로 할당해야 하는 경우에는 각 색상표에서 20개 이하의 색상이 포함된 사용자 지정 색상표를 여러 개 만들어야 할 수 있습니다.

Preferences.tps를 수정하여 색상을 추가할 때 새 색상에 표준 HTML 형식(16진수 코드 #RRGGBB 또는 RGB(Red Green Blue) 형식)을 사용합니다.통합 문서를 저장하고 Tableau Desktop을 다시 시작하면 Preferences.tps에 추가한 색상표 이름이 색상표 선택 드롭다운 목록에 나타납니다(색상 편집 대화 상자).사용자 지정 색상표는 다른 색상표와 같은 방식으로 사용할 수 있습니다.

**참고**: Preferences.tps 파일을 편집할 때 곧은 따옴표(`' '` 또는 `" "`)를 사용하여 색상표 이름과 유형을 구분합니다. 굽은 따옴표(“ ” 또는 ‘ ’)를 사용하지 마십시오.

### 기본 설정 파일 편집

Preferences.tps 파일은 Tableau Desktop를 설치할 때 생성되는 내 Tableau 리포지토리 폴더(주로 문서 폴더 내에 위치)에 있습니다.기본 설정 파일은 텍스트 편집기에서 열어 수정할 수 있는 기본 XML 파일입니다.편집되지 않은 기본 설정 파일은 다음과 같습니다.

![기본 탐색 옵션을 갖춘 메모장의 기본 설정 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/custom_color4.png)

**기본 설정 파일을 편집하려면**

1. 문서 디렉터리의 내 Tableau 리포지토리 폴더로 이동하여 **Preferences.tps** 파일을 텍스트 편집기에서 엽니다.
2. <?xml version='1.0'?>
    
    과 같이 열고 닫는 `workbook` 태그 사이에 열고 닫는 `preferences` 태그를 삽입합니다.  
    
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **참고**: **Preferences.tps** 파일에 이미 기본 설정 태그가 있는 경우 다시 추가할 필요가 없습니다.

1. 다음 절차 중 하나를 따라 `preferences` 태그 사이에 `color-palette` 태그를 삽입하여 사용자 지정 색상표를 만듭니다.예:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    색상표는 범주형(`type="regular"`), 순차형(`type="ordered-sequential"`) 또는 다중(`type="ordered-diverging"`)일 수 있습니다.
2. 더 많은 색상표를 추가하려면 다른 `color-palette` 태그 집합을 삽입하면 됩니다.
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. 새로운 색상표를 보려면 Tableau Desktop을 다시 시작해야 합니다.

### 범주형 색상표 만들기

범주형 색상표에는 서로 다른 차원 멤버에 할당할 수 있는 여러 색상이 포함됩니다.예를 들어 색상 카드에 Region과 같은 불연속형 차원을 배치하면 범주형 색상 범례가 사용됩니다.

![4가지 색상으로 구분된 지역이 있는 범례입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/custom_color12.png)

기본 설정 파일에서 범주형 색상표는 `type="regular"`입니다.

사용자 지정 범주형 색상표 작성

다음은 범주형 색상표를 추가하기 위해 `preferences` 태그 사이에 추가할 내용의 예입니다.여기서 `type` 특성이 regular로 지정된 것은 이 색상표가 범주형 색상표임을 나타냅니다.

**사용자 지정 범주형 색상표를 만들려면:**

1. **Preferences.tps** 파일에서 "preferences" 태그 사이에 다음을 붙여 넣습니다.색상표의 이름 및 유형을 구분할 때는 굽은 따옴표가 아닌 곧은 따옴표를 사용하십시오.
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>  
    <color>#1d437d</color>  
    <color>#e8762b</color>  
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. **Preferences.tps** 파일을 저장한 다음 Tableau Desktop을 다시 시작합니다.
3. Superstore - Sample 데이터 원본과 같은 데이터 원본을 엽니다.
4. 데이터 패널에서 불연속형 차원(예: **Region**)을 **색상**으로 끌어 놓습니다.
5. 색상 범례 메뉴 화살표를 클릭하고 **색상 편집**을 선택합니다.
    
    ![색상 편집, 범례 서식 지정, 제목 표시 및 편집, 선택한 항목 하이라이트, 정렬 및 카드 숨기기 옵션이 있는 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/custom_color9.png)
6. 색상 편집 대화 상자의 색상표 선택 드롭다운 목록에서 새 사용자 지정 색상표를 선택합니다.
    
    ![데이터 항목을 선택하고 색상표를 할당하기 위한 옵션이 있는 색상 편집 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/custom_color13.png)
7. **색상/모양 할당** 단추를 클릭하여 각각의 해당 필드에 사용자 지정 색상을 할당합니다.
8. **확인**을 클릭합니다.
    
    ![지역 데이터에 대한 색상 편집 대화 상자이며, 색상표를 할당 및 재설정하는 옵션이 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/custom_color5.png)

### 순차형 색상표 만들기

두 번째 색상표 유형은 단일 색상표입니다.이 유형의 색상표는 일반적으로 측정값을 나타내는 연속형 필드에 사용됩니다.일반적으로 순차형 색상표에는 단일 색상이 다양한 색도로 표시됩니다.

연속적인 색상 범위에서 최소한 두 개의 끝 색상을 지정해야 합니다.Tableau는 그 사이의 색조를 추론합니다.

![매출 데이터에 대한 색상표를 선택하기 위한 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/custom_color2.png)

사용자 지정 순차형 색상표 작성

다음은 단일 색상표를 추가하기 위해 `preferences` 태그 사이에 추가할 내용의 예입니다.여기서 `type` 특성이 `ordered-sequential`로 지정된 것은 이 색상표가 단일 색상표임을 나타냅니다.

**사용자 지정 단일 색상표를 만들려면:**

1. Preferences.tps 파일에서 `preferences` 태그 사이에 다음을 붙여 넣습니다.색상표의 이름 및 유형을 구분할 때는 굽은 따옴표가 아닌 곧은 따옴표를 사용하십시오.
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
    <color>#eb912b</color>  
    <color>#eb9c42</color>  
    <color>#ebad67</color>  
    <color>#eabb86</color>  
    <color>#eacba8</color>  
    <color>#ebd8c2</color>  
    </color-palette>
2. Preferences.tps 파일을 저장한 다음 Tableau Desktop을 다시 시작합니다.
3. Superstore- Sample 데이터 원본 같은 데이터 원본을 엽니다.
4. 데이터 패널에서 측정값(예: **Sales**)을 **색상**으로 끌어옵니다.
5. 색상 범례 메뉴 화살표를 클릭하고 **색상 편집**을 선택합니다.
6. 색상 편집 대화 상자의 색상표 드롭다운 목록에서 사용자 지정 색상표를 선택합니다.
7. 각각의 색상 그라데이션을 한 상자 내에 정의하려면 **단계별 색상** 확인란을 선택하고 막대에 표시할 색상 단계의 수를 단계 텍스트 상자에 입력합니다.
8. **고급** 단추를 클릭합니다.
9. **시작** 확인란을 선택하고 텍스트 상자에 연속된 색상 범위의 아래쪽 끝 숫자를 입력합니다.
10. **적용** 단추를 클릭하여 결과를 확인하고 필요에 따라 조정합니다.색상은 Preferences.tps 파일에 지정한 순서를 기반으로 높은 강도에서 낮은 강도로(또는 반대로) 범위가 지정됩니다.Tableau에서 단일 색상표의 기본값은 연속 범위의 위쪽 끝은 진하게 만들고 아래쪽 끝은 흐리게 만드는 것이지만 반전 확인란을 선택하면 반대로 만들어집니다.
    
    ![색상표, 슬라이더, 범위 제어 설정 등이 포함된 색상 편집 대화 상자와 사용자 지정 색상표 설정이 있는 텍스트 편집기입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/custom_color6_0.png)

### 다중 색상표 만들기

세 번째 색상표 유형은 다중 색상표입니다.다중 색상표는 한 극단에서 다른 극단으로 그라데이션하는 대신 중간에 색상을 공유하지만 극단이 다른 두 개의 순차형 색상표와 같습니다.이 유형의 색상표는 색상 강도(얼마나 어둡거나 밝은지)를 사용하여 숫자의 크기를 표시하고 실제 색상(주황색 또는 파란색)을 사용하여 숫자가 어느 범위에 속하는지 표시하는 두 가지 값 범위를 표시합니다.다중 색상표는 양수와 음수의 차이를 표시하는 데 주로 사용됩니다.

![총 수익이 $523,589임을 나타내는 색상 그라데이션 범위입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/divergent_standard.png)

사용자 지정 다중 색상표 작성

다음은 다중 색상표를 추가하기 위해 `preferences` 태그 사이에 추가할 내용의 예입니다.여기서 `type` 특성이 ordered-diverging으로 지정된 것은 이 색상표가 다중 색상표임을 나타냅니다.

**사용자 지정 다중 색상표를 만들려면:**

1. **Preferences.tps** 파일에서 `preferences` 태그 사이에 다음을 붙여 넣습니다.색상표의 이름 및 유형을 구분할 때는 굽은 따옴표가 아닌 곧은 따옴표를 사용하십시오.
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. **Preferences.tps** 파일을 저장한 다음 Tableau Desktop을 다시 시작합니다.
3. Superstore - Sample 데이터 원본과 같은 데이터 원본을 엽니다.
4. **색상/모양 할당** 단추를 클릭합니다.색상표의 색상은 Preferences 파일에 표시되는 순서로 사용됩니다.

![색상 편집 대화 상자이며, 특정 화폐 범위가 다중 색상표로 나타나고 사용자 지정 색상표 설정과 텍스트 편집기가 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/custom_color7_0.png)

### 단종된(클래식) 색상표 사용  

버전 10.0에서 Tableau는 새 색상표를 만들었으며 몇 가지 기존 색상표(예: Tableau 10 및 Tableau 20)는 업데이트되었고 다른 색상표는 중단되었습니다.중단된 색상표를 계속 사용하려면 Preferences.tps 파일을 편집하여 색상표의 16진수 값을 추가할 수 있습니다.원하는 만큼 얼마든지 색상표를 추가할 수 있습니다.

중단된 색상표의 16진수 값

아래 표에는 중단된 색상표와 함께 해당 색상표를 복원하기 위해 Preferences.tps 파일에 사용할 수 있는 XML 코드 및 16진수 값이 나와 있습니다.코드를 있는 그대로 사용하는 경우 색상표 이름은 버전 10.0 이전의 색상표라는 의미로 Classic으로 시작합니다.중단된 색상표의 업데이트된 버전이 있는 경우가 많습니다.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">버전 9.x 색상표 이름</th><th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">버전 9.x 16진수 값</th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: left;">Tableau 10</p><p style="text-align: left;">지금은 <b>Tableau Classic 10</b>이라고 합니다.</p><p style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-10.png" alt="10가지 색상으로 구성된 색상표입니다."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 중간</p><p>지금은 <b>Tableau Classic Medium</b>이라고 합니다.</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-10-medium.png" alt="10가지 색상으로 구성된 색상표입니다."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 10 밝게</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-10-light.png" alt="10가지 파스텔 색상으로 구성된 색상표입니다."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tableau 20</p><p>지금은 <b>Tableau Classic 20</b>이라고 합니다.</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-20.png" alt="20가지 색상으로 구성된 색상표입니다."></p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>회색 5</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-gray5.png" alt="회색 음영의 색상표"></p><p><span class="uicontrol">시애틀 회색</span>으로 대체됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>색맹 10</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-color-blind.png" alt="색맹인이 접근 가능한 색상표"></p><p><span class="uicontrol">Color Blind</span>로 업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>신호등</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-traffic-light.png" alt="신호등 Tableau 색상표입니다."></p><p><span class="uicontrol">Traffic Light</span>로 업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>자주색-회색 6</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-purple_pink_gray_6.png" alt="보라색, 분홍색, 회색 등 6가지 색상표"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>자주색-회색 12</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-purple_pink_gray_12.png" alt="보라색, 분홍색, 회색 등 12가지 색상표"></p><p><span class="uicontrol">자주색-분홍색-회색</span>으로 업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>녹색-주황색 6</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-green-orange-cyan-yellow-6.png" alt="녹색, 주황색, 노란색 등 6가지 색상표"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>녹색-주황색 12</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-green-orange-cyan-yellow-12.png" alt="녹색, 주황색, 노란색 등 12가지 색상표"></p><p><span class="uicontrol">녹색-주황색-갈색</span>으로 업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>파란색-빨간색 6</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-blue-red-brown-6.png" alt="파란색, 빨간색, 갈색 등 5가지 색상표"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>파란색-빨간색 12</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-blue-red-brown-12.png" alt="빨간색, 갈색, 파란색 등 12가지 색상표입니다."></p><p><span class="uicontrol">파란색-빨간색-갈색</span>으로 업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>순회</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-cyclic.png" alt="그라데이션 색상표"></p><p><span class="uicontrol">색상환</span>으로 업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>녹색</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-green.png" alt="녹색 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>회색</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-gray.png" alt="회색 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>파란색</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-blue.png" alt="파란색 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red.png" alt="빨간색 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>주황색</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-orange.png" alt="주황색 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색 영역</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-area-red.png" alt="빨간색 그라데이션"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>연한 녹색 영역</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-area-green.png" alt="녹색 그라데이션"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>갈색 영역</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-area-brown.png" alt="따뜻한 갈색 그라데이션"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색-녹색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red-green.png" alt="빨간색에서 녹색으로의 그라데이션입니다."></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색-파란색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red-blue.png" alt="빨간색에서 파란색으로의 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색-검정색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red-black.png" alt="빨간색에서 검정색으로의 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색-녹색 다중 영역</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-area-red-green.png" alt="빨간색에서 녹색으로의 그라데이션입니다."></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>주황색-파란색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-orange-blue.png" alt="주황색에서 파란색으로의 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>녹색-파란색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-green-blue.png" alt="녹색에서 파란색으로의 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색-흰색-녹색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red-white-green.png" alt="빨간색에서 흰색, 녹색으로의 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색-흰색-검정색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red-white-black.png" alt="빨간색에서 흰색, 검정색으로의 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>주황색-흰색-파란색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-orange-white-blue.png" alt="주황색에서 흰색, 파란색으로의 그라데이션"></p><p>업데이트됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색-흰색-연한 검정색</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red-white-black-light.png" alt="빨간색에서 흰색, 검정색으로의 연한 그라데이션"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>주황색-흰색-연한 파란색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-orange-white-blue-light.png" alt="주황색에서 흰색, 파란색으로의 연한 그라데이션"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>빨간색-흰색-연한 녹색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red-white-green-light.png" alt="빨간색에서 흰색, 녹색으로의 연한 그라데이션"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>빨간색-연한 녹색 다중</p><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/tableau-red-green-light.png" alt="빨간색에서 녹색으로의 연한 그라데이션"></p><p>단종됨.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;<br>&lt;/color-palette&gt;</code></td></tr></tbody></table>
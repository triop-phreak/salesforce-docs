---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea69660e8853b3c8ca07e33530dc3fdeb1c37450782e1d2747900704ee93b5ad
title: 흐름 작성 및 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/prep/prep_build_flow.md
canonical_url: https://help.tableau.com/current/prep/ko-kr/prep_build_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70a0eeb9023b14742ddc6f201e017873d1d02d39e8d7cec954ebb38e0e818977
description: Build and organize a Tableau Prep flow by adding, inserting, and grouping steps.
products:
  - Tableau Prep
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 흐름 작성 및 구성

**참고**: 버전 2020.4.1부터 Tableau Server 및 Tableau Cloud에서 흐름을 만들고 편집할 수 있습니다. 이 항목의 내용은 특별히 언급하지 않는 한 모든 플랫폼에 적용됩니다. 웹에서 흐름을 작성하는 것에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_web_auth.htm) 및 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_web_auth.htm) 도움말에서 **웹에서의 Tableau Prep**을 참조하십시오.

흐름에 포함하려는 데이터에 연결한 후 흐름에 새 단계를 추가하거나 기존 단계 사이에 단계를 삽입하여 데이터 정리 및 변형을 시작할 수 있습니다.

흐름을 구성하려면 기본 단계 색상을 변경하거나, 설명을 추가하여 단계 또는 정리 작업에 대한 컨텍스트를 제공하거나, 흐름 레이아웃을 재구성하여 복잡한 흐름을 따라가기 쉽게 만들 수 있습니다.

## 단계 추가 또는 삽입

흐름을 작성할 때 서로 다른 단계 유형을 추가하여 필요한 작업을 수행할 수 있습니다. 예를 들어 정리 단계를 추가하여 필드를 분할하거나, 필터를 적용하거나, 지저분한 데이터를 정리하는 등, 다른 다양한 작업을 수행할 수 있습니다. 조인 또는 유니온 단계 유형을 사용하여 데이터 테이블을 결합하거나 스크립트 단계 유형을 추가하여 R 또는 Python 스크립트를 흐름에 통합할 수 있습니다.

흐름이 구체화되기 시작하면 흐름의 이전 단계로 돌아가서 정리 단계를 더 추가하거나 나중 단계와 동일한 세부 수준을 사용할 데이터를 집계하는 등의 다양한 작업을 수행하는 여러 단계 유형을 삽입해야 할 수 있습니다.

**참고**: 표시되는 메뉴 옵션은 Tableau Prep Builder 버전에 따라 달라지며 흐름의 다음 단계를 작성하기 위한 단계를 추가하는지, 아니면 기존 단계 사이에 단계를 추가하는지에 따라서도 달라집니다. Tableau Prep Builder 버전 2019.3.1 이하를 사용하는 경우 메뉴 옵션을 보려면 해당 섹션을 참조하십시오.

이러한 메뉴를 사용하여 입력 단계를 추가할 수는 없습니다. 대신 연결 패널의 테이블을 흐름 패널로 끌어와야 합니다. 자세한 내용은 [데이터에 연결](https://help.tableau.com/current/prep/ko-kr/prep_connect.htm)을 참조하십시오.

### 단계 추가

데이터에 연결하고 테이블을 캔버스로 끌어다 놓은 후 더하기 ![흐름 단계를 추가하기 위한 더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_add_icon.png) 단추를 클릭하여 메뉴에서 단계 유형을 선택하거나 제안된 정리 단계(Tableau Prep Builder 버전 2020.3.3 이상 및 웹)를 클릭하여 자동으로 정리 단계를 흐름에 추가합니다.

<table style="width: 100%;"><colgroup><col style="width: 267px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_plus_iconmenu.png" alt="Tableau Prep 흐름선 메뉴가 열리고 Prep 옵션이 표시되어 있습니다."></p></td><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_first5.png" alt="제안된 정리 단계를 보여주는 Tableau Prep Builder 흐름 인터페이스입니다."></td></tr></tbody></table>

단계 유형 선택:

- 정리 단계: 정리 단계를 추가하여 다양한 정리 동작을 수행합니다. 사용할 수 있는 다양한 정리 동작에 대한 자세한 내용은 [데이터 정리 및 변형](https://help.tableau.com/current/prep/ko-kr/prep_clean.htm)을 참조하십시오.
    
    **참고**: Tableau Prep Builder 버전 2019.4.2에서 분기 추가 옵션이 정리 단계 옵션으로 바뀌었습니다. 흐름을 서로 다른 분기로 분할하려면 두 기존 단계 사이에서 더하기 ![흐름 단계를 추가하기 위한 더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_add_icon.png) 단추를 클릭하고 추가 메뉴에서 단계 유형을 선택합니다.
- 새 행: 새 행을 생성하여 순차적 데이터 집합의 간격을 채웁니다. 자세한 내용은 [순차적 데이터의 간격 채우기](https://help.tableau.com/current/prep/ko-kr/prep_new_rows.htm)를 참조하십시오.
    
    집계: 집계 단계를 만들어 필드를 선택하고 필드의 세부 수준을 변경합니다. 자세한 내용은 [값 집계 및 그룹화](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Group)를 참조하십시오.
- 피벗: 피벗 단계를 만들어 열 데이터를 행으로 또는 행 데이터를 열로 변환하는 것과 같은 다양한 피벗 옵션을 수행합니다. 피벗에 새 데이터를 자동으로 추가하도록 와일드카드 피벗을 설정할 수도 있습니다. 자세한 내용은 [데이터 피벗](https://help.tableau.com/current/prep/ko-kr/prep_pivot.htm)을 참조하십시오.
- 조인: 데이터 테이블을 결합하는 조인 단계를 만듭니다. 메뉴 옵션에서 조인을 만들 경우 다른 입력을 조인에 수동으로 추가하고 조인 절을 추가해야 합니다. 다른 방법으로, 아래에 표시된 것처럼 단계를 끌어 놓아 파일을 자동으로 조인할 수 있습니다. 조인 만들기에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Join)을 참조하십시오.
    
    ![단계 유니온 또는 조인을 위해 다른 흐름 단계 위로 흐름 단계를 끌어옵니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addjoinorunion.png)
    
    관계 데이터가 있는 테이블을 포함하는 데이터베이스에 연결하는 경우 흐름 패널의 메뉴에서 조인을 만들 수도 있습니다. 이 방법을 사용하여 테이블을 조인하는 방법에 대한 자세한 내용은 [입력 단계에서 데이터 조인](https://help.tableau.com/current/prep/ko-kr/prep_add_input_data.htm#table_relations_joins)을 참조하십시오.
- 유니온: 유니온 단계를 만듭니다. 테이블을 단계로 끌어온 다음 표시되는 추가 옵션에 놓는 방법으로 테이블을 유니온에 추가합니다. 다른 방법으로, 단계를 다른 단계에 끌어 놓아 파일을 유니온할 수 있습니다. 유니온 만들기에 대한 자세한 내용은 [데이터 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Union)을 참조하십시오.

- 스크립트(Tableau Prep Builder 버전 2019.3.1 이상 및 웹): 스크립트 단계를 만들어 R 및 Python 스크립트를 흐름에 포함합니다. 스크립트 단계는 현재 Tableau Cloud에서 지원되지 않습니다. 자세한 내용은 [R 및 Python 스크립트를 흐름에 사용](https://help.tableau.com/current/prep/ko-kr/prep_scripts.htm)을 참조하십시오.
- 예측: Einstein Discovery로 구동되는 모델을 사용하여 흐름의 데이터에 대한 예측 점수를 대량으로 매길 수 있습니다. 자세한 내용은 [흐름에 Einstein Discovery 예측 추가](https://help.tableau.com/current/prep/ko-kr/prep_predictions.htm)를 참조하십시오.
- 출력: 출력 단계를 만들어 출력을 추출 파일(.hyper) 또는 .csv 파일로 저장하거나, 출력을 서버에 데이터 원본으로 게시하거나, 흐름 출력을 데이터베이스에 씁니다.
    
    출력 단계를 파일에 저장하는 기능은 현재 웹에서 지원되지 않습니다. 출력 유형에 대한 자세한 내용은 [작업 저장 및 공유](https://help.tableau.com/current/prep/ko-kr/prep_save_share.htm)를 참조하십시오.
- 붙여넣기: 동일한 흐름에서 복사된 단계를 추가합니다. 동일한 흐름의 단계 복사 및 붙여넣기에 대한 자세한 내용은 [데이터 정리 및 변형](https://help.tableau.com/current/prep/ko-kr/prep_clean.htm#copy_paste)를 참조하십시오.
- 흐름 삽입(Tableau Prep Builder 버전 2019.3.2 이상 및 웹): 다른 흐름에서 저장한 흐름 단계를 현재 흐름에 추가합니다. 단계를 기존 단계의 끝에 추가하거나 기존 단계 사이에 삽입할 수 있습니다. 흐름에서 저장된 흐름 단계를 사용하는 것에 대한 자세한 내용은 [재사용 가능한 흐름 단계 만들기](https://help.tableau.com/current/prep/ko-kr/prep_copy_reuse_steps.htm#reuse_flows)를 참조하십시오.
    
    **참고**: 이 옵션은 Tableau Prep Builder 버전 2019.4.2에서 이 메뉴에 추가되었습니다. 이전 버전에서는 흐름 패널의 빈 공간을 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)하여 흐름 단계를 추가할 수 있습니다.

### 단계 삽입

기존 단계 사이에 단계를 삽입합니다. 이 메뉴에서는 입력 및 출력 단계 유형을 사용할 수 없습니다. 옵션은 제품 버전에 따라 다릅니다. 이전 버전의 Tableau Prep Builder를 사용하는 경우 아래의 **버전 2019.3.1 이하** 섹션을 참조하십시오.

1. 단계를 삽입하려는 흐름선의 중앙으로 마우스오버하여 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘이 표시되도록 합니다. 그런 다음 아이콘을 클릭하고 단계 유형을 선택합니다.
    
    **참고**: 제품 버전에 따라 표시되는 옵션이 다를 수 있습니다. 예를 들어 Tableau Prep Builder 버전 2019.4.2에서 이 메뉴에 흐름 삽입이 추가되었습니다.
    
    ![단계를 삽입하려는 흐름선의 중앙으로 마우스오버하여 더하기 아이콘이 표시되면 아이콘을 클릭하고 단계 유형을 선택합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_insert_menu2.png)
2. 단계 유형 선택:
    
    - 정리 단계: 기존 단계 사이에 삽입 단계를 추가하여 다양한 정리 동작을 수행합니다. 사용할 수 있는 다양한 정리 동작에 대한 자세한 내용은 [데이터 정리 및 변형](https://help.tableau.com/current/prep/ko-kr/prep_clean.htm)을 참조하십시오.
    - 새 행: 새 행을 생성하여 순차적 데이터 집합의 간격을 채웁니다. 자세한 내용은 [순차적 데이터의 간격 채우기](https://help.tableau.com/current/prep/ko-kr/prep_new_rows.htm)를 참조하십시오.
    - 집계: 기존 단계 사이에 집계 단계를 삽입하여 필드를 선택하고 필드의 세부 수준을 변경합니다. 자세한 내용은 [값 집계 및 그룹화](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Group)를 참조하십시오.
    - 피벗: 기존 단계 사이에 피벗 단계를 삽입하여 열 데이터를 행으로 또는 행 데이터를 열로 변환하는 것과 같은 다양한 피벗 옵션을 수행합니다. 피벗에 새 데이터를 자동으로 추가하도록 와일드카드 피벗을 설정할 수도 있습니다. 자세한 내용은 [데이터 피벗](https://help.tableau.com/current/prep/ko-kr/prep_pivot.htm)을 참조하십시오.
    - 조인: 기존 단계 사이에 조인 단계를 삽입합니다. 메뉴 옵션에서 조인을 만들 경우 다른 입력을 조인에 수동으로 추가하고 조인 절을 추가해야 합니다. 다른 방법으로, 아래에 표시된 것처럼 단계를 끌어 놓아 파일을 자동으로 조인할 수 있습니다.
        
        ![단계 유니온 또는 조인을 위해 다른 흐름 단계 위로 흐름 단계를 끌어옵니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addjoinorunion.png)
        
        조인 만들기에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Join)을 참조하십시오.
        
        관계 데이터가 있는 테이블을 포함하는 데이터베이스에 연결하는 경우 흐름 패널의 메뉴에서 조인을 만들 수도 있습니다. 이 방법을 사용하여 테이블을 조인하는 방법에 대한 자세한 내용은 [입력 단계에서 데이터 조인](https://help.tableau.com/current/prep/ko-kr/prep_add_input_data.htm#table_relations_joins)을 참조하십시오.
    - 유니온: 유니온 단계를 삽입합니다. 테이블을 단계로 끌어온 다음 표시되는 추가 옵션에 놓는 방법으로 테이블을 유니온에 추가합니다. 다른 방법으로, 단계를 다른 단계에 끌어 놓아 파일을 유니온할 수 있습니다. 유니온 만들기에 대한 자세한 내용은 [데이터 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Union)을 참조하십시오.
    - 스크립트(Tableau Prep Builder 버전 2019.3.1 이상 및 웹): 스크립트 단계를 삽입하여 R 및 Python 스크립트를 흐름에 포함합니다. 스크립트 단계는 현재 Tableau Cloud에서 지원되지 않습니다. 자세한 내용은 [R 및 Python 스크립트를 흐름에 사용](https://help.tableau.com/current/prep/ko-kr/prep_scripts.htm)을 참조하십시오.
    - 예측: Einstein Discovery로 구동되는 모델을 사용하여 흐름의 데이터에 대한 예측 점수를 대량으로 매길 수 있습니다. 자세한 내용은 [흐름에 Einstein Discovery 예측 추가](https://help.tableau.com/current/prep/ko-kr/prep_predictions.htm)를 참조하십시오.
    - 붙여넣기: 동일한 흐름에서 복사된 단계를 기존 단계 사이에 삽입합니다. 동일한 흐름의 단계 복사 및 붙여넣기에 대한 자세한 내용은 [데이터 정리 및 변형](https://help.tableau.com/current/prep/ko-kr/prep_clean.htm#copy_paste)를 참조하십시오.
    - 흐름 삽입(Tableau Prep Builder 버전 2019.3.2 이상 및 웹): 다른 흐름에서 저장한 흐름 단계를 현재 흐름에 삽입합니다. 단계를 기존 단계의 끝에 추가하거나 기존 단계 사이에 삽입할 수 있습니다. 흐름에서 저장된 흐름 단계를 사용하는 것에 대한 자세한 내용은 [재사용 가능한 흐름 단계 만들기](https://help.tableau.com/current/prep/ko-kr/prep_copy_reuse_steps.htm#reuse_flows)를 참조하십시오.
        
        **참고**: 이 옵션은 Tableau Prep Builder 버전 2019.4.2에서 이 메뉴에 추가되었습니다. 이전 버전에서는 흐름 패널의 빈 공간을 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)하여 흐름 단계를 삽입할 수 있습니다.

버전 2019.3.1 이하

1. 단계를 마우스오버하여 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘이 나타나면 해당 아이콘을 클릭하고 단계 유형을 선택합니다. 단계 삽입: 기존 단계 사이에 정리 단계를 삽입합니다. 다른 모든 옵션을 사용하는 경우 흐름에서 분기가 만들어집니다.
    
    ![단계 삽입을 사용하면 기존 단계 사이에 정리 단계가 삽입됩니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_insert_menu_2019.3.1b.png)
2. 다음 옵션 중에서 선택합니다.
    
    - 분기 추가: 흐름을 서로 다른 분기로 분할합니다.
    - 단계 삽입: 기존 단계 사이에 삽입 단계를 추가하여 다양한 정리 작업을 수행합니다. 사용할 수 있는 다양한 정리 동작에 대한 자세한 내용은 [데이터 정리 및 변형](https://help.tableau.com/current/prep/ko-kr/prep_clean.htm)을 참조하십시오.
    - 집계 추가: 집계 또는 그룹화하려는 필드를 선택할 수 있는 집계 단계를 만듭니다. 자세한 내용은 [값 집계 및 그룹화](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Group)를 참조하십시오.
    - 피벗 추가: 다양한 피벗 옵션을 수행하여 열 데이터를 행으로, 행 데이터를 열로 변환할 수 있는 피벗 단계를 만듭니다. 자세한 내용은 [데이터 피벗](https://help.tableau.com/current/prep/ko-kr/prep_pivot.htm)을 참조하십시오.
    - 조인 추가: 수동으로 다른 입력을 조인에 추가하고 조인 절을 추가할 수 있는 조인 단계를 만듭니다. 다른 방법으로, 단계를 끌어 놓아 파일을 조인할 수 있습니다. 다음 예제에서는 Orders\_Central 입력 단계를 끌어와 조인 위에 놓는 것을 보여줍니다.
        
        ![단계 유니온 또는 조인을 위해 다른 흐름 단계 위로 흐름 단계를 끌어옵니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addjoinorunion.png)
        
        조인 만들기에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Join)을 참조하십시오.
        
        Tableau Prep Builder 버전 2019.1.3 이상에서 관계 데이터가 있는 테이블이 포함된 데이터베이스에 연결하는 경우 흐름 패널의 메뉴에서 조인을 만들 수도 있습니다. 이 방법을 사용하여 테이블을 조인하는 방법에 대한 자세한 내용은 [입력 단계에서 데이터 조인](https://help.tableau.com/current/prep/ko-kr/prep_add_input_data.htm#table_relations_joins)을 참조하십시오.
    - 유니온 추가: 유니온 단계를 만듭니다. 테이블을 단계로 끌어온 다음 표시되는 추가 옵션에 놓는 방법으로 테이블을 유니온에 추가합니다. 다른 방법으로, 단계를 다른 단계에 끌어 놓아 파일을 유니온할 수 있습니다. 유니온 만들기에 대한 자세한 내용은 [데이터 유니온](https://help.tableau.com/current/prep/ko-kr/prep_combine.htm#Union)을 참조하십시오.
    - 스크립트 추가(버전 2019.3.1 이상): 스크립트 단계를 만들어 R 및 Python 스크립트를 흐름에 포함합니다. 자세한 내용은 [R 및 Python 스크립트를 흐름에 사용](https://help.tableau.com/current/prep/ko-kr/prep_scripts.htm)을 참조하십시오.
    - 출력 추가: 출력을 추출 파일(.hyper) 또는 .csv 파일로 저장하거나 출력을 서버에 데이터 원본으로 게시하려면 이 옵션을 선택합니다.

## 단계 그룹화

_Tableau Prep Builder 버전 2020.3.3 이상 그리고 Tableau Server 또는 Tableau Cloud 버전 2020.4부터 지원됩니다._

그룹화 옵션을 사용하면 크고 복잡한 흐름의 섹션을 폴더로 분류하여 흐름을 쉽게 실행할 수 있게 하거나, 문제를 해결하거나, 다른 사람과 공유할 수 있습니다. 그룹의 색상을 변경하거나, 설명을 추가하거나, 그룹화된 단계를 복사하여 흐름의 다른 영역에 붙여 넣거나, Tableau Prep Builder에서 그룹화된 단계를 서버의 파일에 저장하여 다른 흐름에서 재사용할 수도 있습니다.

![그룹 1 파일 폴더 아이콘과 그룹 2 파일 폴더 아이콘이 하이라이트된 복잡한 순서도입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupsteps5.png)

#### 단계 그룹화를 위한 요구 사항

- 단계는 흐름선과 직접 연결되어야 합니다.
- 단계는 한 번에 한 그룹에만 포함될 수 있습니다.
- 그룹은 중첩될 수 없습니다.
- 그룹의 단계 사이를 연결하는 흐름선을 유지하는 한 언제든지 그룹의 단계를 추가하거나 제거할 수 있습니다. 이 조건은 이미 그룹에 포함된 흐름에서 단계를 제거하는 경우에도 적용됩니다. 이 시나리오에서는 그룹이 자동으로 그룹 해제됩니다.

### 그룹 만들기

흐름에서 일련의 연결된 단계를 선택한 다음(클릭하고 끌기로 여러 단계를 한 번에 선택할 수도 있음) 선택한 단계를 마우스 오른쪽 단추로 클릭하거나 Cntrl-클릭(MacOS)하고 메뉴에서 그룹을 선택합니다.

![드롭다운 메뉴가 열려 있고 '그룹'이 표시된 순서도입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupsteps2.png)

그룹을 만든 후 다음 중 하나를 수행할 수 있습니다.

- 언제든지 그룹을 확장(![반대 방향을 가리키는 두 개의 대각선 화살표입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupsteps4.png))하거나 축소(![대각선으로 서로를 가리키는 두 개의 화살표입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupsteps7.png))하려면 이중 화살표를 클릭합니다.
- 연결된 단계를 끌어 축소된 폴더에 놓아 그룹에 더 많은 단계를 추가합니다.
- 그룹의 단계를 제거합니다. 확장된 상태에서 단계를 마우스 오른쪽 단추로 클릭하거나 Cntrl-클릭(Mac OS)하고 그룹에서 제거를 선택합니다.
    
    **참고**: 제거할 경우 그룹의 연속성이 끊어지는 단계에는 이 옵션을 사용할 수 없습니다.
- 축소된 상태에서 마우스 오른쪽 단추를 클릭하거나 Cntrl-클릭(MacOS)하여 메뉴를 열고 다음 옵션 중에서 선택합니다.
    
    ![선택한 파일 폴더 아이콘 아래에 있는 메뉴이며, 그룹을 조정하는 옵션을 제공합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupsteps6.png)
    
    - 이름 바꾸기: 그룹 이름을 변경합니다.
    - 설명 추가: 그룹에 대한 설명을 입력합니다.
    - 색상 편집: 그룹 폴더의 색상을 변경합니다. 이 경우 그룹의 개별 단계 색상을 변경되지 않습니다.
    - 그룹 확장: 그룹의 모든 단계를 표시합니다. 이중 화살표 ![반대 방향을 가리키는 두 개의 대각선 화살표입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_groupsteps4.png)를 클릭하여 그룹을 확장할 수도 있습니다.
    - 그룹 해제: 그룹에서 모든 단계를 제거하고 그룹을 삭제합니다.
    - 복사: 그룹과 그룹의 모든 단계를 클립보드에 복사하여 흐름의 다른 곳에 붙여 넣을 수 있게 합니다. 복사 및 붙여넣기 사용에 대한 자세한 내용은 [단계 복사 및 붙여넣기](https://help.tableau.com/current/prep/ko-kr/prep_copy_reuse_steps.htm#copy_steps)를 참조하세요.
    - 단계를 흐름으로 저장(Tableau Prep Builder만 해당): 그룹화된 단계를 로컬로 컴퓨터의 파일에 저장하거나, Tableau Server 또는 Tableau Cloud에 게시하여 다른 사용자와 공유하거나, 다른 흐름에서 사용합니다. 재사용할 수 있도록 흐름을 저장하는 것에 대한 자세한 내용은 [재사용 가능한 흐름 단계 만들기](https://help.tableau.com/current/prep/ko-kr/prep_copy_reuse_steps.htm#reuse_flows)를 참조하십시오.
    - 제거: 흐름에서 그룹 및 그룹의 모든 단계를 제거합니다.
- (버전 2021.1.2 이상) 확장된 상태에서 확장된 그룹 영역을 마우스 오른쪽 단추로 클릭하거나 Cntrl-클릭(MacOS)하여 메뉴를 열고 그룹을 축소하거나 단계를 그룹 해제합니다.
    
    ![주문 및 반품을 보여주는 '그룹 1'이라는 프로세스 다음에 '정리 2'라는 단계가 뒤따르고 이에 대한 '축소' 및 '그룹 해제' 옵션이 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_group_ungroup_menu.png)

## 흐름 색 구성표 변경

Tableau Prep은 기본적으로 흐름의 각 단계에 색상을 지정합니다. 이 색 구성표는 흐름 전체에 적용되므로 정리 단계를 적용할 때 흐름 전체에서 데이터를 추적할 수 있으며, 데이터를 조인하거나, 유니온하거나, 집계할 때 작업의 영향을 받는 파일을 파악할 수 있으므로 작업이 쉬워집니다.

단계에 대해 다른 색 구성표를 선택하려면 다음 작업을 수행합니다.

1. 하나 이상의 단계를 선택합니다.
2. 선택한 단계를 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)하고 색상 편집을 선택합니다.
    
    ![표시된 단계 색상을 변경할 수 있는 색상 편집 옵션과 색상표가 있는 흐름 단계의 마우스 오른쪽 클릭 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_edit_colors.png)
3. 색상표에서 색상을 클릭하여 적용합니다.

단계 색상을 기본 색상으로 재설정하려면 다음 작업 중 하나를 수행합니다.

- 상단 메뉴에서 실행 취소를 클릭합니다.
- Cntrl+Z 또는 Command-Shift-Z(MacOS)을 누릅니다.
- 변경한 단계를 선택하고, 선택한 단계를 마우스 오른쪽 단추로 클릭한 다음 색상 편집을 선택합니다. 그런 다음 색상표 하단에서 색상 재설정을 선택합니다.

## 흐름에서 단계 제거

흐름의 어느 지점에서나 단계나 단계 사이의 흐름선을 제거할 수 있습니다.

**참고**: 축소된 단계 그룹의 들어오거나 나가는 흐름선은 제거할 수 없습니다. 먼저 그룹을 확장하거나 단계를 그룹 해제해야 합니다.

- 단계 또는 흐름선을 제거하려면 제거하려는 단계 또는 흐름선을 선택하고 요소를 마우스 오른쪽 단추로 클릭한 다음 제거를 선택합니다.
- 여러 단계 또는 흐름선을 제거하려면 다음 중 하나를 수행합니다.
    
    - 마우스를 끌어 전체 흐름 부분을 선택합니다. 그런 다음 선택된 단계 중 하나를 마우스 오른쪽 단추로 클릭하거나 Ctrl 키를 누른 채로 클릭(Mac OS)하고 제거를 선택합니다.
    - Ctrl+A 또는 Cmd+A(MacOS)를 눌러 흐름의 모든 요소를 선택하거나 Ctrl+클릭 또는 Cmd+클릭(MacOS)하여 특정 요소를 선택한 다음 Delete 키를 누릅니다.

## 흐름 단계 및 정리 동작에 설명 추가

흐름을 작성하고 다양한 정리 작업을 수행할 때 나중에 흐름을 보거나 처리하는 사용자가 단계를 보다 쉽게 이해할 수 있도록 설명을 추가할 수 있습니다. 흐름 패널에서 직접 흐름의 개별 단계에 설명을 추가하거나, 단계 그룹 또는 변경사항 패널의 정리 동작에 설명을 추가하여 변경 내용에 대한 추가 컨텍스트를 제공할 수 있습니다. 설명의 최대 길이는 200자입니다.

변경사항 패널에서 변경 내용을 보는 방법에 대해 자세한 내용은 [변경 내용 보기](https://help.tableau.com/current/prep/ko-kr/prep_clean.htm#changes_pane)를 참조하십시오.

### 흐름 단계에 설명 추가

설명을 추가하면 단계 아래에 메시지 ![말풍선으로 표시된 설명 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_description_icon.png) 아이콘이 추가됩니다. 이 아이콘을 클릭하여 흐름 패널에서 설명 텍스트를 표시하거나 숨길 수 있습니다.

1. 흐름 패널에서 단계를 선택합니다.
2. 다음 작업 중 하나를 수행합니다.
    
    - 단계를 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)한 다음 메뉴에서 설명 추가를 선택합니다.
        
        ![설명 추가 옵션이 하이라이트되어 있는 Tableau Prep 흐름 단계의 마우스 오른쪽 클릭 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_description.png)
    - 단계의 이름 필드를 두 번 클릭한 다음 설명 추가를 클릭합니다.
        
        ![흐름 패널에 흐름 단계에 대한 설명을 입력할 수 있는 텍스트 상자가 표시된 Tableau Prep 흐름입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_description5.png)
3. 텍스트 상자에 설명을 입력합니다.
    
    ![흐름 단계에 대한 설명 텍스트 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_description2.png)
4. 텍스트 상자 바깥쪽을 클릭하거나 Enter 키를 눌러 변경 내용을 적용합니다. 기본적으로 설명은 단계 아래에 표시됩니다. 설명을 숨기려면 메시지 ![말풍선으로 표시된 설명 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_description_icon.png) 아이콘을 클릭합니다.
5. 설명을 편집하거나 삭제하려면 단계 또는 설명을 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)합니다. 그런 다음 메뉴에서 설명 편집 또는 설명 삭제를 선택합니다.
    
    ![설명 편집 옵션이 하이라이트되어 있는 Tableau Prep 흐름 단계의 마우스 오른쪽 클릭 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_description3.png)

### 변경 항목에 설명 추가

Tableau Prep Builder 버전 2019.1.1 이상 및 웹에서 변경사항 패널의 항목에 설명을 추가할 수 있습니다.

1. 흐름 패널에서 단계를 선택합니다.
2. 변경사항 패널 또는 변경사항 탭을 엽니다.
3. 변경사항 패널의 항목을 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)하고 설명 추가를 선택합니다.
    
    !['설명 추가'가 하이라이트되고 오른쪽 클릭 메뉴가 표시된 흐름의 변경사항 패널입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_change_description.png)
4. 변경 작업에 대한 설명을 입력합니다.
    
    ![하이라이트된 항목과 설명을 입력할 수 있는 텍스트 상자가 열린 변경사항 패널입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_change_description2.png)
    
    변경 사항에 대해 생성된 텍스트 아래에 설명 ![말풍선으로 표시된 설명 아이콘입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_description_icon.png) 아이콘과 함께 설명이 나타납니다.
    
    ![하이라이트된 항목과 변경 사항에 대한 설명이 표시된 변경사항 패널입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_change_description3.png)
5. 설명을 편집하거나 삭제하려면 변경 항목을 마우스 오른쪽 단추로 클릭하거나 Ctrl-클릭(MacOS)하고 설명 편집 또는 설명 삭제를 선택합니다.

## 흐름 레이아웃 재구성

_Tableau Prep Builder 버전 2019.2.2 이상 그리고 Tableau Server 또는 Tableau Cloud 버전 2020.4부터 지원됩니다._

흐름을 작성할 때 Tableau Prep Builder는 기본 레이아웃을 사용합니다. 각 흐름은 왼쪽에서 오른쪽으로 레이아웃되고 처리되며 입력 단계는 캔버스의 맨 왼쪽에서 시작하고 출력 단계는 캔버스의 오른쪽에서 끝납니다. 그러나 크고 복잡한 흐름을 작성하게 되면 금방 흐름을 따라갈 수 없게 됩니다.

흐름 레이아웃을 이해하기 쉬운 형태로 구성하기 위해 단계를 선택하고 이동하여 흐름의 레이아웃을 정리할 수 있습니다. 예를 들어, 교차하는 흐름선을 수정하거나, 흐름 단계를 이동하여 불필요한 공백을 정리하거나, 명확한 이벤트 순서를 나타내도록 흐름 단계를 재배치할 수 있습니다.

예를 들어, 다음 흐름은 혼란스럽고 따라 이동하기가 어렵습니다.

![데이터 정리 및 준비 단계가 있는 순서도입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_messy_flow.png)

이 흐름을 정리하려면 단계를 선택하고 위, 아래, 왼쪽 또는 오른쪽으로 끌어 캔버스의 새 위치에 놓으면 됩니다. 흐름 단계는 왼쪽에서 오른쪽으로의 프로세스 흐름을 방해하는 위치로 이동할 수 없습니다. 예를 들어, 조인 단계 앞에 배치된 유니온 단계를 같은 흐름에서 조인 단계 뒤에 있는 위치로 끌어 놓을 수 없습니다.

흐름 단계를 허용되는 위치로 끌어 놓으면 주황색 상자가 표시됩니다. 허용되지 않는 위치이면 주황색 상자가 표시되지 않으며 단계를 끌어 놓으려고 하면 원래 위치로 돌아갑니다.

흐름에서 단계를 이동하려면:

1. 흐름 패널에서 이동하려는 단계를 선택합니다. 특정 단계를 클릭하거나, 끌기로 여러 단계를 선택하거나, Ctrl 키 또는 Cmd 키(MacOS)를 누른 채로 클릭하여 인접하지 않은 단계를 선택할 수 있습니다.
2. 단계를 끌어 새 위치에 놓습니다.
    
    **참고**: 이동하여 재배치한 위치가 마음에 들지 않으면 상단 메뉴에서 실행 취소를 클릭하여 되돌릴 수 있습니다. 그러나 단계를 이동하는 과정에서 정리 작업을 수행한 경우 해당 작업도 실행 취소될 수 있습니다. 실행 취소 옵션은 수행한 순서대로 작업을 되돌립니다.

"단계 흐름 재구성" 작업 직접 보기

다음 예제에서는 끌어 놓기를 사용하여 흐름을 재배치하는 방법을 보여 줍니다.

## 흐름 탐색기 도구 사용

대형 흐름에서 작업하는 경우 앞뒤로 스크롤하여 흐름에서 뒤로 돌아가야 하는 특정 영역을 검색하려면 어려울 수 있습니다. 흐름 탐색기 도구를 사용하면 이 작업이 쉬워집니다. 흐름 탐색기는 흐름의 축소 버전으로, 캔버스의 오른쪽 아래에 나타납니다.

![Tableau Prep에서 다양한 데이터 원본에 대한 데이터 변환을 표시하는 순서도입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_navigator.png)

그래픽의 영역을 클릭하여 흐름의 해당 영역으로 이동하거나 다음 툴바 ![100% 확대/축소 컨트롤이 있는 도구 모음입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_flow_nav_toolbar.png) 옵션을 사용하여 탐색할 수 있습니다.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>툴바 옵션</th><th>설명</th></tr><tr><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_flow_nav_hide.png" alt="아래쪽 화살표 아이콘입니다."></td><td>흐름 탐색기 그래픽을 축소합니다. 축소된 상태에서는 비율 표시기만 표시될 수 있습니다. 이 표시기를 마우스오버하여 툴바를 확장하고 위쪽 화살표 <img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_flow_nav_show.png" alt="위쪽을 가리키는 화살표이며, 클릭하면 흐름 탐색기 그래픽이 확장됩니다.">를 클릭하여 그래픽을 다시 확장할 수 있습니다.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_flow_nav_show.png" alt="위쪽을 가리키는 화살표이며, 클릭하면 흐름 탐색기 그래픽이 확장됩니다."></td><td>흐름 탐색기 그래픽을 확장합니다.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_flow_nav_fit.png" alt="화면에 맞게 흐름을 변경하기 위한 크기 아이콘입니다."></td><td>흐름의 크기를 화면에 맞게 변경합니다.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/ko-kr/Img/prep_flow_nav_percentage.png" alt="흐름 캔버스의 확대/축소를 조정하는 빼기 기호, 더하기 기호, 숫자 백분율입니다."></td><td>흐름을 확대하고 축소합니다. 비율 표시기를 클릭하여 뷰를 100%로 복원할 수 있습니다.</td></tr></tbody></table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e41c1bd7e174e1bbef2ed894b78e253d2fdfafd505e7bc6e8b149828b055026
title: 데이터 원본 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/howto_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/howto_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a3e1fba8e8d237280a3bdfc697e3e9922bfc5faa8ba648f745103b925ea6d41
description: Edit data sources, including joining tables, creating calculations, and renaming fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 편집

통합 문서의 기능을 향상할 수 있도록 통합 문서가 사용하는 데이터 원본을 수정합니다.데이터 원본을 편집하면 조인 작업을 통해 테이블을 추가하는 등 다양한 작업을 수행할 수 있습니다.일반적인 편집 작업에 대한 자세한 내용은 다음 리소스를 참조하십시오.

- **데이터에 테이블 추가**:. 데이터 원본의 [여러 테이블을 결합](https://help.tableau.com/current/pro/desktop/ko-kr/relate_tables.htm)하여 포괄적인 인사이트를 얻고 더 많은 정보에 기반한 분석을 수행하는 방법을 알아보십시오.
- **사용자 지정 SQL 쿼리에 연결(Tableau Desktop)**: [사용자 지정 SQL 쿼리에 연결](https://help.tableau.com/current/public/desktop/ko-kr/customsql.htm)하여 SQL의 강력한 기능을 사용하여 특정 요구 사항에 따라 데이터를 추출하고 조작하는 방법을 알아보십시오.
- **저장 프로시저 사용(Tableau Desktop)**: [저장 프로시저 사용](https://help.tableau.com/current/public/desktop/ko-kr/connect_basic_stored_procedures.htm)하는 경우 인사이트를 얻고 데이터에 대해 미리 정의된 동작 또는 계산 집합을 실행할 수 있습니다.

## 데이터 원본을 편집하는 방법

1. 아무 워크시트의 데이터 메뉴에서 데이터 원본을 선택합니다.
2. 데이터 원본 편집을 선택합니다.
3. 데이터 원본 페이지에서 데이터 원본을 변경합니다.데이터 테이블은 새 데이터 원본의 데이터로 업데이트됩니다.

![Tableau에서 데이터 원본에 연결하고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/howto_connect_img_1.01.png)

  

## 데이터 그리드 탐색

데이터 원본 페이지에는 데이터를 분석하고 시각화하는 옵션이 제공됩니다.이러한 옵션 중 하나는 정렬로, 이를 통해 데이터를 구조화된 방식으로 정렬할 수 있습니다.열과 행을 정렬하면 현재 정보를 쉽게 구성하고 이해할 수 있습니다.

### 열 정렬

열 정렬은 데이터를 정렬하는 간단하고 효율적인 방법입니다.테이블을 기준으로 정렬하든, 데이터 원본을 기준으로 정렬하든 프로세스는 간단합니다.그리드에서 필드 정렬 드롭다운 목록에 액세스하고 원하는 정렬 옵션을 선택하여 열을 정렬할 수 있습니다.

![데이터 원본 순서 옵션을 표시하는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/grid_sort_columns.png)

**참고:** 일부 작업에서 그리드에 새 열을 추가하는 경우 수정된 정렬 상태가 발생합니다.

### 행 정렬

특정 순서로 행을 정렬하려면 정렬 단추를 사용하면 됩니다.한 번의 클릭으로 행을 오름차순으로 정렬할 수 있습니다.내림차순으로 정렬하려면 정렬 단추를 한 번 더 클릭하십시오.선택 항목을 제거하려면 정렬 단추를 다시 클릭하십시오.

![고객 이름이 사전의 오름차순으로 정렬되어 있는 드롭다운 목록입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/grid_sort_rows.png)

## 필드명 변경 및 재설정

Tableau에서는 효과적인 데이터 분석 및 시각화를 위해 명확하고 의미 있는 열(필드) 이름을 부여하는 것이 중요합니다.

### 필드명 바꾸기

Tableau에서 필드명을 바꾸려면 다음을 수행하십시오.

1. 이름을 변경하려는 필드를 찾습니다.
2. 현재 이름을 두 번 클릭합니다.
3. 필드의 새 이름을 입력합니다.
4. Enter 키를 누르거나 필드 외부를 클릭하여 변경 내용을 저장합니다.

![오름차순으로 정렬된 고객 이름입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/grid_rename_column.png)

### 이름 재설정

필드명을 변경했다가 원래 이름으로 되돌리려는 경우를 위해 Tableau에서 재설정 옵션을 제공합니다.

1. 필드 드롭다운 메뉴를 클릭합니다.
2. **이름 재설정**을 선택합니다.

이름은 기초 데이터에 지정된 원래 이름으로 재설정됩니다.

![이름 재설정이 선택된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/grid_reset_name.png)

### 자동 이름 변경 되돌리기

되돌리기 명령을 사용하면 Tableau의 이름 지정 개선 기능에 따라 자동으로 수정된 모든 필드명을 재설정힐 수 있습니다.자세한 내용은 [필드 유형 감지 및 명명 기능 개선 사항 이해](https://help.tableau.com/current/public/desktop/ko-kr/data_clean_adm.htm)를 참조하십시오.

### 계산 만들기

계산을 통해 복잡한 데이터 조작을 수행하고 기존 데이터 집합에서 새로운 인사이트를 얻을 수 있습니다.Tableau는 세 가지 기본 계산 유형을 제공합니다.

- 기본 식
- 세부 수준(LOD) 식
- 테이블 계산

사용할 계산을 선택하는 데 도움이 필요하면 [올바른 계산 유형 선택](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_understand_which.htm)을 참조하십시오.

데이터 원본의 기존 필드에 기반하여 계산, 그룹 또는 구간차원을 만들 수 있습니다.시작하려면 열 드롭다운 화살표를 클릭하고 관련 옵션 중 하나를 선택합니다.

**참고:** 집계 계산을 만드는 경우 그리드에 표시된 값은 계산이 뷰의 세부 수준 컨텍스트에 사용되어야만 의미를 갖습니다.

![계산된 필드를 만드는 옵션이 선택된 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/grid_calcs_groups_bins.png)

### 추출 데이터 보기

웹 데이터 커넥터를 사용하면 추출된 데이터를 그리드에서 볼 수 있습니다.여기에는 MEDIAN과 같은 추출 전용 계산이 포함됩니다.추출 모드에서는 데이터 원본의 행 순서가 라이브 모드의 행 순서와 다를 수 있다는 점에 유의해야 합니다.

![MEDIAN 매출에 대한 추출 계산을 보여주는 뷰입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/grid_extract.png)

### 값 복사

그리드의 값을 복사하려면 다음 단계를 따르십시오.

1. 원하는 값을 선택합니다.
2. 선택한 값을 마우스 오른쪽 단추로 클릭합니다.
3. 메뉴에서 **복사**를 선택합니다.

## 시맨틱 검토

Tableau 내에서 메타데이터 그리드를 사용하여 데이터 원본의 시맨틱을 분석하고 수정할 수 있습니다.그리드는 데이터의 열과 해당 데이터 유형을 평가하는 방법을 제공합니다.열 이름 바꾸기, 숨기기, 데이터 유형 변경, 열의 지리적 역할 수정과 같은 일상적인 관리 작업을 수행할 수 있습니다.

**참고:** 큐브 데이터 원본을 처리할 때 특정 시맨틱 관리 작업이 다를 수 있습니다.

### 기본 시맨틱 보기

데이터 원본을 성공적으로 구성하면 정보가 그리드에 나타납니다.큐브(다차원) 데이터 원본에 연결하는 경우 데이터가 자동으로 표시됩니다.Salesforce 또는 Tableau 데이터 추출과 같은 대체 데이터 원본 유형의 경우 기본 뷰가 다를 수 있습니다.

### 시맨틱 검토

메타데이터 그리드는 데이터 원본의 열을 행으로 표시하여 각 열에 대한 필수 정보를 제공합니다.여기에는 열의 데이터 유형, Tableau의 필드명 및 원격 필드명이 포함됩니다.

### 시맨틱 관리

연결된 데이터 유형에 따라 여러 열을 한 번에 숨기거나 열 이름을 빠르게 변경하는 등 작업을 수행할 수 있습니다.

## 통합 문서에서 데이터 원본 위치 변경

통합 문서의 데이터로 작업할 때 데이터 원본의 위치를 변경해야 할 때가 있을 수 있습니다.데이터 원본의 이름이나 위치가 변경되었거나 유사한 데이터 원본에 분석을 적용하려는 경우 이 섹션에서는 작업 내용 손실 없이 통합 문서를 올바른 위치로 리디렉션하는 프로세스를 안내합니다.

### 데이터 원본의 위치 변경

1. 데이터 패널에서 편집하려는 데이터 원본을 마우스 오른쪽 단추로 클릭합니다.
2. 메뉴에서 **연결 편집**을 선택합니다.
3. 연결 편집 대화 상자에는 다음 두 가지 옵션이 있습니다.
    - 컴퓨터의 파일 시스템을 탐색하여 데이터 원본의 새 위치로 이동합니다.
    - **찾아보기** 단추를 클릭하고 다른 파일을 선택하여 새 데이터 원본을 모두 선택합니다.
4. 새 위치나 데이터 원본을 선택한 후 **확인**을 선택하여 변경 사항을 저장합니다.

![Microsoft Excel 파일에 대한 연결을 표시하는 Tableau 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/howto_connect_img_201.png)

## 필드 참조 바꾸기

데이터 원본을 바꾸면 해당 통합 문서의 모든 워크시트에서 기존 데이터 원본에 대한 업데이트가 새로운 데이터 원본으로 자동 적용됩니다.하지만 새 데이터 원본의 필드명이 기존 데이터 원본과 다를 경우, 유효하지 않은 필드에는 느낌표가 표시됩니다.이 문제를 해결하려면 이러한 필드의 참조를 바꾸면 됩니다.

'Customer Name'이라는 필드가 포함된 데이터 원본에 통합 문서가 연결되어 있다고 가정합니다.데이터 원본을 바꿨고 해당 필드명 중 하나가 'Name'입니다.이 경우 'Customer Name' 필드는 데이터 패널에 계속 표시되지만 유효하지 않은 것으로 표시됩니다.

필드를 다시 유효하게 만들려면 해당 참조를 바꾸십시오.즉, 잘못된 필드를 새 데이터 원본의 유효한 필드에 매핑할 수 있습니다.여기서는 'Customer Name'을 'Name'에 매핑합니다.

![데이터 원본 필드입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/howto_connect_img_501.png)

### 필드 참조 바꾸기

1. 데이터 패널에서 무효한 필드를 마우스 오른쪽 단추로 클릭(Mac의 또는 경우 Control 클릭)합니다.
2. **참조 바꾸기**를 선택합니다.
3. 참조 바꾸기 대화 상자에서 잘못된 필드에 해당하는 새 데이터 원본의 필드를 선택합니다.

![참조를 바꿀 수 있는 옵션이 있는 필드의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/howto_connect_img_502.png)

## 데이터 원본 이름 바꾸기

Tableau Desktop에서 데이터 원본에 대한 연결을 설정하면 이름을 지정하라는 메시지가 표시됩니다.이 이름은 Tableau 내에서 데이터 원본을 식별하는 데 사용되며 단일 통합 문서에 여러 데이터 원본이 있는 경우 유용할 수 있습니다.이를 통해 각 연결의 특정 세부 정보를 추적할 수 있습니다.

### 데이터 원본 이름 바꾸기

1. 데이터 메뉴로 이동합니다.
2. **이름 바꾸기**를 선택합니다.

연결 이름을 적절하게 지정하면 다양한 데이터 원본을 쉽게 구별하고 효율적으로 관리할 수 있습니다.데이터 메뉴에서 데이터 원본을 선택한 다음 **속성**을 선택하여 연결 속성을 검토할 수도 있습니다.

![데이터 원본 패널의 연결 편집 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/howto_connect_img_401.png)

## 데이터 원본 복제(Tableau Desktop)

테이블 추가, 필드 숨기기 및 표시, 필드 기본값 설정 등 데이터 원본을 변경하려는 경우가 있습니다.이러한 변경 내용은 해당 데이터 원본을 사용하는 모든 시트에 영향을 줍니다.데이터 원본을 복제하여 기존 시트에 영향을 주지 않고 변경할 수 있습니다.Tableau Desktop에서 데이터 원본을 복제하려면 다음 단계를 수행하십시오.

1. Tableau Desktop에서 통합 문서를 엽니다.
2. 화면 상단의 데이터 메뉴로 이동합니다.
3. 복제하려는 데이터 원본을 선택합니다.
4. 드롭다운 메뉴에서 **복제**를 선택합니다.

**참고:** 데이터 원본을 복제하면 복제본 이름에 "copy(복사본)"가 추가됩니다.이를 통해 원본과 복제본을 구별할 수 있습니다.

![데이터 원본을 복제하여 캔버스로 끌어다 놓고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/howto_connect_img_301.png)
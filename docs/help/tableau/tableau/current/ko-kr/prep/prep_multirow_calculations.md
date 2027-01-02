---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b7e7b25883d4fb674651c60c5340d3c2251cf7cfc5b32962700479b09da8eca
title: 다중 행의 값 계산
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/prep/prep_multirow_calculations.md
canonical_url: https://help.tableau.com/current/prep/ko-kr/prep_multirow_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 468877a0ba84573e35ee0f29676e4af5f27dafa4b207682536e7d078da8b48b0
description: Create multi-row calculations such as moving average and running totals in Tableau Prep.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 다중 행의 값 계산

**참고**: 버전 2020.4.1부터는 Tableau Server 및 Tableau Cloud에서 흐름을 만들고 편집할 수 있습니다. 이 항목의 내용은 언급하지 않는 한 모든 플랫폼에 적용됩니다. 웹에서 흐름을 작성하는 것에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_web_auth.htm) 및 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_web_auth.htm) 도움말에서 **웹에서의 Tableau Prep**을 참조하십시오.

다중 행 계산을 사용하면 흐름에서 여러 데이터 행 사이의 값을 계산할 수 있습니다. Tableau의 테이블 계산과 유사하지만 다중 행 계산은 흐름을 실행할 때 전체 데이터 집합에 적용됩니다. 다른 유형의 계산을 사용하여 결과 값에 기반하여 구축할 수도 있습니다.

**참고**: 계산된 필드를 만들 때 예약된 이름인 '레코드 수'를 사용해서는 안 됩니다. 이 예약된 이름을 사용하면 사용 권한 관련 오류가 발생합니다.

Tableau에서 테이블 계산은 비주얼리제이션의 값에만 적용됩니다. 결과 값에 기반하여 구축할 수 있지만 그렇게 하려면 다른 테이블 계산을 사용해야 합니다. Tableau에서 테이블 계산 사용에 대한 자세한 내용은 Tableau 도움말에서 [테이블 계산으로 값 변환](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_tablecalculations.htm)을 참조하십시오.

데이터 준비 중에 테이블 계산을 수행하면 Tableau에서 데이터를 분석할 때 더 큰 유연성을 얻을 수 있습니다. 뷰를 작성할 때 계산을 쉽게 재사용할 수 있으며 기본 계산은 필터링의 영향을 받지 않습니다. 쿼리 실행 후 테이블 계산이 다시 계산되지 않으므로 대규모 데이터 집합의 통합 문서 로드 시간이 더 빨라질 수 있습니다.

Tableau Prep은 현재 다음 다중 행 계산을 지원합니다.

- 차이: 현재 행 값과 다른 값의 차이를 계산합니다.
- 비율 차이: 현재 행 값과 다른 값의 차이를 백분율로 계산합니다.
- 이동 계산: 유연한 행 집합 내에서 숫자 필드의 합계 또는 평균을 반환합니다.
- 아래로 채우기 계산: 위 행에서 누락된 데이터를 계산하고 채웁니다.
- 누계 계산: 열에 있는 값의 합계 또는 평균을 계산합니다.

시각적 계산 에디터를 사용하여 신속하게 계산을 생성하거나 계산 에디터에서 사용자 지정 계산을 작성합니다.

## 차이 계산

_Tableau Prep Builder 2023.2 이상과 Tableau Cloud의 웹에서 지원됩니다. 또한 Tableau Server 2023.3 이상에서 지원됩니다._

차이 계산은 현재 값과 현재 행 앞 또는 뒤의 N개 행 값 사이의 차이를 계산합니다.

#### 시각적 계산 에디터

목록에서 필드를 선택하면 선택에 따라 Tableau Prep에서 자동으로 계산이 작성됩니다. 새 필드 결과의 미리 보기가 왼쪽 패널에 표시되고 패널의 맨 오른쪽에서 계산 결과를 검토할 수 있습니다.

1. 프로필 카드 또는 결과 패널에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 차이를 선택합니다.
    
    ![프로필 카드의 흐름 단계에서 계산된 필드 만들기 하위 메뉴에 '차이' 메뉴 항목이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_menu2.png)
2. 그룹화 기준 섹션에서 계산에 포함할 행이 있는 필드를 선택합니다. 이렇게 하면 계산을 수행할 때 테이블이 분할됩니다. 테이블의 모든 행에 계산을 적용하려면 기본값인 전체 테이블을 수락합니다.
    
    첫 번째 필드를 선택한 후 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 그룹화 기준 필드를 파티션에 더 추가합니다. 필드를 다시 정렬하거나 제거하려면 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택합니다.
    
    ![선택한 필드의 순서를 변경하는 데 사용되는 '차이' 대화 상자의 다시 정렬 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_reorder_menu.png)
3. 정렬 기준 섹션에서 정렬 순서로 사용할 필드를 선택합니다. 이 필드는 `LOOKUP` 함수가 테이블의 행을 정렬하는 방법을 지정하는 데 사용됩니다.
    
    계산된 필드 만들기 > 차이 메뉴 옵션을 선택한 필드가 날짜 또는 시간 필드인 경우 이 필드가 기본적으로 추가되지만 변경할 수 있습니다.
    
    더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 정렬 기준 필드를 계산에 더 추가합니다. 정렬 아이콘 ![정렬 아이콘입니다. 정렬 기준 필드 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_sort.png)을 클릭하여 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다. 또한 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택하여 필드를 다시 정렬하거나 제거할 수 있습니다.
4. 다음을 사용하여 계산 섹션에서 결과를 계산하는 데 사용할 값이 있는 필드를 선택합니다.
5. 차이 섹션에서 차이를 계산하는 데 사용할 행을 선택합니다. 예를 들어 이전 값, 2를 선택하여 현재 값과 해당 값 앞의 ２개 행 값 간의 차이를 계산합니다. 주석은 계산을 수행하는 데 사용된 행을 하이라이트합니다.
    
    기본적으로 계산 미리 보기에는 null이 아닌 첫 번째 행이 표시됩니다. 그러나 결과 테이블의 행을 클릭하면 선택한 값의 업데이트된 미리 보기를 볼 수 있습니다.
    
    ![계산 결과의 미리 보기를 보여주는 차이 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from.png)
    
    현재 설정으로 계산을 수행할 수 없는 경우 값이 부족함 주석이 표시됩니다. 이 문제를 해결하려면 다른 현재 값을 선택하거나 차이 섹션에서 구성을 변경하십시오.
    
    ![행 간의 차이를 계산하는 데 사용할 수 있는 값이 충분하지 않은 경우 '값이 부족함'이라는 도구 설명이 표시되는 차이 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_no_values.png)
6. 왼쪽 패널에서 필드 머리글을 두 번 클릭하고 계산의 이름을 입력합니다.
7. 완료를 클릭하여 새 계산된 필드를 추가합니다. 변경사항 패널에서 Tableau Prep이 생성한 계산을 확인할 수 있습니다. 편집을 클릭하여 변경을 수행할 시각적 계산 에디터를 엽니다.
    
    ![Tableau Prep에서 생성된 차이 계산에 대한 수식을 보여주는 흐름의 변경사항 패널입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_changes_pane.png)

#### 계산 에디터

두 값의 차이를 계산하기 위해 자체 계산을 작성하려면 계산 에디터에서 `LOOKUP` 함수를 사용하십시오.

1. 프로필 패널 툴바에서 계산된 필드 만들기를 클릭하거나 프로필 카드 또는 데이터 그리드에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 사용자 지정 계산을 선택합니다.
    
    ![프로필 카드의 흐름 단계에서 계산된 필드 만들기 하위 메뉴에 '사용자 지정 계산' 메뉴 항목이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_custom.png)
2. 계산 에디터에 식을 입력합니다. 예를 들어 지역별 현재 매출과 전날 매출의 차이를 구하려면 아래와 같은 계산을 만듭니다.
    
    {PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],1)}}
    
    ![지역 간 일일 매출 차이를 계산하는 구문을 보여주는 계산 에디터입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_syntax.png)
3. 계산의 이름을 입력하고 저장을 클릭합니다.

## 비율 차이 계산

_Tableau Prep Builder 2023.2 이상과 Tableau Cloud의 웹에서 지원됩니다. 또한 Tableau Server 2023.3 이상에서 지원됩니다._

비율 차이 계산은 현재 값과 현재 행 앞 또는 뒤의 N개 행 값 사이의 차이를 백분율로 계산합니다. 예: `Value1-Value2/Value2`.

#### 시각적 계산 에디터

목록에서 필드를 선택하면 선택에 따라 Tableau Prep에서 자동으로 계산이 작성됩니다. 새 필드 결과의 미리 보기가 왼쪽 패널에 표시되고 패널의 맨 오른쪽에서 계산 결과를 검토할 수 있습니다.

1. 프로필 카드 또는 결과 패널에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 비율 차이를 선택합니다.
    
    ![프로필 카드의 흐름 단계에서 계산된 필드 만들기 하위 메뉴에 '비율 차이' 메뉴 항목이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_pct_diff_from_menu.png)
2. 그룹화 기준 섹션에서 계산에 포함할 행이 있는 필드를 선택합니다. 이렇게 하면 계산을 수행할 때 테이블이 분할됩니다. 테이블의 모든 행에 계산을 적용하려면 기본값인 전체 테이블을 수락합니다.
    
    첫 번째 필드를 선택한 후 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 그룹화 기준 필드를 파티션에 더 추가합니다. 필드를 다시 정렬하거나 제거하려면 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택합니다.
    
    ![선택한 필드의 순서를 변경하는 데 사용되는 '차이' 대화 상자의 다시 정렬 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_reorder_menu.png)
3. 정렬 기준 섹션에서 정렬 순서로 사용할 필드를 선택합니다. 이 필드는 `LOOKUP` 함수가 테이블의 행을 정렬하는 방법을 지정하는 데 사용됩니다.
    
    계산된 필드 만들기 > 비율 차이 메뉴 옵션을 선택한 필드가 날짜 또는 시간 필드인 경우 이 필드가 기본적으로 추가되지만 변경할 수 있습니다.
    
    더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 정렬 기준 필드를 계산에 더 추가합니다. 정렬 아이콘 ![정렬 아이콘입니다. 정렬 기준 필드 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_sort.png)을 클릭하여 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다. 또한 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택하여 필드를 다시 정렬하거나 제거할 수 있습니다.
4. 다음을 사용하여 계산 섹션에서 결과를 계산하는 데 사용할 값이 있는 필드를 선택합니다.
5. 비율 차이 섹션에서 결과를 계산하는 데 사용할 행을 선택합니다. 예를 들어 이전 값, 2를 선택하여 현재 값과 해당 값 앞의 ２개 행 값 간의 비율 차이를 계산합니다. 주석은 계산을 수행하는 데 사용된 행을 하이라이트합니다.
    
    기본적으로 계산 미리 보기에는 null이 아닌 첫 번째 행이 표시됩니다. 그러나 결과 테이블의 행을 클릭하면 선택한 값의 업데이트된 미리 보기를 볼 수 있습니다.
    
    ![두 행 간의 비율 차이 계산 결과를 미리 보여주는 비율 차이 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_pct_diff_from_visual_calc.png)
    
    현재 설정으로 계산을 수행할 수 없는 경우 값이 부족함 주석이 나타납니다. 이를 해결하려면 다른 현재 값을 선택하거나 비율 차이 섹션에서 구성을 변경하십시오.
    
    ![비율 차이를 계산하는 데 사용할 수 있는 값이 충분하지 않은 경우 '값이 부족함'이라는 도구 설명이 표시되는 비율 차이 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_pct_diff_from_no_values.png)
6. 왼쪽 패널에서 필드 머리글을 두 번 클릭하고 계산의 이름을 입력합니다.
7. 완료를 클릭하여 새 계산된 필드를 추가합니다. 변경사항 패널에서 Tableau Prep이 생성한 계산을 확인할 수 있습니다. 편집을 클릭하여 변경을 수행할 시각적 계산 에디터를 엽니다.
    
    ![Tableau Prep에서 생성된 수식을 보여주는 변경사항 패널에는 매출 데이터의 이전 기간과의 비율 차이가 계산되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_pct_diff_from_changes_pane.png)

#### 계산 에디터

두 값의 비율 차이를 계산하기 위해 자체 계산을 작성하려면 계산 에디터에서 `LOOKUP` 함수를 사용하십시오.

1. 프로필 패널 툴바에서 계산된 필드 만들기를 클릭하거나 프로필 카드 또는 데이터 그리드에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 사용자 지정 계산을 선택합니다.
    
    ![프로필 카드의 흐름 단계에서 계산된 필드 만들기 하위 메뉴에 '사용자 지정 계산' 메뉴 항목이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_custom.png)
2. 계산 에디터에 식을 입력합니다. 예를 들어 지역별 현재 매출과 전날 매출의 비율 차이를 구하려면 아래와 같은 계산을 만듭니다.
    
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    /
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    
    ![지역별 현재 매출과 전날 매출 간의 비율 차이를 구하는 계산 구문을 보여주는 계산 에디터입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_pct_diff_from_syntax.png)
3. 계산의 이름을 입력하고 저장을 클릭합니다.

## 이동 평균 또는 합계 계산

_Tableau Prep Builder 2023.2 이상과 Tableau Cloud의 웹에서 지원됩니다. 또한 Tableau Server 2023.3 이상에서 지원됩니다._

이동 계산을 만들면 데이터의 추세를 더 잘 이해하고 전반적인 변동을 완화할 수 있습니다. Tableau Prep에서는 현재 값 앞 뒤의 지정된 값 수에 대한 이동 평균 또는 합계를 계산할 수 있습니다. 예를 들어 지역별 매출의 3개월 이동 평균을 추적할 수 있습니다.

#### 시각적 계산 에디터

목록에서 필드를 선택하면 선택에 따라 Tableau Prep에서 자동으로 계산이 작성됩니다. 새 필드 결과의 미리 보기가 왼쪽 패널에 표시되고 패널의 맨 오른쪽에서 계산 결과를 검토할 수 있습니다.

1. 프로필 카드 또는 결과 패널에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 이동 계산을 선택합니다.
    
    ![프로필 카드의 흐름 단계에서 계산된 필드 만들기 하위 메뉴에 '이동 계산' 메뉴 항목이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_moving_avg_menu.png)
2. 그룹화 기준 섹션에서 계산에 포함할 행이 있는 필드를 선택합니다. 이렇게 하면 계산을 수행할 때 테이블이 분할됩니다. 테이블의 모든 행에 계산을 적용하려면 기본값인 전체 테이블을 수락합니다.
    
    첫 번째 필드를 선택한 후 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 그룹화 기준 필드를 계산에 더 추가합니다. 필드를 다시 정렬하거나 제거하려면 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택합니다.
    
    ![선택한 필드의 순서를 변경하는 데 사용되는 '차이' 대화 상자의 다시 정렬 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_reorder_menu.png)
3. 정렬 기준 섹션에서 정렬 순서로 사용할 필드를 선택합니다. 이 필드는 `LOOKUP` 함수가 테이블의 행을 정렬하는 방법을 지정하는 데 사용됩니다.
    
    계산된 필드 만들기 > 이동 계산 메뉴 옵션을 선택한 필드가 날짜 또는 시간 필드인 경우 이 필드가 기본적으로 추가되지만 변경할 수 있습니다.
    
    더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 정렬 기준 필드를 계산에 더 추가합니다. 정렬 아이콘 ![정렬 아이콘입니다. 정렬 기준 필드 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_sort.png)을 클릭하여 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다. 또한 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택하여 필드를 다시 정렬하거나 제거할 수 있습니다.
4. 다음을 사용하여 계산 섹션에서 결과를 계산하는 데 사용할 값이 있는 필드를 선택합니다.
5. 결과 섹션에서 수행할 집계(합계 또는 평균), 계산에 포함할 행 수, 현재 행을 포함할지 또는 제외할지를 선택합니다.
    
    결과 설정을 변경하려면 값 필드의 드롭다운을 클릭합니다. 예를 들어 이번 달과 지난 2달 간의 매출 이동 평균을 계산하려면 이전 값을 2로 설정하고 대화 상자를 닫습니다.
    
    ![계산에 사용되는 값의 수를 조정할 수 있는 설정 메뉴를 보여주는 이동 계산 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_moving_avg_settings.png)
6. 기본적으로 계산 미리 보기에는 null이 아닌 첫 번째 행이 표시됩니다. 그러나 결과 테이블의 행을 클릭하면 선택한 값의 업데이트된 미리 보기를 볼 수 있습니다. 주석은 계산을 수행하는 데 사용된 행을 하이라이트합니다.
    
    ![3개월 이동 평균 매출 데이터의 결과를 미리 보여주는 이동 계산 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_moving_avg.png)
    
    현재 설정으로 계산을 수행할 수 없는 경우 값이 부족함 주석이 나타납니다. 이 문제를 해결하려면 값 필드의 드롭다운을 클릭하여 결과 설정에서 구성을 변경합니다.
    
    ![이동 평균을 계산하는 데 사용할 수 있는 값이 충분하지 않은 경우 '값이 부족함'이라는 도구 설명이 표시되는 이동 계산 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_moving_avg_no_values.png)
7. 왼쪽 패널에서 필드 머리글을 두 번 클릭하고 계산의 이름을 입력합니다.
8. 완료를 클릭하여 새 계산된 필드를 추가합니다. 변경사항 패널에서 Tableau Prep이 생성한 계산을 확인할 수 있습니다. 편집을 클릭하여 변경을 수행할 시각적 계산 에디터를 엽니다.
    
    ![Tableau Prep에서 생성한 3개월 이동 평균에 대한 수식을 보여주는 변경사항 패널입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_moving_avg_changes_pane.png)

#### 계산 에디터

이동 평균 또는 합계를 계산하기 위해 자체 계산을 작성하려면 계산 에디터에서 `LOOKUP` 함수를 사용하십시오.

1. 프로필 패널 툴바에서 계산된 필드 만들기를 클릭하거나 프로필 카드 또는 데이터 그리드에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 사용자 지정 계산을 선택합니다.
    
    ![프로필 카드의 흐름 단계에서 계산된 필드 만들기 하위 메뉴에 '사용자 지정 계산' 메뉴 항목이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_custom.png)
2. 계산 에디터에 식을 입력합니다. 예를 들어 지역별 매출의 3개월 이동 평균을 구하려면 아래와 같은 계산을 만듭니다.
    
    **참고**: 이 예제에서는 데이터 집합이 매월 한 행씩 올바른 세부 수준으로 있다고 가정합니다. 데이터 집합의 세부 수준이 올바르지 않은 경우 계산을 적용하기 전에 집계 단계를 사용하여 이를 변경하는 것이 좋습니다.
    
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-2)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-1)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-0)}}
    /
    3
    
    ![지역별 매출의 3개월 이동 평균을 구하는 계산 구문을 보여주는 계산 에디터입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_moving_avg_syntax.png)
3. 계산의 이름을 입력하고 저장을 클릭합니다.

## 이전 값 가져오기

_Tableau Prep Builder 2023.2 이상과 Tableau Cloud의 웹에서 지원됩니다. 또한 Tableau Server 2023.3 이상에서 지원됩니다._

이전 행의 값으로 필드를 만들어야 하는 경우 `LOOKUP` 함수를 사용하여 사용자 지정 계산을 만들 수 있습니다.

1. 프로필 패널 툴바에서 계산된 필드 만들기를 클릭하거나 프로필 카드 또는 데이터 그리드에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 사용자 지정 계산을 선택합니다.
    
    ![프로필 카드의 흐름 단계에서 계산된 필드 만들기 하위 메뉴에 '사용자 지정 계산' 메뉴 항목이 하이라이트되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_custom.png)
2. 계산 에디터에 식을 입력합니다. 예를 들어 주문 날짜별로 이전 매출 금액을 구하려면 아래에 표시된 것과 같은 계산을 만듭니다.
    
    **참고**: 이 예제에서는 데이터 집합이 매일 한 행씩 올바른 세부 수준으로 있다고 가정합니다. 데이터 집합의 세부 수준이 올바르지 않은 경우 계산을 적용하기 전에 집계 단계를 사용하여 이를 변경하는 것이 좋습니다.
    
    { ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}
    
    ![LOOKUP 식을 사용하여 주문 날짜별로 이전 매출 값을 구하는 계산 구문을 보여주는 계산 에디터입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_LOOKUP.png)
3. 계산의 이름을 입력하고 저장을 클릭합니다.

## 아래로 채우기 계산

_Tableau Prep Builder 2023.3 이상, Tableau Server 2023.3 이상과 Tableau Cloud의 웹에서 지원됩니다._

아래로 채우기 계산은 누락된 데이터를 계산하고 채워서 null 값이 위 행의 값으로 대체되므로 데이터를 쉽게 시각화할 수 있습니다. 아래 예에서는 Student(학생) 필드의 Null 값을 위 행을 기반으로 한 값으로 대체하여 아래로 채우기 계산의 결과를 보여줍니다.

![두 개의 테이블은 학생의 성적을 표시하고, 두 번째 테이블은 공통 학생을 그룹화합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_int.png)

#### Prep 시각적 계산 에디터

1. 프로필 카드 또는 결과 패널에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 아래로 채우기를 선택합니다.

![계산된 필드 만들기, 아래로 채우기 메뉴 옵션입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_create.png)

3. 그룹화 기준 섹션에서는 계산을 수행할 때 데이터를 분할할 필드를 선택할 수 있습니다. 데이터가 분할되는 것을 원하지 않으면 기본값인 전체 테이블을 수락합니다.

첫 번째 필드를 선택한 후 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 그룹화 기준 필드를 파티션에 더 추가할 수 있습니다. 필드를 다시 정렬하거나 제거하려면 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택합니다.

![필드를 다시 정렬하거나 제거하기 위한 마우스 오른쪽 클릭 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_filldown_reorder_menu.png)

6. 정렬 기준 섹션에서 정렬 순서로 사용할 하나 이상의 필드를 선택합니다. 이 필드는 테이블의 행 순서를 지정하는 데 사용됩니다.

텍스트, CSV, Excel 파일의 입력 단계에서 원본 행 번호를 추가하여 데이터 원본 순서대로 데이터를 정렬할 수도 있습니다.

8. 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 정렬 기준 필드를 계산에 더 추가합니다. 하나 이상의 필드를 선택해야 합니다. 정렬 아이콘 ![정렬 아이콘입니다. 정렬 기준 필드 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_sort.png)을 클릭하여 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다. 또한 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택하여 필드를 다시 정렬하거나 제거할 수 있습니다.
9. 다음을 사용하여 계산 섹션에서 채우려는 값이 있는 필드를 선택합니다. 결과 필드에서는 채워진 값이 굵게 표시됩니다.
    
    ![아래로 채우기 계산의 결과를 보여주는 시각적 계산 에디터입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_results.png)
10. 왼쪽 패널에서 필드 머리글을 두 번 클릭하고 계산의 이름을 입력합니다.
11. 완료를 클릭하여 새 계산된 필드를 추가합니다. 변경사항 패널에서 Tableau Prep이 생성한 계산을 확인할 수 있습니다. 편집을 클릭하여 변경을 수행할 시각적 계산 에디터를 엽니다.

![아래로 채우기 계산 구문이 적용된 변경사항 패널입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_syntaxCalc.png)

#### 계산 에디터

1. 프로필 패널 툴바에서 계산된 필드 만들기를 클릭하거나 프로필 카드 또는 데이터 그리드에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 사용자 지정 계산을 선택합니다.
2. 계산 에디터에 식을 입력합니다.
3. 계산의 이름을 입력하고 저장을 클릭합니다.

#### 예

파티션이 있는 아래로 채우기 예: 다음 데이터를 기반으로 `LAST_VALUE` 함수를 사용하여 Sensor Category(센서 범주) 필드의 누락된 값을 채울 수 있습니다. 이 예에서는 _Sensor ID(센서 ID)_를 사용하여 데이터를 분할하고, _Time Stamp(타임스탬프)_를 사용하여 데이터를 정렬하며, _Sensor Category(센서 범주)_를 사용하여 데이터를 계산합니다.

![센서 ID, 타임스탬프, 센서 범주, 관측값에 대한 테이블이 표시되어 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_sensorId.png)

![Last\_Value 함수를 사용하여 파티션으로 아래로 채우기를 수행하는 방법을 보여주는 계산 에디터 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_lastValue.png)

아래로 채우기 결과는 계산 패널에서 하이라이트됩니다.

![타임스탬프, 센서 범주, 관측값 등을 포함하는 센서 데이터 테이블이며, 빈 행은 채워져 있습니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_syntaxResults.png)

파티션이 없는 아래로 채우기 예: 다음 데이터를 기반으로 _Student(학생)_ 필드의 누락된 값을 채울 수 있습니다. _Source Row Number(원본 행 번호)_ 필드는 입력 단계에서 추가되었으며 원본 순서에 따라 데이터를 정렬하는 데 사용됩니다. _Student(학생)_는 데이터를 계산하는 데 사용됩니다.

![학생, 과목, 학생별 성적을 표시한 테이블입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_int1.png)

![Last\_Value 함수를 사용하여 파티션 없이 아래로 채우기를 수행하는 방법을 보여주는 계산 에디터 대화 상자입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_withoutPart.png)

아래로 채우기 결과는 계산 패널에서 하이라이트됩니다.

![학생 필드의 누락된 값을 채우는 아래로 채우기 결과](/tableau/current/ko-kr/prep/ko-kr/Img/prep_fillDown_calcResults.png)

## 누계 계산

_Tableau Prep Builder 2023.3 이상, Tableau Server 2023.3 이상과 Tableau Cloud의 웹에서 지원됩니다._

누계 계산은 열에 있는 값과 모든 이전 값의 누적 합계 또는 평균을 계산합니다. 아래 예에서는 시간 경과에 따른 매출 합계에 대한 누계 계산 결과를 보여줍니다.

![매출 합계를 나타낸 테이블입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_runnngSum_int1.png)

![매출 합계의 누계 계산입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_runningSum_int2.png)

#### Prep 시각적 계산 에디터

1. 프로필 카드 또는 결과 패널에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 아래로 채우기를 선택합니다.

![누계 계산을 만듭니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_runningCalc_create.png)

3. 그룹화 기준 섹션에서는 계산을 수행할 때 데이터를 분할할 필드를 선택할 수 있습니다. 데이터가 분할되는 것을 원하지 않으면 기본값인 전체 테이블을 수락합니다.

첫 번째 필드를 선택한 후 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 그룹화 기준 필드를 파티션에 더 추가할 수 있습니다. 필드를 다시 정렬하거나 제거하려면 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택합니다.

![필드를 다시 정렬하거나 제거하기 위한 마우스 오른쪽 클릭 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_filldown_reorder_menu.png)

6. 정렬 기준 섹션에서 정렬 순서로 사용할 하나 이상의 필드를 선택합니다. 이 필드는 테이블의 행 순서를 지정하는 데 사용됩니다.

텍스트, CSV, Excel 파일의 입력 단계에서 원본 행 번호를 추가하여 데이터 원본 순서대로 데이터를 정렬할 수도 있습니다.

8. 더하기 ![더하기 기호가 있는 단추입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_addicon.png) 아이콘을 클릭하여 정렬 기준 필드를 계산에 더 추가합니다. 하나 이상의 필드를 선택해야 합니다. 정렬 아이콘 ![정렬 아이콘입니다. 정렬 기준 필드 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_calc_diff_from_sort.png)을 클릭하여 순서를 오름차순(ASC)에서 내림차순(DESC)으로 변경합니다. 또한 마우스 오른쪽 단추를 클릭하거나 Ctrl＋클릭(MacOS)하고 메뉴에서 동작을 선택하여 필드를 다시 정렬하거나 제거할 수 있습니다.
9. 결과 섹션에서 누계 또는 누적 평균에 대해 수행하려는 집계(SUM 또는 AVG)를 선택합니다.
10. 결과 테이블의 행을 클릭하면 선택한 값의 업데이트된 미리 보기를 볼 수 있습니다. 주석은 계산을 수행하는 데 사용된 행을 하이라이트합니다.
    
    ![매출에 대한 누계 계산의 합계입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_runningCalc_sum.png)
11. 왼쪽 패널에서 필드 머리글을 두 번 클릭하고 계산의 이름을 입력합니다.
12. 완료를 클릭하여 새 계산된 필드를 추가합니다. 변경사항 패널에서 Tableau Prep이 생성한 계산을 확인할 수 있습니다. 편집을 클릭하여 변경을 수행할 시각적 계산 에디터를 엽니다.

![계산을 표시하는 누계 계산 에디터입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_runningCalc_syntax.png)

#### 계산 에디터

1. 프로필 패널 툴바에서 계산된 필드 만들기를 클릭하거나 프로필 카드 또는 데이터 그리드에서 기타 옵션![3개의 점으로 표현된 기타 옵션 메뉴입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_moreoptions_icon.png) 메뉴를 클릭하고 계산된 필드 만들기 > 사용자 지정 계산을 선택합니다.
2. 계산 에디터에 식을 입력합니다. 예를 들어 다음 데이터를 기반으로 `RUNNING_SUM` 함수를 사용하여 시간에 따른 _Sales(매출)_ 합계를 계산할 수 있습니다. 데이터는 분할되지 않고 전체 테이블을 사용하여 그룹화됩니다. _Order(주문)_ 필드는 시간순으로 정렬하는 데 사용되고 _Sales(매출)_ 필드는 데이터를 계산하는 데 사용됩니다.
    
    ![매출 합계를 나타낸 테이블입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_runnngSum_int1.png)
    
    ![누계 합계를 사용한 계산입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_runningCalc_withOutPart.png)
3. 계산의 이름을 입력하고 저장을 클릭합니다.
    
    누계 결과는 계산 패널에서 하이라이트됩니다.
    
    ![매출 합계의 누계 계산입니다.](/tableau/current/ko-kr/prep/ko-kr/Img/prep_runningCalc_sumOfSales.png)
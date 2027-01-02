---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c76f6146395c96d26e34bcfb7668bfc68ce40ed0530649cacc0e8da52fcb7a2a
title: 누락된 값 또는 빈 행/열 표시 및 숨기기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d98c5b456b14cbb008ae252818366c7d2d37ef1505501bd5e6e18009031a72bf
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 누락된 값 또는 빈 행/열 표시 및 숨기기

날짜 또는 숫자 구간차원을 사용할 때 Tableau에서는 데이터에 표시된 값만 표시합니다.데이터에 전체 값 범위가 포함되어 있지 않은 경우 누락된 값은 표시되지 않습니다.

다음 데이터 집합을 고려해 보겠습니다.여기에는 **월**에 대한 열과 **크기**에 대한 열이 포함되어 있습니다.1월부터 5월까지, 9월부터 12월까지 행이 있으며 6월, 7월 또는 8월에는 데이터가 기록되어 있지 않습니다.Tableau에서 라인 차트를 만들면 누락된 달은 표시되지 않습니다.필요에 따라 누락된 달을 표시하여 해당 기간 중에 데이터가 기록되지 않았음을 명확하게 나타낼 수 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/missing_values_0.png "6월, 7월 또는 8월에 대한 행이 전혀 없는 작은 데이터 집합")

## 알려진 범위에서 누락된 값 표시

이 예제 데이터 집합에는 날짜 또는 숫자 구간차원과 같이 가능한 범위가 명확하게 정의되어 있으므로 Tableau에서 누락된 6월, 7월 및 8월의 월을 유추할 수 있습니다.데이터에 월요일, 화요일, 수요일, 토요일, 일요일이 포함된 경우 Tableau는 누락된 값을 목요일과 금요일로 채울 수 있습니다.그러나 데이터 집합이 청록색, 녹색, 파란색 및 노란색과 같은 색상 목록인 경우 나머지 값이 무엇인지 알 수 있는 확실한 방법이 없으므로 누락된 값을 유추할 수 없습니다.

누락된 값 표시 옵션이 나타나지 않는 경우 데이터가 Tableau가 누락된 값을 확인할 수 있는 요구 사항을 충족하지 않는 것입니다.

### 누락된 값 설정/해제

기본적으로 날짜 범위나 숫자 구간차원의 누락된 머리글 값은 표시되지 않습니다.이 예에서 x축은 5월부터 9월까지입니다.

![1월부터 12월까지의 매출 데이터를 표시하는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/missing_values1.png)

누락된 머리글 값을 표시하여 불완전한 데이터를 나타낼 수 있습니다.

- 날짜 또는 구간차원 머리글을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 누락된 값 표시를 선택합니다.

![누락된 값을 표시하는 옵션이 있는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/missing_values3.png)

이 예의 x축은 6월, 7월, 8월의 머리글을 포함하도록 업데이트됩니다.

![12개월 동안의 매출 추세를 보여주는 라인 차트이며, 중간에 값이 누락되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/missing_values2.png)

기본 동작으로 돌아가려면 '누락된 값 표시'를 다시 해제하면 됩니다.

- 날짜 또는 구간차원 머리글을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 누락된 값 표시를 선택 취소합니다.

## Null과 누락된 값 비교

누락된 머리글 값과 null 데이터에는 차이가 있습니다.누락된 월의 예에서 6월, 7월, 8월은 데이터 집합에서 전체 행으로 누락되었습니다.3월은 데이터에 행으로 존재하지만 3월에 대한 크기 열의 값은 비어 있습니다.이는 null 값입니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/missing_vs_null.png "2월은 빈 셀이고 6월, 7월 또는 8월은 행이 전혀 없는 작은 데이터 집합임")

비주얼리제이션에는 머리글 값 누락으로 인한 공백이 아닌 null에 대해서만 작동하는 null 표시기가 있습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/missing_vs_null_2.png "Null 및 누락된 값으로 인해 공백이 있는 라인 차트")

ZN() 함수를 사용하여 null 값을 계산된 필드로 대체할 수 있습니다.ZN은 null(누락된 머리글 값은 제외)을 0으로 바꿉니다.3월의 크기가 null이므로 `ZN(Size)` 함수는 3월에 0을 입력합니다.하지만 6월, 7월 또는 8월에 대한 행이 전혀 없습니다. ZN은 해당 월이 null이 아니라 누락된 값이기 때문에 해당 월에 대해 행을 만들거나 0을 추가하지 않습니다.

![](/tableau/current/ko-kr/public/desktop/ko-kr/Img/missing_vs_null_3.png "여러 달 동안의 정보가 누락된 두 개의 막대 차트입니다.하나는 null이고 다른 하나는 0입니다.")

ZN 함수에 대한 자세한 내용은 [숫자 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_number.htm)를 참조하고, null을 처리하는 방법에 대한 자세한 내용은 [Null 값 서식](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_numbers.htm#Format_null_values)을 참조하십시오.

**참고**: 뷰에 표시된 누락된 값에 대해 계산을 수행할 수도 있습니다.이렇게 하려면 상단의 분석 메뉴를 연 다음 누락된 값에서 속성 유추를 선택합니다.이에 대한 예는 [생성된 마크가 있는 예측 모델링](https://help.tableau.com/current/public/desktop/ko-kr/predictions_generated_marks.htm)을 참조하십시오.

## 빈 행과 열 표시 및 숨기기

Tableau Desktop에서만 사용할 수 있습니다.

날짜 또는 숫자 구간차원이 아닌 필드에서 작업할 때 Tableau에서는 기본적으로 빈 행과 열을 숨깁니다.

예를 들어 학생 클럽과 해당 클럽에 속한 학생을 살펴본다고 가정해 보겠습니다.클럽에 속하지 않은 학생이 있는 경우 해당 학생의 이름은 학생 및 클럽의 차원 전용 비주얼리제이션에 나타나지 않습니다.분석 > 테이블 레이아웃 > 빈 행 표시를 선택하여 빈 행을 표시할 수 있습니다.

<table class="table--plain"><colgroup><col style="width: 50%;"><col><col></colgroup><tbody><tr><td><p><b>빈 행 숨김(기본값)</b></p><p>Jay(어치)는 어떤 클럽에도 속해 있지 않으므로 Jay(어치) 학생에 대한 행이 없습니다.각 행에는 자리 표시자 마크(Abc)가 있습니다.</p></td><td><p><b>빈 행 표시</b></p><p>Jay(어치)는 어떤 클럽에도 속해 있지 않지만 빈 행이 표시되어 있으므로 Jay(어치)를 나타내는 행에는 자리 표시자 마크(Abc)가 없습니다.</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/missing_values5.png" alt="3명의 직원이 근무한 총 시간을 나타낸 가로 막대 차트입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/missing_values4.png" alt="4명의 직원이 근무한 총 시간을 나타낸 가로 막대 차트입니다."></td></tr></tbody></table>

마찬가지로 분석 > 테이블 레이아웃 \> 빈 열 표시를 선택하여 모든 빈 열을 표시합니다.

**참고**: 여러 기본 테이블이 있는 데이터 원본에서 다중 팩트 관계로 작업하는 경우 빈 행에 Null이 표시되는 시점을 결정하는 더 복잡한 논리가 있을 수 있습니다.자세한 내용은 [다중 팩트 관계 데이터 모델 정보](https://help.tableau.com/current/public/desktop/ko-kr/datasource_mfr_multiple_base_tables.htm)를 참조하십시오.
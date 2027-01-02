---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0de57e1a8e4caa3045a0a12cd6e82e53638719550fadbb434348a84e6ad4132
title: 차원 및 측정값, 파란색 및 녹색
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c706d419a25f37eb1de9ee2560414c8dd15d1c473909051017ee5507ad36852
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 차원 및 측정값, 파란색 및 녹색

Tableau는 필드에 포함된 데이터 유형에 따라 데이터 패널에서 각 필드를 차원 또는 측정값으로 식별합니다.이러한 필드를 사용하여 분석을 작성합니다.

관련 리소스 및 동영상은 [차원 및 측정값 vs. 연속형 및 불연속형 변수(영문)](https://www.tableau.com/ko-kr/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089)를 참조하십시오.

## 데이터 필드 역할 및 유형 정보

데이터 필드는 데이터 원본의 열에서 만들어집니다.각 필드에는 정수, 문자열, 날짜 등과 같은 데이터 유형과 불연속형 차원이나 연속형 측정값(또는 덜 일반적인 연속형 차원이나 불연속형 측정값) 같은 역할이 자동으로 할당됩니다.

- _차원_은 데이터를 그룹화하거나 분류합니다.차원은 일반적으로 정성적 값(예: 이름, 날짜, 지리적 데이터 등)을 포함합니다.차원을 사용하여 데이터를 분류할 수 있습니다.차원은 뷰의 세부 수준에 영향을 미칩니다.
- _측정값_은 집계됩니다.측정값은 일반적으로 측정할 수 있는 정량적 수치 값을 포함합니다.측정값을 뷰에 끌어 놓으면 Tableau가 필드에 집계를 적용합니다.
    - 집계에 대해 자세히 알아보려면 [Tableau의 미리 정의된 집계 목록](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_aggregation.htm#AggFuncs) 및 [Tableau의 집계 함수](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_aggregate_create.htm)를 참조하십시오.

### 파란색 대 녹색 필드

Tableau는 필드가 불연속형 아니면 연속형인지에 따라 뷰에서 데이터를 다르게 표시합니다._연속형_과 _불연속형_은 수학적 용어입니다.

- _연속형_은 '중단 없이 끊기지 않은 전체를 형성한다'는 뜻입니다.이 필드는 녹색으로 표시됩니다.행 또는 열 선반에 연속형 필드를 배치하면 뷰에 축이 만들어집니다.
- _불연속형_은 '개별적으로 분리 및 구분된다'는 의미입니다.이 필드는 파란색으로 표시됩니다.행 또는 열 선반에 불연속형 필드를 배치하면 뷰에 머리글이 만들어집니다.

### Tableau의 가능한 필드 유형

이 표는 4가지 유형의 필드가 어떻게 보이는지 보여주는 예입니다.이러한 필드 유형의 차이점에 대해 자세히 알아보려면 [차원 및 측정값 vs. 불연속형 및 연속형](https://www.tableau.com/ko-kr/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) 교육 동영상(3분)을 시청하십시오.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>불연속형 차원</td><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/discrete_dim.png" alt="'Product Name(제품 이름)'으로 레이블이 지정된 파란색 단추"></td></tr><tr><td>연속형 차원*</td><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/continuous_dim.png" alt="녹색 연속형 차원 알약 모양입니다."></td></tr><tr><td>불연속형 측정값</td><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/discrete_meas.png" alt="'SUM(수익)'이라고 레이블이 지정된 파란색 단추"></td></tr><tr><td>연속형 측정값</td><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/continuous_meas.png" alt="녹색 연속형 측정값 알약 모양입니다."></td></tr></tbody></table>

\* 데이터 유형이 문자열이거나 부울인 차원은 연속형일 수 없습니다.날짜는 가장 일반적인 연속형 차원입니다.

### 측정값 인식

필드가 측정값일 때 이를 알 수 있는 시각적 단서는 뷰("pill")에서 해당 인스턴스의 필드가 함수로 집계된다는 것입니다.집계는 필드 이름 앞에 `AVG([Age])`와 같이 표시됩니다.

하지만 여기에도 예외는 있습니다.

- 날짜에는 일반적으로 차원인 경우에도 `WEEK([Order Date])`의 'week'와 같은 세부 수준 표시기가 있습니다.
- 차원은 때로 CNT나 ATTR 등의 특정 집계로 집계되어 측정값으로 효과적으로 전환할 수 있습니다.
- 테이블 계산은 측정값입니다.테이블 계산은 델타 아이콘을 표시하며 집계가 있을 수도 있고 없을 수도 있습니다. ![](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/field_tablecalc.png "삼각형 아이콘이 있는 녹색 필드 표시기")
- 전체 뷰가 집계 해제된 경우 정의에 따라 필드가 모두 차원이 됩니다.자세한 내용은 [데이터 집계 해제 방법](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_aggregation.htm#DisAggData)을 참조하십시오.
- 다차원 데이터 원본을 사용하는 경우 데이터 원본에서 필드가 집계되고 필드에는 해당 집계가 표시되지 않습니다.
    - 큐브(다차원) 데이터 원본에서는 데이터 역할 변경 옵션이 제한적입니다.Tableau Desktop에서 큐브는 Windows에서만 지원됩니다.일부 측정값을 연속형에서 불연속형으로 변경할 수는 있지만 일반적으로 큐브 데이터 원본의 필드는 데이터 역할을 변경할 수 없습니다.관련된 자세한 정보는 [큐브 데이터 원본](https://help.tableau.com/current/pro/desktop/ko-kr/cubes.htm)을 참조하십시오.

> [!TIP]
> 
> **팁:** 필드에 대한 기본 집계와 기타 속성 및 설정을 지정할 수 있습니다.데이터 패널에서 필드를 사용자 지정하는 방법에 대한 자세한 내용은 [데이터 패널의 필드 구성 및 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm), [필드의 기본 설정 편집](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm) 및 [데이터 패널의 데이터 필드 작업](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_understanddatawindow.htm)를 참조하십시오.

## 뷰에 사용된 연속형 및 불연속형 필드의 예

연속형과 불연속형 간 필드 변환에 대한 자세한 내용은 [불연속형과 연속형 간에서 필드 변환](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles_convertdisctocont.htm)을 참조하십시오.

왼쪽에 있는 예에서 Quantity(수량) 필드가 **연속형**이기 때문에 뷰 아래쪽에 가로 축이 생성됩니다.녹색 필드와 축을 통해 해당 필드가 연속형 필드임을 알 수 있습니다.

오른쪽의 예에서 **Quantity(수량)** 필드는 불연속형입니다.이 필드는 축 대신 가로 방향의 머리글을 생성합니다.파란색 필드와 가로 방향의 머리글은 필드가 불연속형인 것을 확인하는 데 도움이 됩니다.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;"><b>연속형</b> 수량 필드</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><b>불연속형</b> 수량 필드</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/cont_disct_1.png" alt="매출과 수량을 비교한 라인 차트입니다."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/ko-kr/Img/cont_disct_2.png" alt="규모별 매출의 막대 차트입니다."></td></tr></tbody></table>

두 예에서 **Sales(매출)** 필드는 **연속형**으로 설정되어 있습니다.이 필드는 연속형이고 행 선반에 있기 때문에 세로 축을 생성합니다.이 필드가 열 선반에 있었다면 가로 축이었을 것입니다.SUM 집계는 필드가 측정값임을 나타냅니다.

**Quantity(수량)** 필드명에 집계 함수가 없다면 이는 차원임을 나타냅니다.

## 뷰의 차원 필드

경우에 따라 차원 영역의 필드를 뷰에 추가하면 필드가 처음에 파란색 배경의 불연속형이 됩니다.날짜 차원과 숫자 차원은 불연속형이거나 연속형일 수 있고 모든 측정값은 불연속형이거나 연속형일 수 있습니다.

불연속형 차원 필드를 행 또는 열로 끌어오면 열 또는 행 머리글이 만들어집니다.

![Furniture(가구), Office Supplies(사무용품), Technology(기술)에 대한 열 머리글이 있는 범주 차원](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dim_meas1.png)

차원을 행 또는 열에 끌어 놓은 후 필드를 측정값으로 변경할 수 있습니다.필드를 클릭하고 측정값을 선택한 다음 집계를 선택합니다.이제 뷰가 열 또는 행 머리글 대신 연속형 축을 포함하게 되고 필드가 녹색이 됩니다.

![3개 범주의 개수에 대한 연속형 축을 표시하는 가로 막대 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dim_meas2.png)

날짜 차원은 불연속형이거나 연속형일 수 있습니다.문자열 또는 부울 값을 포함하는 차원은 연속형일 수 없습니다.

Tableau는 차원을 집계하지 않습니다.Tableau에서 수행할 수 있는 다양한 유형의 집계에 대해 알아보려면 [Tableau의 미리 정의된 집계 목록](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_aggregation.htm#AggFuncs)을 참조하십시오.

Tableau 쿼리에서 뷰의 차원은 SQL의 "Group By" 절로 표시됩니다.

## 차원이 뷰의 세부 수준에 영향을 미치는 방식

뷰의 세부 수준은 뷰에 차원 및 측정값 데이터가 주어진 경우 데이터가 세분화되는 정도를 나타냅니다.

차원을 행 또는 열에 추가하면 뷰의 마크 수가 증가할 수도 있습니다.

차원을 추가하면 뷰의 마크 수가 증가하는 이유를 이해하려면 다음을 수행합니다.

1. Segment를 열로 끕니다.
    
    Tableau 창 아래쪽에 있는 상태 표시줄에 뷰의 마크 수가 3으로 표시됩니다.
    
    ![3개의 마크와 1행 X 3열의 테이블이 표시된 데이터 원본 탭입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/add_dims1.png)
    
    이 시점에는 뷰의 구조만 작성하기 때문에 마크에 개체 틀 텍스트인 `Abc`가 포함됩니다.
2. Region을 열로 끕니다.
    
    이제 마크 수가 12개로 표시됩니다.Segment의 값 세 개와 Region의 값 네 개가 곱해져 12개가 됩니다.
3. \[Ship Date\]를 행으로 끕니다.
    
    이제 총 마크 수는 57개입니다(Segment 3개 x Region 4개 x 5년 = 60이지만 가능한 3가지 조합에는 데이터가 없음).
    
    행 및 열에 차원을 계속 추가하면 총 마크 수가 계속 증가하는 것을 볼 수 있습니다.마크 카드의 속성(예: 색상 또는 크기)으로 차원을 인코딩하면 머리글을 추가하지 않고도 마크 수가 늘어납니다.마크 분류를 결정하기 위해 차원을 사용하는 프로세스를 _세부 수준_을 설정한다고 합니다.
    
    Tableau에서 다음 위치 중 하나에 차원을 추가하면 세부 수준이 영향을 받습니다.
    
    ![빈 Tableau 대시보드에서 LOD 표현식과 관련된 선반 및 비주얼리제이션 섹션이 하이라이트되어 있습니다.하이라이트된 부분은 페이지, 열, 행, 시트 영역이며, 마크 카드에서는 색상, 크기, 레이블, 세부 정보 및 경로입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/calculations_lod_shelves.png)
4. 이제 뷰에 `Abc`의 개별 인스턴스가 57개 포함되지만 뷰에는 구조만 있고 콘텐츠가 없습니다.값을 보려면 Sales를 텍스트로 끌어 놓습니다.이제 뷰가 완전하다고 간주할 수 있습니다.
    
    ![연간 세그먼트 및 지역별 매출 합계를 나타낸 텍스트 테이블이 있는 Tableau 워크시트입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/add_dims2.png)

### 참고

- 경우에 따라 뷰에 측정값을 추가하면 뷰의 마크 수가 증가할 수 있습니다.예를 들어, 행의 Sales에서 마크 수는 57개입니다.Profit도 행에 끌어 놓으면 마크 수가 114개로 증가합니다.하지만 이 작업은 뷰의 세부 수준을 변경하는 것이 아닙니다.
- 뷰의 마크 수가 항상 각 차원의 멤버 수를 곱하는 것과 같지는 않습니다.여러 이유로 마크 수는 이 숫자보다 낮습니다.가능한 모든 조합에 대해 마크를 강제로 표시하려면 누락된 값 표시를 수행하면 됩니다.누락된 값을 표시하는 방법에 대한 자세한 내용은 [누락된 값 또는 빈 행/열 표시 및 숨기기](https://help.tableau.com/current/pro/desktop/ko-kr/missing_values.htm)를 참조하십시오.
    
    ![이 항목만 유지, 제외, 숨기기, 드릴 다운, 서식, 레이블 회전, 머리글 표시, 누락된 값 표시 옵션이 있는 축에 대한 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/add_dims3.png)

## 뷰의 측정값 필드

측정값을 뷰로 끌어오면 필드가 기본적으로 집계됩니다.집계 유형은 뷰 유형에 따라 달라집니다.항상 집계를 확인하고 필요한 경우 집계를 변경하십시오.자세한 내용은 [필드의 기본 설정 편집](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm)에서 "기본 집계 변경"을 참조하십시오.집계에 대한 자세한 내용은 [Tableau의 데이터 집계](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_aggregation.htm)를 참조하십시오.

연속형 필드를 데이터 패널에서 행 또는 열로 끌어오면 해당 필드의 연속형 축이 만들어집니다.

![Furniture(가구), Office Supplies(사무용품), Technology(기술) 범주별 매출을 표시하는 가로 막대 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dim_meas3.png)

필드를 클릭하고 불연속형으로 변경하면 값이 열 머리글이 됩니다.

![범주별 불연속형 매출 데이터 테이블](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dim_meas4.png)

Tableau는 필드의 값을 계속 집계합니다.이제 필드는 불연속형이지만 여전히 측정값이고 Tableau는 기본적으로 측정값을 집계합니다.

Tableau가 필드를 차원이나 측정값으로 잘못 분류한 경우 이를 변환하고 역할을 변경할 수 있습니다.측정값이 집계 대상이 아닌 경우(예: 숫자 ID) 필드를 차원으로 변환하면 됩니다.

이와 관련된 자세한 내용은 [측정값을 차원으로 변환](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles_convertdimtomeas.htm)을 참조하십시오.

연속형과 불연속형 간 필드 변환에 대한 자세한 내용은 [불연속형과 연속형 간에서 필드 변환](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles_convertdisctocont.htm)을 참조하십시오.

## 연속형 및 불연속형 필드가 뷰를 변경하는 방식

_연속형_과 _불연속형_은 수학적 용어입니다.연속형은 "단절이 없고 끊어지지 않는 완전체 형성"을 의미하고,불연속형은 "개별적으로 구분"된다는 의미입니다.

필드는 연속형이거나 불연속형일 수 있습니다.녹색 필드를 열 또는 행으로 끌어오면 연속형 값이 되고 축이 생성됩니다.파란색 필드를 열 또는 행으로 끌어오면 불연속형 값이 되고 열 또는 행 머리글이 생성됩니다.

### 연속형 필드 축 생성

필드에 더하거나, 평균을 구하거나, 집계할 수 있는 숫자 값이 있는 경우 데이터 원본에 처음 연결하면 필드가 데이터 패널의 측정값 필드로 추가됩니다.Tableau는 값이 연속형이라고 가정합니다.

행 또는 열에 연속형 필드를 끌어 놓으면 Tableau가 축을 표시합니다.축은 최소 최소값과 최대값 사이의 값을 표시하는 측정선입니다.눈금자와 아날로그 온도계가 이러한 의미에서 축을 가진 물체의 예입니다.

연속형 축에는 값 레이블이 있지만(다음 이미지의 0, 0.5, ...3.0), 데이터 마크는 이러한 눈금과 일치할 필요가 없습니다.예를 들어 이 이미지에서 파란색 막대는 가로 축에서 정확히 7.0이 아니라 6.940까지 확장됩니다.

![IMDb 평균 평점을 나타내는 막대 차트](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/dim_meas5.png)

연속형 필드의 경우 가능한 값의 수를 예측할 수 없습니다.예를 들어 이름이 Ratings인 필드가 있고 초기 값이 5개의 고유 값인 1, 3, 3.5, 3.6 및 4라고 가정합니다.하지만 Ratings를 행으로 가져오면 집계된 값은 필드를 뷰에 추가할 때까지 존재하지 않았던 여섯 번째 값(3.02)입니다.계속해서 초기 값 중 두 개를 제거하는 필터를 적용하면 평균이 다른 값으로 변경됩니다.이렇게 계속 집계를 변경한다고 가정해 보십시오.이제 이해하셨겠지만가능한 값의 수는 무한대가 아니더라도 상당히 광대합니다.

필드가 숫자를 포함한다고 해서 자동적으로 해당 값이 연속형이 되는 것은 아닙니다.우편 번호가 고전적인 예입니다. 우편 번호는 일반적으로 숫자만으로 구성되지만 실제로는 더하거나 평균을 구하는 것이 의미가 없는 문자열 값입니다.Tableau에서 그와 같은 필드를 데이터 패널에 측정값으로 할당한 경우 필드를 차원 영역으로 끌어 놓아 차원으로 변경하십시오.

### 불연속형 필드 머리글 생성

필드에 숫자가 아닌 값이 포함된 경우 해당 필드는 데이터 패널에서 차원으로 식별됩니다.Tableau는 값을 불연속형으로 처리합니다.

불연속형 필드를 열 또는 행에 끌어 놓으면 Tableau가 머리글을 만듭니다.불연속형 필드의 개별 값은 행 또는 열 머리글이 됩니다.

### 필터의 불연속형 필드와 연속형 필드

- 불연속형 차원 필드를 필터 선반에 끌어 놓으면 뷰에 포함되어야 하는 불연속형 필드의 멤버를 선택하라는 메시지가 표시됩니다.
    
    ![필터 설정 대화 상자의 일반 탭입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/cont_disct4.png)
- 날짜 필드를 필터에 끌어 놓으면 결과가 불연속형 필터 또는 연속형 필터일 수 있습니다.자세한 내용은 [날짜 필터링](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#FilterDates)을 참조하십시오.
- 필터에 연속형 측정값을 놓으면 Tableau는 먼저 필터에 대한 집계를 선택하라는 메시지를 표시합니다.
- 날짜 이외의 연속형 차원을 필터에 끌어 놓으면 값의 연속형 범위를 필터링하는 방법을 지정하라는 메시지가 표시됩니다.

다양한 유형의 필드를 필터링하는 방법에 대한 자세한 내용은 [차원, 측정값 및 날짜 필드를 필터 선반으로 끌기](https://help.tableau.com/current/pro/desktop/ko-kr/filtering.htm#Drag)를 참조하십시오.

### 색상의 불연속형 필드와 연속형 필드

불연속형 필드를 마크 카드의 색상에 끌어 놓으면 범주형 색상표가 사용되고 필드의 각 값에 색상이 할당됩니다.

연속형 필드를 색상에 끌어 놓으면 연속적인 색상 범위가 있는 수량 범례가 사용됩니다.

색상표에 대한 자세한 내용은 [색상표 및 효과](https://help.tableau.com/current/pro/desktop/ko-kr/viewparts_marks_markproperties_color.htm)를 참조하십시오.
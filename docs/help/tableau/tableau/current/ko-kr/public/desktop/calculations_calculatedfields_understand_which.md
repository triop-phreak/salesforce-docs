---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5e61e0ced8568838fc371c2ba06e5cfb86920de9988724449af4950db98fa0d
title: 올바른 계산 유형 선택
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/calculations_calculatedfields_understand_which.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_understand_which.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7763b452c62c84364d739660f02a8decdaba1eaa2a8be0a58ae1ed19bb57108b
description: Choose the right calculation type for your analysis among basic, LOD, and table calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 올바른 계산 유형 선택

선택하는 계산 유형은 분석 요구 사항, 답을 원하는 질문, 비주얼리제이션의 레이아웃에 따라 다릅니다.

## 분석에 적합한 계산

분석에 사용할 계산 유형을 선택하는 일이 항상 쉬운 것은 아닙니다. 결정 시 다음과 같은 질문과 예를 고려합니다.

**참고**: 이 콘텐츠는 원래 Tableau Blog에 게시되었습니다. 읽어보려면 [A Handy Guide to Choosing the Right Calculation for Your Question](https://www.tableau.com/ko-kr/about/blog/2016/4/guide-choosing-right-calculation-your-question-53667)(질문에 적합한 계산을 선택하는 간편한 안내서)을 참조하십시오.

  

### 기본 식 또는 테이블 계산?

**질문 1**:

필요한 모든 데이터 값이 비주얼리제이션에 이미 있습니까?

- 대답이 **예**인 경우: 테이블 계산을 사용할 수 있습니다.
- 대답이 **아니요**인 경우: 기본 계산을 사용합니다.

![비주얼리제이션에 모든 데이터 값이 있는지 여부에 따라 테이블 계산을 사용할지, 기본 식을 사용할지 결정하는 데 도움이 되는 순서도입니다. 필요한 모든 데이터 값이 비주얼리제이션에 이미 있는 경우 기본 식을 사용합니다. 그렇지 않은 경우에는 테이블 계산을 사용하십시오.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasics_flowchart1.png)

##### **예**:

다음 두 비주얼리제이션을 고려합니다. 왼쪽의 비주얼리제이션은 국가/지역별 총 매출을 보여 주는 막대 차트입니다. 오른쪽의 비주얼리제이션도 국가/지역별 매출을 보여 주지만 매출의 집계가 해제되었습니다.

이러한 비주얼리제이션 각각에 대한 매출의 90번째 백분위수를 어떻게 계산할 수 있습니까?

![국가/지역별 매출을 보여주는 두 개의 차트입니다. 한 차트는 막대 차트이고 다른 하나는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasic_chart1.png)

왼쪽의 막대 차트는 SUM으로 집계됩니다. 따라서 이 뷰의 세부 수준이 충분하지 않아 테이블 계산을 사용할 수 없습니다. 이 예에서 다음 수식을 사용하면 기본 집계 식을 사용하여 각 국가에 대한 매출의 90번째 백분위수를 계산할 수 있습니다.

PERCENTILE(\[Sales\], .90)

결과적으로, 국가별 90번째 백분위수의 값이 각 막대의 레이블로 나타납니다.

![국가별 매출을 보여주는 가로 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasic_chart2.png)

하지만 오른쪽 차트에는 모든 판매 주문에 대한 데이터 값이 포함되어 있기 때문에 더 큰 분포와 이상값이 표시됩니다. 이 뷰에는 테이블 계산을 사용할 수 있는 충분한 세부 수준이 있습니다.

분포 구간(테이블 계산에 해당)을 사용하면 각 국가에 대한 매출의 90번째 백분위수를 계산할 수 있습니다. 이 비주얼리제이션에 더 많은 컨텍스트가 있습니다.

![국가별 매출을 보여주는 분산형 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasic_chart3.png)

두 계산 모두 동일한 값을 구하지만 각각에서 수집하는 심층 정보는 비주얼리제이션의 세부 수준(데이터의 양)에 따라 달라집니다.

  

### 기본 식 또는 세부 수준(LOD) 식?

비주얼리제이션에 필요한 모든 데이터가 없는 경우 데이터 원본에 전달할 계산이 필요합니다. 즉, 기본 계산 또는 LOD 식을 사용해야 합니다.

[질문 1](#q1)에 **아니요**로 답한 경우 다음 질문을 스스로에게 해 보십시오.

**질문 2**:

질문의 세부 수준이 비주얼리제이션의 세부 수준 또는 데이터 원본의 세부 수준과 일치합니까?

- 대답이 **예**인 경우: 기본 식을 사용합니다.
- 대답이 **아니요**인 경우: 세부 수준(LOD) 식을 사용합니다.

![비주얼리제이션을 위해 데이터를 계산하는 방법을 결정하는 과정을 보여주는 순서도입니다. 필요한 모든 데이터 값이 비주얼리제이션에 있는 경우 테이블 계산을 사용합니다. 없는 경우 질문의 세부 수준이 비주얼리제이션의 세부 수준 또는 원본의 세부 수준과 일치하는지 생각해봅니다. 일치한다면 세부 수준 식을 사용합니다. 일치하지 않다면 기본 식을 사용하십시오.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasics_flowchart3.png)

##### **예**

다음 비주얼리제이션을 살펴보겠습니다. 이 비주얼리제이션은 각 국가의 모든 주문에 대한 매출의 90번째 백분위수를 보여 줍니다.

![국가별 매출의 90번째 백분위수를 표시하는 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasic_chart10.png)

이 예에서는 Tableau와 함께 제공된 Sample-Superstore 데이터 원본을 사용합니다. Sample-Superstore 데이터 원본에 익숙한 경우 Order ID당 데이터 행 하나가 있다는 것을 알 수 있습니다. 즉, 데이터 원본의 세부 수준은 Order ID입니다. 하지만 비주얼리제이션의 세부 수준은 Country입니다.

Order ID 세부 수준에서 각 국가의 주문에 대한 매출의 90번째 백분위수 값이 무엇인지 알고 싶다면 다음 LOD 식을 사용할 수 있습니다.

 {INCLUDE \[Order ID\] : SUM(\[Sales\])}

그런 다음 뷰의 90번째 백분위수에서 필드를 집계로 변경할 수 있습니다.

이렇게 하려면 필드 드롭다운을 클릭하고 **측정값** > **백분위수** > **90**을 선택합니다.

다음 다이어그램에서는 이 경우에 LOD 식이 작동하는 방식을 보여 줍니다.

![집계와 세부 수준 간의 관계를 설명하는 다이어그램입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasics_diagram1.png)

1. 데이터는 SUM(Sales)에서 완전히 집계된 상태로 시작된 다음 Country 세부 수준, 즉 SUM(Sales) at Country까지 드릴다운됩니다.
2. LOD 계산이 적용되고 데이터의 세부 수준이 SUM(Sales) at Country + Order ID로 높아집니다.
3. LOD 계산이 90번째 백분위수, 즉 PCT90(SUM(Sales) at Country + Order ID)로 집계됩니다.

결과는 다음과 같습니다.

![다양한 국가의 주문 ID별 매출의 90번째 백분위수를 표시하는 가로 막대 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasic_chart11.png)

### 테이블 계산 또는 세부 수준(LOD) 식?

테이블 계산과 LOD 계산 중에서 선택할 때 프로세스는 테이블 계산과 기본 식 중에서 선택할 때와 매우 비슷합니다. 스스로에게 다음 질문을 해 보십시오.

_필요한 모든 데이터 값이 비주얼리제이션에 이미 있습니까?_

- 대답이 **예**인 경우 테이블 계산을 사용합니다.
- 대답이 **아니요**인 경우 다음 질문에 답하십시오. _질문의 세부 수준이 비주얼리제이션의 세부 수준 또는 데이터 원본의 세부 수준과 일치합니까?_ 대답이 **아니요**인 경우 LOD 계산을 사용합니다.

![비주얼리제이션을 위해 데이터를 계산하는 방법을 결정하는 과정을 보여주는 순서도입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasics_flowchart3.png)

### 테이블 계산만 해당

다음을 비롯한 일부 시나리오에서는 테이블 계산만 사용할 수 있습니다.

- 순위
- 재귀(예: 누적 총계)
- 이동 계산(예: 롤링 평균)
- 행간 계산(예: 기간 대 기간 계산)

분석에 이러한 시나리오가 필요한 경우 테이블 계산을 사용합니다.

![어떤 유형의 계산을 사용할지 결정하기 위한 단계가 나와 있는 순서도입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasics_flowchart4.png)

##### **예**

다음 비주얼리제이션을 살펴보겠습니다. 2014년 9월부터 2015년 9월까지 여러 주식의 평균 종가를 보여 줍니다.

![선택된 회사의 1년간 종가를 보여주는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasic_chart8.png)

종가가 현재까지의 기록 종가 값을 초과한 횟수를 보려면 테이블 계산, 특히 재귀 계산을 사용해야 합니다.

이유는 무엇일까요? 기본 및 LOD 식은 각 파티션 또는 데이터 그룹에 대해 단일 값만 출력할 수 있지만 테이블 계산은 데이터의 각 파티션(셀, 패널, 테이블)에 대해 여러 값을 출력할 수 있기 때문입니다.

종가가 각 종목의 기록 종가를 초과한 횟수를 계산하려면 몇 가지 단계를 거쳐야 합니다.

1. 새로운 최대 종가 값에 도달했는지 결정하려면 먼저 모든 이전 값을 알아야 합니다. 이 작업은 RUNNING\_MAX 함수로 수행할 수 있습니다. 예를 들어 Day (across the table)을 사용하여 계산된 **Record to Date**라는 제목의
    
    RUNNING\_MAX(AVG(\[Close\]))
    
    계산을 살펴보겠습니다.
2. 계속해서, 기록이 깨지면 Day (across the table)을 사용하여 계산된 **Count Days Record Broken**이라는 제목의 다음과 같은 계산을 사용하여 날짜에 플래그를 지정할 수 있습니다.
    
    IF AVG(\[Close\]) = \[Record to Date\]   
    THEN 1   
    ELSE 0   
    END
3. 마지막으로, Day (across the table)을 사용하여 계산된 다음과 같은 계산을 사용하여 이러한 날짜의 수를 계산할 수 있습니다.
    
    RUNNING\_SUM(\[Count Days Record Broken\])
    
    최종 계산된 필드를 뷰에 Avg(Close) 대신 추가하면 다음과 같은 결과를 얻을 수 있습니다.
    
    ![시간 경과에 따라 티커 심볼이 나타나는 빈도를 표시하는 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/CalcsBasic_chart9.png)

  

### 계속해서 [계산을 만드는 방법을 학습하기 위한 팁](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_understand_formulas.htm) 진행

### 이 시리즈의 참조 사항:

[Tableau의 계산 이해](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_understand.htm)

[Tableau의 계산 유형](https://help.tableau.com/current/public/desktop/ko-kr/calculations_calculatedfields_understand_types.htm)
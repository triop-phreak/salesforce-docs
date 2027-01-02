---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3139e21d90be69be17e6da5a157a357e743322785fbd5909cace0dc81fcbb7a
title: "Tableau 데이터 스토리 설정 구성: 분석"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_analytics.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40d5652904c4c805002a483d9b34bb2e1e0d00d70e5db2670404b3b85e62ef5e
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리 설정 구성: 분석

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

Tableau 데이터 스토리 안에서 기록할 분석과 분석을 기록할 시기를 선택할 수 있습니다. 스토리 유형과 스토리의 차원 및 측정값 수에 따라 다양한 유형의 분석을 사용할 수 있습니다. 그러나 현재 분산형 차트 스토리 유형에는 분석이 지원되지 않습니다. 자세한 내용은 [데이터 스토리에 적합한 Tableau Desktop 스토리 유형 선택](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_story_types.htm)을 참조하십시오.

## 스토리에 대한 분석 구성

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
3. 데이터 스토리 대화 상자에서 분석 탭을 클릭합니다.
4. 스위치를 클릭하여 다양한 유형의 분석을 설정합니다.
5. 세그먼트와 추세선에서 설정을 확장하여 이러한 분석을 수행하기 위한 임계값을 설정합니다.
6. 저장을 클릭합니다.

## 다양한 유형의 분석 이해

### 상관 관계

상관 관계를 사용하면 두 계열 간의 실제 통계적 상관 관계를 식별할 수 있습니다. 계열이 3개 이상인 경우 모든 조합의 상관 관계가 분석합니다. 예를 들어 두 제품이 함께 구매되는 시기를 식별하려는 경우 상관 관계를 설정할 수 있습니다.

### 클러스터링

클러스터링을 사용하면 단일의 통계 분석을 사용하여 데이터 요소의 고유 그룹(클러스터)을 식별할 수 있습니다. 예를 들어 특정 지역에서 제품의 인기가 매우 높아지는 시기를 식별하려는 경우 클러스터링을 설정할 수 있습니다.

### 분포

분포를 사용하면 평균, 중앙값, 왜도 등의 비통계적 관측을 사용하여 데이터 요소의 상대적 순위를 지정할 수 있습니다. 예를 들어 수익률이 가장 높은 제품을 식별하려는 경우 분포를 설정할 수 있습니다.

### 세그먼트

세그먼트를 사용하면 계열 내의 데이터 요소에 대한 중요한 변경을 하이라이트할 수 있습니다. 먼저, 세그먼트에서 기록하려는 변경의 최소 비율을 설정합니다. 정의된 임계값 미만의 변경은 기록되지 않습니다. 예를 들어 변경의 세그먼트 임계값을 60% 이상으로 설정할 경우 시계열에서 30% 하락한 저점은 스토리에 기록되지 않습니다.

임계값을 설정한 후에는 서식 지정 적용 여부를 선택하고 서식을 지정할 변경의 최소 비율을 설정합니다.

### 추세선

추세선을 사용하면 선형 최적선을 계산하고 정의된 신뢰도 비율 안에 포함되는 데이터를 식별할 수 있습니다. 변동성이 높은 데이터는 보다 일관된 데이터보다 신뢰도 수준이 낮으며 신뢰도 수준은 추세선의 기록 여부에 영향을 미칩니다. 추세선을 차원 1개와 측정값 1개가 있는 스토리에 사용하거나 드릴다운에서 사용할 수 있습니다. 드릴다운에 대한 자세한 내용은 [Tableau 데이터 스토리 설정 구성: 서술](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_narrative.htm)을 참조하십시오.

추세선에 대한 신뢰도의 최소 비율을 설정합니다. 임계값을 95%에서 설정한 경우 추세선이 90% 신뢰도를 그리면 스토리에 추세선이 기록되지 않습니다. 임계값을 설정한 후 서식 지정 적용 여부를 선택합니다. 그런 다음 서식을 지정할 변경의 최소 비율을 설정합니다.

추세선에 대한 Tableau 데이터 스토리는 기간별 절대 변경을 전달합니다. 추세선에 대해 기록된 스토리는 스토리에 설정된 세부 정보 표시 수준에 따라 다릅니다. 스토리에 높은 세부 정보 표시 수준이 사용되는 경우 추세선에 대한 데이터의 적합도를 수량화하는 통계 개념인 R-제곱 값이 스토리에 기록됩니다. 세부 정보 표시 설정에 대한 자세한 내용은 [Tableau 데이터 스토리 설정 구성: 서술](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_narrative.htm)을 참조하십시오.

추세선 설정에서 스토리에 예측을 기록할 향후 기간을 선택할 수도 있습니다. 예측을 사용하면 스토리의 추세선에 향후 기간에 대한 예측 값을 계산하는 기울기와 절편이 사용됩니다. 예측의 신뢰도는 추세선에 설정된 신뢰도 임계값에 상한 및 하한을 추가합니다. 예측은 스토리에 선형 데이터 요소가 30개 이상 있는 경우 사용할 수 있습니다.

### 변동성

변동성을 사용하면 시간대별 표준 편차를 분석할 수 있습니다. 예를 들어 데이터의 평균 범위를 벗어나는 값에 대한 스토리를 쓰려면 변동성을 사용합니다.

## 분석을 사용하여 스토리를 생성하는 방법

이제 다양한 스토리 유형에 대한 분석이 어떻게 작동하는지 궁금할 것입니다. 각 스토리 유형의 예제를 살펴보고 스토리의 각 문장을 분류해 보겠습니다.

### 불연속형 스토리에 대한 분석 이해

연속형 스토리는 시간대별 추세를 측정하기 때문에 데이터 스토리는 성능, 진행률, 평균, 합계, 연속성, 변동성, 세그먼트 및 예측을 기록합니다.

연속성 스토리에 대한 다음 예제는 월별 매출에 대한 것입니다.

![월별 매출에 대한 텍스트 인사이트가 포함된 예제 스토리 이 이미지의 텍스트는 다음 표에 전사되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_continuous_analytics.png)

<table style="border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>예제 스토리</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>스토리 분류</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Average Sales(평균 매출)는 <b>48</b>개월 전체에서 <b>$47,858</b>였습니다.</li><li>최소값은 <b>$4,520</b>(2014년 2월)였고 최대값은 <b>$118,448</b>(2017년 11월)였습니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">처음 두 문장은 평균과 범위 함수를 사용하여 분석 기간의 평균, 최대값 및 최소값에 대해 기록합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>계열에서 Sales(매출)는 <b>489%</b> 증가했지만 마지막 달에 감소하면서 하향 추세로 끝났습니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">세 번째 문장은 기간별 측정값의 전체 실적에 대한 것입니다. 예를 들어 특정 기간 중에 매출이 증가했는지 감소했는지 다른 추세를 보였는지를 기록하는 문장이 있을 수 있습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>백분율 기준으로 가장 큰 상승은 2014년 3월(<b>+1,132%</b>)에 발생했습니다. 그러나 절대값 기준으로 가장 큰 상승은 2014년 9월(<b>+$53,868</b>)에 발생했습니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">네 번째 문장은 진행률 분석을 사용합니다. 이 문장은 기간 중의 측정값을 기준으로 백분율 기준과 절대값 기준을 모두 사용하여 최대 상승 및 감소에 대해 기록합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><b>3개</b> 계열 중에서 가장 강력한 관계는 Corporate(회사)와 Home Office(재택 근무 사무실) 간의 관계였는데 보통의 긍정적인 상관 관계를 보임으로써 하나(Corporate)가 상승하면 다른 하나(Home Office)도 일반적으로 상승하거나 그 반대의 관계에 있음을 시사합니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">이 문장은 <b>상관 관계</b> 인사이트입니다. 이 유형의 분석 인사이트는 데이터의 여러 계열 간의 주목할 만한 상관 관계에 대해 기록합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Sales(매출)에는 약 <b>12</b>개월의 주기를 반복할 때마다 순환성이 발생했습니다. 또한 약 <b>3</b>개월마다 반복된 더 짧은 주기의 패턴도 보였습니다.</li><li>Sales(매출)는 <b>2014년 11월에 $78,629로 상승하면서 2014년 10월($31,453)과 2015년 2월($11,951) 사이에 큰 폭의 양의 피크를 보였습니다</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">이 문장은 <b>세그먼트</b> 인사이트입니다. 이 유형의 분석 인사이트는 시간대별로 주목할 만한 증가 및 감소에 대해 기록합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li><b>계열의 전체 선형 추세는 월별 $902에서 상승</b>했고 계열 중의 절대 변경은 <b>$42,394</b>였습니다. 다음 한 달간 이 추세가 계속되면 매출은 <b>약 $69,958가 될 것으로 예측</b>됩니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">이 문장은 <b>추세선</b> 인사이트입니다. 이 유형의 인사이트는 특정 비율의 신뢰도에 따른 추세와 데이터의 적합성에 대해 기록하며 추세선을 사용하면 기록 추세를 기준으로 예측을 생성할 수 있습니다.</td></tr></tbody></table>

### 불연속형 스토리에 대한 분석 이해

불연속형 스토리를 사용하면 값을 비교하고 데이터의 분포를 이해할 수 있습니다. 따라서 불연속형 스토리는 데이터 전체의 분포, 평균, 합계 및 그룹화 또는 클러스터에 대해 기록합니다.

불연속형 스토리에 대한 다음 예제는 제품별 매출에 대한 것입니다.

![제품별 매출에 대한 텍스트 인사이트가 포함된 예제 스토리 이 이미지의 텍스트는 다음 표에 전사되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_discrete_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>예제 스토리</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>스토리 분류</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Total Sales(총 매출)는 <b>17개</b> 제품 전체에서 <b>$230만</b>입니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">첫 번째 문장은 측정값의 전체 값을 계산합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><b>$230만</b>의 Sales(매출)는 다음에서 비롯되었습니다. <u>Phones(전화)</u> <b>$330,007</b>, <u>Chairs(의자)</u> <b>$328,449</b>, <u>Storage(보관함)</u> <b>$223,844</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">두 번째 문장은 차원 동인에 대해 기록합니다. 이 예제에서 차원 동인은 총 매출에 대한 기여도가 가장 높은 제품입니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>평균인 <b>$135,129</b>가 중앙값인 <b>$114,880</b>보다 크기 때문에 분포는 양적으로 왜곡되었습니다.</li><li><b>17개</b> 제품 중 <b>8개</b>(<b>47%</b>)가 총 매출의 <b>78%</b>를 나타내므로 매출은 비교적 집중되어 있습니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">세 번째와 네 번째 문장은 데이터의 분포를 분석합니다. 이 문장은 평균, 중앙값, 데이터 집중도(있는 경우) 및 데이터의 왜도를 분석합니다. 따라서 그룹화된 변수의 상호 균형을 식별하는 데 도움이 됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>상위 <b>2개</b> 제품은 전체 매출의 1/4 이상(<b>29%</b>)을 차지합니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">이 문장은 <span class="uicontrol">클러스터링</span>을 사용하여 그룹화할 수 있는 측정값에 대해 기록합니다. 따라서 데이터에서 두드러지는 고유 그룹이 있는지 여부를 식별하는 데 도움이 됩니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li><u>Phones(전화)</u> (<b>$330,007</b>)는 <b>17</b>개 제품 평균보다 2배 넘게 큽니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">마지막 문장은 주목할 만한 이상값에 대해 기록합니다.</td></tr></tbody></table>

### 분산형 차트 스토리에 대한 분석 이해

분산형 차트 스토리 유형은 측정값 2개의 관계를 이해하기에 가장 적합하기 때문에 분산형 차트 스토리에는 2~3개의 측정값이 필요합니다. 분산형 차트 분석은 측정값 2개의 관계(회귀)에 대해 기록하며 데이터 내에 그룹(클러스터)이 있는 경우 해당 그룹에 대해 기록합니다.

분산형 차트 스토리의 다음 예제는 차원 전체의 수익 및 매출에 대한 것입니다.

![수익 및 매출에 대한 텍스트 인사이트가 포함된 예제 스토리 이 이미지의 텍스트는 다음 표에 전사되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_scatter_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>예제 스토리</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>스토리 분류</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>제공된 데이터에 따르면 수량이 증가하면 수익이 증가했고 매출이 증가했습니다. 구체적으로 수량이 <b>1</b> 증가하면 매출이 <b>$49.55</b> 증가했고 수익이 <b>$1.00</b> 증가하면 매출이 <b>$1.20</b> 증가했습니다.</li><li>이 일반적인 관계에서 벗어난 고객은 소수이므로 양호한 적합성을 나타냅니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">처음 2개 문장은 회귀 분석을 기반으로 합니다. 회귀는 한 측정값이 다른 측정값에 미치는 영향을 보여줍니다. 첫 문장에서 이 스토리는 수익과 매출 간의 관계를 식별했습니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>유사한 수익, 수량 및 매출 값의 그룹으로 구성하면 한 그룹이 눈에 띕니다. 수익 값이 <b>-$6,626</b> ~ <b>$1,488</b>이고, 수량이 <b>2</b> ~ <b>122</b>이며 매출이 <b>$4.83</b> ~ <b>$5,690</b>인 고객은 <b>651</b>명입니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">세 번째 문장은 클러스터링에서 도출되었습니다. 클러스터링 분석은 데이터의 모든 변수에서 핵심 그룹 또는 클러스터를 식별하려고 합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><u>Tamara Chand</u>, <u>Raymond Buch</u> 및 <u>Sanjit Chand</u>는 수익 및 매출 값이 특히 높은 이상값입니다. Sean Miller는 수익이 낮고 매출 값이 높은 것으로 나타났습니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">네 번째 문장은 평균보다 크게 높거나 낮은 이상값에 대해 기록합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>수익의 최소값은 <b>-$6,626</b>(<u>Cindy Stewart</u>)이고 최대값은 <b>$8,981</b>(<u>Tamara Chand</u>)입니다. 차이는 <b>$15,608</b>입니다. 고객별 평균 수익은 <b>$361</b>이고 중앙값은 <b>$228</b>입니다.</li><li>수량의 최소값은 <b>2</b>(<u>Anthony O'Donnell</u>)이고 최대값은 <b>150</b>(<u>Jonathan Doherty</u>)입니다. 차이는 <b>148</b>입니다. 고객별 평균 수량은 <b>47.76</b>이고 중앙값은 <b>44</b>입니다.</li><li>매출 분포의 범위는 <b>$4.83</b>(<u>Thais Sissman</u>)에서 <b>$25,043</b>(<u>Sean Miller</u>)입니다. 차이는 <b>$25,038</b>입니다. 고객별 평균 매출은 <b>$2,897</b>이고 중앙값은 <b>$2,256</b>입니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">분산형 차트 스토리의 나머지 문장은 범위와 평균 분석을 사용하여 인사이트를 기록합니다.</td></tr></tbody></table>

### 전체 대비 비율 스토리에 대한 분석 이해

전체 대비 비율 스토리 유형은 차원 또는 측정값이 전체에서 나타내는 부분을 이해하기에 가장 적합합니다.

전체 대비 비율 스토리에 대한 다음 예제는 세그먼트별 매출에 대한 것입니다.

![세그먼트별 매출에 대한 텍스트 인사이트가 포함된 예제 스토리 이 이미지의 텍스트는 다음 표에 전사되었습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_pie_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>예제 스토리</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>스토리 분류</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>Total SUM(Sales(매출))은 3개 엔터티 전체에서 230만입니다.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">첫 번째 문장은 측정값의 전체 값을 계산합니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>230만의 SUM(Sales(매출))은 Consumer(소비자) 120만, Corporate(회사) 706,146 및 Home Office(재택 근무 사무실) 429,653에서 비롯되었습니다.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">두 번째 문장은 동인에 대해 기록합니다. 이 예제에서 동인은 총 매출에 대한 기여도가 가장 높은 세그먼트입니다.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>최소값은 429,653 (Home Office)이고 최대값은 120만(Consumer)이며 차이는 731,748로 평균 765,734입니다.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">마지막 문장은 데이터의 분포를 분석합니다.</td></tr></tbody></table>
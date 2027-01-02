---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de430531ec8bea5b89e60c3c71d323c30ab31319d61ce41ab72ece394331c858
title: "Tableau 데이터 스토리 사용자 지정: 함수"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca3e0b07612fc6b2d5acac11dbce2f1d1ae85e508e4ddb2605b04805e175f1f1
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리 사용자 지정: 함수

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

함수를 사용하여 Tableau 데이터 스토리를 사용자 지정하고 싶다면 사용할 수 있는 함수, 각 함수의 기능과 각 함수에 필요한 차원 및 측정값에 대해 알아두는 것이 좋습니다.

데이터 스토리에 [함수 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_customize.htm#Add)하는 방법을 알아보십시오.  
  

문자를 클릭하면 해당 문자로 시작하는 함수가 표시됩니다. 해당 문자로 시작하는 함수가 없으면 사전순으로 다음 문자로 시작하는 함수가 표시됩니다. Ctrl+F(Mac의 경우 Command-F)를 눌러 페이지에서 특정 함수를 검색하는 데 사용할 수 있는 검색 상자를 열 수도 있습니다.

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Average

설명: 주어진 측정값의 평균값입니다.

구문: Average(dimension, measure, filterDimensionValue)  
  

#### Count

설명: 주어진 차원 안에 있는 차원값의 수입니다.

구문: Count(dimension)  
  

#### Difference

설명: 제공된 차원값 2개에 대한 측정값의 차이입니다.

구문: Difference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### DifferenceFromMean

설명: 주어진 차원값의 측정값과 평균의 차이입니다.

구문: DifferenceFromMean(dimension, measure, firstDimensionValue, filterDimensionValue)  
  

#### Direction

설명: 제공된 차원값 2개에 대한 측정값의 방향(예: 증가 또는 감소)을 설명하는 언어입니다.

구문: Direction(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue, phrase)  
  

#### Ending Label

설명: 계열에서 마지막 기간의 이름입니다.

구문: Label(measure)  
  

#### EndingValue

설명: 주어진 측정값에 대한 계열에서 마지막 기간의 값입니다.

구문: EndingValue(measure, filterDimensionValue)  
  

#### Label

설명: 주어진 측정값의 레이블입니다.

구문: Label(measure)  
  

#### LargestNegativeChangeDifference

설명: 주어진 계열에서 절대적 기준으로 최대 음수 기간 비교 차이의 값입니다.

구문: LargestNegativeChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingLabel

설명: 주어진 계열에서 절대적 기준으로 최대 음수 기간 비교 차이에 대한 종료 기간의 이름입니다.

구문: LargestNegativeChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingValue

설명: 주어진 계열에서 절대 기준으로 최대 음수 기간 비교 차이의 종료 값입니다.

구문: LargestNegativeChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativeChangePercentDifference

설명: 주어진 계열에서 절대 기준으로 최대 음수 기간 비교 차이의 백분율 변경입니다.

구문: LargestNegativeChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingLabel

설명: 주어진 계열에서 절대 기준으로 최대 음수 기간 비교 차이에 대한 시작 기간의 이름입니다.

구문: LargestNegativeChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingValue

설명: 주어진 계열에서 절대 기준으로 최대 음수 기간 비교 차이의 시작 값입니다.

구문: LargestNegativeChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeDifference

설명: 주어진 계열에서 백분율 기준으로 최대 음수 기간 비교 차이의 값입니다.

구문: LargestNegativePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingLabel

설명: 주어진 계열에서 백분율 기준으로 최대 음수 기간 비교 차이에 대한 종료 기간의 이름입니다.

구문: LargestNegativePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingValue

설명: 주어진 계열에서 백분율 기준으로 최대 음수 기간 비교 차이의 종료 값입니다.

구문: LargestNegativePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangePercentDifference

설명: 주어진 계열에서 백분율 기준으로 최대 음수 기간 비교 차이의 백분율 변경입니다.

구문: LargestNegativePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingLabel

설명: 주어진 계열에서 백분율 기준으로 최대 음수 기간 비교 차이에 대한 시작 기간의 이름입니다.

구문: LargestNegativePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingValue

설명: 주어진 계열에서 백분율 기준으로 최대 음수 기간 비교 차이의 시작 값입니다.

구문: LargestNegativePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangeDifference

설명: 주어진 계열에서 절대 기준으로 최대 양수 기간 비교 차이의 값입니다.

구문: LargestPositiveChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingLabel

설명: 주어진 계열에서 절대 기준으로 최대 양수 기간 비교 차이에 대한 종료 기간의 이름입니다.

구문: LargestPositiveChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingValue

설명: 주어진 계열에서 절대 기준으로 최대 양수 기간 비교 차이의 종료 값입니다.

구문: LargestPositiveChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangePercentDifference

설명: 주어진 계열에서 절대 기준으로 최대 양수 기간 비교 차이의 백분율 변경입니다.

구문: LargestPositiveChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingLabel

설명: 주어진 계열에서 절대 기준으로 최대 양수 기간 비교 차이에 대한 시작 기간의 이름입니다.

구문: LargestPositiveChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingValue

설명: 주어진 계열에서 절대 기준으로 최대 양수 기간 비교 차이의 시작 값입니다.

구문: LargestPositiveChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeDifference

설명: 주어진 계열에서 백분율 기준으로 최대 양수 기간 비교 차이의 값입니다.

구문: LargestPositivePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingLabel

설명: 주어진 계열에서 백분율 기준으로 최대 양수 기간 비교 차이에 대한 종료 기간의 이름입니다.

구문: LargestPositivePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingValue

설명: 주어진 계열에서 백분율 기준으로 최대 양수 기간 비교 차이의 종료 값입니다.

구문: LargestPositivePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangePercentDifference

설명: 주어진 계열에서 백분율 기준으로 최대 양수 기간 비교 차이의 백분율 변경입니다.

구문: LargestPositivePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingLabel

설명: 주어진 계열에서 백분율 기준으로 최대 양수 기간 비교 차이에 대한 시작 기간의 이름입니다.

구문: LargestPositivePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingValue

설명: 주어진 계열에서 백분율 기준으로 최대 양수 기간 비교 차이의 시작 값입니다.

구문: LargestPositivePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LongestStreakDifference

설명: 주어진 계열에서 연속적인 증가 또는 감소의 가장 긴 연속성에 대한 차이입니다.

구문: LongestStreakDifference(measure, filterDimensionValue)  
  

#### LongestStreakDirection

설명: 주어진 계열에서 연속적인 증가 또는 감소의 가장 긴 연속성에 대한 방향(양수 또는 음수)입니다.

구문: LongestStreakDirection(measure, filterDimensionValue)  
  

#### LongestStreakEndingLabel

설명: 주어진 계열에서 연속적인 증가 또는 감소의 가장 긴 연속성에 대한 종료 기간의 이름입니다.

구문: LongestStreakEndingLabel(measure, filterDimensionValue)  
  

#### LongestStreakEndingValue

설명: 주어진 계열에서 연속적인 증가 또는 감소의 가장 긴 연속성에 대한 종료 값입니다.

구문: LongestStreakEndingValue(measure, filterDimensionValue)  
  

#### LongestStreakLength

설명: 주어진 계열에서 연속적인 증가 또는 감소의 기간에 대한 최대 수입니다.

구문: LongestStreakLength(measure, filterDimensionValue)  
  

#### LongestStreakPercentDifference

설명: 주어진 계열에서 연속적인 증가 또는 감소의 가장 긴 연속성에 대한 백분율 차이입니다.

구문: LongestStreakPercentDifference(measure, filterDimensionValue)  
  

#### LongestStreakStartingLabel

설명: 주어진 계열에서 연속적인 증가 또는 감소의 가장 긴 연속성에 대한 시작 기간의 이름입니다.

구문: LongestStreakStartingLabel(measure, filterDimensionValue)  
  

#### LongestStreakStartingValue

설명: 주어진 계열에서 연속적인 증가 또는 감소의 가장 긴 연속성에 대한 시작 값입니다.

구문: LongestStreakStartingValue(measure, filterDimensionValue)  
  

#### MaxLabel

설명: 주어진 측정값에 대한 최대값이 있는 엔터티의 이름입니다.

구문: MaxLabel(dimension, measure, filterDimensionValue)  
  

#### MaxValue

설명: 주어진 측정값의 최대값입니다.

구문: MaxValue(measure)  
  

#### Median

설명: 주어진 측정값의 중앙값입니다.

구문: Median(dimension, measure, filterDimensionValue)  
  

#### MinLabel

설명: 주어진 측정값에 대한 최소값이 있는 엔터티의 이름입니다. 구문: MinLabel(dimension, measure, filterDimensionValue)  
  

#### MinValue

설명: 주어진 측정값의 최소값입니다.

구문: MinValue(dimension, measure, filterDimensionValue)  
  

#### PercentDifference

설명: 제공된 차원값 2개에 대한 측정값의 백분율 차이입니다.

구문: PercentDifference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### PercentOfWhole

설명: 해당 차원에 대한 총 측정값 대비 주어진 차원값에 대한 측정값의 비율입니다.

구문: PercentOfWhole(dimension, measure, dimensionvalue, filterDimensionValue)  
  

#### PeriodLabel

설명: 계열에서 n번째 기간의 이름입니다(1부터 시작).

구문: PeriodLabel(index)  
  

#### PeriodLabelNewest

설명: 계열에서 n번째 기간의 이름입니다(최근 기간부터 시작해서 뒤로 계산).

구문: PeriodLabelNewest(index)  
  

#### PeriodValue

설명: 계열에서 n번째 기간에 있는 측정값의 값입니다(1부터 시작).

구문: PeriodValue(measure, index, filterDimensionValue)  
  

#### PeriodValueNewest

설명: 계열에서 n번째 기간에 있는 측정값의 값입니다(최근 기간부터 시작해서 뒤로 계산).

구문: PeriodValueNewest(measure, index)  
  

#### Range

설명: 주어진 측정값에 대한 최대값과 최소값 사이의 차이입니다.

구문: Range(dimension, measure, filterDimensionValue)  
  

#### SortAscendingLabel

설명: 주어진 측정값의 엔터티 이름이며 주어진 순위에서 내림차순으로 정렬됩니다(1부터 시작).

구문: SortAscendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortAscendingValue

설명: 주어진 측정값의 값이며 주어진 순위에서 오름차순으로 정렬됩니다(1부터 시작).

구문: SortAscendingValue(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingLabel

설명: 주어진 측정값의 엔터티 이름이며 주어진 순위에서 내림차순으로 정렬됩니다(1부터 시작).

구문: SortDescendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingValue

설명: 주어진 측정값의 값이며 주어진 순위에서 내림차순으로 정렬됩니다(1부터 시작).

구문: SortDescendingValue(measure, rank, dimension, filterDimensionValue)  
  

#### StartingLabel

설명: 계열에서 첫 번째 기간의 이름입니다.

구문: StartingLabel()  
  

#### StartingValue

설명: 주어진 측정값에 대한 계열에서 첫 번째 기간의 값입니다.

구문: StartingValue(measure, filterDimensionValue)  
  

#### StartToFinishDifference

설명: 주어진 계열에서 첫 번째 기간과 마지막 기간에 대한 값 사이의 차이입니다.

구문: StartToFinishDifference(measure, filterDimensionValue)  
  

#### StartToFinishPercentDifference

설명: 주어진 계열에서 첫 번째 기간과 마지막 기간에 대한 값 사이의 백분율 차이입니다.

구문: StartToFinishPercentDifference(measure, filterDimensionValue)  
  

#### StdDev

설명: 주어진 측정값의 표준 편차 값입니다.

구문: StdDev(dimension, measure, filterDimensionValue)  
  

#### Sum

설명: 제공된 차원값 2개에 대한 측정값의 합입니다.

구문: Sum(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### Total

설명: 주어진 측정값의 합계 값입니다.

구문: Total(dimension, measure, filterDimensionValue)  
  

#### Value

설명: 주어진 차원, 측정값 및 차원값에 대한 메트릭 값입니다.

구문: Value(dimension, measure, dimension value, filterDimensionValue)  
  

#### Z-Score

설명: 주어진 측정값의 z 점수입니다.

구문: Z-Score(dimension, measure, firstDimensionValue, filterDimensionValue)
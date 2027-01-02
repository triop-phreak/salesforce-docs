---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e19cfd0236b6dd4e94f8e5bf1e9e398cee816ee049634c10f2fec21a9b0ceba
title: "Tableau 데이터 스토리 설정 구성: 특성"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f9d92e66fbb1bc8e25cb717bd81463d8b5c3931b6eb37fede1a0f4015e58fce
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리 설정 구성: 특성

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

Tableau 데이터 스토리 안에서 특성 설정을 구성하여 데이터에 컨텍스트를 지정하면 더 많은 인사이트가 있는 스토리를 만들 수 있습니다. 예를 들어 스토리에서 매출 컨텍스트에는 높은 숫자가 좋은 것임을 지정할 수 있습니다. 그러나 고객 불만의 컨텍스트에서는 숫자가 높을수록 안 좋은 것입니다.

## 차원 및 측정값 특성 사용

스토리와 숫자 서식은 측정값에 따라 조정됩니다. 기본적으로 스토리는 모든 측정값을 숫자로 기록하며 추가 계산을 수행하거나 특수 렌더링 규칙을 적용하지 않습니다.

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
3. 데이터 스토리 대화 상자에서 특성 탭을 클릭합니다.
4. 숫자 유형, 소수 자릿수 및 음수 값과 같은 서식을 구성합니다.
5. 저장을 클릭합니다.

## 측정값 특성에 대해 자세히 알아보기

### 서식 지정

숫자 값은 스토리에 백분율 변화로 기록되지만 값 서식을 백분율로 지정하면 백분율 포인트 차이가 스토리에 기록됩니다. 특성 탭에서 숫자 서식을 백분율로 지정하면 데이터 스토리가 숫자 값에 100을 곱하여 백분율을 만들고 스토리에 표시합니다.

값 서식을 통화로 지정하는 경우 원하는 통화를 지정할 수 있습니다. 또한 큰 값(1백만을 초과하는 숫자)의 서식 지정 방법을 지정할 수도 있습니다. 예를 들어 $1,300,000.00 대신 $130만으로 지정할 수 있습니다.

숫자와 통화 모두에 대해 큰 값과 음수 값을 기록하는 방법을 지정할 수 있습니다. 음수 값을 괄호 안에 기록하도록 선택하는 경우 음수 값이 괄호 안의 구문에 대해 기록된 것이면 괄호가 중첩될 수 있습니다.

숫자 서식을 선택하는 경우 스토리에서 10 이하의 숫자를 숫자 대신 풀어서 쓸지 여부를 지정할 수도 있습니다.

소수 자릿수의 경우 기본 옵션은 동적입니다. 즉, 숫자의 크기에 따라 다른 소수 자릿수로 반올림됩니다. 백분율 값이 10보다 작은 경우 숫자의 소수 자릿수는 2개입니다. 백분율 값이 10보다 큰 경우 숫자는 가까운 정수로 반올림됩니다. 사용하려는 소수 자릿수의 수를 지정할 수도 있습니다. 지정된 값은 스토리 전체에서 일관되게 사용됩니다.

### 콘텐츠

큰 값에 의미를 할당할 수 있습니다. 예를 들어 매출의 큰 값은 좋은 것이지만 손실에서 큰 값은 나쁩니다.

또한 합계 또는 평균으로 값을 집계하는 방법을 선택할 수 있습니다. 최상의 방법은 비주얼리제이션에서 사용하는 것과 동일한 집계 방법을 선택하는 것입니다. 비율 측정값의 경우 평균을 선택한 다음 해당 비율 측정값의 구성 요소 측정값을 선택하여 비율을 정의합니다. 비율의 구성 요소인 측정값은 합산이 가능해야 합니다.

![집계가 평균으로 설정되어 있고 비율이 설정되어 있으며 수익 및 매출에 대한 비율이 만들어져 있는 특성 탭의 설정 메뉴 옵션.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_ratio.png)

누적 측정값(연속형 스토리에만 사용 가능)의 경우 **합계**를 선택한 다음 측정값이 이미 누적값임을 지정합니다. 연속형 스토리에는 계열 전체에 있는 측정값의 총계가 기록됩니다.

### 정렬

차원값을 정렬하려면 위/아래 화살표 아이콘을 클릭하여 차원의 값을 오래된 순 또는 최신순으로 정렬합니다.

**참고:** 차원값 정렬은 연속형 스토리에만 사용할 수 있습니다.
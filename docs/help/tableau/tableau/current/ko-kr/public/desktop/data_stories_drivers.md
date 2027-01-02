---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e5434ac34e78768a495385b41c5ed0642cd836eea9831921310844ec8a2797c
title: "Tableau 데이터 스토리 설정 구성: 드라이버"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0eb92965b53ea35ccf42df186c545f3ed9732218ba2c36431167c4bb22fb1431
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리 설정 구성: 드라이버

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

전월 대비 매출이 큰 폭으로 증가했다고 가정해 보겠습니다. 이 매출 증가는 무엇에서 비롯되었을까요? 이 매출 증가에서 차감(상쇄)될 수 있는 것은 무엇일까요? 데이터 스토리에 동인을 설정하면 이 질문에 대한 답을 얻을 수 있습니다.

데이터 스토리에서 동인은 전체 값에 기여합니다. 상쇄 요인은 전체 값에서 차감됩니다. 불연속형 및 연속형 스토리에서 동인과 상쇄 요인에 대한 인사이트를 찾을 수 있습니다. 이러한 인사이트를 사용하면 데이터의 내용과 이유를 정확하게 이해할 수 있습니다.

## 차원 동인 설정

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
3. 데이터 스토리 대화 상자에서 동인 탭을 클릭합니다.
4. 차원 동인 섹션에서 분석에 가장 큰 영향을 미치는 동인의 유형을 선택합니다.  
    카운트에 대해 기여자 요인과 상쇄 요인의 최대 수를 설정합니다.  
    개별 %에 대해 개별 기여자 요인 및 상쇄 요인 작성에 대한 임계값을 설정합니다.  
    누적 %에 대해 기여자 요인 및 상쇄 요인 작성에 대한 임계값을 집합 값을 기준으로 설정합니다.
5. 저장을 클릭합니다.

## 차원 동인 유형 이해

- 카운트는 스토리에 나오는 엔터티(기여자 요인 및 상쇄 요인) 수를 지정합니다. 예를 들어 카운트를 사용하여 데이터의 상위 3개 기여자 요인 및 상쇄 요인을 볼 수 있습니다.
- 개별 %는 임계값을 설정합니다. 임계값보다 높은 값은 스토리에 포함됩니다. 예를 들어 개별 %를 사용하여 전체 값의 5% 이상을 나타내는 엔터티에 대해서만 작성하도록 지정할 수 있습니다.
- 누적 %는 전체 값의 백분율 임계값(포함된 엔터티가 집합적으로 차지하는 값)을 설정합니다. 예를 들어 누적 %를 사용하여 전체 값의 최소 90%에 기여한 엔터티에 대해서만 작성하도록 지정할 수 있습니다. 이 예제에서 엔터티는 엔터티의 누적 값이 전체 값의 90%가 될 때까지 크기 순으로 작성됩니다.

## 보조 기여자 요인 사용

보조 기여자 요인을 사용하려면 시간이 아닌 두 번째 차원이 있어야 합니다. 보조 기여자 요인을 사용하는 경우 작성되는 각 동인에는 보조 기여자 요인에 대한 세부 정보와 동인이 있어야 합니다. 예를 들어 매장 매출을 분석하는 경우 보조 기여자 요인은 부서 내의 등급이 됩니다. 보조 기여자 요인을 사용하면 심층 분석을 수행할 수 있습니다. 하지만 보조 기여자 요인에는 스토리의 단일 문장에 적합한 많은 정보가 포함될 수도 있습니다.

## 메트릭 동인 설정

다른 하위 범주로 구성되는 측정값의 경우 동인 분석을 통해 각 측정값이 상위 수준 값에 미친 영향을 설명할 수 있습니다. 예를 들어 자재비와 운영비는 총 비용에 기여합니다.

메트릭 동인을 사용하려면 메트릭 분석에 사용할 여러 측정값이 있어야 합니다. 그러면 각 측정값 사이의 관계를 지정할 수 있습니다.

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
3. 데이터 스토리 대화 상자에서 동인 탭을 클릭합니다.
4. 메트릭 동인 섹션에서 다른 측정값의 하위 범주인 측정값을 먼저 선택합니다.
5. 그런 다음 기본 범주인 측정값을 선택합니다.
6. 저장을 클릭합니다.

> [!TIP]
> 
> **팁:** 동인에는 세부 정보 표시 설정도 적용됩니다. 스토리의 세부 정보 표시 설정을 변경하면 인사이트가 작성되는 방식을 조정할 수 있습니다. 높은 세부 정보 표시를 사용하면 괄호 안에 추가 정보가 표시됩니다. 낮은 세부 정보 표시를 사용하면 동인에 대한 인사이트가 간결하게 작성되어 표시됩니다. 자세한 내용은 [Tableau 데이터 스토리 설정 구성: 서술](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_narrative.htm)을 참조하십시오.

![데이터 스토리 개체의 설정 아이콘, 차원 동인 설정, 메트릭 동인 설정 및 저장을 클릭하는 애니메이션.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_drivers.gif)
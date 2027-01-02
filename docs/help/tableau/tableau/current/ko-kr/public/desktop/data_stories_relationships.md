---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: affdb14470f1ab0dff11eb44a446390c409f68a6f91b0b2941dce4a98a0d0aba
title: "Tableau 데이터 스토리 설정 구성: 관계"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 116421bf51b01b9c586108e5022b424083faddd8eda2f3a6802d89f92c86f311
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리 설정 구성: 관계

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

관계 설정을 사용하면 여러 측정값이 있는 Tableau 데이터 스토리에서 측정값 간의 관계를 할당할 수 있습니다. 관계를 구성하려면 스토리에 차원 1개와 측정값 여러 개가 있어야 합니다. 자세한 내용은 [Tableau 데이터 스토리에서 사용자 지정 측정값 관계 만들기](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_relationship_story.htm)를 참조하십시오.

관계에는 2가지 유형이 있습니다.

- 실제 대 벤치마크
- 현재/최근 기간 대 이전 기간

실제 대 벤치마크는 예를 들어 할당량 보고를 수행할 때 실적이 실적 벤치마크 위인지 아래인지 확인하려는 경우 사용합니다. 이 유형의 관계는 벤치마크를 크게 초과하거나 밑도는 추가 분석이 필요한 데이터 요소를 식별하는 데 유용합니다. 실제 대 벤치마크를 사용하려면 비교하려는 측정값의 값 유형이 동일해야 합니다.

현재/최근 기간 대 이전 기간은 KPI(핵심 성과 지표)의 시간대별 증가, 감소 또는 유지 여부를 확인하려는 경우 사용합니다. 현재/최근 기간 대 이전 기간을 사용하려면 불연속형 스토리 유형을 사용해야 합니다. 자세한 내용은 [데이터 스토리에 적합한 Tableau Desktop 스토리 유형 선택](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_story_types.htm)을 참조하십시오.

또한 실제 대 벤치마크와 현재/최근 기간 대 이전 기간 관계를 동시에 사용할 수 있습니다. 구성된 관계의 일부가 아닌 비주얼리제이션의 측정값은 개별 단락으로 작성됩니다.

## 연속형 또는 불연속형 스토리에 대한 실제 대 벤치마크 관계 만들기

실제 대 벤치마크 관계는 한 측정값이 다른 측정값의 벤치마크일 때 사용합니다. 예를 들어 실제 매출을 매출 목표와 비교하여 실적이 목표를 초과하는지 밑도는지 여부에 대한 인사이트를 스토리에 작성할 수 있습니다. 이 유형의 관계를 사용하면 스토리에서 불필요한 콘텐츠가 제거되고 가장 중요한 내용(메트릭을 연결된 벤치마크에 비교하는 것)에 초점이 맞춰집니다.

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
3. 데이터 스토리 대화 상자에서 관계 탭을 클릭합니다.
4. 실제 대 벤치마크 상자를 선택합니다.
5. 먼저 벤치마크인 측정값을 선택합니다.
6. 그런 다음 벤치마크를 기준으로 비교하려는 측정값을 선택합니다.
7. 저장을 클릭합니다.

## 현재/최근 기간 대 이전 기간 관계 만들기

현재/최근 기간 대 이전 기간 관계는 두 측정값의 실적을 기간대별로 비교하려는 경우 사용합니다. 예를 들어 두 제품을 비교하여 전년 대비 매출이 가장 높은 제품을 확인할 수 있습니다.

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
3. 데이터 스토리 대화 상자에서 관계 탭을 클릭합니다.
4. 현재/최근 기간 대 이전 기간 상자를 선택합니다.
5. 먼저 이전 기간의 측정값을 선택합니다.
6. 그런 다음 현재 기간의 측정값을 선택합니다.
7. 측정하려는 기간에 대한 레이블(예: 연도)을 입력합니다.
8. 측정할 기간의 수를 선택합니다.
9. 저장을 클릭합니다.
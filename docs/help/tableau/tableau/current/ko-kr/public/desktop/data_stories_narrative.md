---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8079366b9db4fc41480aaad8903b58a33959c8366f7d5754a233914ae8ed638
title: "Tableau 데이터 스토리 설정 구성: 서술"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_narrative.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_narrative.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df43b5af26e54d5f1df52e1a43458b5b8bc9e202dffce5bcad380c8fe3a66ad0
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리 설정 구성: 서술

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

Tableau 데이터 스토리의 서술 설정을 사용자 지정할 수 있습니다. 스토리의 세부 정보 표시와 분석 세부 정보 수준을 지정할 수 있고 데이터에 고유한 용어를 추가할 수 있습니다. 이러한 설정은 적절한 언어로 대시보드에 대한 적정 수준의 세부 정보를 알려주는 스토리를 작성하는 데 도움이 됩니다.

## 세부 정보 표시 설정

세부 정보 표시는 스토리에 작성된 분석 세부 정보의 길이를 지정합니다. 높음을 선택하면 더 많은 분석이 포함된 긴 인사이트가 스토리에 표시됩니다. 낮음을 선택하면 세부 정보가 줄어 스토리가 간결해집니다.

세부 정보 표시를 변경하는 것을 허용하면 게시된 대시보드의 Viewer(뷰어)가 데이터 스토리 개체의 세부 정보 표시 수준을 변경할 수 있습니다. 대시보드를 사용하는 대상 사용자 범위가 넓고 스토리에서 다양한 수준의 세부 정보를 원하는 Viewer(뷰어)가 있는 경우 유용합니다.

## 드릴다운 설정

드릴다운에는 2개의 차원이 포함되며 드릴다운은 대시보드의 각 차원과 관련된 수치를 설명합니다.

제품 범주별 월 매출이 포함된 대시보드가 있다고 하겠습니다. 스토리는 **시간**과 **범주** 차원에 대해 쓰도록 구성되었습니다. 이 경우 이 스토리에는 **시간** 차원에서 각 범주의 실적을 설명하는 인사이트가 포함됩니다.

드릴다운의 최대 수를 설정하면 스토리에 포함되는 인사이트의 수를 제어할 수 있습니다. 드릴다운 인사이트는 측정값 특성에 할당된 의미를 기준으로도 순위가 지정됩니다. 드릴다운 수를 줄이면 가장 낮은 실적의 측정값(나쁨 의미가 할당된 측정값)이 제거됩니다.

## 차원 용어 추가

용어를 추가하면 스토리에서 각 측정값 및 차원에 레이블이 지정되고 참조되는 방식을 정의할 수 있습니다.

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
3. 데이터 스토리 대화 상자에서 서술 탭을 클릭합니다.
4. 차원을 확장하여 차원이 단수형 및 복수형으로 작성되는 방식을 확인합니다.
5. 용어 추가를 클릭하여 스토리에서 차원을 설명할 때 사용할 다른 변형을 추가합니다.
6. 저장을 클릭합니다.

추가한 용어는 차원에 대해 쓸 때 스토리에 무작위로 사용됩니다.

## 측정값 레이블 관리

차원과 마찬가지로 스토리의 측정값에 사용되는 레이블을 관리할 수 있습니다.

1. 서술 탭에서 측정값을 확장하여 레이블을 표시합니다.
2. 측정값에 사용할 새 레이블을 입력합니다.
3. 저장을 클릭합니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e808862d4d8f8dab195283614adef5176332ba1e59c7b631e5b8516bf6f439d2
title: "Tableau 데이터 스토리 설정 구성: 표시"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_display.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_display.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a75c6633c4d0174d07c7068e4c7a050648835bdd51d26d9d3c9cd93861a28f1
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리 설정 구성: 표시

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

Tableau 데이터 스토리에 텍스트가 표시되는 방법(예: 글꼴 색상 및 크기)을 구성할 수 있습니다. 또한 스토리에 글머리 기호 목록 또는 단락을 사용할지 여부도 선택할 수 있습니다.

## 스토리 표시 구성

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
3. 데이터 스토리 대화 상자에서 표시 탭을 클릭합니다.
4. 스토리 구조를 글머리 기호로 할지, 아니면 단락으로 할지를 선택합니다.
5. 글꼴 크기를 선택합니다.
6. 좋은 변경과 나쁜 변경을 나타낼 색상을 선택합니다(연속성 스토리에 사용 가능).
7. 동적 정렬 사용 여부를 선택합니다.
8. 좁은 뷰 사용 여부를 선택합니다.
9. 저장을 클릭합니다.

## 스토리 표시 설정을 사용하는 시기 이해

색상을 사용하려면 스토리가 연속형이어야 합니다. 색상을 사용할 때는 색상표에서 좋은 변경과 나쁜 변경을 나타낼 색상을 선택할 수 있습니다. 스토리에서 변경이 좋은 것인지 나쁜 것인지 알려면 특성 탭에서 큰 값에 의미를 할당해야 합니다. 자세한 내용은 [Tableau 데이터 스토리 설정 구성: 특성](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_characteristics.htm)을 참조하십시오. 표시를 구성한 후 스타일 및 색상은 추세선 또는 세그먼트 분석의 임계값에 따라 스토리에 적용됩니다.

동적 정렬을 설정한 경우 스토리의 측정값에 대한 인사이트가 최고 평균값에서 최저 평균값 순서로 동적으로 정렬됩니다. 유지하려는 순서가 있는 경우 동적 정렬을 해제합니다.

좁은 뷰를 설정하면 스토리에서 추가 공간이 제거됩니다. 좁은 뷰는 대시보드에 여유 공간이 없거나 대시보드에 다수의 데이터 스토리 개체가 있는 경우 유용합니다.
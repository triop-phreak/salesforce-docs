---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58def35b17bbcb10c8ccb2afa08568d2e8979fa0f53a42245bae8061f7ce8056
title: Tableau 데이터 스토리에서 사용자 지정 측정값 관계 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcd67224dac36e2661d08d1e1222d1b3fa9f237b991131a99ed8582bb9789df3
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리에서 사용자 지정 측정값 관계 만들기

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

Tableau 데이터 스토리에서 관계 스토리를 만들어 데이터가 다른 데이터 집합과 어떻게 비교되는지 확인할 수 있습니다. 관계 스토리를 작성하려면 최소한 두 개의 측정값과 하나의 차원이 있어야 합니다. 비교하려는 데이터는 대개 "년" 또는 "월"과 같은 이름의 한 데이터 열로 그룹화되어 "2022" 또는 "3월"과 같은 값이 표시됩니다.

[간단한 계산된 필드를 만들어](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields_formulas.htm) "2021"과 "2022"(또는 2월과 3월)를 구분하면 관계 스토리의 두 기간을 비교할 수 있습니다.  
  

1. 데이터 스토리에 사용할 시트에서 시작합니다.
2. 분석을 클릭하고 계산된 필드 만들기를 선택합니다.
3. "현재 기간"과 같은 계산된 필드를 만듭니다.  
      
    ![계산된 필드는 다음과 같습니다. If DATETRUNC (‘year’, \[년\])= {MAX(DATETRUNC(‘year’, \[년\]))} THEN \[레코드 수\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **팁:** 여기에 표시된 계산된 필드의 구조를 따르되 원하는 차원 또는 측정값 이름으로 대체합니다(주황색 텍스트).  

1. "이전 기간"과 같은 계산된 필드를 만듭니다.  
      
    ![계산된 필드는 다음과 같습니다. If DATETRUNC (‘year’, \[년\])= DATEADD(‘year’, -1, {MAX(DATETRUNC(‘year’, \[년\]))}) THEN \[레코드 수\] END](Img/data_stories_calcfield_previous.png)

1. 새 측정값을 세부 정보 마크 위로 끌어다 놓습니다.
2. 대시보드에서 스토리를 클릭하고 두 개의 새 측정값을 데이터 스토리에 추가합니다.  
      
    ![데이터 스토리 대화 상자가 열리고 사용 가능한 차원 및 측정값이 있는 필드 탭이 표시됩니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_calcfield_addnew.png)

1. 대시보드에서 데이터 스토리 개체의 왼쪽 맨 위에 있는 설정 아이콘을 클릭합니다.
2. 데이터 스토리 대화 상자에서 관계 탭을 클릭합니다.
3. 두 개의 사용자 지정 측정값을 사용하여 관계 스토리를 설정합니다.  
      
    ![데이터 스토리 설정 대화 상자가 열리고 관계 탭이 표시됩니다. 현재/가장 최근 vs 이전 기간 확인란이 선택되어 있습니다. 관련된 측정값은 SUM(이전 기간)과 SUM(현재 기간)입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_set_relationship.png)

1. 저장을 클릭합니다.

그러면 스토리가 사용자 지정 측정값을 비교하는 문장을 작성합니다.
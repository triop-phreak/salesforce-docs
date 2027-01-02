---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a3e83b552a2ef6e9685d9bd69bd44f7dc06fc4e1bea63ef909d0c1189970a7f
title: Tableau 데이터 스토리에서 테이블 계산 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e63c5df395fe391a515514e02d13ae34b0bc3b93ce4e47fd5321213264c89282
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리에서 테이블 계산 사용

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

테이블 계산을 만들 때 사용한 측정값에 더해 테이블 계산도 Tableau 데이터 스토리의 측정값으로 사용할 수 있습니다.

1. 마크 카드에서 필드 오른쪽을 클릭하여 메뉴를 열고 퀵 테이블 계산을 클릭합니다.  
      
    ![마크 카드의 필드를 마우스 오른쪽 단추로 클릭할 때 열리는 메뉴. 퀵 테이블 계산이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_quick_tablecalc.png)

1. 계산을 만든 후 데이터 패널의 측정값으로 끌어오고 이름을 바꿉니다.  
      
    ![선반의 계산을 데이터 패널로 끌어오는 애니메이션.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_tablecalc_1.gif)

1. 원래 측정값(예: Sales(매출))을 행 선반으로 끌어온 다음 새 계산(예: 매출의 합계)을 도구 설명으로 끌어옵니다. 비주얼리제이션은 동일하게 유지될 수 있지만 이제 새 측정값에 액세스할 수 있습니다.  
      
    ![측정값을 선반으로 끌어오는 애니메이션.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_tablecalc_2.gif)

1. 대시보드로 이동하여 데이터 스토리 개체를 대시보드로 끌어옵니다. 스토리를 만들 때 두 측정값이 모두 나타납니다.
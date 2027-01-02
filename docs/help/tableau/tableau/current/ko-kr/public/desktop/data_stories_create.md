---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba8a59dea6e2a411876527ef146d45e28b84bd1321584a87f6deb07a845647b1
title: 대시보드에 Tableau 데이터 스토리 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f959376a76d6b8eef09c729f5fbe79b426243d9c4d47a50799ee1d4bbfa9480
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드에 Tableau 데이터 스토리 추가

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

[대시보드를 만든](https://help.tableau.com/current/pro/desktop/ko-kr/dashboards_create.htm) 후에는 데이터 스토리 개체를 대시보드에 추가하여 비주얼리제이션에 대한 인사이트를 자연어로 작성해 표시할 수 있습니다. 현재 Tableau 데이터 스토리는 영어로만 작성되며 Tableau Cloud, Tableau Server(버전 2023.1 이상) 및 Tableau Desktop에서 제공됩니다. 데이터 스토리를 만들 때는 데이터 크기 제한이 없습니다. 그러나 많은 데이터를 분석하려 하면 45초 후에 스토리 생성 시간이 초과됩니다. 데이터 요소가 1,000개 이하인 비주얼리제이션에서 데이터 스토리를 사용하는 것이 좋습니다.

**참고:** Tableau 데이터 스토리는 팝업 창에 열리므로 팝업을 허용해야 합니다. 전체 화면 모드를 사용하는 경우 데이터 스토리를 새 탭에서 열 수 있습니다.

1. 데이터 스토리 개체를 Tableau 대시보드로 끌어다 놓습니다. 아직 시트를 추가하지 않은 경우 Tableau 데이터 스토리를 사용할 시트를 대시보드에 추가합니다.  
    ![대시보드 편집 패널에서 열린 책 아이콘의 데이터 스토리 개체](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_story_object.png)
2. 데이터 스토리 대화 상자에서 스토리를 구성하려면 먼저 작성 대상인 워크시트를 선택합니다. **다음**을 클릭하면 Tableau는 연결된 모든 통합 문서 데이터를 사용자가 로그인한 Tableau Cloud 또는 Tableau Server 인스턴스로 보냅니다.  
    ![작성 대상인 시트를 선택하는 옵션이 있는 구성 패널](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_story_configure_view.png)
3. 스토리에 포함할 차원 및 측정값을 선택합니다.  
    ![스토리에 포함할 차원과 측정값을 끌어다 놓을 수 있는 옵션이 있는 구성 패널](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_story_configure_field.png)
4. 데이터를 가장 잘 설명하는 스토리 유형을 선택합니다.  
    ![불연속형, 연속형, 전체 백분율, 분산형 차트 등 데이터에 가장 적합한 스토리 유형을 선택할 수 있는 옵션이 있는 구성 패널](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_story_configure_story.png)  
    불연속형은 가로 막대형 및 세로 막대형 차트와 같이 이름, 날짜 등의 정성적 값에 가장 적합합니다.  
    연속형은 라인 차트와 같이 시간에 따른 정량적 값에 가장 적합합니다.  
    전체 백분율은 파이 차트와 같이 전체 비율에 가장 적합합니다.  
    분산형 차트는 산점도 차트와 같이 숫자 값 간의 관계에 가장 적합합니다.
5. 완료를 클릭합니다.

비주얼리제이션에서 다른 섹션을 클릭하여 데이터 스토리를 필터링하려면 비주얼리제이션에서 메뉴를 열고 필터로 사용을 클릭합니다.

스토리가 생성된 후 데이터 스토리 개체 맨 위에 있는 설정을 클릭하면 스토리를 개인화하고 상황에 맞게 구성할 수 있는 안내 환경이 제공됩니다. 자세한 내용은 [Tableau 데이터 스토리에 대한 설정 구성](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_configure_edit.htm)을 참조하십시오.  

**참고:** Tableau 데이터 스토리의 숫자가 비주얼리제이션의 숫자와 다른 경우처럼 데이터 스토리에 차이가 있는 경우, 비주얼리제이션이 설정된 방식 때문일 수 있습니다. 다른 시트에 대한 새 비주얼리제이션을 만든 다음 [숨겨진 시트 사용](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_more_data.htm#Use) 방식으로 새 데이터 스토리를 추가하여 근본적인 문제를 확인해 보십시오.
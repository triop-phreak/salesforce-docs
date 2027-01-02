---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70506a0dc2616fa06175a396c209b9f21ce432b1f3b1bd8006c0bdf051681d53
title: Tableau 데이터 스토리의 매개 변수 새로 고침
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5407c6e117eba917b227d9739eeca5b9520dfd5f66ff3a7c4d1a5fd541ab8f7f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau 데이터 스토리의 매개 변수 새로 고침

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

대시보드에 매개 변수를 추가했고 데이터 스토리를 사용하는 경우 매개 변수를 클릭하면 비주얼리제이션은 새로 고쳐지지만 스토리는 새로 고쳐지지 않습니다. 매개 변수는 필터가 하듯이 기초 데이터를 새로 고치지 않기 때문입니다.

매개 변수 데이터로 Tableau 데이터 스토리를 새로 고치려면 매개 변수에 따라 스토리를 업데이트하는 “새로 고침” 단추를 대시보드에 추가해야 합니다.

1. 통합 문서에서 새 시트를 만듭니다.
2. 새 시트에서 다음 정보를 사용하여 계산된 필드를 만듭니다.

> > 이름: Refresh
> > 
> > 콘텐츠: "refresh"

![이름이 “Refresh”이고 “refresh”라는 단어가 포함된 계산된 필드](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_parameter_calcfield.png)

1. 확인을 클릭한 다음 새 계산된 필드(Refresh)를 새 시트로 끌어옵니다.
2. 마우스 오른쪽 단추로 필드를 클릭하고 머리글 표시를 클릭하여 머리글을 숨깁니다.

![“Show Header”가 선택되어 있는 새로 고침의 열린 메뉴.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_parameter_showheader.png)

1. 단추에 대한 모양을 선택합니다.

![Square가 선택되어 있는 마크의 열린 메뉴.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_parameter_shape.png)

1. 대시보드로 돌아가서 새로 고침 단추가 포함된 시트를 대시보드의 매개 변수 옆으로 끌어옵니다.
2. 단추를 마우스오버하고 기타 옵션을 선택한 다음 제목을 클릭하여 제목을 숨깁니다.
3. 단추를 마우스오버하고 필터로 사용을 클릭합니다.

![개체가 선택되어 있고 필터 아이콘이 클릭되어 있으며 “필터로 사용”이 선택되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_parameter_refreshfilter.png)

1. 매개 변수를 조정한 다음 새 새로 고침 단추를 클릭합니다. 단추를 클릭하면 매개 변수에 따라 스토리가 업데이트됩니다.
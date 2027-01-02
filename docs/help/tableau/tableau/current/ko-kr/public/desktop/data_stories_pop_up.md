---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 944308fed56d1ed3ebcb092ce72712a4f8a1f4a0ed37de061a503ee0472127e0
title: 대시보드에 팝업 Tableau 데이터 스토리 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/data_stories_pop_up.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/data_stories_pop_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aae307e9b465d570849338b3fdc51faa264736ccba2728438ddb8d507e113abf
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드에 팝업 Tableau 데이터 스토리 추가

**Tableau 데이터 스토리에 대한 중요 변경 사항**

Tableau 데이터 스토리는 2025년 1월(2025.1)에 Tableau Desktop, Tableau Cloud 및 Tableau Server에서 사용 중지되었습니다. Tableau는 자연어 기술의 발전으로 더 쉽게 데이터에 대해 질문하고 최신 변경 내용을 파악할 수 있도록 향상된 인터페이스를 개발하고 있습니다. 자세한 내용은 [Tableau AI 기반 Tableau Pulse가 데이터 환경을 재구성하는 방법(영문)](https://www.tableau.com/ko-kr/blog/tableau-pulse-and-tableau-ai)을 참조하십시오.

Tableau 데이터 스토리를 팝업 창에 배치하면 사용자가 팝업 창에서 스토리를 열어서 읽고, 읽기를 마치면 스토리를 닫을 수 있습니다. 이 방법은 이미 설정된 대시보드에 사용되는 공간을 줄이거나 대시보드의 복잡함과 정보의 양을 줄이기에 좋습니다.

1. [대시보드에 Tableau 데이터 스토리 추가](https://help.tableau.com/current/public/desktop/ko-kr/data_stories_create.htm).
2. 메뉴를 클릭하고 부동을 선택하여 컨테이너를 부동으로 설정합니다.

> [!TIP]
> 
> **팁:** 컨테이너를 부동으로 설정하는 다른 방법은 shift 키를 누른 상태에서 컨테이너를 대시보드로 끌어오는 것입니다.

1. 왼쪽 열의 레이아웃 탭으로 이동하고 배경색을 흰색으로 설정합니다.

![배경이 100% 흰색으로 설정된 레이아웃 패널.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_white_background.png)

1. 부동 컨테이너에 연결된 메뉴를 클릭하여 설정을 표시하고 표시/숨기기 추가 단추를 선택합니다. 그러면 스토리를 표시하거나 숨길 수 있는 “X” 아이콘이 만들어집니다.

![사용자가 스토리를 숨길 때 사용할 수 있는 큰 X 아이콘이 있는 데이터 스토리](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_x.png)

**참고:** 스토리를 선택하면 데이터 스토리 개체의 일부인 사이드 옵션으로 단추가 부분적으로 가려집니다. 스토리 밖의 아무 위치를 클릭하면 단추가 드러납니다.

1. “X” 아이콘을 마우스오버하면 스토리를 열거나 닫는 것에 대한 지침이 표시됩니다. 이 예제에서는 “X” 아이콘을 클릭하는 동시에 Alt 키를 누르라는 메시지가 표시됩니다.

![사용자가 스토리를 숨기는 데 사용할 수 있는 큰 X 아이콘이 있는 데이터 스토리 개체와 “Hide ‘Data Story’(Alt+click to hide)라고 쓰여 있는 도구 설명](/tableau/current/ko-kr/public/desktop/ko-kr/Img/data_stories_hide_story.png)

1. 메시지에 표시된 키를 누르는 동시에 “X” 아이콘을 클릭하여 스토리를 축소합니다.

스토리가 축소되지만 메뉴는 대시보드에 유지되므로 사용자는 필요할 때 스토리를 확장할 수 있습니다. 원하는 경우 축소 가능한 부동 스토리를 대시보드 주위로 이동할 수 있습니다.
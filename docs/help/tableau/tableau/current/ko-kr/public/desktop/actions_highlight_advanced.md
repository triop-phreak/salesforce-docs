---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d12ab35bcb70bb5902295fa20051008d2d8273a50ad3edc2d9e249d80d2adb5
title: 고급 하이라이트 동작 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c694315acb815372465652be16095ee2d933357c69d120ce56d047bdd6d65955
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 고급 하이라이트 동작 만들기

동작 대화 상자를 사용하여 고급 하이라이트 동작을 추가로 정의할 수 있습니다. 여기서 원본 및 대상 시트와 하이라이트에 사용할 필드를 지정할 수 있습니다. 하이라이트 동작을 만들려면 아래 단계를 수행합니다.

1. 워크시트에서 워크시트 > 동작을 선택합니다. 대시보드에서 대시보드 > 동작을 선택합니다.
2. 동작 대화 상자에서 동작 추가 단추를 클릭하고 하이라이트를 선택합니다.
    
    ![하이라이터 동작을 추가하는 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/highlightaction4.png)
3. 동작 대화 상자에서 동작을 식별할 이름을 동작에 지정합니다. 예를 들어 _배송 트럭에 배송된 제품 하이라이트_ 같은 동작을 설명하는 이름을 사용합니다. 드롭다운 목록에서 변수를 선택하여 이름에 해당 변수를 사용할 수 있습니다. 그러면 선택한 필드의 값에 따라 변수가 채워집니다.
4. 드롭다운 목록을 사용하여 원본 시트 또는 데이터 원본을 선택합니다. 데이터 원본 또는 대시보드 시트를 선택하는 경우 포함된 개별 시트를 선택할 수 있습니다.
    
    ![하이라이트 동작을 추가하는 옵션이 표시된 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/highlightaction6.png)
5. 동작을 트리거하는 방법을 선택합니다. 다음 옵션 중에서 선택할 수 있습니다.
    
    - 마우스오버 - 뷰에서 동작을 실행할 마크 위에 포인터를 놓습니다. 이 옵션은 대시보드 내의 하이라이트 및 필터 동작에 효과적입니다.
    - 선택 - 뷰에서 동작을 실행할 마크를 클릭합니다. 이 옵션은 모든 유형의 동작에 효과적입니다.
    - 메뉴 - 뷰에서 선택한 마크를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 상황에 맞는 메뉴에서 옵션을 선택합니다. 이 옵션은 필터 및 URL 동작에 효과적입니다.
6. 대상 시트를 선택합니다. 대시보드를 선택하는 경우 대시보드 내에서 개별 시트를 선택할 수 있습니다.
    
    ![대상 시트에 하이라이트할 수 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/highlightaction8.png)
7. 하이라이트에 사용할 필드를 선택합니다. 다음 옵션 중에서 선택합니다.
    
    - 모든 필드 - 원본 시트에서 선택한 마크와 일치할 경우 대상 시트의 마크가 하이라이트됩니다. 일치 항목을 확인할 때 모든 필드가 고려됩니다.
    - 날짜 및 시간 - 날짜 및 시간에 대해 원본 시트에서 선택한 마크와 일치하는 대상 시트의 마크가 하이라이트됩니다. 원본 및 대상 워크시트에는 날짜 필드를 각각 하나씩만 포함할 수 있지만 날짜 필드의 이름은 서로 다를 수 있습니다.
    - 선택한 필드 - 대상 시트의 마크가 선택한 필드에 따라 하이라이트됩니다. 예를 들어 배송 형태 필드를 사용하여 하이라이트하는 경우 배송 형태에 대해 원본 시트에서 선택한 마크와 일치하는 대상 시트의 마크를 모두 하이라이트하는 동작이 생성됩니다.
8. 작업을 마쳤으면 확인을 두 번 클릭하여 대화 상자를 닫고 뷰로 돌아갑니다.

## 참고 항목

[하이라이트 동작](https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight.htm)

[컨텍스트에 맞는 데이터 요소 하이라이트](https://help.tableau.com/current/public/desktop/ko-kr/actions_highlight_highlighter.htm)
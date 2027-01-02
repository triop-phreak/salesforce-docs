---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2074a47dcedadc4338b2f383ecd5021a6a3b79e66f58c32a17a1380ca1af4727
title: 계층 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29414ae2180ef3950a44ed27307330563b1a4fc318f07d46f54475aa67a4c9df
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 계층 만들기

데이터 원본에 연결할 경우 Tableau에서 날짜 필드가 자동으로 계층형으로 분리되므로 비주얼리제이션을 쉽게 세분화할 수 있습니다. 또한 사용자 지정 계층을 만들 수 있습니다. 예를 들어 이름이 Region, State 및 County인 일련의 필드가 있는 경우 비주얼리제이션에서 각 수준 사이를 빠르게 드릴다운할 수 있도록 이러한 필드에서 계층을 만들 수 있습니다.

## 계층 만들기

계층을 만들려면

1. **데이터** 패널에서 한 필드를 다른 필드 바로 위에 끌어 놓습니다.  
    
    **참고:** 폴더 내의 필드에서 계층을 만들려면 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 **계층 만들기**를 선택합니다.
2. 메시지가 표시되면 계층의 이름을 입력하고 확인을 클릭합니다.
3. 추가 필드를 필요에 따라 계층으로 끌어 놓습니다. 필드를 새 위치로 끌어 놓는 방법으로 계층에서 필드의 순서를 조정할 수 있습니다.
    
    ![데이터 패널에 계층을 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/hierarchies1.gif)
    
    ## 계층 드릴업 또는 드릴다운
    
    계층의 필드를 비주얼리제이션에 추가하면 계층을 빠르게 드릴업하거나 드릴다운하여 세부 수준을 더하거나 뺄 수 있습니다.
    
    Tableau Desktop 또는 웹 작성에서 계층을 드릴업하거나 드릴다운하려면
    
    - 비주얼리제이션에서 계층 필드에 있는 **+** 또는 **\-** 아이콘을 클릭합니다.
        
        ![열 선반에 계층을 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/hierarchy1.gif)
        
        웹에서 비주얼리제이션을 편집하거나 볼 때 필드 레이블 옆에 있는 **+** 또는 **\-** 아이콘을 클릭하는 옵션이 있습니다.
        
        ![비주얼리제이션에 계층을 만듭니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/hierarchy2.gif)
    
    ## 계층 제거
    
    계층을 제거하려면
    
    - **데이터** 패널에서 계층을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 계층 제거를 선택합니다.
        
        계층의 필드가 계층에서 제거되고 계층이 데이터 패널에서 사라집니다.
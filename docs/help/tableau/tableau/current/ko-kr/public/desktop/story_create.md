---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e27e6c0c8d0c707b411f1c62ac1461c46b77740a66b219bddb1890366025db1
title: 스토리 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/story_create.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/story_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94038dadcde53fca39e2f7ce21e85b3b27fda12e742c913800e3d12dc09c2a6f
description: Create a story and add story points in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 스토리 만들기

스토리를 사용하여 팩트가 어떻게 연결되는지, 의사 결정이 결과와 어떤 관련이 있는지를 보여 줌으로써 사례를 보다 매력적으로 구성할 수 있습니다.그런 다음, 스토리를 웹에 게시하거나 잠재 고객에게 보여 줄 수 있습니다.

여러 뷰 또는 대시보드에 기반한 스토리 포인트를 만들거나 동일한 비주얼리제이션에 기반한 전체 스토리를 여러 단계, 다양한 필터 및 주석으로 구성하여 만들 수 있습니다.

## 스토리포인트 만들기

1. 새 스토리 탭을 클릭합니다.
    
    ![새 스토리 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_new_story.png)
    
    Tableau에서 새 스토리를 시작점으로 엽니다.
    
    ![새 스토리 화면입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_new_screen.png)
2. 화면의 왼쪽 아래에서 스토리에 대한 크기를 선택합니다.미리 정의된 크기(픽셀) 중 하나를 선택하거나 사용자 지정 크기(픽셀)를 설정합니다.
    
    ![고정된 스토리 크기를 설정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_size.png)
    
    **참고:** 스토리의 작성 크기가 아닌 표시 크기를 선택하십시오.
3. 기본적으로 스토리의 제목은 시트 이름으로 지정됩니다.제목을 편집하려면 시트 탭을 마우스 오른쪽 단추로 클릭하고 시트 이름 바꾸기를 선택합니다.
    
    Tableau Desktop을 사용하는 경우에도 제목을 두 번 클릭하여 스토리 이름을 바꿀 수도 있습니다.
4. 스토리 작성을 시작하려면 왼쪽의 시트를 두 번 클릭하여 스토리 포인트에 추가합니다.
    
    Tableau Desktop에서는 시트를 끌어 스토리 포인트로 이동할 수도 있습니다.
    
    ![영역 일정을 스토리 캔버스로 끌어다 놓고 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_first_point.png)
    
    시트를 스토리 포인트에 추가하는 경우 해당 시트는 원래 시트에 연결된 상태로 유지됩니다.원래 시트를 수정한 경우 해당 시트를 사용하는 스토리포인트에 변경 내용이 자동으로 반영됩니다.
    
    Tableau Cloud를 사용하여 웹에서 작성하는 경우 원래 시트가 자동 업데이트 일시 중지를 사용하도록 설정되어 있으면 자동 업데이트를 재개하기 전까지 스토리 시트가 비어 있습니다.
5. 스토리포인트를 간략하게 설명하려면 캡션 추가를 클릭합니다.
    
    Tableau Desktop에서는 텍스트 개체를 스토리 워크시트로 끌고 설명을 입력하여 Viewer(뷰어)에게 중요한 요점을 하이라이트할 수 있습니다.
6. 이 스토리 포인트의 주제를 추가로 하이라이트하려면 뷰의 필드에 대한 필터 또는 정렬을 변경할 수 있습니다.그런 다음 탐색기 상자 위의 스토리 툴바에서 업데이트를 클릭하여 변경 내용을 저장합니다.
    
    ![스토리 업데이트 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_update_or_revert.png)
7. 다음 작업 중 하나를 수행하여 다른 스토리포인트를 추가합니다.
    - 다음 스토리포인트에 새 시트를 사용하려면 공백을 클릭합니다.
        
        ![새로운 스토리포인트를 만드는 프로세스입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_new_blank_point.png)
    - 스토리포인트 사용자 지정을 시작하고 탐색기 상자 위의 툴바에서 **새 이름으로 저장**을 클릭합니다.
        
        ![새 이름으로 저장 스토리 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_update_saveasnew.png)
    - 현재 스토리 포인트를 새 스토리 포인트에 대한 기준으로 사용하려면 복제를 클릭합니다.

## 레이아웃 옵션 탐색

레이아웃 탭의 옵션을 사용하여 스토리의 모양을 구체화할 수 있습니다.

1. 레이아웃 탭을 클릭합니다.
2. 스토리에 가장 적합한 탐색기 스타일을 선택하고 다음 및 이전 화살표를 표시하거나 숨 깁니다.
    
    ![Tableau 스토리 레이아웃 탭입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_layout_navigation.png)

## 스토리 서식 지정

### 캡션 크기 조정(Tableau Desktop만 해당)

하나 이상의 캡션에 있는 텍스트가 지나치게 길어 탐색기 높이에 맞지 않는 경우가 있습니다.이 경우 캡션을 세로나 가로로 크기를 조정할 수 있습니다.

1. 탐색기에서 캡션을 선택합니다.
2. 테두리를 왼쪽이나 오른쪽으로 끌어 가로 방향 캡션 크기를 조정하거나, 아래로 끌어 세로 방향 크기를 조정하거나, 모서리를 선택하고 대각선으로 끌어 세로 및 가로 방향으로 캡션 크기를 조정합니다.
    
    탐색기의 모든 캡션이 새 크기로 업데이트됩니다.

![스토리포인트 캡션의 크기를 조정합니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_format4.png)

캡션 크기를 조정할 때 캡션의 왼쪽, 오른쪽 및 아래쪽 테두리만 선택할 수 있습니다.

### 대시보드를 스토리에 맞추기

대시보드의 크기를 스토리와 정확하게 일치하도록 조정할 수 있습니다.예를 들어 스토리가 정확하게 800픽셀 x 600픽셀인 경우 대시보드를 축소하거나 확장하여 해당 공간 안에 꽉 차게 만들 수 있습니다.

**크기** 드롭다운 메뉴를 클릭하고 대시보드가 들어갈 스토리를 선택합니다.

![대시보드를 스토리에 맞춥니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_format9.png)

### 스토리의 음영, 제목 및 텍스트 개체 서식 지정(Tableau Desktop만 해당)

**스토리 서식 지정** 패널을 열려면 서식 \> 스토리를 선택합니다.

![스토리 서식 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_quick5.png)

### 모든 서식 지우기(Tableau Desktop만 해당)

- 스토리를 기본 서식 설정으로 재설정하려면 **스토리 서식 지정** 패널의 아래쪽에 있는 지우기 단추를 클릭합니다.
- 단일 서식 설정을 해제하려면 **스토리 서식 지정** 패널에서 실행 취소하려는 서식 설정을 마우스 오른쪽 단추로 클릭(Windows)하거나 Control 클릭(macOS)합니다.그런 다음 지우기를 선택합니다.
    
    예를 들어 스토리 제목의 맞춤을 해제하려면 **제목** 섹션에서 **맞춤**을 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)하고 지우기를 선택합니다.
    
    ![스토리의 모든 서식을 지웁니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_format5.png)

## 스토리포인트 삭제

포인트의 캡션 위에 있는 툴바에서 X를 클릭합니다.

![스토리포인트 삭제 옵션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_delete_storypoint.png)

## 스토리 프레젠테이션

1. Tableau Desktop에서 툴바에 있는 프레젠테이션 모드 단추 ![프레젠테이션 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/story_present_icon.png)를 클릭합니다.또는 Tableau Cloud나 Tableau Server에 [스토리를 게시](https://help.tableau.com/current/pro/desktop/ko-kr/publish_workbooks_share.htm)하고 브라우저 오른쪽 상단에 있는 전체 화면 단추를 클릭합니다.
2. 스토리 단계를 이동하려면 스토리 포인트 오른쪽에 있는 화살표를 클릭합니다.또는 Tableau Desktop에서 키보드의 화살표 키를 사용합니다.
3. 프레젠테이션 모드나 전체 화면 모드를 종료하려면 **Esc** 키를 누르십시오.
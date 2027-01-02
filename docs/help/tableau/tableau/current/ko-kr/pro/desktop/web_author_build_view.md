---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 209bb83740195d4c9ecd1592770e5a01eacb243d5565e988b3e87e25a5f34947
title: 웹에서 Tableau 뷰 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/web_author_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/web_author_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf463f40644e113ec70a65cb69a7ad86fbe350bfee57a8e151129845849e4f7e
description: Edit and create Tableau views on the web.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 웹에서 Tableau 뷰 편집

Tableau Cloud 또는 Tableau Server에서 뷰를 볼 때 편집 단추가 표시되면 뷰를 변경할 수 있다는 의미입니다. 액세스 수준 및 사용 권한에 따라 다음을 수행할 수 있습니다.

- 기존의 게시된 통합 문서를 편집하고 뷰, 대시보드 및 스토리에 대한 워크시트를 추가할 수 있습니다.
- 게시된 데이터 원본을 기반으로 새 통합 문서를 만들고 편집할 수 있습니다.
- 브라우저에서 기존 통합 문서를 편집하고 워크시트를 추가하거나 Tableau Desktop에서 통합 문서를 열면 됩니다.
- 편집 중에 다른 게시된 데이터 원본에 연결할 수 있습니다. 자세한 내용은 [웹 편집 환경에서 게시된 데이터 원본에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/examples_tableauserver.htm#Connect)을 참조하십시오.

Tableau에서 다양한 유형의 차트 및 뷰를 작성하는 방법에 대한 자세한 내용은 [차트 작성 및 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/design_and_analyze.htm)을 참조하십시오.

**참고:** 휴대기기에서 모바일 웹 브라우저 또는 Tableau Mobile 앱을 통해 뷰를 편집하는 기능은 지원되지 않습니다. 데스크톱 웹 브라우저를 사용해야 합니다.

## 게시된 뷰 편집

1. 사이트에 로그인한 다음 편집하려는 뷰가 포함된 통합 문서를 열거나 탐색 페이지에서 모든 뷰를 표시합니다.
2. 뷰를 엽니다.
3. 뷰 툴바에서 편집을 클릭합니다.
    
    ![뷰 툴바입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/web_author_who1.png)
    
    편집을 클릭하면 뷰가 웹 작성 모드로 열립니다.
    
    ![뷰 툴바에서 편집을 선택하면 웹 작성 모드에서 뷰가 열립니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/web_author_who1b.png)
    
    이제 뷰를 편집할 수 있습니다.
    
    **참고:** Tableau Desktop 버전 2021.2 이상이 있는 경우 Tableau Desktop에서 통합 문서를 열고 편집할 수도 있습니다. 작성 툴바에서 Desktop에서 편집 아이콘 ![Desktop 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/open_desktop_icon.png)을 선택하여 통합 문서를 연 다음 편집이 완료되면 사이트에 게시합니다.
    
    차트 또는 대시보드를 작성하는 방법을 알아보려면 [Creator: 웹 작성 시작](https://help.tableau.com/current/pro/desktop/ko-kr/getstarted_web_authoring.htm) 및 [뷰의 데이터 탐색 및 분석](https://help.tableau.com/current/pro/desktop/ko-kr/data_explore_analyze_interact.htm)의 **4단계**를 참조하십시오.
4. 사용할 수 있는 저장 옵션은 Tableau 사이트 관리자가 설정한 사용 권한에 따라 달라집니다.
    
    - 변경 사항을 저장하지 않고 뷰를 닫으려면 파일 > 닫기를 선택합니다.
    - 현재 통합 문서에 작업을 저장하려면 파일 > 게시를 선택합니다.
    - 새 통합 문서로 작업을 저장하려면 파일 > 다른 이름으로 게시를 선택합니다. Creator는 통합 문서를 저장할 위치(프로젝트 또는 비공개 개인 공간)를 선택할 수 있습니다. Explorer는 개인 공간에 저장만 할 수 있습니다. 개인 공간에 대한 자세한 내용은 [개인 공간에서 개인 콘텐츠 만들기 및 편집](https://help.tableau.com/current/pro/desktop/ko-kr/personal_space.htm)을 참조하십시오.
    
    **참고:** Tableau Desktop에서 통합 문서를 편집하고 변경 내용을 게시하려는 경우 서버 > 통합 문서 게시를 선택하고 게시를 선택합니다. 통합 문서의 위치와 이름이 게시 대화 상자에 입력됩니다.

## 웹에서 게시된 데이터 원본을 사용하여 새 통합 문서 만들기

1. Tableau Cloud 또는 Tableau Server의 사이트에 로그인합니다.
2. 사용하려는 데이터 원본이 포함된 프로젝트를 열거나 모든 데이터 원본을 표시합니다.
3. 데이터 원본 이름 옆의 ...를 클릭하여 작업 메뉴를 열고 새 통합 문서를 클릭합니다.
    
    ![새 통합 문서 단추](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/web_author_workbook.png)
    
    비어 있는 새 통합 문서가 Tableau Server 웹 편집 환경에서 열립니다.
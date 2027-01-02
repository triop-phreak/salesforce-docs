---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30a183f29041a2eb44591ff095a69e05d8dd8fa985fdb70fdb58fc7c433e58ab
title: 뷰에 댓글 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34c55b3c6905f340b962a1dfd5eb2914096f703c309aec5f089a0474aecb6826
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰에 댓글 추가

댓글을 활용하면 다른 Tableau Server 또는 Tableau Cloud 사용자와 데이터 탐색 관련 대화를 공유할 수 있습니다.

**팁:** 통합 문서를 다시 게시할 때 댓글을 유지하려면 같은 통합 문서 및 뷰 이름을 사용해야 합니다.

## 댓글 추가

1. 뷰 위의 툴바에서 댓글 단추를 클릭합니다.
    
    ![커서가 댓글 추가 또는 보기 아이콘 위로 마우스오버되어 있는 툴바입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/comment_toolbar_highlight.png)
2. 오른쪽의 댓글 패널에 내용을 입력합니다.
3. 다른 사용자에게 댓글에 대해 알리려면 @mention을 포함합니다. @mention 검색은 최대 10명의 사용자를 알파벳순으로 보여 줍니다. 사용자를 찾는 데 문제가 있는 경우 표시 이름 대신 사용자 이름을 검색해 보십시오(예: Jane Johnson 대신 jjohnson).
    
    ![댓글에서 언급할 개인의 이름을 추가하는 필드입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/comment_mention.png)
4. 뷰를 필터링한 경우 스냅샷 아이콘 ![모퉁이에 클립이 있는 막대 차트로 표시된 댓글 스냅샷 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/comment_snapshot_icon.png)을 클릭하여 설명 대상 데이터를 하이라이트하는 대화형 이미지를 공유합니다.
    
    **참고:** 뷰가 보안 데이터를 보호하기 위해 [사용자 필터링](https://help.tableau.com/current/pro/desktop/ko-kr/publish_userfilters.htm)된 상태이면 스냅샷 아이콘이 표시되지 않습니다.
5. 게시를 클릭합니다.
    
    ![막대 차트의 데이터 요소에 대한 두 사용자 간의 댓글 스레드의 패널 뷰입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/comments_pane.png)
6. 뷰를 필터링하고 데이터 스냅샷을 자세히 보려면 축소판 이미지를 마우스오버하고 뷰를 클릭합니다.
    
    ![막대 차트에 대한 댓글 스냅샷의 패널 뷰입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/comments_pane_view_snapshot.png)
    
    언급한 사용자에게 댓글에 대한 알림이 전송됩니다. 알림은 이메일, Tableau의 인앱 알림 센터 또는 Tableau for Slack 앱(사이트가 Slack 작업 영역에 연결된 경우)으로 전송될 수 있습니다. 자세한 내용은 [계정 설정 관리](https://help.tableau.com/current/pro/desktop/ko-kr/useracct.htm "#change-notification-settings") 및 [Slack용 Tableau 앱을 사용하여 알림 수신, 검색 및 공유](https://help.tableau.com/current/pro/desktop/ko-kr/slack_tableau.htm)를 참조하십시오.

## 댓글 삭제

댓글이 필요하지 않거나 정확하지 않은 경우 빠르게 삭제할 수 있습니다. 오른쪽 위에 있는 X를 클릭하기만 하면 됩니다.

![하이라이트된 댓글을 삭제하려면 X 아이콘을 클릭하면 됩니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/comment_delete.png)

자신이 작성하거나, 콘텐츠 소유자이거나, 적절한 사이트 역할이 있는 프로젝트 리더이거나 또는 관리자인 경우 댓글을 삭제할 수 있습니다. 전체 프로젝트 리더 액세스 권한에 필요한 사이트 역할에 대해 알아보려면 Tableau Cloud 도움말에서 [프로젝트 수준 관리](https://help.tableau.com/current/online/ko-kr/projects.htm#project-admin "링크를 선택하면 문서가 새 브라우저 탭에서 열립니다.")를 참조하십시오.
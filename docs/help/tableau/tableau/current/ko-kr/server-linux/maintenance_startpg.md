---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab76b535f36ffe5c3eed92c0f0ebc8f5f17d95359cfa5a271e6a3d3c664d5b06
title: 모든 사용자의 기본 시작 페이지 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff0d4e083a7ab227c43878dcbfc927b940d13ced2789348eb3b90dc046680ba4
description: Set the default start page for all users on a Tableau Cloud site.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 모든 사용자의 기본 시작 페이지 설정

새 배포에서 사용자가 Tableau Server 웹 작성 환경에 로그인하면 역할 기반 시작 배너를 표시하는 홈 화면으로 이동됩니다. 또한 홈 화면에는 최근에 사용한 뷰, 즐겨찾기 및 사이트에서 가장 많이 본 콘텐츠가 표시됩니다. 서버 관리자는 서버 및 사이트 수준에서 사용자의 기본 방문 페이지를 변경할 수 있습니다. 예를 들어 처음에 모든 통합 문서를 표시하지만 사용자가 로그인하면 액세스 권한이 있는 통합 문서를 표시할 수 있습니다.

### 모든 사용자의 기본 시작 페이지를 설정하려면 다음을 수행합니다.

1. 사용자가 사이트에 로그인하면 표시되는 기본 페이지로 만들려는 페이지 또는 필터링된 뷰를 표시합니다.
2. 페이지의 오른쪽 상단에서 프로필 아이콘을 선택합니다.
3. 시작 페이지를 설정하려면 다음을 수행합니다.
    
    - 사이트의 모든 사용자: 시작 페이지로 설정 및 이 사이트의 사용자용을 클릭합니다.
    - 서버의 모든 사용자: 시작 페이지로 설정 및 모든 서버 사용자용을 클릭합니다.
    
    ![모든 서버 사용자를 위한 시작 페이지를 설정하는 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/maintenance_set_defaultpg.png)

## 사용자가 설정한 시작 페이지 및 계층

사용자는 프로필 아이콘에서 고유한 시작 페이지를 설정하고 계정 설정에서 시작 페이지를 재설정할 수 있습니다([프로필 및 계정 설정 액세스](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#useracct.htm) 참조).

사용자가 자신의 시작 페이지를 설정하면 서버 관리자에 의해 설정된 모든 시작 페이지가 무시됩니다. 다음번에 사용자가 로그인하면 자신이 설정한 시작 페이지가 나타납니다. 서버 관리자가 서버 및 사이트 모두에 대해 시작 페이지를 설정한 경우 사용자에게 적용되는 시작 페이지는 기본적으로 자신이 설정한 시작 페이지(있는 경우), 사이트 시작 페이지, 서버 시작 페이지의 순서입니다. 사용자와 관리자가 모두 시작 페이지를 설정하지 않은 경우 사용자는 기본적으로 홈으로 이동됩니다.
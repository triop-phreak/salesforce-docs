---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d1aa5ef2d32a1e15e3528dd72204f2b2ad749e2a8da7d18d87c6a8ca851876d
title: 사이트 추가 또는 삭제
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/sites_delete.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/sites_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83d45ba95670634cdb9428110d862558ca688a30504525ca50b958ab909f97ed
description: Add or delete sites on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트 추가 또는 삭제

Tableau Server에는 기본이라는 이름의 사이트 하나가 포함되어 있습니다. 서버 관리자는 조직 요구 사항이 변화함에 따라 사이트를 추가하거나 삭제할 수 있습니다.

## 사이트 추가

1. 다음 작업 중 하나를 수행합니다.
    
    - 서버에 처음으로 사이트를 추가하는 경우 **설정** > **사이트 추가**를 선택한 다음 **사이트 추가**를 클릭합니다.
        
        ![Tableau Server에 여러 사이트를 호스팅하기 위한 지침에 따라 사이트 옵션을 추가합니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_add_ss.png)
    - 이전에 사이트를 추가했다면 사이트 메뉴에서 **모든 사이트 관리**를 클릭한 다음 **새 사이트**를 클릭합니다.
        
        ![새 사이트를 추가하는 Tableau Cloud 옵션입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/sites_add_multi.png)
2. [사이트 설정을 편집](https://help.tableau.com/current/server-linux/ko-kr/sites_add.htm)하여 조직에 맞게 사용자 지정합니다.

## 사이트 삭제

서버 관리자는 Tableau Server에 추가된 사이트를 삭제할 수 있습니다. 사이트를 삭제하면 사이트에 게시된 통합 문서 및 데이터 원본뿐만 아니라 사용자도 제거됩니다. 사용자가 추가 사이트에 속하는 경우 제거되지 않습니다. 사용자를 영구적으로 삭제하려면 서버 사용자 페이지로 이동합니다.

**참고:** 기본 사이트는 삭제할 수 없습니다.

1. 사이트 메뉴에서 **모든 사이트 관리**를 클릭한 다음 **사이트**를 클릭합니다.
2. 제거할 사이트를 선택한 다음 동작 메뉴에서 삭제를 클릭합니다.
3. 나타난 확인 대화 상자에서 **삭제**를 클릭합니다.
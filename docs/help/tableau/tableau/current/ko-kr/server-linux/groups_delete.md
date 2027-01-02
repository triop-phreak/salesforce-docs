---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd8cdeead11a1d5108bfe8a67d5cd893a7cf8ac825076dabb2abe7715eaa570b
title: 그룹 삭제
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99c4f37e008692f299f6749c2e4d6cce467dbe5d24fa0a149f38422acff75e1a
description: Delete groups on a Tableau site and understand the effects on users.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 그룹 삭제

모든 사용자 그룹을 제외하고 서버에서 그룹을 삭제할 수 있습니다. 그룹을 삭제하면 그룹에서 사용자가 제거되지만 서버에서는 삭제되지 않습니다.

1. 관리자로 Tableau Server 사이트에 로그인합니다.
2. 왼쪽 탐색 패널에서 그룹을 클릭합니다.
3. 그룹 페이지에서 삭제할 하나 이상의 그룹을 선택합니다.
4. 동작 \> 삭제를 선택합니다.
    
    ![두 개의 그룹이 선택되어 있고 그룹 삭제 동작이 하이라이트된 그룹 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/groups6.png)

## 그룹 삭제의 결과

### 그룹 집합의 그룹

Tableau Server 2024.2부터 그룹 집합에 그룹을 추가할 수 있습니다. 콘텐츠 사용 권한이 그룹 집합에 따라 달라지는 경우 사용자가 그룹 집합의 모든 그룹에 속할 때 콘텐츠 기능을 평가할 수 있습니다. 콘텐츠 사용 권한이 그룹 집합에 따라 달라지는 경우 그룹 집합에 속한 그룹이 삭제되면 Tableau 콘텐츠에 대한 사용자 액세스가 변경될 수 있습니다.
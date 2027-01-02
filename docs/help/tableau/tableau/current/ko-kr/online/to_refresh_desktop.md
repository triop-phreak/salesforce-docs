---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e55bbe153264837e134b96450dc827c9f5d974090c8bef75c0f6e5e0e955a0c
title: Tableau Desktop에서 게시된 추출 새로 고침
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/current/online/ko-kr/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 92d25d3d5b51106bdf5ed1f7368ef05bc424aaada773c6c214bc9e95d2056acf
description: Refresh published extracts from Tableau Desktop.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop에서 게시된 추출 새로 고침

Tableau Desktop에서 게시된 추출로 업데이트를 보낼 수 있습니다.로컬 네트워크에서 유지 관리하는 데이터의 추출을 새로 고칠 때 이 옵션을 사용하는 것이 좋습니다.

1. Tableau Desktop에서 Tableau Cloud에 게시된 데이터 원본에 연결하거나 해당 데이터 원본에 연결된 통합 문서를 엽니다.
    
    서버에 연결하려면 주소 **https://online.tableau.com**을 사용합니다.
    
    데이터 패널에서 Tableau 서버에 게시된 데이터 원본의 이름 옆에 Tableau 아이콘이 표시됩니다.
    
    ![서버의 샘플 슈퍼스토어 데이터 원본입니다.](/tableau/current/ko-kr/online/ko-kr/Img/DataSourceOnServer.png)
2. 데이터 > Tableau 데이터 서버를 선택한 후 다음 옵션 중 하나를 선택합니다.
    
    - 원본에서 새로 고침
        
        원래 데이터 원본의 데이터를 사용하여 전체 또는 증분 추출 항목을 새로 고칩니다.
        
        이 명령은 원래 데이터 원본에 대한 연결을 포함하는 추출 항목에만 사용할 수 있습니다.추출 파일에 직접 연결한 다음 해당 파일을 게시한 경우 원래 데이터 원본에 대한 연결은 포함되지 않습니다.
    - 데이터 원본에서 데이터 추가
        
        통합 문서에 있는 다른 데이터 원본에서 추출을 에 새 데이터를 업데이트합니다.
    - 파일에서 데이터 추가
        
        추출의 원본 데이터 원본 유형이 동일한 파일 기반 데이터 원본이거나 추출 파일인 경우 파일 콘텐츠에서 추출 항목을 업데이트합니다.

**참고:** Tableau 데이터 서버 옵션이 표시되지 않는 경우 데이터 원본이 Tableau Cloud에 게시되지 않은 것입니다(이 경우 위 아이콘이 표시되지 않음).Tableau 데이터 서버 옵션이 표시되지만 새로 고침 명령을 사용할 수 없는 경우에는 데이터 원본이 서버에 있지만 추출 항목이 아닌 것입니다.예를 들어 인터넷에서 호스팅되는 데이터에 대한 라이브 연결일 수 있습니다.

## 참고 항목

Tableau 도움말의 [데이터 추출](https://help.tableau.com/current/pro/desktop/ko-kr/help.htm#extracting_data.htm) 섹션에 있는 항목
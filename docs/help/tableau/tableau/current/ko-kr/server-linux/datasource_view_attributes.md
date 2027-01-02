---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 338ce60e9c7989136c9cd91f77f598cac5b8e2dd972798c0bd35336941ce3167
title: 데이터 원본 특성 보기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8297e70d168ec7c8f00f011d812f511f69c04a1cb560bcbbb30819b71024dfc9
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 특성 보기

Tableau Server 웹 작성 환경의 콘텐츠 영역에서 뷰를 데이터 원본 또는 연결과 해당 특성만 표시하도록 필터링할 수 있습니다.

## 이름을 기준으로 데이터 원본 보기

데이터 원본 이름을 기준으로 필터링하려면 탐색에서 데이터 원본을 선택합니다.

![](/tableau/current/ko-kr/server-linux/ko-kr/Img/ds_connect1.png)

데이터 원본 이름 목록의 특성에는 다음이 포함됩니다.

- **유형** - 데이터 원본 이름 옆에 있는 아이콘은 데이터 원본이 라이브 연결(![](/tableau/current/ko-kr/server-linux/ko-kr/Img/datasource_icon_published.png))이나 추출 연결(![](/tableau/current/ko-kr/server-linux/ko-kr/Img/datasource_icon_extract.png))로 게시된 상태인지, 아니면 통합 문서에 내장된 상태(![](/tableau/current/ko-kr/server-linux/ko-kr/Img/datasource_icon_embedded.png))인지를 나타냅니다.
    
    - 게시된 데이터 원본의 이름을 선택하면 해당 데이터 원본 페이지가 열리고 데이터 원본에 연결하는 통합 문서와 연결을 볼 수 있는 탭이 표시됩니다.
    - 내장된 데이터 원본의 이름을 선택하면 연결된 통합 문서가 열리고 해당 데이터 원본이 연결하는 다른 데이터를 볼 수 있는 탭이 표시됩니다.
- 연결 대상 - 데이터베이스 서버 또는 데이터 파일의 이름이 표시됩니다. 연결 대상은 Tableau Server 외부에 있는 데이터베이스, 추출 또는 게시된 데이터 원본일 수 있습니다.
- 라이브 또는 마지막 추출 - 이 열을 통해 데이터에 대한 연결이 라이브 연결인지 알 수 있으며, 그렇지 않고 추출에 대한 연결인 경우에는 추출이 마지막으로 업데이트된 시간을 알 수 있습니다.

## 연결 목록 보기

연결 유형을 기준으로 필터링하려면 보기 목록에서 연결을 선택합니다.

![데이터 원본으로 표시할지 아니면 연결로 표시할지에 대한 옵션이 있는 표시 형식 드롭다운 메뉴입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ds_connect2.png)

연결 특성에는 다음이 포함됩니다.

- 연결 대상 - 데이터베이스 서버 또는 데이터 파일의 이름이 표시됩니다. 연결 대상은 Tableau Server 외부에 있는 데이터베이스, 추출 또는 게시된 데이터 원본일 수 있습니다.
- 연결 유형 - 데이터 유형이 표시됩니다. **Tableau Server**는 사이트에 게시된 데이터 원본에 대한 연결이라는 의미입니다. Tableau 데이터 엔진은 데이터 원본에 Tableau 데이터 서버에 저장되어 있는 추출이 있다는 의미입니다.
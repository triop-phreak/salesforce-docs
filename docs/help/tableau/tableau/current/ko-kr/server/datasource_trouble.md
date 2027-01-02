---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 417c601d75b3bcff7de08f98d4eca12da43a324fb7d483f8371a8d3d0730bfca
title: 데이터 원본 문제 해결
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/datasource_trouble.md
canonical_url: https://help.tableau.com/current/server/ko-kr/datasource_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91b97369841d8c6f20eb1171b1b370c8548548ba55bb816b99e7434a52573919
description: Troubleshoot data source errors, focusing on the permissions users need to connect.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 문제 해결

Tableau Server 데이터 원본을 사용하는 사용자의 경우 다음과 같은 최대 세 개의 권한 또는 기능이 필요합니다.

- **데이터 원본에 대한 사용 권한:** 데이터 원본에 연결하는 사용자는 해당 데이터 원본에 대한 **연결** 및 보기 사용 권한 기능을 보유해야 합니다. 이는 데이터 원본에 연결된 뷰에 액세스하는 사용자에게도 적용됩니다. 데이터 원본을 게시 및 수정하는 모든 사용자는 적절한 사용자 사이트 역할이 있어야 하며 **저장** 및 **다른 이름으로 다운로드/저장** 권한도 보유해야 합니다. 자세한 내용은 [사용 권한](https://help.tableau.com/current/server/ko-kr/permissions.htm#permissioncapabilities)을 참조하십시오.
    
    다차원(큐브) 데이터 원본을 Tableau Desktop에 다운로드하여 사용해야 하므로 **다른 이름으로 다운로드/웹 저장** 권한이 필요합니다. Tableau의 큐브에 대한 자세한 내용은 [큐브 데이터 원본](https://help.tableau.com/current/server/ko-kr/datasource_cube.htm)을 참조하십시오.
- **데이터베이스 인증 기능:** 여러 방법으로 Tableau의 데이터에 연결하고 누가 무엇을 액세스할지 제어할 수 있습니다. 기본적으로 데이터베이스에 연결 중인 엔터티는 인증할 수 있어야 합니다. 엔터티는 추출 항목 새로 고침을 수행하는 Tableau Server일 수 있습니다. 그리고 라이브 데이터베이스에 연결된 데이터 원본에 연결하는 Tableau Desktop 사용자일 수 있습니다. 또한 라이브 데이터베이스에 연결된 뷰에 액세스하는 Tableau Server 사용자일 수 있습니다. 옵션에 대한 자세한 내용은 [데이터 보안](https://help.tableau.com/current/server/ko-kr/security_data.htm) 항목을 참조하십시오.
- **데이터베이스 드라이버:** Tableau Desktop의 데이터 원본을 만들고 게시한 사용자가 추가 데이터베이스 드라이버를 설치해야 하는 경우 Tableau Server에서도 해당 드라이버를 설치해야 합니다. Tableau Server의 분산 설치를 실행하는 경우, 예를 들어 데이터 서버 프로세스를 추가 노드에서 실행하는 경우 초기 서버 노드와 마찬가지로 추가 노드에도 모든 필수 데이터베이스 드라이버를 설치해야 합니다. 기타 프로세스에서도 드라이버가 필요합니다. 자세한 내용은 [데이터베이스 드라이버](https://help.tableau.com/current/server/ko-kr/dbdriver.htm) 항목을 참조하십시오.

## 데이터 원본 오류 메시지

통합 문서 작성자 및 기타 사용자가 데이터 원본 및 뷰 작업을 수행할 때 다음과 같은 몇 가지 오류가 발생할 수 있습니다.

**이 Tableau Server 데이터 원본에 액세스할 수 있는 사용 권한이 거부되었습니다.** 데이터 원본에 연결하려면 연결 권한이 필요합니다. 자세한 내용은 [게시된 Tableau 데이터 원본에 대한 데이터 액세스](https://help.tableau.com/current/server/ko-kr/permissions.htm#PublishedData)를 참조하십시오.

**데이터 원본이 없습니다.** Tableau Server에서 데이터 원본이 제거된 경우 또는 데이터에 연결 페이지를 업데이트해야 하는 경우 뷰 작업을 수행하는 사용자에게 이러한 오류가 발생할 수 있습니다. Tableau Desktop에서 데이터에 연결 페이지를 업데이트하려면 새로 고침 아이콘을 클릭합니다.

![검색 필드 오른쪽에 있는 새로 고침 아이콘입니다.](/tableau/current/ko-kr/server/ko-kr/Img/connecttodata_refresh.png)

**이 Tableau Server 데이터 원본에 연결할 수 없습니다.** 데이터 원본의 연결 정보가 변경된 경우(예: 데이터베이스 서버 이름 변경 결과) 이러한 오류가 발생할 수 있습니다. 데이터 원본에 대한 데이터 연결 정보를 확인하고 해당 정보의 설정이 올바른지 확인합니다.

**Tableau Server 데이터 원본을 나열할 수 없습니다.** 사용자가 Tableau Server 데이터 원본에 액세스하려고 하고 Tableau Server와 Tableau Desktop 사이의 연결 문제가 있는 경우 이러한 오류가 발생할 수 있습니다.

**큐브 데이터 원본에 연결할 수 없습니다.** 게시된 다차원(큐브) 데이터 원본을 사용하려면 데이터 원본을 Tableau Desktop으로 다운로드하여 사용해야 합니다. 데이터 원본에 대한 다른 이름으로 다운로드/웹 저장 권한이 있는지 확인하십시오. Tableau Server의 웹 편집 모드에서 게시된 큐브 데이터 원본을 통합 문서에 추가하려고 하면 다음 오류가 발생합니다. 데이터 원본에 연결할 수 없습니다. / DataServiceFailure "<Tableau\_Server\_name>" 서버에 연결할 수 없습니다. Tableau의 큐브에 대한 자세한 내용은 [큐브 데이터 원본](https://help.tableau.com/current/server/ko-kr/datasource_cube.htm)을 참조하십시오.
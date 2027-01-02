---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 734dfe3ae217fae93feabdbf3bee2b15485b12a6f2b705c8cb53141632d57f6c
title: 내장된 SQL 자격 증명으로 가장
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/impers_SQL.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5df185067e43c38e4905b442339fe09f7978f85ed37143ccae228d5c3f3fba14
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 내장된 SQL 자격 증명으로 가장

뷰 게시자가 자신의 SQL Server 계정 자격 증명을 뷰에 내장하도록 지정하여 가장을 수행할 수도 있습니다. Tableau Server는 모든 유형의 계정으로 실행할 수 있지만 게시자가 제공한 이러한 자격 증명을 사용하여 데이터베이스에 연결합니다.

이는 가장을 처리하는 계정이 AD(Active Directory) 계정일 수 없는 경우 및 통합 문서 게시자에게 SQL Server에 대한 잠재적으로 높은 사용 권한 수준의 계정을 제공할 수 있는 경우 적절한 선택이 될 수 있습니다.

**참고:**

이러한 방식을 사용하려면 Tableau Server의 서버 설정 페이지에서 [내장된 자격 증명](https://help.tableau.com/current/server-linux/ko-kr/maintenance_set.htm)을 설정해야 합니다.

![내장된 자격 증명을 사용하도록 설정하는 확인란입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/embedded.png)

통합 문서 게시자의 SQL 계정을 사용하여 가장하려면 다음을 수행합니다.

1. Tableau Desktop에서 통합 문서를 만듭니다. 데이터 연결을 만들 때 SQL Server 데이터베이스에 대한 통합 문서의 라이브 연결에 대해 특정 사용자 이름 및 암호 사용을 선택합니다.
    
    ![특정 사용자 이름 및 비밀번호를 사용하여 서버에 로그온하는 옵션이 선택된 SQL Server 연결 구성 창입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/impers_SQL_sql.png)
2. 통합 문서를 Tableau Server에 게시합니다(서버 > 통합 문서 게시).
3. 게시 대화 상자에서 인증을 클릭한 다음 인증 대화 상자의 드롭다운 목록에서 내장된 암호를 통해 가장을 선택합니다.
    
    !['내장된 비밀번호를 통해 가장' 옵션이 표시된 인증 대화 상자입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/impers_sql_publish.png)
4. 확인을 클릭합니다.
5. Tableau Server에 사용자로 로그인하여 연결을 테스트합니다. 뷰를 클릭할 때 데이터베이스 자격 증명을 묻는 메시지가 표시되지 않아야 하며 사용자가 볼 수 있는 데이터만 확인해야 합니다.
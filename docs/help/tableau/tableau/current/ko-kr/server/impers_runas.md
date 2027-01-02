---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdaeea1abb5805117e3b1a1270dacff82d1899e142685fe1158bcf5911b1ec4c
title: "'서비스 계정' 서비스 계정으로 가장"
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/impers_runas.md
canonical_url: https://help.tableau.com/current/server/ko-kr/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6f99aff002f74a213559258f71583055020fea4e93780c87e85cc2f18d8cf65
description: Configure SQL Server impersonation using a Run As service account.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# '서비스 계정' 서비스 계정으로 가장

'서비스 계정' 서비스 계정을 통한 가장은 가장을 수행할 때 권장되는 방법입니다. '서비스 계정' 서비스 계정은 Tableau Server를 호스팅하는 컴퓨터에서 Tableau Server 서비스를 실행할 수 있는 Active Directory 사용자 계정입니다(['서비스 계정' 서비스 계정](https://help.tableau.com/current/server/ko-kr/runas.htm) 항목 참조). 이 동일한 계정은 SQL Server의 데이터베이스 사용자 계정에 대한 IMPERSONATE 권한을 보유해야 합니다. 데이터 보안 관점에서 가장에 대해 Tableau Server '서비스 계정' 서비스 계정을 사용하면 관리자가 가장 완벽하게 관리할 수 있습니다.

'서비스 계정 사용자' 계정을 사용하여 가장을 설정하려면 다음을 수행합니다.

1. 설치 중에 Tableau Server를 구성할 때 Active Directory를 ID 저장소로 선택하고 IMPERSONATE 권한이 있는 사용자를 '서비스 계정' 서비스 계정으로 지정합니다. 자세한 내용은 [초기 노드 설정 구성](https://help.tableau.com/current/server/ko-kr/config_general.htm)을 참조하십시오.
    
    Tableau Server를 설치할 때 Active Directory를 ID 저장소로 사용하도록 구성한 경우 설치 후 '서비스 계정' 서비스 계정을 설정할 수 있습니다. ['서비스 계정' 서비스 계정 변경](https://help.tableau.com/current/server/ko-kr/runas_acct.htm)를 참조하십시오.
2. Tableau Desktop에서 통합 문서를 만듭니다. 데이터 연결을 만들 때 SQL Server 데이터베이스에 대한 통합 문서의 라이브 연결에 대해 Windows NT 통합 보안 사용을 선택합니다.
    
    ![Windows NT 통합 보안을 사용하여 서버에 로그온하는 옵션이 선택된 SQL Server 연결 구성 창입니다.](/tableau/current/ko-kr/server/ko-kr/Img/impers_runas_nt.png)
3. Tableau Desktop에서 통합 문서를 Tableau Server에 게시합니다(서버 > 통합 문서 게시).
4. 게시 대화 상자에서 인증을 클릭한 다음 인증 대화 상자의 드롭다운 목록에서 서버 '서비스 계정' 계정을 통해 가장을 선택합니다.
    
    !["서버 '서비스 계정' 계정을 통해 가장" 옵션이 표시된 인증 대화 상자입니다.](/tableau/current/ko-kr/server/ko-kr/Img/impers_runas_publish.png)
5. 확인을 클릭합니다.
6. Tableau Server에 사용자로 로그인하여 연결을 테스트합니다. 뷰를 클릭할 때 데이터베이스 자격 증명을 묻는 메시지가 표시되지 않아야 하며 사용자가 볼 수 있는 데이터만 확인해야 합니다.
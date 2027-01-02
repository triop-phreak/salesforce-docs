---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6209692580cb9637e577ab2c41baa22bc392a26873be22a3b4ca8eaeb9285afc
title: HTTP 401 - 권한 없음
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0770642aea8aab6822e543be1c438bdffd5d5a0dcbda1ed99ddef8915cc9189
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# HTTP 401 - 권한 없음

**401- 권한 없음 오류**가 수신되는 경우 이유는 다음 중 하나일 수 있습니다. 

- SSPI를 통해 Active Directory를 사용하도록 Tableau Server를 구성했을 수 있습니다. 웹 서버에서 SSPI를 사용하는 경우 신뢰할 수 있는 인증을 설정할 필요가 없습니다. 뷰를 내장할 수 있으며 이러한 뷰에는 허가된 Tableau 사용자이며 Active Directory의 멤버인 사용자만 액세스할 수 있습니다. 자세한 내용은 [tsm authentication sspi <commands>](https://help.tableau.com/v0.0/server-linux/ko-kr/cli_authentication_tsm.htm#TSMSspi)를 참조하십시오.
    
    **참고:** SSPI는 Windows용 Tableau Server에만 구성할 수 있습니다.
- Tableau Server 배포 후 **302- 리디렉션 오류**가 표시되는 경우 클라이언트에 대한 URL을 구성할 때 기록한 신뢰할 수 있는 티켓 코드가 두 부분으로 구성되는 티켓 URL 형식에 따라 계정에 업데이트되지 않은 것일 수 있습니다. 자세한 내용은 아래에서 [Tableau Server에서 티켓 가져오기](https://help.tableau.com/v0.0/server-linux/ko-kr/trusted_auth_webrequ.htm)를 참조하십시오.
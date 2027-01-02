---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83c636670706c4dec9ba8f788605f5bcb8915771559c3755c5805ac1c03a14f1
title: JDBC 커넥터에서 Kerberos 위임 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50218413dfbeece9c6c9b74c7e1263a9534fdaa26a05889dc366d77e97326bfc
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# JDBC 커넥터에서 Kerberos 위임 사용

버전 2020.2부터 Tableau Server는 JDBC 커넥터에서 Kerberos 위임을 지원합니다.

Kerberos 위임을 사용하면 Viewer(뷰어) 대신 쿼리를 실행하기 위해 통합 문서 Viewer(뷰어)의 Kerberos 자격 증명을 Tableau Server가 사용하도록 설정할 수 있습니다. 이 방법은 다음과 같은 상황에 유용합니다.

- 데이터에 액세스하는 사용자를 알아야 합니다. 해당 Viewer(뷰어)의 이름은 데이터 원본의 액세스 로그에 표시됩니다.
- 데이터 원본에 행 수준 보안이 설정되어 있습니다. 이 경우 다양한 사용자들이 다양한 행에 액세스할 수 있습니다.

## 지원되는 데이터 원본

Tableau는 다음 데이터 원본에서 JDBC Kerberos RunAs 인증을 지원합니다.

- Oracle
- PostgreSQL

Linux 기반 Tableau Server에서는 네이티브 커넥터와 JDBC 기반 커넥터 모두 동일한 구성을 사용합니다. 자세한 내용은 [Kerberos 위임 사용](https://help.tableau.com/current/server-linux/ko-kr/kerberos_delegation.htm)을 참조하십시오.
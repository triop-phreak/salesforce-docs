---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 532ef20906089d91fcae8478e9dd36873e5a208528abf068fab5e3706ff4612f
title: JDBC 커넥터에서 Kerberos 서비스 계정 인증 사용
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40377c25dc476d125bd4d60146c29233c32f9e65a21ead4c77f63640df488f39
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# JDBC 커넥터에서 Kerberos 서비스 계정 인증 사용

버전 2020.2부터 Tableau Server는 JDBC 커넥터에서 Kerberos 인증을 지원합니다.

Tableau Server가 Kerberos 서비스 계정을 사용하여 데이터베이스에 액세스하도록 구성할 수 있습니다. 이 시나리오에서 Tableau Server는 서비스 계정('서비스 계정' 서비스 계정이라고도 함)을 사용하여 데이터베이스에 연결합니다. 이 시나리오를 "서비스 계정 인증"이라고 합니다.

Tableau Server의　'서비스 계정' 인증을 사용하려면 먼저 통합 인증을 사용하는 통합 문서 또는 데이터 원본을 Tableau Desktop에서 만들어야 합니다. Tableau Server에 게시할 때 '서비스 계정' 인증을 사용하는 옵션이 나타납니다. 웹 작성을 사용하여 데이터 원본을 만들 때 통합 인증을 선택하는 경우 '서비스 계정' 인증이 기본 작동입니다.

## 지원되는 데이터 원본

Tableau는 다음 데이터 원본에서 JDBC Kerberos 위임을 지원합니다.

- Oracle
- PostgreSQL

Linux 기반 Tableau Server에서는 네이티브 커넥터와 JDBC 기반 커넥터 모두 동일한 구성을 사용합니다. '서비스 계정' 인증을 구성하려면 [Kerberos 서비스 계정 액세스 사용](https://help.tableau.com/v0.0/server-linux/ko-kr/kerberos_runas_linux.htm)을 참조하십시오.
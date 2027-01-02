---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdd42b5cb6c850c71ae472b182de044d8d32ebd1fecaf194acf731f5c00feaf7
title: SQL Server 가장
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/impers.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 228e094cfbddcfaf8b1c9558406629c7b5ce7203bfaba7889440b5ca00451361
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# SQL Server 가장

Tableau Server의 컨텍스트에서 가장은 한 사용자 계정이 다른 사용자 계정을 대신하여 행동하도록 허용된다는 의미입니다. Tableau Server에서 사용되는 SQL Server 데이터베이스 계정이 Tableau 사용자이기도 한 SQL Server 데이터베이스 사용자를 대신하여 쿼리하도록 Tableau 및 Microsoft SQL Server에서 데이터베이스 사용자 가장을 수행하도록 구성할 수 있습니다.

이 기능의 주요 이점은 관리자가 자신의 데이터 보안 정책을 한 곳인 즉, 데이터베이스에서 구현하고 제어할 수 있다는 점입니다. Tableau 사용자가 SQL Server 데이터베이스에 대한 라이브 연결을 사용하여 뷰에 액세스할 때 뷰는 사용자가 자신의 데이터베이스 사용 권한에 의해 볼 수 있는 항목만 표시합니다. 추가 이점은 사용자가 뷰를 열 때 데이터베이스 로그인 프롬프트에 응답할 필요가 없다는 점입니다. 또한 통합 문서 게시자는 뷰에서 볼 수 있는 항목을 제한하는 사용자별 필터에 의존할 필요가 없습니다.

## 이 섹션의 다른 문서
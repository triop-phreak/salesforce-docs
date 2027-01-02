---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4f6e940212b8a6f59f1fddae4976d1610454f45a3baa380eccb02a2b686e774
title: 큐브 데이터 원본
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45f2fcb11d990de14a6b5f0b89e9cef3f02ec05f241f238a7b44f3d9ca0bb4b4
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 큐브 데이터 원본

큐브(다차원) 데이터 원본에는 Tableau 고유의 여러 특성이 있습니다.

큐브 데이터 원본은 통과 연결을 지원하지 않습니다. 즉, 큐브 데이터 원본을 게시할 때 데이터 원본을 사용하여 Tableau Server에서 연결을 만들 수 없습니다. 이는 Tableau Server에서 데이터 원본을 사용하여 통합 문서를 만들 수 없다는 의미이기도 합니다.

큐브 데이터 원본을 Tableau Server에 게시하면 서버에 데이터 원본을 저장할 수 있습니다. 그러나 데이터 원본을 사용하려면 데이터 원본을 Tableau Desktop에 다운로드한 다음 로컬로 사용해야 합니다. 게시된 데이터 원본을 다운로드하려면 다음이 필요합니다.

- 데이터 원본에 대한 다른 이름으로 다운로드/저장 권한. 자세한 내용은 [사용 권한](https://help.tableau.com/v0.0/server-linux/ko-kr/permissions.htm#permissioncapabilities)을 참조하십시오.
- Tableau Desktop을 실행하는 컴퓨터에 올바른 포트 설치 및 포트 열기

Tableau Desktop에서 큐브 데이터 원본을 사용하는 것에 대한 자세한 내용은 [큐브 데이터 원본](https://help.tableau.com/current/pro/desktop/ko-kr/cubes.htm)을 참조하십시오.
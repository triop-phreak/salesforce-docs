---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eeb05f08637fed991623706a2e42cc4fb34f2c6f81f97db3899a5026752f8859
title: 가장을 수행하는 방법
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server/impers_how.md
canonical_url: https://help.tableau.com/v0.0/server/ko-kr/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58759cd9da2e1a2c2ded12bd697201c363cf9088e780dbc72e6f496e13fcea2c
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 가장을 수행하는 방법

다음은 데이터베이스 사용자 가장을 수행하는 방법을 그림으로 설명한 것입니다.

![Tableau Server와 SQL Server가 어떻게 상호 작용하여 통합 문서 뷰어를 가장하는지 보여주는 다이어그램입니다.](/tableau/next/ko-kr/server/ko-kr/Img/impersonate.png)

위 그림에서 Jane Smith(MyCo\\jsmith)는 West Coast 영업 담당자이며 Henry Wilson(MyCo\\hwilson)은 East 담당자입니다.SQL Server 데이터베이스에서 Jane의 계정인 MyCo\\jsmith에 대한 계정 사용 권한을 통해 West Coast 데이터에만 액세스할 수 있습니다.Henry의 계정인 MyCo\\hwilson은 East Coast의 데이터에만 액세스할 수 있습니다.

전국 데이터를 표시하는 뷰가 만들어졌습니다.이 뷰는 SQL Server 데이터베이스에 라이브 연결할 수 있습니다.두 사용자 모두 Tableau Server에 로그인하고 뷰를 클릭합니다.Tableau Server는 각 사용자의 데이터베이스 계정에 대한 IMPERSONATE 권한으로 데이터베이스 계정을 사용하여 SQL Server에 연결합니다.이 계정은 각 사용자의 데이터베이스 계정을 대신하여 사용됩니다.

뷰가 표시되면 해당 뷰가 각 사용자의 개별 데이터베이스 사용 권한으로 제한됩니다. Jane은 West Coast 판매 데이터만 보고 Henry는 East Coast 데이터만 봅니다.

**참고:**Tableau Bridge는 초기 SQL을 사용한 SQL 가장을 지원하지 않습니다.
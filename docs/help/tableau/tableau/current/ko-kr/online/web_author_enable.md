---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b51e25ebf5e7d08824dd5954cbb1e1f1ce91598f539ef0d158a8b0f7025cd6f
title: 사이트의 웹 작성 액세스 설정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/web_author_enable.md
canonical_url: https://help.tableau.com/current/online/ko-kr/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afd0721046cfdd69f7e01c8d9a017b469895170c978e809c7400609ff38bd36e
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트의 웹 작성 액세스 설정 및 기능

Tableau Server 관리자는 사이트 수준에서 사용자가 웹 환경에서 게시된 뷰를 편집하도록 허용할지 여부를 지정하고 다른 웹 작성 기능을 구성할 수 있습니다.

기본적으로 웹 작성 기능은 모든 사이트에서 사용하도록 설정됩니다. 웹 편집 기능이 있는 사용자는 서버에서 직접 통합 문서를 만들고 편집할 수 있습니다. 사용자가 게시된 통합 문서를 보고 상호 작용할 수 있지만 코어 정보를 변경하지 못하게 하려면 웹 작성을 해제합니다.

아래의 단계는 전체 사이트에 대한 웹 작성 및 기타 관련 기능을 설정하는 방법을 설명합니다. 프로젝트, 그룹 및 사용 권한을 사용하면 웹 편집을 사용할 수 있는 사용자를 보다 세부적으로 제어할 수 있습니다. 자세한 내용은 [콘텐츠에 웹 편집, 저장 및 다운로드 액세스 설정](https://help.tableau.com/current/server/ko-kr/web_author_who.htm)을 참조하십시오.

웹에서 흐름을 작성할 수 있도록 설정하는 방법에 대한 자세한 내용은 [웹에서 흐름 만들기 및 상호 작용](https://help.tableau.com/current/server/ko-kr/web_author_flows.htm)을 참조하십시오.

## 사이트에 대한 웹 작성 설정 또는 해제

**참고:** 이 설정은 Tableau Server에서만 사용할 수 있습니다. 웹 작성은 Tableau Cloud에 대해 사용하도록 설정되고 해제할 수 없습니다.

1. 웹 브라우저에서 서버에 관리자로 로그인하고 웹 작성 기능을 사용하도록 설정하려는 사이트로 이동합니다. 해당 사이트에서 설정을 클릭합니다.
2. **웹 작성** 섹션에서 통합 문서를 선택합니다. 사용자가 브라우저에서 통합 문서를 편집할 수 있도록 허용하여 기능을 사용하도록 설정합니다.
    
    해당 사이트의 웹 작성을 해제하려면 확인란 선택을 취소합니다.
    
    ![사이트의 뷰를 편집할 수 없게 만들기](/tableau/current/ko-kr/online/ko-kr/Img/web_author_disable4.png)
3. 사이트가 이미 프로덕션 환경에 있는 경우 변경 사항을 즉시 적용하려면 서버를 다시 시작합니다.
    
    그렇지 않은 경우에는 서버 세션 캐싱이 만료된 후나 사용자가 로그아웃한 후 다음번에 로그인할 때 변경 내용이 적용됩니다.

### 참고

- 웹 작성을 사용하도록 설정한 경우 적절한 통합 문서 또는 뷰에서 사용자 또는 그룹에 대한 사용 권한 규칙이 **웹 편집** 기능을 허용하는지 확인하십시오.
- 프로덕션 사이트에서 웹 작성을 사용하지 않도록 설정하고 서버를 다시 시작하는 마지막 단계를 완료하지 않을 경우, 사용자의 세션 캐시가 만료되거나 사용자가 로그아웃할 때까지 작성 액세스 권한이 사용자에게 계속 남아 있을 수 있습니다.

## 웹 작성이 허용된 사이트 확인

웹 작성을 허용하는 사이트를 확인하려면 맨 위에 있는 사이트 선택 메뉴에서 모든 사이트 관리를 선택한 다음 사이트 페이지로 이동합니다.

![웹 작성이 허용되는 사이트를 보여주는 사이트 페이지입니다.](/tableau/current/ko-kr/online/ko-kr/Img/web_author_disable3.png)

## 교차 데이터베이스 조인 정보

교차 데이터베이스 조인의 성능을 향상시키기 위해 이제 Tableau는 기본적으로 Hyper를 사용하여 Tableau 내에서 조인을 수행할지 아니면 연결된 라이브 데이터베이스로 데이터를 임시 테이블로 이동하여 조인을 수행할지를 결정합니다.

각 사이트의 설정에서 교차 데이터베이스 조인을 구성하는 옵션은 계속 표시되지만 더 이상 기본값에서 변경할 수 없습니다.

![데이터베이스에서 항상 조인을 수행하거나 Tableau가 조인 위치를 결정하도록 하는 옵션이 있는 교차 데이터베이스 조인 설정입니다.](/tableau/current/ko-kr/online/ko-kr/Img/cross_database_join_web_setting.png)

자세한 내용은 [교차 데이터베이스 조인을 위한 성능 향상](https://help.tableau.com/current/pro/desktop/ko-kr/joining_tables.htm#cross_dbase_joins_perf)을 참조하십시오.
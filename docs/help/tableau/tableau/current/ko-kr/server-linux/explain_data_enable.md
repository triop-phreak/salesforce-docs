---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e68e75aaafbd46cc0da025ada55f3011def7fbdb606f166bd8205c5fac00e38
title: 사이트에 대한 데이터 설명 사용 또는 사용 안 함
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7decda0ffd2e31594b1e91b5f2339b451b73f0b1350c1db89b1e3d62e3f06579
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 사이트에 대한 데이터 설명 사용 또는 사용 안 함

데이터 설명은 기본적으로 사이트에 대해 사용되지만 Tableau 관리자는 이 기능을 사용하지 않도록 설정할 수 있습니다.

1. 일반 사이트 설정으로 이동합니다.
2. (Tableau Server만 해당) 웹 작성 섹션에서 사용자가 브라우저에서 통합 문서를 편집할 수 있도록 허용을 선택합니다.
3. 데이터 설명의 가용성 섹션에서 다음 옵션 중에서 선택합니다.
    
    - 사용을 선택하면 적절한 사용 권한이 있는 Creator와 Explorer가 편집 모드에서 데이터 설명을 실행할 수 있습니다. 적절한 사용 권한이 있는 모든 사용자가 보기 모드에서 사용하도록 설정된 데이터 설명을 실행할 수 있습니다.
    - 사용 안 함을 선택하면 모든 사용자가 데이터 설명을 실행하거나 통합 문서에서 데이터 설명 설정에 액세스할 수 없습니다.
4. Tableau Cloud 및 Tableau Server 2023.3 이상에서 데이터 설명을 사용하려면 다음을 수행합니다.
    
    - 데이터 가이드 사용 여부 섹션에서 표시를 선택합니다. 데이터 가이드에 대한 자세한 내용은 [데이터 가이드를 사용하여 대시보드 탐색](https://help.tableau.com/current/server-linux/ko-kr/data_guide.htm)을 참조하십시오.
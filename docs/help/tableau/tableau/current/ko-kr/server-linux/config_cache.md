---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2c1267070d36356d6a32a682d0426483307f9da8ec20330347b0674e96ba073
title: 데이터 캐시 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 955877086b1a89e47a455df43613c9bbd3f7dcce8db624da2e2a7b2d8e635be2
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 캐시 구성

Tableau Server에 게시된 뷰는 대화형이며 데이터베이스에 대한 라이브 연결을 포함하는 경우도 있습니다. 사용자가 웹 브라우저에서 뷰와 상호 작용하면 쿼리된 데이터가 캐시에 저장됩니다. 이후에 방문하면 이 캐시에서 데이터(사용 가능한 경우)를 가져옵니다. 기본적으로 Tableau Server는 가능한 한 오랫동안 데이터를 캐시하여 다시 사용합니다. 이 동작을 변경하려면 `[tsm data-access caching set](https://help.tableau.com/current/server-linux/ko-kr/cli_data-access.htm#caching-set)` 명령을 사용하여 캐싱 옵션을 구성합니다.

1. 다음 명령을 실행합니다.
    
    `tsm data-access caching set -r <value>`
    
    여기서, <value>는 다음 옵션 중 하나입니다.
    
    - **low 또는 빈 문자열(" )**. 기본값이며 Tableau Server가 캐시를 구성하고 사용 가능한 경우 항상 캐시된 데이터를 사용해야 한다는 것을 나타냅니다.
    - <value>. "<value>"는 데이터를 캐싱할 최대 기간(분)을 지정합니다.
    - **always** 또는 **0**(영). 이러한 값은 Tableau Server가 항상 최신 데이터를 가져와야 하며 페이지를 다시 로드할 때마다 캐시를 새로 고쳐야 함을 나타냅니다.
2. `tsm pending-changes apply` 명령을 사용하여 변경 내용을 적용합니다. 그러면 Tableau Server가 다시 시작됩니다.
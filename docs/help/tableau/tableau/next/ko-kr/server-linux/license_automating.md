---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ce3f2b87929bccafd579cf793442ffd3b57b3fa93912dd4803bc3dcf62276a1
title: 라이선스 작업 자동화
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba00110e53b229f7aa91cc0120e18307c9fbc49d68577c9617ab86ec50873c59
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 라이선스 작업 자동화

`[tsm licenses](https://help.tableau.com/v0.0/server-linux/ko-kr/cli_licenses_tsm.htm)`를 사용하여 Tableau Server 제품 키를 온라인 또는 오프라인에서 활성화하거나 비활성화하고, 오프라인 활성화 또는 비활성화에 사용할 관련 파일을 가져오는 등, 라이선스 작업을 수행할 수 있습니다.하지만 Tableau Server 제품이 이미 배포되고 구성되어 있어야 합니다.[Tableau 서비스 관리자 API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/ko-kr/index.htm)를 사용하여 이러한 라이선스 작업을 자동화할 수 있습니다.

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`
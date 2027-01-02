---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56f0791ef250ec71257841e43dddc0ba916dc6add7fb0bd0e145f452006e61dd
title: 새로 고침 작업 자동화
collection: tableau
version: next
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/next/ko-kr/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ko-kr/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1c69b6f8decc24a2d3d1b9df50159a167e4dbaefe1cfd748c6e91bea33b7142
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 새로 고침 작업 자동화

추출 새로 고침 작업을 Tableau Server의 일정에 연결하여 추출 새로 고침을 자동화할 수 있습니다. 다운로드하여 Tableau Server에서 사용할 수 있는 명령줄 유틸리티인 tabcmd를 사용하여 추출 새로 고침을 자동화할 수도 있습니다. 특히 `refreshextracts` 명령을 다른 명령과 함께 스크립트에 사용할 수 있습니다. 예를 들면 다음과 같습니다.

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**참고:** Tableau 10.4 이하에서 만든 추출(즉, .tde 추출)에 대해 추출 새로 고침이 수행되면 추출이 자동으로 .hyper 추출로 업그레이드됩니다. .hyper 추출로 업그레이드하면 많은 이점이 있지만 사용자가 이전 버전의 Tableau Desktop에서 추출을 열 수 없게 됩니다. 자세한 내용은 [.hyper 형식으로 추출 업그레이드](https://help.tableau.com/v0.0/server-linux/ko-kr/extracting_upgrade.htm)를 참조하십시오. 

## 참고

- 하위 범위는 UTC로 자동 변환됩니다. UTC 이외의 시간대를 사용하는 환경에서는 UTC를 기준으로 하위 범위를 구성하십시오.

tabcmd 유틸리티를 다운로드하는 방법에 대한 자세한 내용은 [tabcmd](https://help.tableau.com/v0.0/server-linux/ko-kr/tabcmd.htm)를 참조하십시오.
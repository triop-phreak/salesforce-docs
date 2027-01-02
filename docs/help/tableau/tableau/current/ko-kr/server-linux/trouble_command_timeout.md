---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 822e1ed568175d7b591c45382e93ed65973b731fbdc9009808cda57a53a5f889
title: TSM(Tableau 서비스 관리자) 명령 시간 초과
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26cefe75d3dd2ad3ac1197ec96299a40972942053c1e4b82bf20cb45e476dbb7
description: Understand TSM command timeouts caused by repository failover.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# TSM(Tableau 서비스 관리자) 명령 시간 초과

Tableau Server가 리포지토리의 두 인스턴스로 구성되어 있고 백업 리포지토리로의 장애 조치가 발생하는 경우 TSM은 원본 리포지토리를 백업으로 사용할 수 있도록 다시 시작하려고 시도합니다. 어떤 이유로든 이 작업을 수행할 수 없으면 원본 리포지토리가 복구되기를 기다리는 동안 후속 TSM 명령이 시간 초과로 인해 실패할 수 있습니다.

영향을 받을 수 있는 명령에는 다음이 포함됩니다.

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

이러한 명령 중 하나가 실패하는 경우 복구하지 않는 리포지토리가 있다면 서버 토폴로지에서 해당 리포지토리를 제거하고 보류 중인 변경 내용을 적용한 후 리포지토리를 다시 추가하십시오.
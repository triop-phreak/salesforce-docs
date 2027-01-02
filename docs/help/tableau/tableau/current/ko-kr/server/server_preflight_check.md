---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad184b722bf2350e7384bac4ab65628c969346a142a6f7ad69706892f8b331ba
title: Tableau Server 실행 전 검사
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/ko-kr/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f04ad724d3ad4deec90927358ced9155a405d51cdc8c2bf1420804f61d08f741
description: Run the Tableau Server pre-flight check before upgrades.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 실행 전 검사

Windows 기반 Tableau Server 2020.3.0 버전에 도입된 실행 전 검사(PFC)는 일반적인 설치 및 업그레이드 문제를 방지하기 위해 주요 시스템 구성에 대한 기본 검사를 수행합니다.

- 설치 - Windows 기반 Tableau Server를 설치하는 동안 설치 디렉터리 및 데이터 디렉터리에 대한 사용 권한 검사가 수행됩니다. 이 검사에서 사용 권한이 Tableau Server를 실행하는 데 적합하지 않다고 결정되면 설치가 실패하지는 않지만 모든 오류가 관리 컨트롤러 로그에 기록됩니다.
- 업그레이드 - Windows 기반 Tableau Server 업그레이드 중에 `upgrade-tsm.cmd` 스크립트를 실행하면 특정 서비스에 필요한 포트를 사용할 수 있는지 확인하는 것과 함께 설치 및 데이터 디렉터리에 대한 사용 권한 검사가 수행됩니다. 모든 사용 권한 문제는 `app-upgrade.log`에 기록되지만 업그레이드를 차단하지는 않습니다. 포트 충돌은 초기화가 시작되기 전에 업그레이드 프로세스를 중지하므로 문제를 수정할 수 있습니다. 이 문제는 새 버전을 초기화하기 _전에_ 발생하므로 문제를 조사하는 동안 기존 버전을 계속 사용할 수 있으며 나중에 `upgrade-tsm` 스크립트를 다시 실행할 수 있습니다.

## tsm pre-flight check 명령

다음 두 tsm 명령을 사용하면 업그레이드를 실행하기 전에 사용 권한과 포트를 검사하고 문제를 해결할 수 있습니다.

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/ko-kr/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/ko-kr/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`
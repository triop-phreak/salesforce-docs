---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 463f7875480ed014bfe84993e23de17b63f49053824bebd97a0433aaa8b436ae
title: 서버 업그레이드 - Tableau Server 백업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47b3c215d15f5a12962203d43c72c8a7560bceeb9a383276a50d59f580df5627
description: Back up Tableau Server before beginning an upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 업그레이드 - Tableau Server 백업

업그레이드 프로세스를 시작하기 전에 Tableau Server 설치의 백업을 만들 것을 _강력하게_ 권장합니다. 업그레이드를 시작하기 전에 백업을 만들면 업그레이드된 환경의 테스트 버전을 설정할 때 필요한 데이터를 얻을 수 있고 업그레이드 프로세스가 실패할 경우 복구할 수도 있습니다. 업그레이드에 PostGRES로의 부 버전 업그레이드가 포함되는 경우를 제외하고 백업 단계는 업그레이드 중에 포함되지 않으며 업그레이드 중에는 내부 사용을 위한 pg 전용 업그레이드만 만들어집니다.

**참고:** 

- 백업을 만들기 직전에 프로덕션 환경에서 구독 및 일정 예약을 해제한 다음 백업이 완료된 후에 다시 설정하는 것이 좋습니다. 이렇게 하면 테스트 환경에서 백업을 복원할 때 사용자에게 구독 및 이메일 메시지가 중복되어 전송되는 일을 방지할 수 있습니다.
- 설치 규모가 크거나 추출이 많을 경우 전체 백업을 수행하는 데 시간이 걸릴 수 있습니다.
- 백업을 수행한 시점부터 업그레이드를 수행하는 동안 발생한 모든 변경 사항은 백업에 포함되어 있지 않으므로 손실됩니다.
- [불필요한 파일 제거](https://help.tableau.com/current/server-linux/ko-kr/maintenance_cleanup.htm).

서버 구성 데이터를 백업하려면 `tsm settings` 명령을 사용합니다.

`tsm maintenance backup` 명령을 사용하면 현재 날짜가 백업 파일에 추가됩니다.

tsm maintenance backup -f <backup\_file> -d

자세한 내용은 [tsm maintenance backup](https://help.tableau.com/current/server-linux/ko-kr/cli_maintenance_tsm.htm#tsm)을 참조하십시오.

계속해서 [서버 업그레이드 - 설치 프로그램 다운로드](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare-download-setup.htm)를 진행합니다.
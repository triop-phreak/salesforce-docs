---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbd7d0601a1bc90b21e4c1f2edf7dbbf2fa840705ee432af6d99323565ee47e5
title: 불필요한 파일 제거
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/maintenance_cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/maintenance_cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e331344cd28ce501b5b3320e449f4e872330bc297b99e5d0e31a6e7ec7442b5
description: Monitor disk space and remove unneeded files on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 불필요한 파일 제거

서버에서 디스크 공간 사용량을 정기적으로 모니터링하는 것이 가장 좋습니다. Tableau Server 컴퓨터의 디스크 공간이 부족해지는 경우 큰 영향을 미칠 수 있으며 결국 장애가 발생할 수 있습니다. 공간이 부족한 것을 확인한 경우 저장하려는 모든 파일을 아카이브하고 불필요한 파일을 제거하여 Tableau에 필요한 공간을 확보할 수 있습니다.

## 디스크 공간 사용량 모니터링

디스크 공간 사용량을 모니터링하기 위해 수행할 수 있는 몇 가지 작업이 있습니다.

- 알림: 디스크 공간이 미리 설정한 수준에 도달하면 알림을 보내도록 Tableau Server를 구성할 수 있습니다. 자세한 내용은 [서버 이벤트 알림 구성](https://help.tableau.com/current/server-linux/ko-kr/email.htm)을 참조하십시오.
- 관리 뷰: 미리 작성된 관리 뷰를 사용하면 디스크 공간 사용량을 쉽게 모니터링할 수 있습니다. 자세한 내용은 [서버 디스크 공간](https://help.tableau.com/current/server-linux/ko-kr/adminview_space_all_nodes.htm)을 참조하십시오.

## 디스크 공간 사용량 줄이기

사용 가능한 디스크 공간을 확보하려면 다음과 같은 단계를 수행할 수 있습니다.

- 로그 파일 아카이브: Tableau Server가 실행될 때 로그 파일이 생성됩니다. 이러한 로그 파일은 문제를 해결하고 Tableau 지원을 받을 때 도움이 될 수 있지만 무한정 공간을 차지하도록 내버려 둘 수는 없습니다. 로그를 유지하면서도 디스크 공간을 절약하려면 `tsm maintenance ziplogs` 명령으로 로그를 아카이브한 다음 ziplogs 아카이브를 Tableau 설치의 일부가 아닌 컴퓨터에 복사하여 안전하게 보관할 수 있습니다. 자세한 내용은 [로그 파일 스냅샷(로그 아카이브)](https://help.tableau.com/current/server-linux/ko-kr/logs_archive.htm)을 참조하십시오.
- 불필요한 파일 정리: 저장하려는 모든 로그를 아카이브한 후 `tsm maintenance cleanup` 명령을 사용하여 7일이 넘은 로그 파일과 모든 임시 파일, 선택적으로 Tableau Server 리포지토리에서 `http_requests` 테이블의 행을 제거합니다. 정기적으로 정리 명령을 실행해야 합니다. 어떤 파일이 제거되는지에 대한 자세한 내용은 [tsm maintenance cleanup](https://help.tableau.com/current/server-linux/ko-kr/cli_maintenance_tsm.htm#cleanup)을 참조하십시오.
- 기타 파일 제거: 시간이 지날수록 Tableau Server가 유지할 필요가 없는 파일을 생성할 수 있습니다. 위에 언급한 파일 외에도 이전 버전의 오래된 백업과 같은 파일이 있습니다. Tableau Server 백업 파일의 확장명은 `.tsbak`입니다. 정기적으로 Tableau를 백업하고 Tableau Server 설치의 일부가 아닌 컴퓨터에 백업 파일을 저장하여 안전하게 보관하는 것이 좋습니다. 일단 파일을 다른 위치에 저장한 후에는 Tableau 컴퓨터에서 삭제할 수 있습니다. 백업을 만드는 방법과 저장하는 위치를 비롯한 백업 파일에 대한 자세한 내용은 [Tableau Server 데이터 백업](https://help.tableau.com/current/server-linux/ko-kr/db_backup.htm)을 참조하십시오.
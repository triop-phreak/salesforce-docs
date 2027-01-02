---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6976657e1881327b6765a11613425ab910ab38acffaf4fc5a957725ab5fcd641
title: Tableau Server 업그레이드 작동 방식
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 879ed51d80fda07a99294f1c82b9bdbf3512b0cd74b6a661e5f941fef1c97fb6
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 업그레이드 작동 방식

Tableau Server 2018.2 이상을 업그레이드하는 경우 이전 버전을 제거하지 마십시오. 업그레이드 프로세스는 새 버전을 기존 버전과 나란히 설치한 다음 이전 버전을 이후 버전으로 전환하도록 설계되었습니다.

TSM에서 TSM으로의 업그레이드(버전 2018.2.x에서 이후 버전으로)를 수행하는 경우 업그레이드 스크립트를 사용하여 업그레이드하기 전까지 기존 버전을 그대로 유지하고 실행해야 합니다. 업그레이드 전에 기존 버전을 제거하면 업그레이드할 수 없게 됩니다. 기존 버전을 실행하는 동안 새 버전을 설치할 수 있으므로 최종 사용자에게는 가동 중단을 줄이는 효과가 있습니다. 업그레이드 스크립트를 실제로 새 버전으로 업그레이드하는 동안에만 서버가 실행되지 않습니다.

새 버전을 설치하고 업그레이드한 후 이전 버전을 제거하도록 선택할 수 있습니다. 이전 버전을 무기한 설치된 상태로 유지할 수 있지만 이전 버전에 관련된 파일에 사용되는 디스크 공간을 확보하려는 경우 제거할 수 있습니다. Tableau Server 설치를 제거하는 것과 Tableau Server의 모든 측면을 제거하는 것의 차이를 이해하려면 [Tableau Server 제거](https://help.tableau.com/current/server-linux/ko-kr/uninstall_server.htm)를 참조하십시오.

Tableau Server를 업그레이드하려면 업그레이드 프로세스의 일부로 서버를 중지하고 다시 시작해야 합니다. 이 중지/다시 시작 중에는 Tableau Server를 사용할 수 없습니다.
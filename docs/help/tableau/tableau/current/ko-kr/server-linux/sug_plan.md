---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a48849b1a1bf24bd72907df1c60bd44aefb59da672d01778ece2ba8d8e64c00c
title: Tableau Server 업그레이드(Linux)
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/sug_plan.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/sug_plan.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6232e0ff36cd1cc6ebdc2a78f4e082b3ab82bef441726f46ee88c0d5f0a9e3c6
description: Plan an in-place upgrade of Tableau Server on Windows.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 업그레이드(Linux)

아래 흐름 차트 및 연결된 항목에 따라 Tableau Server의 현재 위치 업그레이드를 수행합니다.

업그레이드를 시작하기 전에 업그레이드 준비가 완료되었는지 확인하십시오. [업그레이드 준비](https://help.tableau.com/current/server-linux/ko-kr/server-upgrade-prepare.htm)를 참조하십시오.

업그레이드 과정에서 Tableau Server를 새 하드웨어로 마이그레이션하려는 경우 [새 하드웨어로 마이그레이션](https://help.tableau.com/current/server-linux/ko-kr/upgrade_migrate.htm)을 참조하십시오.

![Tableau Server 업그레이드 프로세스의 순서도입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/upgrade_tsmtotsm.png)

## Tableau Server 업그레이드에 도움이 되는 지원 및 서비스

Tableau Server 업그레이드에는 계획 수립과 테스트가 필요합니다. 업그레이드는 일반적으로 Tableau Server에 사용자가 없는 시간에 수행됩니다. 주말에 업그레이드할 계획이고 Tableau 기술 지원이 필요할 것으로 예상되는 경우 Tableau 웹 사이트에서 [기술 지원 프로그램](https://www.tableau.com/ko-kr/support/services) 정보를 참조하십시오. 서비스 사용 가능 여부는 지원 수준에 따라 다릅니다. Tableau로부터 Tableau Server 설치의 계획 수립 및 업그레이드에 대한 지원을 받으려면 [Tableau 글로벌 서비스 서버 업그레이드](https://www.tableau.com/ko-kr/support/consulting/server-upgrade) 페이지에서 자세한 내용을 참조하십시오.

## 이 섹션의 다른 문서
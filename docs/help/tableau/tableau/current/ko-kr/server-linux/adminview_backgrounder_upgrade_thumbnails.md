---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ca18120d0ee0b12ee3e8618b9536610ae937f6a45f31af9069c3dff8f63fe2d
title: 축소판 업그레이드 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/adminview_backgrounder_upgrade_thumbnails.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/adminview_backgrounder_upgrade_thumbnails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5dec4b1468b2facd34a01edfb9a8ae6e7c9ea60db6f74c6855a950cd69afa3a5
description: Understand the Upgrade Thumbnails backgrounder job that refreshes higher-resolution thumbnails after upgrade.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 축소판 업그레이드 작업

Tableau Server 버전 2019.1 이상에서는 통합 문서 및 뷰에 더 높은 해상도의 축소판이 사용됩니다. Tableau Server 버전 2019.1 이상으로 업그레이드하면 백그라운더가 축소판 업그레이드 큐에 넣기 작업 및 축소판 업그레이드 작업을 실행합니다. 이 작업은 아래 그림에 표시된 것과 같이 Tableau 버전 2018.2 이상에서 편집되거나 게시되지 않은 모든 뷰의 축소판을 새로 고치고 낮은 해상도의 축소판 이미지(192 x 192 픽셀)에서 높은 해상도의 축소판 이미지(300 x 300 픽셀)로 변환합니다.

**참고:** Tableau Server 버전 2020.2 이상부터 축소판 업그레이드 작업은 기본적으로 해제됩니다. 서버 관리자는 tabcmd를 사용하여 축소판 업그레이드 작업을 실행할 수 있습니다. 자세한 내용은 [upgradethumbnails](https://help.tableau.com/current/server-linux/ko-kr/tabcmd_cmd.htm#upgradethumbnails)를 참조하십시오.

![국가별 다양한 건강 지표의 히트 맵입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/adminview_backgrounder_upgrade_thumnails.png)

축소판 업그레이드 작업이 축소판 이미지를 새로 고치면 뷰의 수정한 날짜가 축소판 업데이트 날짜와 일치하도록 변경됩니다. 축소판 업그레이드 작업은 내장된 뷰의 축소판을 업데이트할 때 통합 문서의 수정한 날짜를 변경하지 않습니다.

보유한 통합 문서의 수에 따라 축소판 업그레이드 작업은 몇 분에서 몇 시간 동안 실행될 수 있습니다. 축소판 업그레이드 작업이 실행되는 시간 동안에는 백그라운더 노드의 CPU 사용량이 증가할 수 있습니다. 또한 Tableau Server 2019.1 이상으로 업그레이드한 후 축소판 업그레이드 작업이 통합 문서에 사용된 모든 축소판 이미지를 처리하는 최장 1주일 동안은 축소판 이미지가 낮은 해상도로 표시될 수 있습니다. Tableau Server 백업은 축소판 업그레이드 작업이 완료될 때까지 기다린 후 수행하는 것이 좋습니다.

축소판 업그레이드 작업을 처음 실행한 후에는 매주 미리 정의된 일정에 실행됩니다. 축소판 업그레이드 작업은 가장 낮은 우선 순위로 실행되며 통합 문서당 낮은 해상도의 축소판을 업그레이드하는 작업 1개가 background\_jobs 테이블에 생성됩니다. Tableau Desktop 버전 2018.3 이하를 사용하여 Tableau Server에 게시된 낮은 해상도의 축소판은 매주 축소판 업그레이드 작업이 실행될 때 자동으로 정리됩니다.

## 문제 해결

[비추출용 백그라운드 작업 관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/adminview_backgrnd_nonextract.htm)를 사용하여 축소판 업그레이드 작업의 상태를 확인할 수 있습니다. 축소판 업그레이드 작업의 상태는 성공 또는 오류로 표시될 수 있습니다.

축소판 업그레이드 작업은 실패하거나, 완료되었지만 일부 축소판이 여전히 낮은 해상도로 표시될 수 있습니다.

자격 증명이 잘못된 경우 축소판 업그레이드 작업의 상태가 오류로 표시될 수 있습니다. 이 경우 통합 문서 축소판은 여전히 낮은 해상도(192 x 192 픽셀)로 흐리게 표시됩니다. 자격 증명을 업데이트하면 다음번에 축소판 업그레이드 작업이 실행될 때 통합 문서 축소판이 업데이트됩니다.
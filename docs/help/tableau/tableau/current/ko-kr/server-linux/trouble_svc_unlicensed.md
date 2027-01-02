---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0dfb242e28124d56f8f4dffc2b3cce166010225ca7f21c93ada88106e37cebaf
title: 라이선스가 취소된 Server 프로세스 처리
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 223fde92bff57497cee4926b467d401ac44400ab4ab1ea08f196091c15fad511
description: Handle an unlicensed server process on Tableau Server.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 라이선스가 취소된 Server 프로세스 처리

Tableau Server 상태 페이지에는 Tableau Server 프로세스의 상태를 파악하는 데 유용한 여러 개의 상태 표시기가 있습니다. 주황색 상태 상자인 "라이선스 없음"은 Server 프로세스 중 하나에서 Tableau Server 라이선스 정보를 검색할 수 없음을 나타냅니다.

아래 이미지에서 VizQL 프로세스 중 하나에 라이선스가 없습니다.

![Tableau Server 프로세스의 현재 상태를 보여주는 테이블입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/server_status_orange.png)

프로세스에서 라이선스 정보에 액세스할 수 없는 이유는 여러 가지가 있을 수 있습니다. 예를 들어 네트워크 문제로 인해 추가 노드에서 실행 중인 프로세스가 초기 노드의 라이선스 서비스와 통신하지 못할 수 있습니다. 또는 라이선스가 없는 프로세스가 특정 순간에 허용 가능한 요청보다 많은 요청을 받고 있어 라이선스 요청을 처리하지 못할 수 있습니다. 사용자에게 미치는 영향은 라이선스를 확인할 수 없는 프로세스와 서버 노드 중 하나에 프로세스의 다른 인스턴스가 있는지 여부에 따라 다릅니다. 위의 라이선스가 없는 VizQL 프로세스의 경우 일부 사용자는 뷰에 액세스할 수 있지만 다른 사용자는 액세스할 수 없습니다.

이 문제를 해결하려면 Tableau Server를 [중지](https://help.tableau.com/current/server-linux/ko-kr/cli_stop_tsm.htm#stop)했다가 다시 [시작](https://help.tableau.com/current/server-linux/ko-kr/cli_start_tsm.htm#start)합니다.
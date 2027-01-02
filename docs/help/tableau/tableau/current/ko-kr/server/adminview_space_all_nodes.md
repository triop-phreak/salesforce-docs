---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de7519b5d9754b4d12a1ccab8f4887506878c58c20f1a5384cb73f2cb7459b08
title: 서버 디스크 공간
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server/ko-kr/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74ad2b6e63840d0adb15ac710714383fd53c1deb397bd779f1fddec9d80bf40d
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 디스크 공간

**참고:** 이 뷰는 서버 관리자만 사용할 수 있습니다. 다중 사이트 배포의 서버 뷰에 액세스하려면 사이트 메뉴를 클릭한 다음 **모든 사이트 관리**를 선택합니다. 관리 뷰 탐색 방법에 대한 자세한 내용은 [관리 뷰](https://help.tableau.com/current/server/ko-kr/adminview.htm) 를 참조하십시오.

서버 디스크 공간 뷰를 사용하여 Tableau Server를 실행하는 하나 이상의 컴퓨터에서 현재 사용되고 있는 디스크 공간의 양을 확인할 수 있습니다. 이 디스크 공간에는 Tableau Server가 설치되어 있는 파티션만 포함됩니다. 이 뷰를 사용하여 디스크 공간 사용량의 갑작스러운 변화를 확인할 수도 있습니다.

이 뷰는 디스크 공간 사용량을 십진수 GB 값으로 보고합니다. Tableau Server 컴퓨터의 운영 체제가 이진수 GB를 사용하여 값을 보고하는 경우 크기가 다를 수 있습니다.

분산 설치 환경에서는 이 뷰에 클러스터의 각 컴퓨터에 대한 정보가 표시됩니다.

![막대 차트에는 가장 최근의 디스크 공간 사용량이 표시되고 라인 차트에는 지난 한 달 동안 5개 개별 서버의 여유 디스크 공간 사용량이 기가바이트 단위로 표시됩니다.](/tableau/current/ko-kr/server/ko-kr/Img/adminview_space_all_nodes.png)

서버 디스크 공간 뷰에는 두 개의 그래프가 포함되어 있습니다.

- **최근 디스크 공간 사용량은 어떻게 됩니까?** - 이 그래프는 최근 30일간의 디스크 공간 사용량을 GB 단위와 백분율로 보여 줍니다. 이 디스크 공간에는 Tableau Server가 설치되어 있는 파티션만 포함됩니다.
- **디스크 여유 공간의 지난달 추세는 어떻게 됩니까?** - 이 그래프는 지난 달의 디스크 공간 사용량 변화를 보여 줍니다. 라인 위에 포인터를 두면 해당 시점의 정확한 디스크 여유 공간 양을 확인할 수 있습니다.

Tableau Server의 디스크 공간이 부족한 경우 파일을 제거하여 디스크 여유 공간을 확보할 수 있습니다.

자세한 내용은 [Tableau Server 노드의 디스크 공간 사용량 문제 해결](https://help.tableau.com/current/server/ko-kr/trouble_disk_space.htm)를 참조하십시오.

**팁:** 디스크 여유 공간이 지정한 임계값 아래로 떨어지면 알림을 보내도록 Tableau Server를 설정할 수 있습니다. 자세한 내용은 [서버 이벤트 알림 구성](https://help.tableau.com/current/server/ko-kr/email.htm)을 참조하십시오.
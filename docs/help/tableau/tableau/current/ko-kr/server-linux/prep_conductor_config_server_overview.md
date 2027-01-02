---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c89e912ab298103decf325c40b08d1b231f3e5116b44367cf430cdd224a71e54
title: Tableau Server에서 Tableau Prep Conductor 사용 및 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3802e5bd5dd37026ad7ee2ec660525d08d4ab8503f5684a6fbc8eab6a824b25c
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server에서 Tableau Prep Conductor 사용 및 구성

_Tableau Server 버전 2019.1 이상에서 지원됩니다._

사용자 기반 또는 코어 기반의 배포를 기준으로 Data Management를 통해 Tableau Prep Conductor에 라이선스가 부여됩니다. 배포에는 라이선스가 허가된 프로덕션 Tableau Server 설치와 프로덕션 설치를 지원하는 라이선스가 허가된 비프로덕션 Tableau Server 설치가 포함됩니다. 배포에 대한 자세한 내용은 [Tableau 배포 가이드](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_welcome.htm)를 참조하십시오.

Tableau Prep Conductor 라이선스 작동 방식에 대한 자세한 내용은 [Data Management 라이선스](https://help.tableau.com/current/server-linux/ko-kr/dm_license.htm)를 참조하십시오.

### 서버 토폴로지

Tableau Server를 설치하고 Data Management 제품 키를 사용하여 Tableau Prep Conductor를 사용하도록 설정하면 기본적으로 Tableau Prep Conductor가 설치 프로그램에 의해 자동으로 사용하도록 설정됩니다.

다중 노드 설치의 경우 기본적으로 백그라운더가 설치된 모든 노드에서 하나의 Tableau Prep Conductor 인스턴스가 사용하도록 설정됩니다. 아래의 예에서는 노드 2와 노드 3에 백그라운더와 함께 Tableau Prep Conductor가 사용하도록 설정되지만 노드 1, 노드 4 및 노드 5에서는 아닙니다.

![노드 2와 노드 3에 백그라운더와 함께 Tableau Prep Conductor가 사용하도록 설정되지만 노드 1, 노드 4 및 노드 5에서는 사용하도록 설정되어 있지 않은 Tableau Server 상태 페이지입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_multinode.png)

아래는 이 작업 흐름을 시각적으로 표현한 것입니다.

![새로운 Tableau Server를 설치하고 구성하는 과정과 기존 Tableau Server를 업그레이드하는 과정을 안내하는 순서도입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_config_server_workflow.png)

## 다음 단계:

새 Tableau Server 설치: [1단계(새 설치): Tableau Server와 Tableau Prep Conductor 설치](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_new_install.htm)

기존 Tableau Server 설치: [1단계(기존 설치): Tableau Prep Conductor 사용](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_add_to_existing_install.htm)

### 이 작업을 수행할 수 있는 사용자

서버 관리자는 Tableau Server를 설치하고 Tableau Prep Conductor를 사용하도록 설정할 수 있습니다.

Tableau Server 관리자는 서버 수준 설정을 구성할 수 있으며 Tableau Server 및 사이트 관리자는 사이트 수준 설정을 구성할 수 있습니다.

## 이 섹션의 다른 문서
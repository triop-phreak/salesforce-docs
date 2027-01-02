---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b3077810ed7f8414da77027808878084a2b919aec13e587362ecd09d4d95afb
title: Tableau Server 독립 게이트웨이
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/server_tsig_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/server_tsig_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36df614c2fd85802939a46ccdbe2bade1cda0aef24bda2e5eb5dd6021fb061e6
description: Overview of Tableau Server Independent Gateway reverse proxy and load balancer.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Server 독립 게이트웨이

이 항목에서는 Tableau Server 독립 게이트웨이에 대한 개요를 제공합니다.

독립 게이트웨이는 Apache httpd 기반의 역방향 프록시 서버 겸 부하 분산 장치입니다. Tableau Server 클러스터 내부의 Tableau Server 게이트웨이 프로세스와 동일한 Apache httpd 버전을 사용하지만 네트워크 DMZ 내 배포에 적합합니다. 독립 게이트웨이는 Tableau Server의 일부이므로 TSM에 의해 관리되며 개별 구성이 필요하지 않습니다.

독립 게이트웨이의 구성에는 외부 액세스 가능한 Tableau Server 구성 요소 토폴로지의 모든 자료가 포함되어 있으며 클러스터 토폴로지가 변경될 때 업데이트됩니다. 간단한 독립 게이트웨이 설치 프로세스 후에 TSM(Tableau 서비스 관리자) 구성 항목을 사용하여 중앙에서 구성을 선택할 수 있습니다.

이제 이 기능이 포함됨에 따라 Tableau Server를 두 가지 방법으로 구성할 수 있습니다.

- Tableau Server를 독립된 설치로 설치합니다. 모든 역방향 프록시를 따로 설치하고 관리해야 합니다.
- Tableau Server를 설치하고 독립 게이트웨이를 Tableau Server(버전 2022.1 이상)로 관리되는 역방향 프록시로 설치합니다.

## 독립 게이트웨이를 사용하는 이유

독립 게이트웨이를 사용하면 개별 역방향 프록시를 설치할 때와 달리 다음과 같은 이점이 있습니다.

- **완벽 지원:** 독립 게이트웨이는 Tableau Server 설치의 일부이므로 Tableau에서 완벽하게 지원됩니다.
- **Tableau Server 인식:** 개별 역방향 프록시를 사용하는 경우 Tableau Server가 변경될 때 업데이트가 필요합니다. 독립 게이트웨이는 외부 호출 가능한 모든 Tableau Server 구성 요소를 완벽하게 인식하므로 변경 시 업데이트됩니다.

## 독립 게이트웨이 관리

### 라이선스 관리

독립 게이트웨이를 사용하려면 Tableau Server에 Advanced Management 기능이 있어야 합니다. 독립 게이트웨이 노드에서 수행되는 라이선스는 없습니다. 자세한 내용은 [Tableau Server의 Tableau Advanced Management 정보](https://help.tableau.com/current/server-linux/ko-kr/itm_intro.htm)를 참조하십시오. Advanced Management 키를 활성화하지 않았거나 라이선스가 만료된 경우 다음 동작이 나타납니다.

- 독립 게이트웨이로 Tableau Server를 구성하려고 하면 구성이 실패합니다.
- 이미 독립 게이트웨이를 사용하고 있는 경우 Advanced Management 라이선스가 만료되면 다시 시작 시 서버가 실패합니다.

### 백업 및 복원

독립 게이트웨이가 백업 또는 복원에 미치는 영향은 없습니다. Tableau Server의 백업 또는 복원에는 독립 게이트웨이에 대한 정보 또는 구성이 포함되지 않습니다. 백업을 사용하여 Tableau의 새 설치를 만드는 경우 새 Tableau Server 설치에 대한 독립 게이트웨이를 따로 설치 및 구성하고 사용하도록 설정해야 합니다.

### 고가용성 고려 사항

독립 게이트웨이의 여러 인스턴스를 설치하여 역방향 프록시에 강력한 고가용성을 제공할 수 있습니다. 또한 Tableau에 액세스하는 클라이언트 세션 수가 많은 경우에도 독립 게이트웨이 노드 수를 늘리는 것이 좋습니다.

모든 노드가 동일한 운영 체제를 실행해야 합니다. 자세한 내용은 [다중 노드 서버의 소프트웨어 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/distrib_requ.htm#DistribPrereqOS)을 참조하십시오.

## 토폴로지

독립 게이트웨이로 Tableau Server를 구성하면 개별 역방향 프록시를 설정하고 구성할 필요가 없습니다. 독립 게이트웨이는 TSM 상태 페이지에 외부 서비스로 나타납니다.

**참고:** CLI의 상태 페이지와 상태 출력에는 다수의 독립 게이트웨이 노드가 설치된 경우에도 독립 게이트웨이의 단일 인스턴스만 표시됩니다.

## 다음

[독립 게이트웨이로 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/server_tsig_new_install.htm)

## 이 섹션의 다른 문서
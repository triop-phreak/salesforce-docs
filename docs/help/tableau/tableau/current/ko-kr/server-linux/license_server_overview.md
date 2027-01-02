---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e61ee6882e7520d0adf30a3dc89e4c529cf419629fa9ac184e23758e5a43b81
title: 라이선스 개요
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/license_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/license_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f914514c6a474802ea80b80ae62f2a9c034da464838b26bf78fecb070b2988f
description: Overview of Tableau Server licensing, activation, and deactivation.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 라이선스 개요

Tableau Server 배포에서 중요한 관리 역할 중 하나가 Tableau 포털 관리자입니다. 포털 관리자는 Tableau 배포를 위한 라이선스 및 관련 키를 관리합니다. 포털 관리자가 수행하는 첫 번째 단계는 [Tableau 고객 포털](http://customer.tableausoftware.com/)에서 라이선스를 구매하는 것입니다. 라이선스를 구매하면 포털에서 해당하는 제품 키를 반환합니다. 라이선스를 갱신하려면 [Tableau 갱신](https://www.tableau.com/ko-kr/support/renew) 웹 페이지를 방문하십시오.

Tableau에는 Desktop, Server, Prep Builder 등과 같은 많은 제품이 있습니다. 각 Tableau 제품을 사용하려면 Tableau 고객 포털에서 구매하여 저장한 제품 키를 사용하여 Tableau 소프트웨어를 업데이트하여 라이선스를 활성화해야 합니다. Tableau 라이선스를 활성화할 책임이 있는 관리자는 라이선스와 키 간의 관계를 이해해야 합니다. 자세한 내용은 [라이선스 모델 및 제품 키 이해](https://help.tableau.com/current/server-linux/ko-kr/license_product_keys.htm)를 참조하십시오.

## 활성화

활성화는 Tableau 제품 키를 Tableau Server에 업로드하고 저장하는 프로세스입니다. 이 작업은 TSM(Tableau 서비스 관리자)에서 수행합니다. TSM은 로컬 운영 체제 및 파일 시스템을 변경하는 도구이므로 로컬 컴퓨터에 대한 관리 액세스 권한이 필요합니다. TSM 관리자에게는 사용자 및 사이트 추가, 프로젝트 및 사용 권한 관리 등과 같은 일상적인 Tableau Server 작업을 수행하기 위한 관리 역할인 Tableau Server 관리자와 다른 사용 권한 및 액세스 권한이 필요합니다. 다양한 Tableau Server 관리 역할에 대한 자세한 내용은 [관리 역할](https://help.tableau.com/current/server-linux/ko-kr/admin.htm#Admin)을 참조하십시오.

다음 항목에서는 TSM에 연결하는 방법을 설명합니다.

- [Tableau 서비스 관리자 웹 UI에 로그인](https://help.tableau.com/current/server-linux/ko-kr/sign_in_tsm.htm)
- [tsm 명령줄 참조](https://help.tableau.com/current/server-linux/ko-kr/tsm.htm)

### 온라인 활성화

Tableau Server 설치에 인터넷 통신 기능이 있는 경우 이 기본 온라인 활성화 방법을 사용하는 것이 좋습니다.

- 설치 프로세스 중에 활성화하는 방법을 알아보려면 [Tableau Server 활성화 및 등록](https://help.tableau.com/current/server-linux/ko-kr/activate.htm)을 참조하십시오.
- 구독을 새로 고친 후 제품 키를 활성화하는 방법을 알아보려면 [제품 키의 만료 날짜 및 특성 새로 고침](https://help.tableau.com/current/server-linux/ko-kr/license_refresh.htm)을 참조하십시오.
- 구매한 새 기능 또는 사용자 라이선스를 추가한 후 제품 키를 활성화하는 방법을 알아보려면 [Tableau Server에 용량 추가](https://help.tableau.com/current/server-linux/ko-kr/capacity_add.htm)를 참조하십시오.

### 오프라인 활성화

Tableau Server가 인터넷을 통해 Tableau 라이선스 서버에 액세스할 수 없는 오프라인 환경에서 실행되는 경우 Tableau 오프라인 활성화 프로세스에 따라 라이선스를 활성화해야 합니다.

- 오프라인으로 활성화하는 방법을 알아보려면 [오프라인으로 Tableau Server 활성화](https://help.tableau.com/current/server-linux/ko-kr/activate_off.htm)를 참조하십시오.
- 오프라인 활성화를 사용하여 활성화한 제품 키를 비활성화하는 방법을 알아보려면 [오프라인으로 Tableau Server 비활성화](https://help.tableau.com/current/server-linux/ko-kr/deactivate_off.htm)를 참조하십시오.

### 손실된 활성화

경우에 따라 라이선스가 활성화된 후 라이선스 활성화가 실패할 수 있습니다. 이러한 실패는 로컬 프로세스와의 연결 실패로 인해 발생하거나 VM 또는 하드웨어 구성이 변경될 때 발생할 수 있습니다. 예를 들어 프록시 변경, 포트 차단, 네트워크 변경 또는 컴퓨터 하드웨어 개조로 인해 라이선스 활성화가 실패할 수 있습니다. Tableau Server가 라이선스 유효성을 확인할 수 없는 경우 작동이 중단될 수 있으며 서버는 "라이선스 없음" 상태가 됩니다.

제품 키 및 Tableau Server 라이선스 상태를 보려면 `tsm licenses list` 및 `tsm status -v` 명령을 실행합니다.

확인되지 않은 제품 키에 따라, 제품 키가 유효한 상태가 될 때까지 Tableau Server가 성능 저하 상태로 작동할 수 있습니다. [라이선스 문제 해결](https://help.tableau.com/current/server-linux/ko-kr/unlicensed.htm)을 참조하십시오.

### 비활성화

동일한 Tableau Server 제품 키를 최대 세 개의 환경에서 활성화할 수 있습니다. 이를 통해 Tableau Server를 테스트(예: 샌드박스 또는 QA 환경에서 테스트)하고 Tableau를 프로덕션 환경에서도 사용할 수 있습니다. 활성화를 최대한 활용하려면 같은 컴퓨터에 Tableau를 다시 설치하지 않는 한 컴퓨터에서 Tableau Server를 제거하거나 VM을 닫을 때 제품 키를 비활성화해야 합니다. 이렇게 하면 다른 컴퓨터에서 활성화를 사용할 수 있습니다. 예를 들어 Tableau Server를 한 컴퓨터에서 다른 컴퓨터로 이동하는 경우 제품 키를 비활성화한 다음 원래 컴퓨터에서 Tableau를 제거해야 합니다. 새 컴퓨터에 Tableau를 설치할 때 충돌 없이 키를 활성화할 수 있습니다. Tableau Server를 동일한 컴퓨터에서 제거했다가 다시 설치하는 경우 키를 비활성화할 필요가 없습니다. obliterate 명령을 "-l" 옵션을 사용하여 수행하지 않는 한 Tableau는 다시 설치될 때 해당 키를 사용합니다.

[제품 키 비활성화](https://help.tableau.com/current/server-linux/ko-kr/license_deactivate.htm)를 참조하십시오.

### Tableau Server 라이선스 및 VM(가상 컴퓨터)

VM, 로컬 또는 클라우드에서 Tableau Server를 실행하는 경우 라이선스와 관련된 문제가 발생할 수 있습니다. 단순히 VM에서 Tableau Server를 업그레이드하는 경우 라이선스와 관련된 어떠한 추가 작업도 수행할 필요가 없습니다. 업그레이드할 새 프로덕션 환경이나 테스트 환경을 만들기 위해 VM을 복제하려는 경우 복제 전에 모든 Tableau Server 라이선스를 비활성화해야 합니다. 이 작업을 수행하지 않으면 새 VM 환경이 신뢰할 수 없는 라이선스 상태가 되어 모든 Tableau Server 업그레이드 또는 시작 시도가 실패합니다. 또한 새 VM에서 제품 키를 활성화하려고 할 때 라이선스의 최대 활성화 수에 도달하게 됩니다.

VM에서 라이선스 문제를 방지하려면 VM을 복제하거나 영구적으로 종료하기 전에 모든 Tableau 라이선스를 비활성화하십시오.

## 로그인 기반 라이선스 관리

로그인 기반 라이선스 관리를 사용하면 Tableau Server 및 Tableau Cloud에서 Creator 역할을 가진 사용자의 라이선스를 관리할 수 있습니다. Explorer 또는 Viewer(뷰어) 역할을 가진 사용자는 이 기능을 사용할 수 없습니다. Tableau Server 또는 Tableau Cloud와 함께 역할 기반 구독을 사용하는 경우 로그인 기반 라이선스 관리를 사용하면 별도의 Tableau Desktop 및 Tableau Prep Builder 제품 키가 필요하지 않으므로 라이선스 관리가 간소화됩니다. 온프레미스 Tableau Server의 경우 하나 이상의 제품 키만 관리하면 되며 Tableau Cloud의 경우 제품 키를 전혀 관리할 필요가 없습니다.

자세한 내용은 [로그인 기반 라이선스 관리](https://help.tableau.com/current/server-linux/ko-kr/license_lblm.htm)를 참조하십시오.

## 사용자 추가

Tableau Server에서 리소스에 액세스하는 각 사용자에게 라이선스가 부여되어야 합니다.

- 사용자 역할 및 라이선스 부여에 대해 알아보려면 [라이선스 모델 및 제품 키 이해](https://help.tableau.com/current/server-linux/ko-kr/license_product_keys.htm)를 참조하십시오.
- 사용자 추가 방법을 알아보려면 [Tableau Server에 사용자 추가](https://help.tableau.com/current/server-linux/ko-kr/users_add.htm)를 참조하십시오.
- 구매한 새 사용자 라이선스를 추가한 후 제품 키를 활성화하는 방법을 알아보려면 [Tableau Server에 용량 추가](https://help.tableau.com/current/server-linux/ko-kr/capacity_add.htm)를 참조하십시오.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb7466f049073cd00dfa1519626d15e2db15be6f4795428a9b54f32cc08c0513
title: 분산 환경의 Microsoft Azure 기반 Tableau Server 자체 배포
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_azure_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_azure_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3d629d454049c14b0a96e60927466e34e6c93128d7facdfd8c3d4a2410f34f4
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 분산 환경의 Microsoft Azure 기반 Tableau Server 자체 배포

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

분산 환경(클러스터라고도 함)의 두 VM(가상 컴퓨터)에서 Tableau Server를 실행할 수 있습니다. 하지만 고가용성(HA) 분산 환경에서 Tableau Server를 실행하려면 유형과 용량이 동일한 3개 이상의 Microsoft Azure VM(가상 컴퓨터)을 시작하고 작업자 노드로 구성해야 합니다. 이 시나리오에서는 각 인스턴스에 Tableau Server가 설치된 3개의 Microsoft Azure VM이 있다고 가정합니다. 한 인스턴스는 주 노드로 구성되어 있고 다른 2개의 인스턴스는 추가 노드로 구성되어 있습니다.

다음 단계를 사용하여 Microsoft Azure VM 3개로 구성된 클러스터에 고도로 확장 가능한 고가용성 구성으로 Tableau Server를 설치 및 배포합니다.

## 1단계: Azure Virtual Network(VNet) 만들기

세 가용성 영역에 걸쳐 있는 사설 서브넷이 포함된 기존의 Azure Virtual Network(VNet)이 있어야 합니다. 공용 및 사설 서브넷이 있는 VNet을 계획하고 만드는 방법에 대한 자세한 내용은 Microsoft Azure 웹 사이트에서 [Azure Virtual Network란?](https://docs.microsoft.com/ko-kr/azure/virtual-network/virtual-networks-overview), [가상 네트워크 계획](https://docs.microsoft.com/ko-kr/azure/virtual-network/virtual-network-vnet-plan-design-arm) 및 [Azure Portal을 사용하여 가상 네트워크 만들기](https://docs.microsoft.com/ko-kr/azure/virtual-network/virtual-networks-create-vnet-arm-pportal)를 참조하십시오.

## (선택 사항) 2단계: VNet에 대한 Azure Active Directory Service 만들기

Microsoft Azure 웹 사이트에서 [Azure Portal을 사용하여 Azure Active Directory Domain Services 활성화](https://docs.microsoft.com/ko-kr/azure/active-directory-domain-services/active-directory-ds-getting-started)의 단계에 따라 Microsoft Azure에 완벽하게 관리되는 Samba 기반 디렉터리를 만듭니다. Microsoft AD 디렉터리를 만들면 Azure Active Directory 서비스가 2개의 디렉터리 서버와 DNS 서버를 만듭니다. 디렉터리 서버는 중복성을 위해 가상 네트워크의 다른 서브넷에 만들어지므로 장애가 발생하더라도 디렉터리 액세스가 유지됩니다.

Tableau Server를 가용성 영역에서 실행할 수 있도록 Azure VNet 내의 사설 서브넷을 사용하여 Microsoft AD를 만듭니다.

**참고:** 배포에서 SSL을 사용하려는 경우 Microsoft Azure Load Balancer 대신 Microsoft Azure Application Gateway를 사용하십시오.

![Microsoft Azure의 Tableau Server에 대한 다중 영역 배포 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ts_azure_three_zone_primary_worker.png)

## 3단계: Azure VM 3개 배포

Microsoft Azure VM(가상 컴퓨터) 3개를 세 [가용성 영역](https://docs.microsoft.com/ko-kr/azure/availability-zones/az-overview#regions-that-support-availability-zones)에 배포합니다. 가용성 영역을 지원하는 지역을 선택해야 합니다. Tableau Server의 [시스템 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/ts_azure_virtual_machine_selection.htm)을 충족하는 VM을 선택합니다. 한 노드를 초기 서버로 사용하고 새로운 노드 2개를 추가 서버로 사용합니다. 모든 인스턴스는 유형과 용량이 동일해야 합니다.

Microsoft Azure VM을 시작한 후 RDGW(원격 데스크톱 게이트웨이) 인스턴스 중 하나에서 로컬 관리자 계정의 암호 해독된 자격 증명을 사용하여 인스턴스에 연결합니다.

## 4단계: Tableau Server 설치 및 구성

[분산 환경의 Microsoft Azure 기반 Tableau Server 자체 배포](#Step3)에서 시작한 Microsoft Azure VM에서 Tableau Server를 설치하고 이 인스턴스를 초기 서버로 구성하고 나머지 인스턴스를 추가 서버로 구성합니다. 초기 서버 및 추가 서버에 Tableau Server를 설치하고 구성하는 방법에 대한 자세한 내용은 [추가 노드 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_additional_nodes.htm)을 참조하십시오.

배스천 호스트를 사용하여 가상 네트워크 내의 VM에 액세스합니다. 자세한 내용은 Microsoft Azure 웹 사이트에서 [배스천 환경 계획](https://docs.microsoft.com/ko-kr/microsoft-identity-manager/pam/planning-bastion-environment)을 참조하십시오.

## 5단계: Tableau Server 클러스터에 대한 Azure Load Balancer 만들기

Microsoft Azure 웹 사이트에서 [Azure Load Balancer 개요](https://docs.microsoft.com/ko-kr/azure/active-directory-domain-services/active-directory-ds-getting-started)를 읽고 단계에 따라 Azure Virtual Network(VNet) 내에서 부하 분산 장치를 시작합니다.

1. 인터넷 연결 부하 분산 장치 또는 내부 액세스 가능한 부하 분산 장치를 만들고 시작합니다.
    
    - 인터넷 연결 공용 부하 분산 장치를 시작하려면 Microsoft Azure 웹 사이트에서 [Azure Portal을 사용하여 표준 Load Balancer를 통한 가용성 영역 간 VM 부하 분산](https://docs.microsoft.com/ko-kr/azure/load-balancer/tutorial-load-balancer-standard-public-zone-redundant-portal)의 단계를 수행하고 공용 서브넷 2개를 선택합니다. Microsoft Azure 웹 사이트의 [Azure Portal을 사용하여 SSL 종료로 응용 프로그램 게이트웨이 구성](https://docs.microsoft.com/ko-kr/azure/application-gateway/application-gateway-ssl-portal)에 설명된 대로 부하 분산 장치를 SSL로 구성해야 합니다.
    - 내부에서 액세스 가능한 부하 분산 장치를 시작하려면 Microsoft Azure 웹 사이트에서 [Azure Portal을 사용하여 기본 부하 분산 장치로 내부 트래픽을 여러 VM에 분산](https://docs.microsoft.com/ko-kr/azure/load-balancer/load-balancer-get-started-ilb-arm-portal)의 단계를 수행하고 사설 서브넷 2개를 선택합니다.
2. 포트 80 또는 443에서만 액세스를 허용하고 Tableau Server에 액세스하는 호스트 또는 호스트 범위로 원본을 제한하도록 보안 그룹을 구성했는지 확인합니다.
3. ping 경로를 /로 지정합니다.
4. Tableau Server 인스턴스를 선택하고 부하 분산 장치에서 여러 가용성 영역의 인스턴스 전체 트래픽을 부하 분산할 수 있도록 **Enable CrossZone Load Balancing**(교차 영역 부하 분산 사용)이 선택되어 있는지 확인합니다.
5. 부하 분산 장치를 사용하도록 Tableau Server를 업데이트합니다. 자세한 내용은 Tableau Server 도움말에서 [부하 분산 장치 추가](https://help.tableau.com/current/server-linux/ko-kr/distrib_lb.htm)를 참조하십시오.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6841cf564aff7a8242181694076c72702342340a97328ac510d727a22a73a14f
title: 분산 환경의 Google Cloud Platform 기반 Tableau Server 자체 배포
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89ce9340092951f55f80516b754459d66173ba8406fdaa06554ecb48d06c1c10
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 분산 환경의 Google Cloud Platform 기반 Tableau Server 자체 배포

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

분산 환경(클러스터라고도 함)의 두 VM(가상 컴퓨터)에서 Tableau Server를 실행할 수 있습니다. 하지만 고가용성(HA) 분산 환경에서 Tableau Server를 실행하려면 유형과 용량이 동일한 3개 이상의 GCE(Google Compute Engine) VM(가상 컴퓨터)을 시작하고 추가 노드로 구성해야 합니다. 이 시나리오에서는 각 인스턴스에 Tableau Server가 설치된 3개의 Google Compute Engine VM이 있다고 가정합니다. 한 인스턴스는 초기 노드로 구성되어 있고 다른 두 개의 인스턴스는 추가 노드로 구성되어 있습니다.

다음 단계를 사용하여 Google Compute Engine VM 3개로 구성된 클러스터에 고도로 확장 가능한 고가용성 구성으로 Tableau Server를 설치 및 배포합니다.

## 1단계: Google Cloud Platform VPC(가상 사설 클라우드) 만들기

3개의 서로 다른 영역에 사설 및 공용 서브넷이 있는 기존의 Google Cloud Platform 사용자 지정 모드 VPC(가상 사설 클라우드)가 있어야 합니다. 사용자 지정 서브넷이 포함된 사용자 지정 모드 VPC 네트워크를 계획하고 만드는 방법에 대한 자세한 내용은 Google 웹 사이트에서 [Using VPC Networks](https://cloud.google.com/vpc/docs/using-vpc)(VPC 네트워크 사용)를 참조하십시오.

![세 가용성 영역의 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ts_gcp_three_zone.png)

## 1단계: Google Cloud Platform HIPAA 지원 프로젝트 만들기

[HIPAA 지원 Google Cloud 프로젝트 설정](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project) 자습서를 참조하고 Cloud Healthcare Data Protection 도구 키트에 기반하는 이 아키텍처는 구성을 코드로 처리하여 몇 단계만으로 Google Cloud 기반 인프라를 구축하도록 지원합니다. 다음 다이어그램은 재사용 가능한 구성 요소인 Google Cloud Deployment Manager 구성 스크립트 및 매개 변수화된 구성 템플릿을 사용하여 아키텍처가 보안 및 규정 준수 권장 사항을 충족하도록 지원하는 방법을 보여줍니다.

![세 가용성 영역의 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ts_gcp_three_zone.png)

## 2단계: Google Compute Engine VM 3개 배포

유형과 용량이 동일한 Google Compute Engine VM(가상 컴퓨터) 3개를 사설 서브넷에 배포합니다. 각 VM은 자체 영역에 있어야 합니다. Tableau Server의 [시스템 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/ts_gcp_virtual_machine_selection.htm)을 충족하는 VM을 선택합니다. 각 Google Compute Engine VM에 Tableau Server를 설치한 다음 한 노드를 초기 서버로 사용하고 다른 두 노드를 추가 서버로 사용합니다.

분산 Linux 환경의 Tableau Server 설치에 대한 자세한 내용은 [분산 및 고가용성 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/distrib_ha.htm)과 [추가 노드 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_additional_nodes.htm)을 참조하십시오.

![3개의 주 영역으로 구성된 아키텍처 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ts_gcp_three_zone_primary_worker.png)

## 3단계: Tableau Server 클러스터에 대한 Google Cloud Platform 부하 분산 장치 만들기

Google 웹 사이트에서 [Setting up a load balancer](https://cloud.google.com/iap/docs/load-balancer-howto)(부하 분산 장치 설정)를 읽고 단계에 따라 Google Cloud Platform VPC(가상 사설 클라우드) 내에서 부하 분산 장치를 시작합니다.

1. 인터넷 연결 부하 분산 장치 또는 내부 액세스 가능한 부하 분산 장치를 만들고 시작합니다.
    
    - 인터넷 연결 공용 부하 분산 장치를 시작하려면 Google 웹 사이트에서 [Setting Up HTTP(S) Load Balancing](https://cloud.google.com/compute/docs/load-balancing/http/)(HTTP(S) 부하 분산 설정)의 단계를 수행하고 공용 서브넷 2개를 선택합니다. Google 웹 사이트의 [SSL Certificates](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates)(SSL 인증서)에 설명된 대로 부하 분산 장치를 SSL로 구성해야 합니다.
    - 내부에서 액세스 가능한 부하 분산 장치를 시작하려면 Google 웹 사이트에서 [Setting Up Internal Load Balancing](https://cloud.google.com/compute/docs/load-balancing/internal/)(내부 부하 분산 설정)의 단계를 수행하고 사설 서브넷 2개를 선택합니다.
2. 포트 80 또는 443에서만 액세스를 허용하고 Tableau Server에 액세스하는 호스트 또는 호스트 범위로 원본을 제한하도록 VPC 네트워크 방화벽 규칙을 구성했는지 확인합니다. 방화벽 규칙에 대한 자세한 내용은 Google 웹 사이트에서 [방화벽 규칙 개요](https://cloud.google.com/vpc/docs/firewalls)를 참조하십시오.
3. ping 경로를 /로 지정합니다.
4. Tableau Server 인스턴스를 선택하고 Google 웹 사이트에서 [Creating Cross-Region Load Balancing](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example)(지역 간 부하 분산 만들기)의 지침에 따라 부하 분산 장치가 여러 영역의 인스턴스에 트래픽을 분산할 수 있도록 합니다.
5. 부하 분산 장치를 사용하도록 Tableau Server를 업데이트합니다. 자세한 내용은 Tableau Server 도움말에서 [부하 분산 장치 추가](https://help.tableau.com/current/server-linux/ko-kr/distrib_lb.htm)를 참조하십시오.
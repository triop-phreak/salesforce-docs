---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11e4190db39477a6d239dd50747ab3bbbf558a90951b51f8d4ae8ebc11bec23d
title: 분산 환경의 Alibaba Cloud 기반 Tableau Server 자체 배포
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1b4b7a66c3d59f0a096e7797d9e92ae75db4d175a9e998e496f7751a6adf5d2
description: 공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 분산 환경의 Alibaba Cloud 기반 Tableau Server 자체 배포

## 아카이브된 콘텐츠

공용 클라우드에서의 배포는 계속 지원되지만 타사 공용 클라우드 배포에 대한 콘텐츠는 더 이상 업데이트되지 않습니다.

최신 Tableau Server 배포 콘텐츠는 Tableau Server 도움말의 [배포](https://help.tableau.com/current/server-linux/ko-kr/install.htm) 섹션을 참조하십시오.

액세스 권한이 있는 고객에게는 Tableau Cloud이 권장됩니다. 자세한 내용은 다음을 참조하십시오.

- [Tableau Cloud 수동 마이그레이션 가이드](https://help.tableau.com/current/guides/migration/ko-kr/emg_intro.htm)
- [관리자를 위한 Tableau Cloud 평가판](https://help.tableau.com/current/server-linux/ko-kr/install.htm)
- [Tableau Cloud: 관리자로 시작하기](https://www.tableau.com/ko-kr/learn/get-started/online-admin)

## 소개

분산 환경(클러스터라고도 함)의 두 VM(가상 컴퓨터)에서 Tableau Server를 실행할 수 있습니다. 하지만 고가용성(HA) 분산 환경에서 Tableau Server를 실행하려면 유형과 용량이 동일한 3개 이상의 Alibaba Cloud Elastic Compute Service(ECS) 인스턴스를 시작하고 추가 노드로 구성해야 합니다. 이 시나리오에서는 각 인스턴스에 Tableau Server가 설치된 3개의 ECS 인스턴스가 있다고 가정합니다. 한 인스턴스는 초기 노드로 구성되어 있고 다른 두 개의 인스턴스는 추가 노드로 구성되어 있습니다.

다음 단계를 사용하여 ECS 인스턴스 3개로 구성된 클러스터에 고도로 확장 가능한 고가용성 구성으로 Tableau Server를 설치 및 배포합니다.

## 1단계: Alibaba VPC(가상 사설 클라우드) 만들기

3개의 서로 다른 영역에 사설 및 공용 서브넷이 있는 기존의 Alibaba VPC(가상 사설 클라우드)가 있어야 합니다. 사용자 지정 서브넷이 포함된 사용자 지정 모드 VPC 네트워크를 계획하고 만드는 방법에 대한 자세한 내용은 Alibaba 웹 사이트에서 [Plan and design a VPC](https://www.alibabacloud.com/help/doc-detail/54095.htm)(VPC 계획 및 설계)를 참조하십시오.

![각 영역에 공용 및 사설 서브넷이 있는 다중 영역 아키텍처입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ts_alibaba_three_zone.png)

## 2단계: ECS 인스턴스 3개 배포

유형과 용량이 동일한 ECS 인스턴스 3개를 사설 서브넷에 배포하고 사용 가능한 영역 간에 노드를 분산시킵니다. Tableau Server의 [시스템 요구 사항](https://help.tableau.com/current/server-linux/ko-kr/ts_alibaba_virtual_machine_selection.htm)을 충족하는 인스턴스를 선택합니다. 각 ECS 인스턴스에 Tableau Server를 설치한 다음 한 노드를 초기 서버로 사용하고 다른 두 노드를 추가 서버로 사용합니다.

분산 Linux 환경의 Tableau Server 설치에 대한 자세한 내용은 [분산 및 고가용성 Tableau Server 설치](https://help.tableau.com/current/server-linux/ko-kr/distrib_ha.htm)과 [추가 노드 설치 및 구성](https://help.tableau.com/current/server-linux/ko-kr/install_additional_nodes.htm)을 참조하십시오.

![Alibaba Cloud에서 Tableau Server의 배포 아키텍처를 보여주는 네트워크 다이어그램입니다.](/tableau/current/ko-kr/server-linux/ko-kr/Img/ts_alibaba_three_zone_primary_worker.png)

## 3단계: Tableau Server 클러스터에 대한 Alibaba 서버 부하 분산 장치 만들기

Alibaba 웹 사이트에서 [Implement high availability by using Server Load Balancer](https://www.alibabacloud.com/help/doc-detail/59331.html)(서버 부하 분산 장치를 사용하여 고가용성 구현)를 읽고 단계에 따라 Alibaba VPC(가상 사설 클라우드) 내에서 부하 분산 장치를 시작합니다.

1. 공용 인터넷에 사용할 부하 분산 장치를 만들고 시작합니다. Alibaba 웹 사이트의 [Implement high availability by using Server Load Balancer](https://www.alibabacloud.com/help/doc-detail/59331.htm)(서버 부하 분산 장치를 사용하여 고가용성 구현) 단계를 따르십시오.
2. 포트 80 또는 443에서만 액세스를 허용하고 Tableau Server에 액세스하는 호스트 또는 호스트 범위로 원본을 제한하도록 ECS 보안 그룹을 구성했는지 확인합니다. ECS 보안 그룹에 대한 자세한 내용은 Alibaba 웹 사이트에서 [Cases for configuring ECS security groups](https://www.alibabacloud.com/help/doc-detail/65408.html)(ECS 보안 그룹 구성 사례)를 참조하십시오.
3. ping 경로를 /로 지정합니다.
4. Tableau Server 인스턴스를 선택하고 Alibaba 웹 사이트에서 [Achieve cross-region load balancing through Global Traffic Manager](https://www.alibabacloud.com/help/doc-detail/85980.html)(글로벌 트래픽 관리자를 통해 지역 간 부하 분산 달성)의 지침에 따라 부하 분산 장치가 여러 영역의 인스턴스에 트래픽을 분산할 수 있도록 합니다.
5. 부하 분산 장치를 사용하도록 Tableau Server를 업데이트합니다. 자세한 내용은 Tableau Server 도움말에서 [부하 분산 장치 추가](https://help.tableau.com/current/server-linux/ko-kr/distrib_lb.htm)를 참조하십시오.
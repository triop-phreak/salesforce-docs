---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2caccd125d5a7dccc994bb2c3c3f4fef2f2a7a7abcf8ba3c404aa4847adec7bf
title: Data Connect 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/data_connect_about_overview.md
canonical_url: https://help.tableau.com/current/online/ko-kr/data_connect_about_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 956981a791d2b2ae045c8f23a7b1c1c78e506f003b5f4f31c725987c4e0c1aa1
description: Overview of Data Connect for accessing private network data, now closed to new deployments.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Data Connect 정보

2025년 9월부터 Tableau Data Connect는 더 이상 신규 배포에 사용할 수 없습니다. 기존 고객은 Data Connect 배포를 [비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_migrate_from_bridge.htm) 또는 [Tableau Bridge](https://help.tableau.com/current/online/ko-kr/data_fresh_sync_section.htm)로 마이그레이션하는 것이 좋습니다. Data Connect는 향후 사용 중지됩니다.

Data Connect를 사용하면 Tableau Cloud 사용자가 사설망이나 클라우드 서비스의 데이터 원본에 액세스할 수 있습니다. Data Connect는 공동 책임 모델로 작동합니다. 이 모델에서 고객은 물리적 또는 가상 컴퓨팅 리소스를 제공하고, Tableau는 해당 리소스에서 Data Connect Kubernetes 클러스터를 호스팅하고 관리합니다.

사용자 환경에서 Data Connect Kubernetes 클러스터는 일련의 컨테이너를 감독합니다. 컨테이너는 하나 이상의 Bridge 클라이언트로 구성된 런타임 환경을 지원합니다. Bridge 클라이언트는 작업을 실행하고 조직 간 방화벽을 통해 보안 통신을 가능하게 하는 프로그램입니다.

Data Connect 서비스에는 다음이 포함됩니다.

- 클러스터 모니터링 및 문제 해결: Tableau는 Bridge 클라이언트의 상태와 사용 현황을 모니터링합니다. 리소스가 가장 효과적이고 효율적인 방식으로 사용되도록 보장하기 위해 원격 분석 데이터가 수집됩니다.
- 클러스터 유지 관리: 업그레이드는 자동으로 배포되며 클러스터 운영 및 유지 관리 작업은 전적으로 Tableau가 소유하고 수행합니다. Data Connect는 요구 사항과 사용 가능한 컴퓨팅 풀을 기반으로 워크로드 배포를 자동으로 최적화합니다.
- 알림 모니터링: 문제를 신속하게 해결하여 비즈니스에 미치는 영향을 제한하기 위해 인시던트 관리가 지속적으로 이루어집니다.

## 커넥터 지원

Data Connect는 Linux용 Tableau Bridge가 지원하는 것과 동일한 커넥터를 지원합니다. 전체 연결 옵션을 검토하려면 [Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

## 환경 지원

Data Connect는 현재 AWS(Amazon Web Services), Microsoft Azure 및 GCP(Google Cloud Platform)와 같은 온프레미스 및 VCP 환경을 지원합니다. Data Connect 노드는 단일 Tableau Cloud 사이트와 호환됩니다. 노드는 데이터와 동일한 네트워크에 설치되어야 합니다. 따라서 고객은 서비스 가용성을 유지하기 위해 사설망별로 최소 3개의 노드를 계획해야 합니다. Data Connect 노드는 Data Connect 전용 노드여야 합니다. Tableau가 소유한 클러스터에 다른 컨테이너를 배포할 수 없습니다. 그리고 기존 클러스터를 Data Connect에 사용할 수 없습니다.

## 아키텍처

Data Connect 아키텍처는 세 가지 주요 구성 요소와 책임 경계로 구성됩니다. 일부 중복되는 부분이 있지만 Tableau는 주로 응용 프로그램 및 오케스트레이션 계층을 담당하고 고객은 인프라(컴퓨팅, OS, 네트워킹 및 저장소)와 해당 위치를 담당합니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/data_connect_setup_579x566.png)

1. Tableau Cloud는 Kubernetes 오케스트레이션을 배포, 모니터링 및 관리하기 위해 Kubernetes 오케스트레이션 서비스와 통신합니다.
2. Data Connect를 초기화할 때 포트 443을 통해 오케스트레이션 공급자 서비스와 보안 연결이 설정됩니다.
3. 서비스가 구성된 후 Kubernetes 클러스터는 Bridge 클라이언트가 있는 컨테이너를 배포합니다. 이러한 Bridge 클라이언트는 Tableau 워크로드 실행을 담당합니다.
4. Tableau Cloud 사용자는 Tableau Cloud에 로그인하여 Data Connect 서비스와 상호 작용합니다.
5. 설정 시, Bridge 클라이언트는 HTTPS를 사용하여 Tableau Cloud와의 연결을 초기화합니다. 성공적으로 연결되면 Bridge 클라이언트는 WebSocket(wss://) 연결을 사용하여 Tableau Cloud 환경과의 안전한 양방향 통신을 시작합니다.
6. Tableau Cloud에서 시작된 쿼리는 최종 사용자 분석을 지원하기 위해 데이터베이스에서 실행됩니다.

## 보안

[Data Connect 보안](https://help.tableau.com/current/online/ko-kr/data_connect_security.htm)을 참조하십시오.

## Data Connect 구성 요소

![](/tableau/current/ko-kr/online/ko-kr/Img/data_connect_object_relationship.png)

Data Connect 솔루션의 주요 구성 요소는 클러스터입니다. 클러스터는 하나 이상의 노드로 구성된 Kubernetes 클러스터를 말합니다. 각 Kubernetes 노드는 하나 이상의 컨테이너를 호스팅하고, 각 컨테이너는 Bridge 클라이언트를 호스팅합니다. Bridge 클라이언트는 라이브 및 추출 쿼리를 수행합니다.

풀은 특정 쿼리를 완료해야 하는 클러스터를 지정하는 네트워킹 규칙의 논리적 그룹입니다. 배포 계획의 맥락에서 풀은 부하 분산을 목적으로 끝점 모음(도메인 또는 IP 주소)을 호스팅합니다. 도메인에는 사설 클라우드 데이터, 관계형 데이터, 파일 데이터 등이 포함됩니다.

클러스터가 데이터 원본에 액세스하고 새로 고칠 수 있도록 각 풀이 클러스터에 할당됩니다. 부하를 분산하려면 클러스터에 여러 개의 풀을 추가하면 됩니다.

## 배포 개요

![](/tableau/current/ko-kr/online/ko-kr/Img/data_connect_admin-tasks.png)

시작하려면 각 Linux 서버에서 스크립트를 실행해야 합니다. 이는 사용자 환경에서 Tableau가 관리하는 Kubernetes 클러스터를 구성하는 스크립트입니다. Kubernetes 클러스터는 Tableau에서 관리합니다.

Kubernetes가 구성된 후 Docker 컨테이너를 클러스터에 배포합니다. 그러면 Tableau가 컨테이너 내에서 Bridge 클라이언트를 배포하고 원격으로 관리합니다. Tableau에서 이러한 구성을 설정한 후에는 사설망 데이터 원본에 연결을 매핑합니다.

Data Connect 배포에 대한 자세한 내용을 보려면 [Tableau Cloud를 사용하여 사설망 데이터에 액세스 - Data Connect 및 Tableau Bridge를 위한 모범 사례(영문)](https://www.tableau.com/ko-kr/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) 백서를 다운로드하십시오.

## 데이터베이스 연결

쿼리는 클러스터의 Bridge 클라이언트에서 관리합니다. 데이터는 Bridge 클라이언트에서 Tableau Cloud으로 직접 전송됩니다. Data Connect에는 외부 네트워크 액세스, 방화벽 또는 원격 시스템 액세스가 필요하지 않습니다.

![](/tableau/current/ko-kr/online/ko-kr/Img/data_connect_query_data_flow.png)

1. Bridge 클라이언트는 보안 WebSocket(wss://)을 사용하여 Tableau Cloud Data Connect 서비스에 영구 연결을 설정합니다. 그런 다음 클라이언트가 Tableau Cloud의 요청을 대기합니다.
2. - 라이브 연결 또는 가상 연결이 있는 데이터 원본의 경우, Tableau Cloud이 Bridge 클라이언트에 대한 쿼리를 시작합니다.
    - 새로 고침 일정을 사용하는 추출 연결이 있는 데이터 원본의 경우 클라이언트는 새로 고침 일정 요청을 수신하고 데이터 원본(.tds) 파일에 대한 보안 연결(https://)을 사용하여 Tableau Cloud에 연결합니다.
3. Bridge 클라이언트는 작업 요청에 포함된 자격 증명을 사용하여 사설망 데이터에 연결합니다.
4. 데이터베이스는 쿼리의 결과를 반환합니다.
5. Bridge 클라이언트는 페이로드를 수신하여 Data Connect 서비스로 반환합니다.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50bcb64c6a53838da82b108925a137261dfcf457129fd0882b9e75127ad69355
title: Data Connect 배포 계획
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/data_connect_get_started.md
canonical_url: https://help.tableau.com/current/online/ko-kr/data_connect_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f476fb2d900dcda37d024ba8e4742408b24a34658ba071abe54d0b6865b1aeb3
description: Plan a Data Connect deployment, covering infrastructure, networking, and capacity.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Data Connect 배포 계획

2025년 9월부터 Tableau Data Connect는 더 이상 신규 배포에 사용할 수 없습니다. 기존 고객은 Data Connect 배포를 [비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_migrate_from_bridge.htm) 또는 [Tableau Bridge](https://help.tableau.com/current/online/ko-kr/data_fresh_sync_section.htm)로 마이그레이션하는 것이 좋습니다. Data Connect는 향후 사용 중지됩니다.

Data Connect는 Tableau Cloud Enterprise 및 Tableau+ 고객에게 제공되는 유료 구독 서비스입니다. Data Connect를 구매한 후 사이트 관리자는 Tableau Cloud의 설정 페이지에서 해당 서비스를 구성할 수 있습니다.

### 인프라 사양

- **컴퓨팅**: Data Connect를 호스팅하는 위치입니다. 이는 베어메탈 또는 VM일 수 있으며 사설망 또는 클라우드에 위치할 수 있습니다.
- **OS(운영 체제)**: 지원되는 Linux 배포판의 패치가 적용된 최신 설치입니다.
- **저장소**: 새로 고침을 수행할 때 생성되는 OS, Data Connect 및 추출을 호스팅하기 위해 할당된 저장소 공간입니다.
- **네트워크**: 컴퓨팅은 데이터 원본과 두 위치의 공용 인터넷에 연결할 수 있어야 합니다.

### 노드 사양

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 460px;"></colgroup><tbody><tr><td>노드 수</td><td><p>프로덕션 워크로드 최소값: 네트워크당 3개의 노드</p><p>개발/테스트 워크로드 최소값: 네트워크당 1개의 노드</p></td></tr><tr><td>vCPU</td><td>최소: vCPU 8개<br>권장: vCPU 16개 이상</td></tr><tr><td>메모리</td><td>최소: 16GB<br>권장: 64GB 이상</td></tr><tr><td>루트 볼륨</td><td><p>최소: 100GB</p><p>권장: 200GB</p></td></tr><tr><td>가변 볼륨</td><td><p>최소: 100GB</p><p>권장: 200GB</p></td></tr><tr><td><p>저장소(디스크 2개)</p><p><b>중요</b>: 보조 디스크는 원시 디스크이고 포맷되지 않아야 합니다.</p></td><td><p>루트 디스크 <br>최소: 200GB 디스크 공간 <br>권장: 300GB 이상</p><p>보조 디스크<br>최소: 200GB<br>권장: 500GB 이상</p></td></tr><tr><td>사용 권한</td><td>호스트에 대한 루트 액세스</td></tr></tbody></table>

### Linux 운영 체제

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>지원되는 배포판</td><td>RHEL-8<br>RHEL-9<br>Ubuntu-20.04<br>Ubuntu-22.04</td></tr></tbody></table>

### 네트워킹 사양

Data Connect 구성 요소 관계에 대한 자세한 내용은 [아키텍처](https://help.tableau.com/current/online/ko-kr/data_connect_about_overview.htm#Architec)를 참조하십시오.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>프록시 필터링</td><td><a href="https://help.tableau.com/current/online/ko-kr/to_bridge_security.htm">선택적 정방향 프록시 필터링</a>을 참조하십시오.</td></tr><tr><td>포트 443(응용 프로그램 계층)에서 Tableau Cloud와 양방향 통신</td><td rowspan="2">IP 주소 범위는 각 Tableau Cloud 포드마다 고유합니다. IP 주소 범위를 확인하려는 경우 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/publish_tableau_online_ip_authorization.htm" target="_blank">Tableau Cloud에 게시된 클라우드 데이터에 대한 액세스 권한 부여</a>를 참조하십시오.</td></tr><tr><td>포트 80(응용 프로그램 계층)의 인증서 검증을 위한 아웃바운드 요청</td></tr><tr><td>상호 TLS 인증을 사용하는 포트 443의 아웃바운드 TLS 클라이언트 인증 <br>(오케스트레이션 계층)</td><td>52.42.211.235<br>52.10.6.79 <br>35.167.70.143</td></tr><tr><td>FQDN(정규화된 도메인 이름)의 아웃바운드 목록<br>(오케스트레이션 계층)</td><td>tunnel.rafay-edge.net<br>api.rafay.dev<br>control.rafay.dev<br>fluentd-aggr.rafay-edge.net<br>influxdb01.core.rafay-edge.net<br>debug.core.rafay-edge.net<br>edge.core.rafay-edge.net<br>registry.rafay-edge.net<br>app.rafay.dev<br>console.rafay.dev<br>*.connector.kubeapi-proxy.rafay.dev<br>*.user.kubeapi-proxy.rafay.dev<br>event.core.rafay-edge.net<br>repo.rafay-edge.net<br>*.connector.cdrelay.rafay.dev<br>*.user.cdrelay.rafay.dev<br>*.connector.infrarelay.rafay.dev<br>*.user.infrarelay.rafay.dev</td></tr><tr><td><p>내부 네트워크</p></td><td><p>클러스터 노드에는 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>에 필요한 것과 동일한 데이터 원본에 대한 네트워크 액세스가 필요합니다.</p></td></tr><tr><td><p>인바운드 네트워크 규칙</p><p>환경 내의 노드 간 통신을 사용하려면 노드에서 이러한 포트에 대한 네트워크 규칙을 구성합니다.<br></p></td><td><p>포트 범위:</p><ul><li>53, TCP</li><li>6443, TCP</li><li>2379~2380, TCP</li><li>10250, 10255, TCP</li><li>10259, 10251, TCP</li><li>10257, 10252, TCP</li><li>30000~32767, TCP</li><li>8285, 8472, UDP</li><li>8500, TCP</li><li>8600, UDP</li><li>8301, TCP/UDP</li><li>9099, TCP</li><li>5656, TCP</li><li>4789, UDP</li></ul></td></tr><tr><td>Tableau Cloud 사용 권한</td><td>데이터 원본에 액세스하기 위한 사이트 관리자 역할 및 자격 증명입니다.</td></tr><tr><td>데이터 원본</td><td>현재 Data Connect에서 지원되고 클러스터에서 네트워크로 액세스할 수 있는 데이터 원본에 대한 인증 방법입니다.</td></tr></tbody></table>

### 데이터베이스 액세스

Data Connect는 Tableau 커넥터를 사용하여 다른 데이터베이스에 연결하여 데이터를 최신 상태로 유지합니다. 이러한 커넥터 중 일부는 드라이버가 데이터베이스와 통신해야 합니다. Data Connect가 지원하는 커넥터에 대한 드라이버를 구하려면 Tableau [드라이버 다운로드](http://www.tableau.com/ko-kr/support/drivers) 페이지로 이동하고 Linux로 필터링하십시오. Data Connect는 Linux 드라이버만 지원합니다. 각 데이터베이스에 나열된 지침을 따라야 합니다.

### 데이터베이스 인증

데이터 원본, Prep Conductor 흐름 또는 가상 연결이 연결하는 기초 데이터에는 대개 인증이 필요합니다. 인증이 필요한 경우 게시자 또는 소유자가 데이터베이스 자격 증명을 가져오는 방법을 구성할 수 있습니다.

#### 데이터 원본

데이터 원본에 대한 인증 구성 옵션은 _사용자에게 확인_ 또는 _내장된 비밀번호_입니다.

- 데이터 원본이 사용자에게 확인으로 설정되어 있는 경우 데이터베이스 자격 증명이 연결과 함께 저장되지 않습니다. 즉, 데이터 원본(또는 데이터 원본을 사용하는 통합 문서)을 여는 사용자가 고유한 데이터베이스 자격 증명을 입력하여 데이터에 액세스해야 합니다.
- 데이터 원본이 내장된 비밀번호로 설정되어 있는 경우 데이터베이스 자격 증명이 연결과 함께 저장되고 데이터 원본에 액세스하는(또는 데이터 원본을 새로 고치는) 모든 사용자에게 사용됩니다.

자세한 내용은 [게시된 데이터 액세스를 위한 자격 증명 설정](https://help.tableau.com/current/pro/desktop/ko-kr/publishing_sharing_authentication.htm)을 참조하십시오.

#### Tableau Prep Conductor 및 가상 연결

데이터베이스 자격 증명은 Prep 흐름이나 가상 연결에 저장됩니다. Prep 흐름의 경우, 자격 증명은 Prep Conductor 흐름이 실행될 때 사용됩니다. 가상 연결의 경우 이러한 자격 증명은 가상 연결에 액세스하는 모든 사람이 사용합니다.

데이터 원본 자격 증명 관리에 대한 자세한 내용은 [Data Connect 보안](https://help.tableau.com/current/online/ko-kr/data_connect_security.htm)을 참조하십시오.

## 용량 계획

Data Connect에서 관리자가 워크로드 용량을 관리하는 데 사용할 수 있는 도구는 여러 가지가 있습니다.

![Data Connect 서비스의 구성 요소로는 사설망, 풀, 클러스터, 노드가 포함됩니다.](/tableau/current/ko-kr/online/ko-kr/Img/data_connect_object_relationship.png)

### 클러스터 관리

Data Connect 클러스터는 지정된 사설망 내의 데이터에 액세스하는 노드의 클러스터입니다. 해당 노드는 액세스하도록 구성된 네트워크 내의 모든 데이터베이스에 액세스할 수 있습니다. 해당 클러스터의 모든 노드에 있는 모든 Bridge 클라이언트는 클러스터에 액세스할 수 있는 모든 사이트의 워크로드를 처리할 수 있습니다. 클러스터의 용량을 늘리려면 클러스터에 노드를 추가하여 처리량을 늘리거나 컴퓨터 크기(CPU, 메모리 등)를 늘리면 됩니다.

### 풀을 사용한 부하 분산

각 클러스터는 풀을 사용하여 클러스터 내의 모든 Bridge 클라이언트로 트래픽 부하를 분산합니다. 각 클러스터 내에 여러 노드가 있으면 풀과 관련된 트래픽을 처리하는 데 사용할 수 있는 Bridge 클라이언트가 여러 개 확보됩니다. 풀에 추가된 각 도메인의 경우 해당 도메인으로의 모든 트래픽이 클러스터 전체로 부하가 분산됩니다. 한 사이트에서 도메인을 두 개 이상의 풀에 추가할 수 없습니다. 이는 트래픽이 적절하게 라우팅되도록 보장하기 위해 의도된 설계입니다.

### 사이트 제한

Tableau Cloud를 사용하는 모든 고객에게 우수한 환경을 제공하기 위해 Data Connect에서 제공하는 작업에는 사이트 제한이 적용됩니다. 적용되는 제한은 Data Connect가 데이터베이스 쿼리를 서비스하기 위해 사용자를 대신하여 Tableau Bridge를 배포하기 때문에 Tableau Bridge에 적용되는 제한과 동일합니다. 이러한 제한에 대한 자세한 내용은 [Bridge 사이트 용량](https://help.tableau.com/current/online/ko-kr/to_bridge_site_capacity.htm)을 참조하십시오.

용량 계획에 대한 자세한 내용을 보려면 [Tableau Cloud를 사용하여 사설망 데이터에 액세스(영문)](https://www.tableau.com/ko-kr/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) 백서를 다운로드하십시오.
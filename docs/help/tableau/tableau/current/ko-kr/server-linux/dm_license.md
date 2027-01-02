---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bcd7e88430c1389a898639288211040788a9408810b906095486309135e142d
title: Data Management 라이선스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a293f3ab6d091f1f7b8790814681f351e6d0a550b5eb69c22c05ff82c93f3258
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Data Management 라이선스

**중요:** 2024년 9월 16일부터 Data Management는 더 이상 독립 Add-On 옵션으로 사용할 수 없습니다. Data Management 기능은 이전에 Data Management를 구매한 경우에만 사용할 수 있으며, Tableau Enterprise, Tableau Cloud+ 또는 Tableau+ Bundle(Tableau Cloud에 사용 가능) 또는 Tableau Enterprise 또는 Tableau Server+(Tableau Server에 사용 가능)와 같은 특정 라이선스 버전을 구매한 경우에만 사용할 수 있습니다.

Data Management에는 Tableau Catalog, Tableau Prep Conductor, 가상 연결 및 데이터 정책이 포함됩니다.다음 버전에도 포함되어 있습니다.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

자세한 내용은 계정 관리자에게 문의(또는 Tableau [가격](https://www.tableau.com/ko-kr/pricing/teams-orgs) 페이지로 이동)하십시오.

Data Management는 라이선스가 허가된 Tableau Server 배포 환경에서만 활성화할 수 있습니다.배포에는 라이선스가 허가된 프로덕션 Tableau Server 설치와 프로덕션 설치를 지원하는 라이선스가 허가된 비프로덕션 Tableau Server 설치가 포함됩니다.배포에 대한 자세한 내용은 [EULA 문서 자료(영문)](http://www.tableau.com/legal/Documentation)를 참조하십시오.

## Tableau Prep Conductor

Enterprise 또는 Server+ 라이선스를 구매하면 Tableau Server에서 Prep Conductor를 사용하도록 설정해야 합니다.자세한 내용은 [Tableau Server에서 Tableau Prep Conductor 사용 및 구성](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_config_server_overview.htm)을 참조하십시오.

- Data Management가 활성화되고 사용하도록 설정된 경우 Tableau Server 또는 Tableau Cloud에서 흐름을 예약하고 흐름을 모니터링할 수 있습니다.
- Data Management가 제거 또는 비활성화되거나 Data Management 라이선스가 만료된 경우 흐름을 예약하는 기능을 사용할 수 없습니다.
- Tableau Server 또는 Tableau Cloud 라이선스가 여전히 활성화되어 있고 유효한 경우 Tableau Server REST API를 사용하여 흐름을 다운로드할 수 있습니다.자세한 내용은 [흐름 메서드(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_flow.htm)를 참조하십시오.

## Tableau Catalog

Enterprise 또는 Server+ 라이선스를 구매한 후 Tableau Server에서 Catalog를 사용하도록 설정해야 합니다.자세한 내용은 [Tableau Catalog 사용](https://help.tableau.com/current/server-linux/ko-kr/dm_catalog_enable.htm)을 참조하십시오.

Data Management가 활성화되어 있고 사용하도록 설정된 경우 Tableau Catalog를 사용하여 데이터를 검색하고, 데이터 자산을 조정하고, 영향 분석을 수행하고, Tableau 콘텐츠에 사용된 데이터 계보를 추적할 수 있습니다.

Data Management가 제거 또는 비활성화되거나 라이선스가 만료된 경우 정보는 서버에 유지됩니다.이 경우 Tableau Catalog 관련 정보는 Tableau Metadata API를 통해서만 액세스할 수 있으며, 더 이상 제품에 나타나지 않습니다.모든 새로운 Tableau Catalog 정보(예: 테이블 설명, 데이터 품질 경고, 열 설명)에 대한 쓰기 API를 사용할 수 없습니다.여전히 Metadata API를 사용하여 정보를 읽을 수 있지만 테이블과 데이터베이스에 대한 사용 권한을 제품에서 명시적으로 관리할 수 없습니다.자세한 내용은 [Metadata API](https://help.tableau.com/current/api/metadata_api/ko-kr/index.html)를 참조하십시오.

## 가상 연결 및 데이터 정책

Enterprise 또는 Server+ 라이선스를 구매하면 Tableau Server에서 가상 연결 및 데이터 정책의 사용이 자동으로 설정됩니다.

- Data Management가 활성 상태이고 사용되도록 설정되면 가상 연결을 사용하여 데이터에 대한 중앙 액세스 지점을 제공하는 공유 가능한 리소스를 만들 수 있습니다.또한 중앙 집중식 행 수준 보안을 사용하여 사용자 데이터를 필터링할 수 있는 데이터 정책도 만들 수 있습니다.
- Data Management가 제거 또는 비활성화되거나 라이선스가 만료된 경우 정보는 서버에 유지되지만 액세스할 수 없게 됩니다.
- Data Management를 다시 활성화하면 정보가 서버에 복원되고 액세스할 수 있게 됩니다.

## Data Management 라이선스 작동 방식

구매한 라이선스에 따라 Tableau Server 배포는 사용자 기반이거나 코어 기반일 수 있습니다.

### 사용자 기반

사용자 기반 라이선스 메트릭을 사용하면 단일 컴퓨터나 클러스터의 여러 컴퓨터에 Tableau Server를 배포할 수 있습니다.Tableau Server에 액세스하는 각 사용자에게 라이선스가 부여되어야 합니다.관리자가 사용자를 추가하고 라이선스를 부여합니다.Tableau Server에 추가한 첫 번째 Creator 또는 Explorer 제품 키는 Tableau Server를 활성화하며 서버 관리자가 사용합니다.

Data Management 제품 키는 배포 수준에서 포함된 기능을 활성화하고 해당 기능은 Tableau Server에 대해 이미 라이선스가 허가된 모든 사용자에게 라이선스가 허가됩니다.

### 코어 기반

코어 기반 라이선스 메트릭은 Tableau Server의 사용자 계정 수에 제한을 두지 않습니다.대신, 이 라이선스는 Tableau Server를 실행할 수 있는 컴퓨터 코어의 최대 수를 제한합니다.

**참고:** 코어 기반 라이선스를 구매하여 사용하는 경우 Tableau 배포에 Data Management 제품 키와 리소스 코어 제품 키를 모두 적용해야 합니다.첫 번째 키는 Tableau Prep Conductor를 통해 Tableau Server에서 흐름을 실행할 수 있도록 만들고 두 번째 키는 Tableau Prep Conductor 노드에 대한 여분의 코어를 추가합니다.모든 제품 키는 [고객 포털](http://customer.tableau.com/)을 통해 제공됩니다.

일반적으로 모든 컴퓨터의 총 코어 수는 Tableau Server 라이선스에서 허용하는 총 코어 수를 초과해서는 안 됩니다.Tableau Server 배포에서 Data Management 제품 키를 활성화하면 특정 수의 Tableau Prep Conductor 코어가 포함됩니다.이 시나리오에서 모든 컴퓨터의 총 코어 수는 Tableau Server 라이선스와 Data Management 라이선스가 함께 허용하는 총 코어 수를 초과해서는 안 됩니다.

이 항목에서는 Tableau Server 라이선스를 통해 라이선스가 있는 코어를 Tableau Server 코어라고 하고, Data Management를 통해 라이선스가 허가된 코어를 Tableau Prep Conductor 코어라고 합니다.

다음은 코어 기반 메트릭에서 라이선스가 적용되는 방식과 관련된 몇 가지 개념입니다.

- 한 노드는 한 가지 유형(Tableau Server 코어 또는 Tableau Prep Conductor 코어)으로만 라이선스가 허가될 수 있습니다.
- Tableau Prep Conductor 코어는 Tableau Prep Conductor 실행 전용으로 사용되는 노드에 적용할 수 있으며 해당 노드의 백그라운더는 흐름 백그라운드 작업만 실행하도록 설정됩니다.이 경우 이 노드의 총 코어 수는 Data Management 라이선스가 허용하는 코어 수를 초과할 수 없습니다.이 노드에 Tableau Prep Conductor, 백그라운더 및 데이터 엔진 이외의 다른 라이선스가 허가된 프로세스가 활성화된 경우 이 노드는 Tableau Server 코어 라이선스를 요구하며 사용합니다.
- 위에서 언급한 것처럼, 백그라운더 노드 역할은 노드에서 사용하는 라이선스에도 영향을 미칩니다.예를 들어 백그라운더 노드 역할이 모든 유형의 작업(기본값)을 실행하도록 설정된 경우 이 노드는 Tableau Server 코어를 통해 라이선스가 허가됩니다.노드 역할에 대한 자세한 내용은 [Tableau Server의 노드 역할](https://help.tableau.com/current/server/ko-kr/server_node_roles.htm)을 참조하십시오.
    
    다음 표와 결정 흐름을 참조하여 노드의 라이선스가 허가되는 방식을 파악하십시오.
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>노드의 프로세스</b></td><td><b>노드의 코어 수가 계산되는 방식</b></td><td><b>노드의 라이선스가 허가되는 방식</b></td></tr><tr><td><p>다음 프로세스 중 하나가 사용되도록 설정된 상태:</p><ul><li>응용 프로그램 서버</li><li>백그라운더(노드 역할은 모든 작업을 실행하도록 설정됨)</li><li>파일 저장소</li><li>데이터 서버</li><li>VizQL 서버</li></ul></td><td>Tableau Server 코어의 총 수</td><td>Tableau Server 코어</td></tr><tr><td><p>다음 프로세스만 사용되도록 설정된 상태:</p><ul><li>Tableau Prep Conductor</li><li>백그라운더(노드 역할은 흐름만 실행하도록 설정됨)</li><li>데이터 엔진</li></ul></td><td><p><span class="mc-variable Variables.DM_sku variable">Data Management</span>를 통해 구매한 Tableau Prep 코어의 총 수</p><p class="note"><b>참고:</b> 사용할 수 있는 Tableau Prep Conductor 코어가 없지만 Tableau Server 코어를 사용할 수 있는 경우 Tableau Server 코어가 사용됩니다.</p></td><td><p><span class="mc-variable Variables.DM_sku variable">Data Management</span>에 포함된 Tableau Prep 코어</p><p class="note"><b>참고:</b> 사용할 수 있는 Tableau Prep Conductor 코어가 없지만 Tableau Server 코어를 사용할 수 있는 경우 Tableau Server 코어가 사용됩니다.</p></td></tr></tbody></table>

![라이선스 의사 결정 흐름](/tableau/current/ko-kr/server-linux/ko-kr/Img/prep_conductor_licensing_flow_chart.png)

라이선스가 허가된 프로세스에 대한 자세한 내용은 [Tableau Server 프로세스](https://help.tableau.com/current/server/ko-kr/processes.htm)를 참조하십시오.

Tableau Server 라이선스에 대한 자세한 내용은 [Tableau Server 라이선스 개요](https://help.tableau.com/current/server/ko-kr/license_server_overview.htm)를 참조하십시오.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e93e6d0f7863c6645f1fd21bba3de3cab0cd5a10cbf9ea25fdddf2563fc9c53d
title: Data Connect로 게시
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/ko-kr/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94dcc7c62ada792f5b276d7d3355e3f5360ababc5774c3cdf4167e03a6beb6c4
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Data Connect로 게시

2025년 9월부터 Tableau Data Connect는 더 이상 신규 배포에 사용할 수 없습니다. 기존 고객은 Data Connect 배포를 [비공개 연결](https://help.tableau.com/current/online/ko-kr/private_connect_migrate_from_bridge.htm) 또는 [Tableau Bridge](https://help.tableau.com/current/online/ko-kr/data_fresh_sync_section.htm)로 마이그레이션하는 것이 좋습니다. Data Connect는 향후 사용 중지됩니다.

Data Connect는 사이트 관리자가 관리하는 제품입니다. 하지만 Tableau Cloud 사이트 내 모든 사용자의 쿼리를 처리할 수 있습니다. 콘텐츠를 게시하는 Creator는 Data Connect를 사용하여 사설망 데이터에 연결할 때 몇 가지 사항을 명심해야 합니다. 해당 항목은 아래에 설명되어 있습니다. Explorer와 Viewer는 Data Connect를 활용하지만, 대부분은 사용 중인지 여부를 알지 못합니다.

## 데이터베이스 연결

Data Connect는 Bridge 클라이언트를 배포하여 데이터베이스 쿼리를 처리합니다. Data Connect에 사용되는 Bridge 클라이언트는 컨테이너용 Linux에서 Tableau Bridge를 개별적으로 배포한 것입니다. 따라서 Data Connect는 컨테이너용 Linux 기반 Tableau Bridge가 지원하는 모든 데이터베이스 커넥터 및 데이터베이스 인증 패턴을 지원합니다. 자세한 내용은 [Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)을 참조하십시오.

Data Connect는 라이브 데이터 원본과 추출 데이터 원본을 모두 지원합니다.

Data Connect는 Linux용으로 구축된 데이터베이스 드라이버만 지원합니다. 드라이버는 사이트 관리자가 Data Connect 설정 중에 구성하는 기본 이미지에 포함되어야 합니다.

## Data Connect를 사용하여 비공개 데이터 쿼리

Data Connect를 사용하여 사설망 데이터에 연결해야 하는 Creator는 Tableau Desktop으로 데이터에 연결하고 Tableau Cloud에 게시하는 것과 [동일한 프로세스를 따릅니다](https://help.tableau.com/current/pro/desktop/ko-kr/basicconnectoverview.htm). Data Connect를 사용하여 데이터를 최신 상태로 유지하려면 두 가지 추가 단계가 필요합니다.

- Data Connect를 설정할 때 사이트 관리자가 풀을 만듭니다. 풀은 Data Connect를 사용할 데이터베이스 도메인을 정의합니다. 해당 데이터베이스 도메인에 대한 쿼리는 Data Connect Bridge 클라이언트로 전송됩니다.
- (게시된 데이터 원본만 해당) 데이터 원본 소유자는 Tableau Cloud에 데이터 원본을 게시한 후 각 데이터 원본에 대해 하나의 추가 동작을 수행해야 Data Connect를 사용할 수 있습니다.

데이터 원본이 게시된 후에는 해당 데이터 원본의 자격 증명을 순환하고 연결 정보의 다른 측면을 업데이트할 수 있습니다. [Bridge 연결 정보 업데이트](https://help.tableau.com/current/online/ko-kr/to_sync_client_settings.htm)를 참조하십시오.

- **내장된 데이터 원본 사용**: Data Connect는 내장된 데이터 원본의 쿼리를 지원합니다. 게시된 데이터 원본을 사용하여 중앙 집중식 데이터 원본을 확장하면 많은 이점이 있습니다. 자세한 내용은 [내장된 데이터 원본 사용](https://help.tableau.com/current/online/ko-kr/to_bridge_eds.htm)을 참조하십시오.
- **새로 고침 일정 설정**: Data Connect를 사용하면 추출된 데이터를 정기적으로 새로 고치도록 예약할 수 있습니다. [사설망 새로 고침 일정 설정](https://help.tableau.com/current/online/ko-kr/to_sync_schedule.htm)을 참조하십시오.
- **이메일 알림 관리**: 사이트 관리자가 이를 사용하도록 설정한 경우 사용자는 소유한 모든 데이터 원본의 새로 고침 실패에 대한 이메일 알림을 받게 됩니다. 데이터 원본에 대한 새로 고침이 Data Connect로 관리되는 경우, 받게 되는 알림의 유형, 알림을 받는 시기 및 구성할 수 있는 알림은 Tableau Cloud 알림과 다릅니다. [Bridge의 이메일 알림 관리](https://help.tableau.com/current/online/ko-kr/to_bridge_eds.htm)를 참조하십시오.

## 개별 쿼리의 오류 문제 해결

개별 작업은 Data Connect Bridge 클라이언트가 처리합니다. 근본적인 원인을 파악하기 위해 필요한 문제 해결 단계는 사용자 시나리오에 따라 달라집니다.

사이트 관리자는 Data Connect에서 제공하는 모든 새로 고침 작업 관련 데이터에 액세스할 수 있습니다. 이 데이터에 액세스하는 방법에 대한 자세한 내용은 [Data Connect 쿼리 상태 모니터링](https://help.tableau.com/current/online/ko-kr/data_connect_admin.htm#Monitori)을 참조하십시오.

관리자 인사이트 작업 성능 데이터 원본은 문제가 동일한 데이터베이스 또는 동일한 Data Connect 에이전트에서 공통적으로 발생하는지 식별하는 데 특히 유용합니다.

노드가 비정상적 상태로 변하는 경우 Bridge 클라이언트와 이들이 실행하는 쿼리가 실패할 수 있습니다. 노드 상태 문제를 해결하려면 [서비스 초기화 및 상태 문제 해결](https://help.tableau.com/current/online/ko-kr/data_connect_admin.htm#Troubles)을 참조하십시오.

### 라이브 쿼리 오류

사용자가 Data Connect를 사용하도록 구성된 라이브 데이터 원본이 있는 대시보드를 열면 라이브 쿼리 오류가 발생합니다. 이러한 오류는 데이터베이스 연결에 문제가 있음을 나타냅니다. 일반적인 문제 해결 단계는 [라이브 쿼리 문제의 원인 식별](https://help.tableau.com/current/online/ko-kr/to_bridge_troubleshoot.htm#livequery)을 참조하십시오.

### 추출 새로 고침 실패

추출 새로 고침이 실패할 경우 데이터 원본 소유자에게 이메일 알림이 전송됩니다. 이러한 이메일 알림에는 문제 해결에 도움이 되는 오류 메시지가 포함되어 있습니다. 데이터 원본 소유자가 작업 관련 문제를 해결하는 방법에 대한 자세한 내용은 [예약된 새로 고침 문제의 원인 식별](https://help.tableau.com/current/online/ko-kr/to_bridge_troubleshoot.htm#refresh)을 참조하십시오.
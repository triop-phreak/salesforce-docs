---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0928101f34a29b72d2d1622ba045fe1f4420f3593da8d624b7f40da9c6f21dca
title: Tableau Bridge 배포
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/blueprint/bp_tableau_bridge.md
canonical_url: https://help.tableau.com/current/blueprint/ko-kr/bp_tableau_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8196ce65da8d27ccc1fb0687aef44d230b54d4d74550e9f9ad194fb52a7f64eb
description: Blueprint guidance on deploying Tableau Bridge to connect Tableau Cloud to private data, with management models.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Bridge 배포

> [!TIP]
> 
> 이 콘텐츠는 조직이 데이터를 사용하여 영향력을 높이는 방법을 분석 및 개선하는 데 도움을 주는 성숙도 프레임워크인 Tableau Blueprint의 일부입니다. 여정을 시작하려면 [평가](https://www.tableau.com/ko-kr/learn/webinars/tableaus-blueprint-self-assessment)를 수행하십시오.

참고: 이 항목의 내용은 Tableau Cloud에만 적용됩니다.

대부분의 회사는 퍼블릭 클라우드 환경(즉, AWS Redshift, Snowflake, Google BiqQuery, Azure Synapse 등), 온프레미스 환경(즉, SQL Servers, Oracle, 파일), 프라이빗 클라우드 환경(VPC)에 데이터가 있는 하이브리드 데이터 아키텍처를 운영합니다. Tableau Bridge는 조직의 비공개 데이터를 사용 가능하게 만들고 최신 상태로 유지하고 Tableau Cloud에서 분석할 준비를 해줍니다. Tableau Bridge는 완전히 온프레미스에 있든 가상 프라이빗 클라우드 내에 있든 상관없이, 네트워크에 있는 컴퓨터에서 실행되는 클라이언트 소프트웨어입니다.

Tableau Bridge는 Tableau Cloud와 함께 사용하기 위해 추가 비용 없이 제공되는 독립 실행형 소프트웨어로, 온프레미스 데이터와 Tableau Cloud 간의 연결을 활성화하도록 방화벽 내에 설치하는 씬 클라이언트입니다. 씬 클라이언트는 Tableau Cloud와 함께 작동하여 암호화된 아웃바운드 연결을 통해 Tableau Cloud가 직접 연결할 수 없는 온프레미스 데이터에 연결된 데이터 원본을 최신 상태로 유지합니다.

Bridge는 수직 및 수평 확장을 지원하도록 설계되었습니다. 대부분의 경우, 조직 내 여러 클라이언트 또는 클라이언트 풀의 설정과 관리를 직접 할 수 있습니다. 각각의 Bridge는 여러 개의 라이브 쿼리와 여러 개의 추출 새로 고침을 동시에 실행할 수 있습니다.

## 관리 모델

조직에서 Bridge를 설정하고 관리하는 데 있어 제약 조건은 없지만, Bridge 배포가 대개 다음 두 가지 표준 관리 모델 중 하나를 따르게 될 것입니다. 사용하는 관리 모델은 Bridge 배포가 지원해야 하는 온프레미스 데이터의 유형에 따라 결정됩니다.

대부분의 경우, Tableau Bridge 관리에 중앙 집중식 모델을 활용할 것을 권장합니다.

- 중앙 집중식 모델은 클라이언트가 풀링된 리소스로 작동한다는 의미로, 사용량과 부하가 분산됩니다. 이를 통해 고객이 Bridge 사용을 쉽게 확장할 수 있습니다.
- 고객의 데이터 원본이 통신이 제한된 여러 네트워크 세그먼트에 걸쳐 있다면, Tableau Cloud와 직접 통신하기 위해 각 세그먼트에 Bridge를 배포해야 하므로 혼합 관리 모델을 활용하는 것이 최선입니다.

## 중앙 집중식 관리

중앙 집중식 관리 모델은 클라이언트의 풀링을 지원하고 관계형 데이터를 최신 상태로 유지하는 데 최적입니다. 클라이언트가 풀링을 위해 구성되어 있으면, 사용 가능한 클라이언트 전체에서 라이브 쿼리와 새로 고침 작업이 병렬로 이루어집니다.

예를 들어 20개의 새로 고침이 있어 실행 중이고 사용 가능한 클라이언트가 5개 있는 경우, 각 클라이언트에 각각 4개의 새로 고침 작업을 실행하도록 할당될 것으로 예상할 수 있습니다.

이 모델을 사용하는 것은 다음과 같은 뜻입니다.

- 사이트 관리자는 필요에 따라 Bridge 클라이언트를 설치하고 제거할 수 있습니다.
- 데이터 원본 소유자라면 다음이 가능합니다.
    - Bridge가 필요한지를 감지하는 중단 없는 게시 워크플로우가 있습니다.
    - Tableau Cloud에서 직접 데이터베이스 자격 증명을 편집하거나 업데이트합니다.
- 권장 일정을 사용하여 직접 Tableau Cloud에서 새로 고침 일정을 예약합니다.
- 파일 데이터의 경우, 중앙 집중식 관리를 통해 조직 전체에서 사용 가능한 데이터(예: 네트워크 공유의 파일)에 액세스할 수 있습니다. 파일이 특정 컴퓨터에서만 사용할 수 있는 경우, 다음 섹션을 참조하십시오.

## 혼합 관리

네트워크에서 사용 가능한 데이터와 개별 컴퓨터에서만 사용할 수 있는 파일 데이터에 연결하는 데이터 원본에 대한 연결을 Bridge가 용이하게 해주는 경우 혼합 관리 모델이 필요합니다. 이 모델을 사용하면 중앙 집중식 관리 모델의 이점 외에도, 파일 데이터를 지원하기 위해 '명명'되거나 지정된 클라이언트를 따로 관리해야 합니다.

이 모델을 사용하는 것은 다음과 같은 뜻입니다.

- 새로 고침 일정을 예약할 때, 파일 데이터에 연결하는 데이터 원본을 특정 클라이언트에 할당해야 합니다. 새로 고침 일정을 예약할 때, 데이터 원본 소유자가 같은 Tableau Cloud 계정으로 그 클라이언트에 로그인했다면 그 클라이언트는 데이터 원본 소유자에게만 보입니다.
- 파일 데이터에 연결하는 데이터 원본에 대한 새로 고침은 한 번에 하나만 실행할 수 있습니다. 새로 고침이 동시에 일어나도록 할 필요가 있으면 더 많은 처리량 지원을 위해 '명명된' 클라이언트를 추가로 지정해 보십시오.
- 사이트 관리자로서 클라이언트의 소유권을 유지하고 싶으면 그 특정 클라이언트에 할당된 데이터 원본도 소유해야 합니다.

Tableau Bridge 배포를 위한 주요 고려 사항:

- 사이트 관리자가 배포를 계획할 때 사용자가 연결하는 데이터의 종류, 사용자가 사용하는 연결의 유형, 이러한 연결 유형이 데이터 원본 관리 방식에 미치는 영향을 파악하는 것이 중요합니다. 자세한 내용은 Tableau Bridge와의 연결 주제를 참조하십시오.
- Bridge를 실행 중인 가상 환경에 대한 하드웨어 가이드라인을 알아야 합니다. 자세한 내용은 Tableau Bridge에 권장되는 하드웨어 주제를 참조하십시오.
- 최신 보안 및 기능 업데이트를 이용하려면 항상 Tableau Bridge 릴리스 페이지에서 Bridge 클라이언트의 최신 버전을 설치하십시오. 자세한 내용은 Bridge 설치 항목을 참조하십시오.
- Bridge 설치와 설정은 간단합니다. 하지만 배포를 계속 진행하기 전에 수행해야 하는 몇 가지 추가 단계가 있습니다. 자세한 내용은 Bridge 배포 주제를 참조하십시오.
- 동시성 용량을 사용해 조직을 위해 배포할 Tableau Bridge의 수를 결정합니다. 모범 사례로서, 하나의 Bridge 또는 가상 컴퓨터가 예기치 않게 다운되는 경우를 대비해 필요한 Tableau Bridge 수보다 하나 더 많게 설치할 것을 권장합니다. 자세한 내용은 풀링 용량 주제를 참조하십시오.

자세한 내용은 다음을 참조하십시오.

- [Tableau Bridge 홈페이지](https://help.tableau.com/current/online/ko-kr/data_fresh_sync_section.htm)
- [Tableau Bridge로 시작하기](https://help.tableau.com/current/online/ko-kr/qs_refresh_local_data.htm)
- [Bridge 배포 계획](https://help.tableau.com/current/online/ko-kr/to_bridge_scale.htm)
- [Tableau Bridge와의 연결](https://help.tableau.com/current/online/ko-kr/to_sync_local_data.htm)
- [Tableau Bridge 보안](https://help.tableau.com/current/online/ko-kr/to_bridge_security.htm)
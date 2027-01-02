---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 040c1db3ffa16111b82e77c74a61940e0af69c3d8e323088d5326322f17806fb
title: Data Management 라이선스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/ko-kr/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87370e350fbe99f2baf26b8be1ba53d38bdc2d2f31d6fc61f42950ad95497a81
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

## Tableau Prep Conductor

Enterprise, Cloud+ 또는 Tableau+ Bundle 라이선스를 구매하면 Tableau Cloud 사이트에서 Prep Conductor의 사용이 자동으로 설정됩니다.자세한 내용은 [Tableau Cloud 사이트에서 Tableau Prep Conductor 사용](https://help.tableau.com/current/online/ko-kr/prep_conductor_configure_online.htm)을 참조하십시오.

- Tableau Cloud에서 Tableau Prep Conductor를 사용하려면 하나 이상의 리소스 블록이 필요합니다.리소스 블록에 대해 자세히 알아보려면 [리소스 블록](https://help.tableau.com/current/online/ko-kr/to_resource_blocks.htm)을 참조하십시오.
- Data Management가 활성화되고 사용하도록 설정된 경우 Tableau Server 또는 Tableau Cloud에서 흐름을 예약하고 흐름을 모니터링할 수 있습니다.
- Data Management가 제거 또는 비활성화되거나 Data Management 라이선스가 만료된 경우 흐름을 예약하는 기능을 사용할 수 없습니다.
- Tableau Server 또는 Tableau Cloud 라이선스가 여전히 활성화되어 있고 유효한 경우 Tableau Server REST API를 사용하여 흐름을 다운로드할 수 있습니다.자세한 내용은 [흐름 메서드(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_flow.htm)를 참조하십시오.

## Tableau Catalog

Enterprise, Cloud+ 또는 Tableau+ Bundle 라이선스를 구매하면 Catalog의 사용이 자동으로 설정됩니다.사이트가 Standard에서 업그레이드된 경우 사이트 관리자가 한 번은 Catalog의 사용을 설정해야 합니다.자세한 내용은 [Tableau Catalog 사용](https://help.tableau.com/current/online/ko-kr/dm_catalog_enable.htm)을 참조하십시오.

Data Management가 활성화되어 있고 사용하도록 설정된 경우 Tableau Catalog를 사용하여 데이터를 검색하고, 데이터 자산을 조정하고, 영향 분석을 수행하고, Tableau 콘텐츠에 사용된 데이터 계보를 추적할 수 있습니다.

Data Management가 제거되거나 비활성화되거나 라이선스가 만료되면 Catalog 관련 정보가 삭제되고 메타데이터 API에 대한 액세스 권한이 제거됩니다.

## 가상 연결 및 데이터 정책

Enterprise, Cloud+ 또는 Tableau+ Bundle 라이선스를 구매하면 Tableau Cloud 사이트에서 가상 연결 및 데이터 정책의 사용이 자동으로 설정됩니다.

- Data Management가 활성 상태이고 사용되도록 설정되면 가상 연결을 사용하여 데이터에 대한 중앙 액세스 지점을 제공하는 공유 가능한 리소스를 만들 수 있습니다.또한 중앙 집중식 행 수준 보안을 사용하여 사용자 데이터를 필터링할 수 있는 데이터 정책도 만들 수 있습니다.
- Data Management가 제거 또는 비활성화되거나 라이선스가 만료된 경우 정보는 서버에 유지되지만 액세스할 수 없게 됩니다.
- Data Management를 다시 활성화하면 정보가 서버에 복원되고 액세스할 수 있게 됩니다.

## 이 섹션의 다른 문서
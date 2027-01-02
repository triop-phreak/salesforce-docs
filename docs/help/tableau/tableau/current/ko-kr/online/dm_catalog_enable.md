---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d162ee2367e856f931d267c9d22d45d42cd36bf0de3a2b3dcfc8908f93b0eb41
title: Tableau Catalog 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/ko-kr/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b53e5ab6424f70a1e736e875109632c8010a0f16924b207eaa7a4e31415bc04a
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Catalog 사용

[Tableau Catalog](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm)는 통합 문서, 데이터 원본, 시트, 메트릭 및 흐름을 포함하여 Tableau Cloud 사이트 또는 Tableau Server에 있는 모든 콘텐츠를 검색하고 인덱싱합니다.(레거시 메트릭 기능은 Tableau Cloud 2024년 2월에 사용 중지되었고 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하십시오.) 인덱싱은 콘텐츠에 대한 정보 또는 메타데이터라고 하는 콘텐츠의 스키마 및 계보에 대한 정보를 수집하는 데 사용됩니다.그런 다음 Catalog는 메타데이터에서 Tableau Cloud 사이트 또는 Tableau Server의 콘텐츠에 사용되는 모든 데이터베이스, 파일 및 테이블을 식별합니다.

Catalog는 Data Management 라이선스로 사용할 수 있습니다.자세한 내용은 [Data Management 정보](https://help.tableau.com/current/online/ko-kr/dm_overview.htm)를 참조하십시오.

Catalog뿐만 아니라 [Tableau Metadata API](https://help.tableau.com/current/api/metadata_api/ko-kr/index.html) 및 Tableau REST API에서도 [메타데이터 메서드(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_metadata.htm)를 사용하여 콘텐츠의 메타데이터에 액세스할 수 있습니다.

## Tableau Cloud의 Catalog

Tableau Cloud 사이트에 Data Management가 있는 경우 Catalog는 자동으로 사용하도록 설정됩니다.

Tableau Cloud Standard를 보유하고 있으며 Data Management가 포함된 버전으로 업그레이드하는 경우 사이트 관리자가 한 번은 Catalog를 사용하도록 설정해야 합니다.

1. 관리자 자격 증명을 사용하여 Tableau Cloud에 로그인합니다.
2. 왼쪽 탐색 패널에서 설정을 클릭합니다.
3. 일반 탭의 Tableau Catalog에서 Tableau Catalog 설정 확인란을 선택합니다.

Tableau Cloud 사이트에 Data Management가 있는 경우, Tableau Cloud 사이트에 존재하는 콘텐츠가 인덱싱됩니다.콘텐츠를 인덱싱하는 데 걸리는 시간은 보유한 콘텐츠의 양에 따라 달라집니다.콘텐츠 초기 인덱싱이 완료된 후 Catalog는 새로 게시된 콘텐츠 및 기타 자산 변경 사항을 모니터링하고 백그라운드에서 인덱싱을 계속 수행합니다.

사이트가 Standard로 다운그레이드되는 경우 Catalog가 해제됩니다.

## Catalog 문제 해결

Catalog를 사용할 때 관리자 또는 사용자에게 다음 문제 중 하나가 발생할 수 있습니다.

#### 시간 초과 제한 및 노드 제한 초과됨 메시지

많은 수의 결과를 반환해야 하는 Catalog 작업이 시스템 리소스를 모두 차지하게 만들지 않으려면 Catalog가 시간 초과 및 노드 제한을 모두 구현해야 합니다.

- **시간 초과 제한**
    
    Catalog의 작업이 시간 초과 제한에 도달하면 관리자와 사용자에게 다음 메시지가 표시됩니다.
    
    “_Showing partial results, Request time limit exceeded.Try again later.(부분 결과를 표시하는 중입니다. 요청 시간 제한이 초과되었습니다. 나중에 다시 시도하십시오.)_” 또는 TIME\_LIMIT\_EXCEEDED
- **노드 제한**
    
    Catalog의 작업이 노드 제한에 도달하면 관리자와 사용자에게 다음 메시지가 표시됩니다.
    
    NODE\_LIMIT\_EXCEEDED
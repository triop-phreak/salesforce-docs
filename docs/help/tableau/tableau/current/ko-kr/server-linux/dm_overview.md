---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3bfa765a326f266260b116a9883340123a85def9a969bbf94ecaf6327454416
title: Data Management 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c4017787aa289c2dfabd3fb3eea6c25da634f150e22864f45461dab1bfbbbdd
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Data Management 정보

**중요:** 2024년 9월 16일부터 Data Management는 더 이상 독립 Add-On 옵션으로 사용할 수 없습니다. Data Management 기능은 이전에 Data Management를 구매한 경우에만 사용할 수 있으며, Tableau Enterprise, Tableau Cloud+ 또는 Tableau+ Bundle(Tableau Cloud에 사용 가능) 또는 Tableau Enterprise 또는 Tableau Server+(Tableau Server에 사용 가능)와 같은 특정 라이선스 버전을 구매한 경우에만 사용할 수 있습니다.

Data Management는 Tableau Server 또는 Tableau Cloud 환경에서 Tableau 콘텐츠 및 데이터 자산을 관리할 때 도움이 되는 기능을 모은 것입니다.

Tableau Server 2019.1 및 Tableau Cloud 2019.3부터 Tableau Prep Conductor를 사용하여 흐름을 예약하고 모니터링할 수 있습니다.

Tableau 2019.3부터는 Tableau Catalog가 Data Management에 포함됩니다. 따라서 데이터 관리 공간에서 다양한 추가 기능을 사용할 수 있습니다.Tableau Catalog를 사용하면 데이터를 검색하고, 데이터 자산을 큐레이션하고, 데이터 품질을 알리고, 영향 분석을 수행하고, Tableau 콘텐츠의 계보를 추적할 수 있습니다.

Tableau 2021.4부터 Data Management에 가상 연결 및 데이터 정책이라는 추가 거버넌스 및 보안 기능이 추가됩니다.가상 연결 에디터를 사용하여 다음을 만들 수 있습니다.

- 데이터에 대한 공유 가능한 중앙 액세스 지점을 제공하는 가상 연결
- 연결 수준에서 행 수준 보안을 적용하는 데이터 정책

## Data Management 기능

다음 표에는 Tableau Catalog, Tableau Prep Conductor, 가상 연결 및 데이터 정책을 포함한 Data Management의 기능이 나열되어 있습니다.

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>기능</strong></th><th colspan="2">설명</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/ko-kr/dm_perms_assets.htm#perms" class="xref">메타데이터에 대한 사용 권한</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span>를 사용하면 외부 자산을 보고 관리할 수 있는 사용자와 사용 권한을 설정하여 계보를 통해 표시되는 메타데이터를 제어할 수 있습니다.</td></tr><tr><td>연결 성능 확장 - 데이터 검색</td><td colspan="2">웹에서 작성하든지, 아니면 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/examples_tableauserver.htm" target="_blank">Tableau Desktop</a>에서 작성하든지, 이제 <a href="https://help.tableau.com/current/server/ko-kr/creator_connect.htm" target="_blank">Tableau Server</a> 또는 <a href="https://help.tableau.com/current/online/ko-kr/creator_connect.htm" target="_blank">Tableau Cloud</a> 사이트의 게시된 데이터 원본 및 통합 문서에서 사용하는 특정 데이터베이스 및 테이블을 검색하고 연결할 수 있습니다.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/search.htm">확장된 검색</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span>에서 열, 데이터베이스 및 테이블을 기반으로 한 결과를 포함하도록 검색이 확장됩니다.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/tags.htm" target="_blank">외부 자산 태그 지정</a></td><td colspan="2">태그를 사용하여 Tableau Server 및 Tableau Cloud의 항목을 분류하여 사용자가 외부 자산(데이터베이스, 파일, 테이블 및 열)을 필터링하는 데 도움을 줄 수 있습니다.</td></tr><tr><td><a href="https://help.tableau.com/current/server/ko-kr/datasource_certified.htm" target="_blank">데이터베이스 및 테이블 인증</a></td><td colspan="2">데이터베이스 및 테이블을 인증하여 설정된 표준을 충족하는 신뢰할 수 있는 데이터를 쉽게 찾을 수 있도록 지원합니다.</td></tr><tr><td><a href="https://help.tableau.com/current/server/ko-kr/dm_dqw.htm">데이터 품질 경고 설정</a></td><td colspan="2">사용자에게 오래되거나 사용 중단된 데이터와 같은 데이터 품질 문제를 알리도록 경고를 설정할 수 있습니다.</td></tr><tr><td><a href="https://help.tableau.com/current/server/ko-kr/dm_lineage.htm" target="_blank">계보 및 영향 분석</a></td><td colspan="2">계보 도구는 데이터의 출처를 추적합니다.이 도구를 사용하여 데이터 변경의 영향을 분석하고, 영향을 받을 수 있는 사용자를 식별하고, 통합 문서, 데이터 원본 또는 흐름의 소유자나 데이터베이스 또는 테이블의 연락처로 데이터 관련 업데이트에 대한 <a href="https://help.tableau.com/current/server/ko-kr/dm_lineage.htm#email" target="_blank">이메일</a>을 보낼 수 있습니다.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">데이터 세부 정보</a></td><td colspan="2">사용된 데이터에 대한 정보를 확인하여 게시된 비주얼리제이션을 보다 정확하게 이해할 수 있도록 지원합니다.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm#add-or-edit-descriptions">자산에 설명 추가</a></td><td colspan="2">데이터베이스, 테이블 및 열에 설명을 추가하여 사용자가 원하는 데이터를 더 쉽게 찾을 수 있도록 도와줍니다.</td></tr><tr><td rowspan="3">개발자 리소스</td><td><a href="https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_metadata.htm" target="_blank">Tableau REST API 메타데이터 메서드</a></td><td>프로그래밍 방식으로 외부 자산을 추가, 업데이트 및 제거하고 Tableau 콘텐츠 및 외부 자산에 설명과 같은 여분의 메타데이터를 추가합니다.</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/ko-kr/index.html" target="_blank">Tableau Metadata API</a></td><td><p>Tableau Server 또는 Tableau Cloud에 게시된 콘텐츠의 메타데이터를 프로그래밍 방식으로 쿼리합니다.Tableau Server REST API의 <a href="https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_metadata.htm" target="_blank">메타데이터 메서드</a>를 사용하여 특정 메타데이터를 프로그래밍 방식으로 업데이트합니다.</p><p>(참고: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>에서 메타데이터 API에 액세스하려면 <span class="mc-variable Variables.DM_sku variable">Data Management</span>가 필요하지만 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>에서는 필요하지 않습니다.이 요구 사항은 Tableau Cloud 2026년 10월부터 적용되었습니다.해당 시점에 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 없이 메타데이터 API를 사용하고 있었다면 2027년 6월까지 계속 사용할 수 있습니다.)</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/ko-kr/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>GraphiQL이라는 브라우저 내 대화형 툴을 사용하여 Metadata API 스키마에 대한 쿼리를 탐색하고 테스트하십시오.</p><p>(참고: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>에서 GraphiQL에 액세스하려면 <span class="mc-variable Variables.DM_sku variable">Data Management</span>가 필요하지만 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>에서는 필요하지 않습니다.이 요구 사항은 Tableau Cloud 2026년 10월부터 적용되었습니다.해당 시점에 <span class="mc-variable Variables.DM_sku variable">Data Management</span> 없이 메타데이터 API를 사용하고 있었다면 2027년 6월까지 계속 사용할 수 있습니다.)</p></td></tr></tbody></table>

### Tableau Prep Conductor

| 기능 | 설명 |
| --- | --- |
| 흐름 작업 예약([Tableau Cloud](https://help.tableau.com/current/online/ko-kr/prep_conductor_online_schedule_flow_task.htm) 또는 [Tableau Server](https://help.tableau.com/current/server/ko-kr/prep_conductor_schedule_flow_task.htm) 도움말 참조) | 예약된 흐름 작업을 만들어 흐름을 특정 시간에 실행하거나 반복적으로 실행할 수 있습니다. |
| [흐름 상태 및 성능 모니터링](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_monitor_flow.htm) | 사이트 또는 서버 수준에서 흐름 실패 시 이메일 알림을 설정하고, 일시 중단된 흐름 작업을 보고 재시작하고, 오류 및 알림을 봅니다. |
| [흐름에 대한 관리 뷰](https://help.tableau.com/current/server-linux/ko-kr/prep_conductor_admin_views.htm) | 관리 뷰를 사용하여 흐름과 관련된 활동, 성능 기록 및 서버 또는 사이트 수준에서 사용된 디스크 공간을 모니터링할 수 있습니다. |
| Tableau REST API - [흐름 메서드(영문)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_flow.htm) | 프로그래밍 방식으로 흐름을 예약합니다. |

### 가상 연결 및 데이터 정책

| 기능 | 설명 |
| --- | --- |
| [가상 연결 만들기](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_create_conn.htm) | 큐레이팅된 데이터에 대한 공유 및 재사용 가능한 연결을 만들 수 있는 Tableau 콘텐츠 유형입니다. |
| [행 수준 보안에 대한 데이터 정책 만들기](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_create_rlspolicy.htm) | 가상 연결 에디터를 사용하여 연결 수준에서 데이터에 행 수준 보안을 적용하는 정책 조건이 포함된 데이터 정책을 만듭니다. |
| [사용자로 미리 보기를 통해 행 수준 보안 테스트](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_test_preview.htm) | 사용자로 미리 보기를 통해 데이터 정책을 테스트하여 사용자에게 해당하는 데이터만 표시되는지 확인합니다. |
| [가상 연결에 대한 추출 새로 고침 예약](https://help.tableau.com/current/server-linux/ko-kr/dm_vconn_extract.htm) | 연결의 테이블에 대한 추출 새로 고침 일정을 만들어 해당 가상 연결을 사용하는 모든 콘텐츠의 데이터를 최신 상태로 유지합니다. |

## 이 섹션의 다른 문서
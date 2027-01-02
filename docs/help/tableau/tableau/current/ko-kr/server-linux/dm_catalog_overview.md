---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f82ed802bee4354d22a4bfd7ed8672490b530f090ff672d16fce43f63d06d3a5
title: Tableau Catalog 정보
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/dm_catalog_overview.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/dm_catalog_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5fe4e15bf1291be12418cb1076a98a0d7c43e53bd36bf3b308c1e7a8bb61efd
description: Overview of Tableau Catalog for data discovery, lineage, and curation across your site.
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Catalog 정보

> [!WARNING]
> 
> 2025년 10월 14일 기준으로 Data Cloud의 브랜드가 Data 360으로 변경되었습니다. 전환하는 과정에서 응용 프로그램 및 설명서에서 Data Cloud를 언급한 내용이 나타날 수도 있습니다. 이름만 새롭게 변경될 뿐, 기능과 내용은 변경되지 않습니다.

데이터의 볼륨, 형식 및 중요도가 증가하고 있기 때문에 환경이 더욱 복잡해지고 있습니다.데이터가 급속도로 변화함에 따라 데이터 자체만이 아니라 이러한 복잡한 환경에서 데이터가 어떻게 사용되고 있는지를 추적하기가 어려울 수 있습니다.이와 동시에 더 많은 사용자가 더 많은 장소에서 더 많은 데이터에 액세스해야 하며 사용자가 올바른 데이터를 찾기가 어렵습니다.결과적으로, 사용자들이 올바른 원본을 사용하고 있는지 또는 최신 원본인지 여부에 의문을 가지기 때문에 데이터에 대한 신뢰가 떨어집니다.

Tableau Catalog는 계보, 영향 분석, 데이터 사전, 데이터 품질 경고 및 검색과 같은 기능을 Tableau 응용 프로그램에 통합하여 이러한 문제를 독립 실행형 카탈로그와 다르게 해결할 수 있도록 도와줍니다.또한 IT 사용자와 최종 사용자 모두에게 중점을 두므로 Tableau Server 또는 Tableau Cloud를 사용하는 모든 사용자에게 데이터에 대한 더 높은 신뢰도와 가시성을 주며 더 많은 검색 기능을 사용할 수 있게 합니다.Tableau Catalog는 조직에서 사용하는 Tableau 콘텐츠에서 카탈로그를 구축하며 다음과 같은 포괄적인 기능을 지원합니다.

- **영향 분석 및 계보**.
    - 자신이 관리하는 테이블 또는 데이터 원본의 특정 열이나 필드에 종속된 통합 문서 및 기타 Tableau 콘텐츠를 확인할 수 있습니다.데이터를 변경해야 하는 경우에는 이메일을 사용하여 영향을 받는 Tableau 작성자에게 알릴 수 있습니다.
    - 통합 문서 작성자는 계보를 사용하여 통합 문서가 종속된 필드를 추적할 수 있습니다.
    - 사용자는 Tableau 비주얼리제이션을 사용할 때 뷰를 만드는 데 사용된 데이터를 가져온 위치를 확인할 수 있습니다.
- **큐레이션 및 신뢰 관계**.데이터 스튜어드는 사용자가 올바른 데이터를 찾을 수 있도록 설명 및 인증과 같은 도움이 되는 메타데이터를 추가할 수 있습니다.또한 데이터 품질 경고를 설정하고, 데이터 세부 정보 패널에서 데이터 세부 정보를 보고, 자산을 인증하고, 카탈로그에서 자산을 제거할 수 있습니다.
- **데이터 검색**.Tableau Desktop 또는 Tableau 웹 작성에서 Tableau Catalog를 사용하여 Tableau에서 분석할 데이터베이스, 테이블, 데이터 원본 및 가상 연결을 검색하고 검색 결과에서 원하는 항목에 연결할 수 있습니다.

2019.3부터 Tableau Server 및 Tableau Cloud용 Data Management의 일부로 Tableau Catalog를 사용할 수 있습니다.제품 키가 활성 상태이고 사용하도록 설정된 경우 위에 설명된 카탈로그 기능이 사용 중인 제품에 통합되므로 데이터를 찾은 제품에서 직접 데이터로 작업할 수 있습니다.

## Tableau Catalog 작동 방식

Tableau Catalog는 사이트의 모든 콘텐츠(통합 문서, 데이터 원본, 시트, 가상 연결 및 흐름)를 검색하고 인덱싱하여 콘텐츠에 대한 메타데이터를 수집합니다.메타데이터에서 외부 자산(데이터베이스, 테이블 및 기타 개체)이 식별됩니다.콘텐츠와 외부 자산 간의 관계에 대한 정보를 사용하여 Tableau는 콘텐츠 및 외부 자산의 계보를 표시할 수 있습니다.또한 Tableau Catalog를 통해 사용자가 Tableau Server 또는 Tableau Cloud를 사용하여 외부 자산에 연결할 수 있습니다.

사이트 사용자는 콘텐츠를 게시 또는 삭제하거나 데이터 품질 경고 또는 인증을 연결하거나 사이트의 콘텐츠 또는 메타데이터를 변경하는 모든 작업을 수행할 수 있습니다. 그러면 Tableau Catalog가 정보를 적절히 업데이트합니다.

Tableau Catalog를 사용하여 조직의 데이터 거버넌스를 지원하는 방법에 대한 자세한 내용은 Tableau Blueprint 도움말에서 [Tableau의 거버넌스](https://help.tableau.com/current/blueprint/ko-kr/bp_governance_in_tableau.htm)를 참조하십시오.

## 주요 Tableau Catalog 용어

- 메타데이터- 데이터에 대한 정보입니다.
- Tableau 콘텐츠 - 통합 문서, 데이터 원본, 가상 연결, 흐름 등 Tableau에서 만드는 콘텐츠입니다.
- 외부 자산 - Tableau Server 또는 Tableau Cloud에 게시된 데이터베이스(데이터 파일 포함) 및 테이블(테이블 형식 개체 포함)이며, Tableau 콘텐츠에 사용됩니다.

## Tableau Catalog 라이선스

Tableau Catalog 라이선스는 Data Management를 통해 부여됩니다.Data Management 라이선스 작동 방식에 대한 자세한 내용은 [Data Management 라이선스](https://help.tableau.com/current/server-linux/ko-kr/dm_license.htm)를 참조하십시오.

## Tableau Catalog 사용

Data Management 기능이 있는 라이선스가 Tableau Server 또는 Tableau Cloud에 부여된 후 다음 작업 중 하나를 수행하여 Tableau Catalog를 사용하도록 설정할 수 있습니다.

- **Tableau Cloud의 경우** 사이트가 Standard에서 업그레이드된 경우가 아니면 별도의 작업이 필요하지 않습니다.Tableau Catalog는 기본적으로 켜지고 파생된 사용 권한을 사용하도록 구성되며 즉시 사용할 수 있습니다.사이트가 Standard에서 업그레이드된 경우 사이트 관리자가 먼저 Catalog의 사용을 설정해야 합니다.자세한 내용은 [Tableau Catalog 사용](https://help.tableau.com/current/server-linux/ko-kr/dm_catalog_enable.htm)을 참조하십시오.파생된 사용 권한에 대한 자세한 내용은 [메타데이터에 대한 사용 권한](https://help.tableau.com/current/server-linux/ko-kr/dm_perms_assets.htm#perms) 항목을 참조하십시오.
- **Tableau Server의 경우** 먼저 Server 관리자가 `tsm maintenance metadata-services` 명령을 사용하여 Tableau Metadata API를 사용하도록 설정해야 합니다.자세한 내용은 [Tableau Catalog 사용](https://help.tableau.com/current/server-linux/ko-kr/dm_catalog_enable.htm)을 참조하십시오.
    
    Metadata API를 사용하도록 설정하면 Tableau Catalog는 기본적으로 켜지고 파생된 사용 권한을 사용하도록 구성되며 즉시 사용할 수 있습니다.파생된 사용 권한에 대한 자세한 내용은 [메타데이터에 대한 사용 권한](https://help.tableau.com/current/server-linux/ko-kr/dm_perms_assets.htm#perms) 항목을 참조하십시오.

## 특징 및 기능

Tableau Catalog에서 사용할 수 있는 기능에 대해 자세히 알아보려면 다음 도움말 문서를 참조하십시오.

### 데이터 검색

- Tableau Desktop에서 연결 패널의 데이터 검색 아래에서 Tableau Server를 선택하고 [Tableau Server 또는 Tableau Cloud를 사용하여 데이터에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/examples_tableauserver.htm)합니다.Tableau Catalog를 사용하도록 설정하면 게시된 데이터 원본을 검색하여 연결할 수 있을 뿐만 아니라 Tableau Server 또는 Tableau Cloud 사이트의 게시된 데이터 원본 및 통합 문서에서 사용하는 특정 데이터베이스, 테이블 및 개체를 검색하고 연결할 수 있게 됩니다.
- Tableau Catalog를 사용하도록 설정한 경우 열, 데이터베이스, 테이블 및 개체에 기반한 결과를 포함하도록 [검색](https://help.tableau.com/current/pro/desktop/ko-kr/search.htm)이 확장됩니다.
- 웹에서 작성하는 경우 게시된 데이터 원본에 연결할 수 있을 뿐 아니라 [데이터베이스 및 테이블에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets)할 수도 있습니다.
- 웹에서 Tableau Prep을 사용하는 경우 데이터베이스 및 테이블과 같은 [외부 자산을 기반으로 새 흐름을 만들 수 있습니다](https://help.tableau.com/current/prep/ko-kr/prep_startflow.htm#start-a-new-flow).
- [Salesforce Data Cloud에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/examples_data_cloud.htm)하면 Tableau Catalog에 내장된 기본 Data Cloud 개체에 대한 지원이 표시됩니다.DLO(데이터 레이크 개체), DMO(데이터 모델 개체) 및 계산된 인사이트는 검색, 연결 및 계보 페이지에서 구분되어 표시되므로 검색, 연결 및 재사용이 더 간단해집니다.

### 큐레이션 및 신뢰 관계

- 사용자가 신뢰할 수 있는 권장 데이터를 쉽게 찾을 수 있도록 [데이터 자산을 인증](https://help.tableau.com/current/server/ko-kr/datasource_certified.htm)합니다.
- [데이터 품질 경고](https://help.tableau.com/current/server/ko-kr/dm_dqw.htm)를 설정하여 사용자에게 오래되거나 사용 중단된 데이터와 같은 데이터 품질 문제를 알립니다.
- [민감도 레이블](https://help.tableau.com/current/server/ko-kr/dm_labels_sensitivity.htm)을 추가하여 사용자에게 신중하게 처리해야 하는 데이터에 대해 경고합니다.
- [사용자 지정 레이블](https://help.tableau.com/current/server/ko-kr/dm_labels_custom_categories.htm)을 추가하여 조직의 필요에 맞는 방식으로 데이터를 분류합니다.
- [데이터 레이블 관리](https://help.tableau.com/current/server/ko-kr/dm_labels_manage.htm)를 통해 사용자가 사용할 수 있는 레이블 이름 및 범주를 확장합니다.
- 사용자가 외부 자산을 필터링할 수 있도록 [태그](https://help.tableau.com/current/pro/desktop/ko-kr/tags.htm)를 사용하여 Tableau Server 및 Tableau Cloud에서 항목을 분류합니다.
- [데이터 세부 정보](https://help.tableau.com/current/pro/desktop/ko-kr/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) 탭을 사용하여 사용된 데이터에 대한 정보를 확인하면 게시된 비주얼리제이션을 보다 정확하게 이해할 수 있습니다.
- 데이터베이스, 테이블 및 열에 [설명을 추가](https://help.tableau.com/current/pro/desktop/ko-kr/qs_content_page.htm#add-or-edit-descriptions)하면 사용자가 원하는 데이터를 더 쉽게 찾을 수 있습니다.

### 계보 및 영향 분석

- [계보](https://help.tableau.com/current/server/ko-kr/dm_lineage.htm)를 사용하여 데이터의 출처를 추적하고 데이터 변경의 영향을 분석하고 영향을 받는 사용자를 식별합니다.
- 통합 문서, 데이터 원본 또는 흐름의 소유자에게 데이터 관련 업데이트에 대한 [이메일](https://help.tableau.com/current/server/ko-kr/dm_lineage.htm#email)을 보냅니다.데이터베이스, 테이블 또는 개체 연락처에 대해서도 동일한 작업을 수행합니다.

### 개발자 리소스

Tableau REST API의 메타데이터 메서드를 사용하여 프로그래밍 방식으로 특정 메타데이터를 업데이트할 수 있습니다.메타데이터 메서드에 대한 자세한 내용은 Tableau Server REST API에서 [메타데이터 메서드(영어)](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_metadata.htm)를 참조하십시오.

REST API 외에도, [Tableau Metadata API](https://help.tableau.com/current/api/metadata_api/ko-kr/index.html)를 사용하여 Tableau Server 또는 Tableau Cloud에 게시된 콘텐츠의 메타데이터를 프로그래밍 방식으로 쿼리할 수 있습니다.Metadata API는 빠르고 유연하며 메타데이터와 해당 구조 간의 관계에 대한 특정 정보를 찾으려고 할 때 특히 유용합니다.[GraphiQL](https://help.tableau.com/current/api/metadata_api/ko-kr/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql)이라는 브라우저 내 대화형 툴을 사용하여 Metadata API에 대한 쿼리를 탐색하고 테스트하십시오.

(참고: Tableau Cloud에서 메타데이터 API 및 GraphiQL에 액세스하려면 Data Management가 필요하지만 Tableau Server에서는 필요하지 않습니다.이 요구 사항은 Tableau Cloud 2026년 10월부터 적용되었습니다.해당 시점에 Data Management 없이 메타데이터 API를 사용하고 있었다면 2027년 6월까지 계속 사용할 수 있습니다.)
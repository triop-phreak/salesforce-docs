---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80eedbc9e8e2844cf2b3c5f68196eb6298c8bcce24d00c82decbb16d431a18b4
title: 태그 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/tags.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/tags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b0792c16b6f161d89650837f1018c5c2a1102ffe0b5616435aea27895ac090a
description: Use tags to categorize and find content on Tableau Server and Tableau Cloud.
products:
  - Tableau Server
  - Tableau Cloud
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 태그 사용

태그는 Tableau Server 및 Tableau Cloud에서 항목에 추가하여 항목을 분류할 수 있는 키워드입니다. 태그가 있으면 사용자가 Tableau 콘텐츠(통합 문서, 뷰, 메트릭, 데이터 원본 및 흐름)를 쉽게 찾고 필터링할 수 있으며 Tableau Catalog가 있으면 외부 자산(데이터베이스, 파일 및 테이블)을 찾고 필터링할 수 있습니다. (레거시 메트릭 기능은 Tableau Cloud 2024년 2월에 사용 중지되었고 Tableau Server 버전 2024.2에서 사용 중지되었습니다. 자세한 내용은 [메트릭 만들기 및 문제 해결(사용 중지)](https://help.tableau.com/current/online/ko-kr/metrics_create.htm)을 참조하십시오.)

Explorer 또는 Creator 사이트 역할인 경우 태그를 추가하고 추가한 태그를 삭제할 수 있습니다. 작성자도 Tableau Desktop 또는 Tableau Prep에서 Tableau 사이트에 게시할 때 콘텐츠에 태그를 추가할 수 있습니다.

**참고:** 프로젝트, 데이터 역할 또는 데이터에 질문(Ask Data) 렌즈에 태그를 지정할 수 없습니다.

외부 자산(데이터베이스, 파일, 테이블 및 열)에 태그를 지정하려면 Tableau Server 및 Tableau Cloud에 대한 Data Management의 일부인 Tableau Catalog가 있어야 합니다. Tableau Catalog에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.

## 항목의 태그 확인

태그는 통합 문서, 메트릭 및 데이터 원본에 대한 세부 정보에 나타납니다. 태그를 클릭하면 해당 태그가 있는 해당 유형의 모든 항목이 포함된 목록이 나타납니다.

![통합 문서에 대한 태그](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_workbook.png)

흐름의 경우 태그는 개요 페이지 맨 아래에 나타납니다.

![흐름에 대한 태그](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_flow.png)

Tableau Catalog를 사용하도록 설정하면 외부 자산에 대한 태그가 정보 섹션에 나타납니다. 테이블에는 테이블의 각 열에 대한 태그를 나열하는 태그 열도 포함됩니다.

![외부 자산에 대한 태그](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_table_with_col.png)

그리드 뷰에서 콘텐츠를 탐색할 경우 태그는 축소판을 마우스오버할 때 표시되는 도구 설명에 나타납니다. 항목에 태그가 없으면 태그 섹션이 나타나지 않습니다. 외부 자산에는 그리드 뷰가 없습니다.

![태그를 보여주는 도구 설명](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_1c.png)

## 태그가 지정된 콘텐츠 찾기

태그를 사용하면 빠른 검색을 통해 콘텐츠를 찾을 수 있습니다.

![검색 결과](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_quicksearch.png)

또는 필터를 사용하여 태그 목록을 검색할 수 있습니다.

![태그 필터](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_filter.png)

**참고:** 한 프로젝트에서 여러 유형의 콘텐츠를 보는 경우 태그 필터가 나타나지 않습니다. 프로젝트 내에서 태그 필터에 액세스하려면 먼저 콘텐츠 유형 선택기를 사용하여 통합 문서와 같이 태그를 지정할 수 있는 단일 유형의 콘텐츠를 표시해야 합니다.

## 태그를 사용할 시기 및 사용 안 할 시기

태그의 목적은 콘텐츠 필터링을 통해 관련 항목을 찾을 수 있도록 사용자를 돕는 것입니다. 모든 사용자는 태그를 추가할 수 있으므로 콘텐츠 범주화를 엄격하게 제어해야 하는 시나리오에는 권장되지 않습니다. 예를 들어 태그의 존재를 사용하여 중요한 콘텐츠에 대한 액세스 권한 부여 여부를 결정하지 마십시오.

태그를 사용하는 경우에 대한 예는 다음과 같습니다.

- 영업 담당자와 관련된 여러 프로젝트에 위치한 콘텐츠에 “영업” 태그를 추가하여 손쉽게 찾을 수 있도록 합니다.
- 특정 이니셔티브 중에 만들어진 콘텐츠에 태그를 추가하여 콘텐츠가 포함된 프로젝트에 관계없이 함께 볼 수 있도록 합니다.

태그를 사용하지 않아야 하는 경우에 대한 예는 다음과 같습니다.

- 콘텐츠 사용 권한을 설정하는 방법을 결정하려는 의도로 태그를 추가하지 마십시오. 누구나 콘텐츠에 이러한 태그를 추가할 수 있습니다.
- 특정 사용자와의 데이터 공유를 승인할지 여부에 대한 태그를 추가하지 마십시오. 다른 사용자가 승인 없이 이 태그를 추가할 수 있습니다.

## 태그 추가

Explorer 또는 Creator 사이트 역할이 있는 경우 액세스 권한이 있는 모든 항목에 태그를 추가할 수 있습니다. 태그를 추가할 항목의 소유자일 필요는 없습니다. (열에 태그를 추가하려면 [태그 사용](#column-tag)를 참조하십시오.)

1. 항목 목록으로 이동합니다.
2. 태그를 추가하려는 하나 이상의 항목을 선택한 다음 동작 > 태그를 선택합니다.
    
    ![동작 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_datasource.png)
3. 텍스트 상자에 하나 이상의 태그를 입력한 다음 태그 저장을 클릭합니다.
    
    ![태그 목록](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_addedit.png)

## 태그 삭제

추가한 태그를 삭제할 수 있습니다.

1. 항목의 동작 메뉴(…)를 클릭한 다음 태그를 선택합니다.
    
    ![축소판 동작 메뉴](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_1a.png)
2. 제거할 태그 옆에 있는 '**x**'를 클릭한 다음 태그 저장을 클릭합니다.
    
    ![X로 태그 제거](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/tags_1e.png)

## 태그 정보가 표시되는 다른 위치

추가한 태그는 사용자가 고유한 태그를 추가할 때 자동 완성 기능을 통해 사용자에게 표시됩니다.

제품에서 태그 정보를 볼 수 있을 뿐만 아니라([항목의 태그 확인](#see-tags)), 계보 관련 작업을 쿼리하는 REST API 또는 Metadata API를 사용하여 태그 정보를 표시할 수도 있습니다. 이러한 API에 대한 자세한 내용은 [Tableau Metadata API](https://help.tableau.com/current/api/metadata_api/ko-kr/index.html) 및 Tableau REST API - [메타데이터 메서드](https://help.tableau.com/current/api/rest_api/ko-kr/REST/rest_api_ref_metadata.htm)를 참조하십시오.

### 태그 항목 카운트 불일치

태그를 검색할 경우 태그에 대해 표시되는 항목 수는 볼 수 있는 권한이 있는 항목을 나타냅니다. 사이트가 구성된 방식에 따라 계보 데이터를 볼 때 태그에 대해 표시되는 항목 수는 해당 항목을 볼 수 있는 권한과 관계없이 총 항목 수일 수 있습니다. 그러나 볼 수 있는 권한이 없는 항목에 대한 모든 민감한 정보는 난독화됩니다. 민감한 계보 데이터에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_perms_assets.htm#access-lineage-information) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_perms_assets.htm#access-lineage-information) 도움말에서 "계보 정보 액세스"를 참조하십시오.
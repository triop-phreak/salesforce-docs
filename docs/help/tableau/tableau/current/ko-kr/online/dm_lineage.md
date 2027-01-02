---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5018aa92917b9f7fefbe304da9f4c96bb8df1920e5bb7b77ccc2ba0114116a1
title: 계보를 사용한 영향 분석
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/dm_lineage.md
canonical_url: https://help.tableau.com/current/online/ko-kr/dm_lineage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74cc4931dfeca9436851173ebb71c31e56d2a8def98bbb663a61bb2b5813b9a7
description: Use Tableau Catalog lineage to perform impact analysis and contact affected owners.
products:
  - Tableau Data Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 계보를 사용한 영향 분석

데이터를 신뢰할 수 있으려면 데이터의 출처를 알아야 합니다. 또한 누가 데이터를 사용하는지 알면 변경 사항이 환경의 데이터에 미치는 영향을 분석할 수 있습니다. Tableau Catalog의 계보 기능은 이 두 가지 작업을 수행하는 데 도움이 됩니다.

Data Management 라이선스가 있고 Tableau Catalog를 사용하도록 설정한 경우 콘텐츠의 계보 정보에 액세스할 수 있습니다. Tableau Catalog에 대한 자세한 내용은 [Tableau Server](https://help.tableau.com/current/server/ko-kr/dm_catalog_overview.htm) 또는 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dm_catalog_overview.htm) 도움말에서 "Tableau Catalog 정보"를 참조하십시오.

## 계보 탐색

자산의 계보를 보려면 먼저 자산 페이지로 이동하십시오. 다음과 같은 방식으로 이동할 수 있습니다.

- 자산을 검색하여 선택합니다.
- 탐색을 이용하여 이동합니다.
- 프로젝트에 없는 외부 자산(예: 데이터베이스 또는 테이블)인 경우 외부 자산을 통해 탐색합니다. 이 옵션은 프로젝트에 _있는_ 외부 자산에도 적용됩니다.

그런 다음 계보 탭을 선택합니다.

계보 탭이 표시되지만 Data Management가 포함된 라이선스가 없는 경우 계보 탭을 클릭하면 Data Management 프로모션이 표시됩니다. 계정 설정에서 이 프로모션을 사용하지 않도록 설정할 수 있습니다.

**참고**: 흐름에 매개 변수 값이 포함되는 경우 흐름의 계보 데이터가 표시되지 않습니다. 흐름에서 매개 변수를 사용하는 방법에 대한 자세한 내용은 Tableau Prep 도움말에서 [매개 변수 만들기 및 흐름에서 사용](https://help.tableau.com/current/prep/ko-kr/prep_parameters.htm)을 참조하십시오.

![계보는 콘텐츠 페이지의 계보 탭에 나타남](/tableau/current/ko-kr/online/ko-kr/Img/dm_lineage_content.png)

계보는 계보 앵커와 관련된 종속성을 보여줍니다. 여기서 계보 앵커는 선택된 자산입니다. 계보 앵커는 데이터베이스, 테이블, 통합 문서, 게시된 데이터 원본, 가상 연결, 가상 연결 테이블, Pulse 메트릭 정의 또는 흐름일 수 있습니다. 위 이미지에서 앵커는 "Orders(슈퍼스토어)" 데이터 원본이고, 아래 이미지에서 앵커는 "Batters" 테이블입니다. 앵커 아래의 모든 자산은 직접 또는 간접적으로 앵커에 종속되며 출력 또는 다운스트림 자산이라고 합니다. 앵커 위의 자산은 앵커가 직접 또는 간접적으로 종속되는 자산이며 입력 또는 업스트림 자산이라고 합니다.

![계보 패널은 테이블 또는 데이터베이스 페이지의 오른쪽에 나타남](/tableau/current/ko-kr/online/ko-kr/Img/dm_lineage_example.png)

Tableau Cloud 2024년 6월부터 Pulse 메트릭 정의가 계보에 나타납니다. (Tableau Pulse는 Tableau Server에서 사용할 수 없습니다.)

Tableau Cloud 2023년 6월 및 Tableau Server 2023.3 버전부터 데이터 원본의 계보 페이지에는 관심 또는 관련성 있는 필드를 빠르게 찾을 수 있는 검색 및 필터링(필드 목록의 오른쪽 상단에 있음)이 포함됩니다.

'Games(게임)' 열에 대해 필터링된 계보를 표시하는 'Batters(타자)' 테이블 예와 같이, 데이터 원본의 필드 또는 테이블의 열을 선택하면 필드(또는 열)나 필드(또는 열)의 업스트림 입력에 종속된 다운스트림 자산만 표시하도록 계보가 필터링됩니다.

![계보가 필터링되어 선택한 필드 또는 열을 포함하는 자산 수를 표시합니다.](/tableau/current/ko-kr/online/ko-kr/Img/dm_lineage_filter.png)

계보 패널에서 업스트림 또는 다운스트림 자산을 선택하여 자산 세부 정보를 볼 수 있습니다. 예를 들어 데이터 원본을 선택하면 이 테이블에 종속된 데이터 원본 목록이 계보 패널 왼쪽에 나타납니다.

계보 패널에서 관심 링크를 따라가면 초기 선택과 관련된 자산(이 예에서는 테이블)으로 이동할 수 있습니다.

### 내장된 자산이 외부 자산에 나타남

데이터 원본 또는 통합 문서를 게시할 때 외부 파일 포함 확인란이 선택된 경우 Tableau Catalog는 외부 자산을 '내장된 자산'으로 처리합니다. 외부 자산(데이터베이스, 테이블 또는 파일)이 게시된 Tableau 콘텐츠(통합 문서, 데이터 원본 및 흐름)에 내장된 경우 외부 자산은 콘텐츠에 의해 사용되지만 다른 사용자에게 공유되지 않습니다. 이러한 내장된 외부 자산은 해당 Tableau 콘텐츠의 계보 업스트림에 나타나고 외부 자산에 나열됩니다.

외부 자산이 내장되어 있는지 확인하려면 외부 자산의 세부 정보 페이지로 이동하여 범주에 "내장된 자산"이 나열되는지 확인하십시오.

![범주 레이블 아래에 '내장된 자산'이 나타남](/tableau/current/ko-kr/online/ko-kr/Img/dm_embedded_asset.png)

내장된 데이터에 대한 자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [데이터를 따로 게시하거나 통합 문서에 내장](https://help.tableau.com/current/pro/desktop/ko-kr/publish_datasources_about.htm#publishing-data-separately-or-embedded-in-workbooks)을 참조하십시오.

### 계보 및 사용자 지정 SQL 연결

사용자 지정 SQL을 사용하는 연결의 계보를 볼 때는 다음에 유의하십시오.

- 계보가 완전하지 않을 수 있습니다.
- Catalog는 사용자 지정 SQL을 통해서만 알 수 있는 테이블에 대한 열 정보를 표시하는 것을 지원하지 않습니다.
- 필드 세부 정보 카드에 연결된 열에 대한 링크가 포함되지 않거나 연결된 열이 전혀 표시되지 않을 수 있습니다.
- 열 세부 정보 카드에 열을 사용하는 필드에 대한 링크가 포함되지 않거나 필드가 전혀 표시되지 않을 수 있습니다.

자세한 내용은 Tableau Desktop 및 웹 작성 도움말에서 [사용자 지정 SQL을 위한 Tableau Catalog 지원](https://help.tableau.com/current/pro/desktop/ko-kr/customsql.htm#tableau-catalog-support-for-custom-sql)을 참조하십시오.

### 큐브를 지원하지 않는 Catalog

큐브 데이터 원본(다차원 또는 OLAP 데이터 원본이라고도 함)은 Tableau Catalog에서 지원되지 않습니다. 큐브 데이터를 사용하는 Tableau 콘텐츠(예: 데이터 원본, 뷰 또는 통합 문서)는 Catalog에 큐브 메타데이터나 큐브 계보를 표시하지 않습니다.

## 계보 수와 탭 수 간의 불일치

Tableau Catalog 계보 도구와 Tableau Server 또는 Tableau Cloud의 탭 간에서 자산 수가 일치하지 않는 경우가 있을 수 있습니다.

이러한 개수 불일치는 계보 수와 탭 수 각각이 서로 다른 방식으로 자산 수를 계산한다는 사실로 설명할 수 있습니다. 예를 들어 지정된 시점에서 Catalog는 인덱싱된 자산의 수만 계산할 수 있지만 Tableau Server 또는 Tableau Cloud는 게시된 모든 자산의 수를 계산합니다. 수가 차이나는 다른 이유로는 다음을 들 수 있습니다.

- 자산에 대한 "보기" 사용 권한이 있는지 여부
- 숨겨진 자산인지 여부
- 모든 필드가 통합 문서에 사용되는지 여부
- 자산의 직접 또는 간접적으로 연결되었는지 여부
- 자산이 개인 공간에 있는지 여부

### 통합 문서 수가 불일치하는 예

여기에서는 통합 문서의 탭 수와 계보 수가 결정되는 방식을 예를 들어 보여줍니다.

![연결된 통합 문서 탭 수는 239개이고, 계보의 통합 문서 수는 230개입니다.](/tableau/current/ko-kr/online/ko-kr/Img/dm_count_mismatch.png)

연결된 통합 문서 탭에서는 다음 두 조건을 모두 충족하는 통합 문서 수를 계산합니다.

- 데이터 원본에 연결합니다(필드가 통합 문서에서 실제로 사용되는지 여부는 관계없음).
- 사용자에게 보기 사용 권한이 있습니다(워크시트, 대시보드 또는 스토리일 수 있음).

Tableau Catalog 계보에서는 다음 조건을 모두 충족하는 통합 문서 수를 계산합니다.

- Tableau Catalog에서 인덱싱되었습니다.
- 데이터 원본에 연결하고 데이터 원본의 필드를 하나 이상 사용합니다.
- 데이터 원본의 필드를 하나 이상 사용하는 워크시트(워크시트가 포함된 대시보드 또는 스토리 포함)를 포함합니다.

제한된 사용 권한 또는 개인 공간에 있는 자산으로 인해 메타데이터가 차단된 경우에도 Catalog는 해당 통합 문서를 수 계산에 포함합니다. 하지만 민감한 메타데이터가 표시되는 대신 필요한 사용 권한이 표시됩니다. 자세한 내용은 [계보 정보 액세스](https://help.tableau.com/current/online/ko-kr/dm_perms_assets.htm#lineage)를 참조하십시오.

## 소유자에게 이메일로 연락

계보의 끝에는 소유자가 있습니다. 소유자 목록에는 계보 앵커에서 모든 콘텐츠 다운스트림의 소유자 또는 담당자로 지정된 모든 사람이 포함됩니다.

소유자에게 이메일로 데이터 변경에 대해 알릴 수 있습니다. (소유자에게 이메일을 보내려면 계보 앵커 콘텐츠에 대한 '덮어쓰기'(저장) 권한이 있어야 합니다.)

1. 소유자를 선택하여 이 계보의 데이터가 영향을 미치는 사용자 목록을 표시합니다.
2. 메시지를 보내려는 소유자를 선택합니다.
3. 이메일 보내기를 클릭하여 이메일 메시지 상자를 엽니다.
4. 텍스트 상자에 제목과 메시지를 입력하고 보내기를 클릭합니다.
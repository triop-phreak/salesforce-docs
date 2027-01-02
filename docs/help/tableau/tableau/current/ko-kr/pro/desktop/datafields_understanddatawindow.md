---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be9f57d7358c0ed0d26f923707deb12f2bfa4f575d0c5743b95dd7aa9cd0bcc6
title: 데이터 패널의 데이터 필드 작업
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/datafields_understanddatawindow.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/datafields_understanddatawindow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a76c1949326f73e412525bc01e558474735d6f1298a3e49a4739c0013805589a
description: Work with the Data pane, including auto-created fields like Measure Names and generated Latitude.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 패널의 데이터 필드 작업

Tableau는 작업 영역 왼쪽에 있는 데이터 패널에 통합 문서의 데이터 필드와 데이터 원본 연결을 표시합니다.

**참고**: 비주얼리제이션 만들기를 시작하는 방법에 대한 자세한 내용은 [시작하기](https://help.tableau.com/current/pro/desktop/ko-kr/gettingstarted_overview.htm)를 참조하십시오. 데이터 패널에서 필드를 사용자 지정할 수 있는 다양한 방법에 대한 자세한 내용은 [데이터 패널의 필드 구성 및 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm)과 [필드의 기본 설정 편집](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm)을 참조하십시오.

## 데이터 패널의 영역

데이터에 연결하고 데이터 원본을 작성하면 데이터 패널의 통합 문서 왼쪽에 연결 및 필드가 표시됩니다. 데이터에 연결하는 방법에 대한 자세한 내용은 [데이터 연결 및 준비](https://help.tableau.com/current/pro/desktop/ko-kr/data.htm)를 참조하십시오.

현재 데이터 원본 연결은 데이터 패널의 맨 위에 나타납니다. 둘 이상의 연결을 사용할 수 있는 경우 한 연결을 클릭하여 선택하고 해당 데이터 작업을 시작합니다.

데이터 패널에서 뷰로 필드를 추가하여 비주얼리제이션을 작성합니다. 자세한 내용은 [필드를 뷰로 끌어 비주얼리제이션 작성 시작](https://help.tableau.com/current/pro/desktop/ko-kr/buildmanual_dragging.htm)를 참조하십시오.

필드는 테이블(데이터 원본 테이블별 그룹화) 또는 폴더(폴더별 그룹화)로 구성할 수 있습니다. 각 테이블 또는 폴더에 대해 차원은 회색 라인 위에 표시되고 측정값은 회색 라인 아래에 나타납니다. 일부 경우 테이블이나 폴더가 처음에 차원 또는 측정값만 포함할 수 있습니다.

- 계산된 필드는 모든 입력 필드가 동일한 테이블에서 제공되는 경우 원래 필드와 함께 나열됩니다.
- 집합은 테이블 아래에 원래 필드와 함께 나열됩니다.
- 매개 변수는 통합 문서 전체에 적용되며 매개 변수 영역에 나타납니다.
- 특정 테이블에 속하지 않는 필드는 테이블 아래의 일반 영역에 나타납니다. 여기에는 집계된 계산, 다중 테이블의 필드를 사용하는 계산, 측정값 이름 및 측정값이 포함됩니다.
- 버전 2024.2 이상: 뷰에서 사용 중인 필드와 관련이 없는 필드명의 경우 데이터 패널에 밝은 회색 텍스트로 나타납니다. 비주얼리제이션에서 이러한 필드를 분석에 계속 사용할 수 있지만 관련 없는 필드는 관련 있는 필드와 분석에서 다르게 평가됩니다. [다중 팩트 관계가 있는 데이터 원본을 사용](https://help.tableau.com/current/pro/desktop/ko-kr/datasource_mfr_multiple_base_tables.htm "다중 팩트 관계 데이터 모델 정보 도움말 항목에 대한 링크")하는 경우 이 동작을 볼 수 있습니다.

데이터 패널에서 데이터 원본 연결 아래에는 현재 선택한 데이터 원본에서 사용할 수 있는 필드가 있습니다. 워크시트에서 데이터 패널과 분석 패널 간을 전환할 수 있습니다. 분석 패널에 대한 자세한 내용은 [뷰에 고급 분석 적용(분석 패널)](https://help.tableau.com/current/pro/desktop/ko-kr/environ_workspace_analytics_pane.htm)을 참조하십시오.

![통합 문서의 데이터 원본 연결과 데이터 필드를 보여주는 데이터 패널입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/environ_data_pane_allfields.png)

데이터 패널에서 단일 테이블 데이터 원본의 필드

데이터 패널에는 다음이 포함됩니다.

- **차원 필드** - 값(예: 이름, 날짜, 지리적 데이터 등)을 포함하는 필드입니다. 차원을 사용하여 데이터의 세부 정보를 분류하고 나누고 표시할 수 있습니다. 차원은 뷰의 세부 수준에 영향을 미칩니다. 차원의 예로 날짜, 고객 이름, 고객 세그먼트 등이 있습니다.
- **측정값 필드** - 측정할 수 있는 정량적 수치 값을 포함하는 필드입니다. 측정값에 계산을 적용하고 집계할 수 있습니다. 측정값을 뷰에 끌어 놓으면 Tableau가 (기본적으로) 해당 측정값에 집계를 적용합니다. 측정값의 예로 매출, 수익, 직원 수, 온도, 주파수 등이 있습니다.
    
    차원 및 측정값의 개념에 대한 자세한 내용은 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.
- **계산된 필드** - 질문에 응답하는 데 필요한 일부 필드가 기초 데이터에 포함되어 있지 않은 경우 Tableau에서 계산을 사용하여 새 필드를 만들 수 있습니다. 이러한 필드를 계산된 필드라고 하며 데이터 원본의 일부로 저장됩니다.
    
    계산된 필드에 대한 자세한 내용은 [계산이 포함된 사용자 지정 필드 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_calculatedfields.htm)를 참조하십시오.
- **집합** - 정의한 데이터의 하위 집합입니다. 집합은 기존 차원과 사용자가 지정한 조건에 기반하는 사용자 지정 필드입니다. 자세한 내용은 [집합 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/sortgroup_sets_create.htm)를 참조하십시오.
    
    MS Analysis Services 서버 또는 Teradata OLAP 커넥터의 명명된 집합도 Tableau에서 데이터 패널의 이 영역에 표시합니다. Tableau에서 다른 사용자 지정 집합과 동일한 방식으로 이러한 명명된 집합과 상호 작용할 수 있습니다.
- **매개 변수** - 수식의 자리 표시자로 사용하거나 계산된 필드 및 필터에서 상수 값을 대체할 수 있는 값입니다. 자세한 내용은 [매개 변수 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/parameters_create.htm)를 참조하십시오.

**참고:** 큐브 데이터 원본의 경우 데이터베이스를 만들 때 필드가 명시적으로 차원 또는 측정값으로 정의됩니다. 관계형 데이터 원본의 경우 Tableau에서 필드가 자동으로 구성됩니다. 기본적으로 텍스트, 날짜 또는 부울 값이 포함된 필드는 차원이고 숫자 값이 포함된 필드는 측정값입니다.

기본적으로 데이터 원본에서 정의된 필드명이 데이터 패널에 나타납니다. 필드 및 멤버 이름을 변경하고, 계층을 만들고, 필드를 그룹 및 폴더로 구성할 수 있습니다. 자세한 내용은 [필드의 기본 설정 편집](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm), [데이터 패널의 필드 구성 및 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm) 및 [계층 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/qs_hierarchies.htm)를 참조하십시오.

## 뷰의 측정값 및 차원 필드가 되는 열

데이터 원본에는 필드가 있습니다. 관계형 데이터 원본에 연결하는 경우 테이블 또는 뷰의 열에 의해 필드가 결정됩니다. 각 필드에는 고객 이름, 매출 합계, 제품 유형 등 데이터의 고유한 특성이 포함됩니다.

큐브(다차원) 데이터 원본의 경우 큐브의 차원과 측정값에 의해 필드가 결정됩니다. Tableau의 큐브 데이터 원본은 Windows에서만 지원됩니다.

다음은 Excel 워크시트의 필드 예입니다.

![샘플 데이터입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/sample_data1.png)

워크시트에서 비주얼리제이션을 작성할 때 이러한 열을 데이터 패널에서 필드로 사용할 수 있습니다. 자세한 내용은 [데이터 패널의 영역](#Areas)을 참조하십시오.

각 필드에는 데이터 유형(필요한 경우 변경할 수 있음)과 역할(불연속형 차원, 연속형 차원, 불연속형 측정값 또는 연속형 측정값)이 있습니다. 자세한 내용은 [데이터 유형](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles_datatypes.htm) 및 [차원 및 측정값, 파란색 및 녹색](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles.htm)을 참조하십시오.

또한 각 필드에는 기본 집계와 같은 몇 가지 기본 설정이 포함됩니다. 자세한 내용은 [필드의 기본 설정 편집](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm) 및 [Tableau의 데이터 집계](https://help.tableau.com/current/pro/desktop/ko-kr/calculations_aggregation.htm)를 참조하십시오.

## Tableau가 자동으로 만드는 필드

데이터 패널에는 측정값 이름 및 측정값, 레코드 수, 위도 및 경도와 같이 원래 데이터에서 제공되지 않는 많은 필드도 포함됩니다.

### 측정값 이름 및 측정값

- 측정값 필드는 연속형 값으로 단일 필드에 수집된 데이터의 모든 측정값을 포함합니다. 개별 측정값 필드를 측정값 카드 밖으로 끌어 뷰에서 제거합니다.
- 측정값 이름 필드는 불연속형 값으로 단일 필드에 수집된 데이터의 모든 측정값 이름을 포함합니다.

비주얼리제이션에서 측정값 및 측정값 이름을 사용하는 방법에 대한 자세한 내용은 [측정값 및 측정값 이름](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_understanddatawindow_meavalues.htm)을 참조하십시오.

### 테이블의 카운트

Tableau 2020.2부터 데이터 원본의 모든 테이블에 _NameofTable_(Count) 형태의 Count(카운트) 필드가 있습니다. 테이블 카운트는 자동으로 생성되는 계산된 필드입니다.

테이블의 COUNT = 테이블별 레코드 수의 합계

테이블의 카운트를 확인하려면 Count(카운트) 필드를 뷰에 끌어 놓습니다. 모든 테이블의 카운트를 확인하려면 각 테이블의 Count(카운트) 필드를 선택한 다음 '표현 방식'에서 '텍스트 테이블'을 클릭합니다.  

테이블의 Count(카운트) 필드에 기반하는 계산을 작성할 수 없으며 이 필드는 집계 전용입니다.

### 레코드 수(2020.2 이전 버전)

이전 버전의 Tableau에서 비주얼리제이션에 레코드 수 필드가 사용된 경우 이 필드가 표시될 수 있습니다.

Tableau 2020.2 이전 버전에서 레코드 수 필드는 자동으로 생성되어 숫자 1로 설정되는 계산된 필드입니다. 이 번호는 데이터 원본의 각 행과 연결됩니다. 뷰에 레코드 수 필드를 추가하면 데이터 원본에 있는 모든 행 수의 합계(레코드 수)가 표시됩니다. 레코드 수 필드를 사용하여 다양한 차원 값의 개수를 빠르게 계산할 수 있습니다. 레코드 수를 표시하면 데이터 조인이 예상대로 작동하는지 확인할 수 있습니다.

### 위도 및 경도(생성됨)

Tableau가 필드를 지리적 데이터로 해석하는 경우 데이터가 자동으로 지오코딩되며 위도(생성됨) 및 경도(생성됨) 필드가 포함됩니다. 이러한 필드를 사용하여 라이브 맵에 데이터를 겹쳐서 표시할 수 있습니다. 이러한 필드를 사용하는 방법과 Tableau에서 맵을 작성하는 모범 사례에 대해서는 [Tableau의 맵 및 지리적 데이터 분석](https://help.tableau.com/current/pro/desktop/ko-kr/maps.htm) [지리적 역할 할당](https://help.tableau.com/current/pro/desktop/ko-kr/maps_geographicroles.htm), [맵 뷰 작성을 위해 Tableau가 지원하는 위치 데이터](https://help.tableau.com/current/pro/desktop/ko-kr/maps_data.htm)를 참조하십시오.

## 데이터 패널에서 일반적인 작업 수행

**분석에 사용할 데이터 원본 연결을 선택하려면** 데이터 패널에서 데이터 원본 연결 이름을 클릭합니다. 자세한 내용은 [데이터 패널의 데이터 원본으로 이동](https://help.tableau.com/current/pro/desktop/ko-kr/multipleconnections_navigateconnections.htm)을 참조하십시오.

![연결된 데이터 원본을 보여주는 데이터 패널입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/environment_datapane_selectds.png)

데이터 원본에 대한 상황에 맞는 메뉴를 보려면 상단 메뉴에서 데이터를 클릭한 다음 목록에서 데이터 원본을 선택합니다. 자세한 내용은 [데이터 원본 편집](https://help.tableau.com/current/pro/desktop/ko-kr/howto_connect.htm)을 참조하십시오.

데이터 패널에서 필드를 검색하려면 돋보기 아이콘을 클릭한 다음 텍스트 상자에 입력합니다. 자세한 내용은 [필드 찾기](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm#Find)를 참조하십시오.

기초 데이터를 확인하려면 데이터 패널 위쪽에 있는 데이터 보기 아이콘을 클릭합니다.

![데이터 보기 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/View_Data_Icon.png)

자세한 내용은 [기초 데이터 보기](https://help.tableau.com/current/pro/desktop/ko-kr/inspectdata_viewdata.htm)를 참조하십시오.

![뷰의 기본 데이터를 표시하는 데이터 보기 창입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/environ_workspace_datawindow2.png)

Tableau가 필드를 차원이나 측정값으로 잘못 분류한 경우 이를 변환하고 역할을 변경할 수 있습니다.

**측정값을 차원으로 변환**하려면 회색 라인 위의 측정값을 **데이터** 패널에서 다른 차원이 있는 위치로 끌어옵니다. 자세한 내용은 [측정값을 차원으로 변환](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_typesandroles_convertdimtomeas.htm)을 참조하십시오.

## 요구 사항에 맞게 데이터 필드 변경

필드를 뷰로 끌면 필드가 특정 기본 설정과 특성을 갖게 됩니다. 이미 뷰에 배치된 필드는 필드의 해당 인스턴스만 사용자 지정할 수 있습니다. 또는 데이터 패널에서 필드의 설정을 변경하여 필드가 해당 설정을 사용하게 만들 수 있습니다.

필드 데이터로 작업하는 방식에 따라 뷰에서 필드의 정의를 제어할 수 있습니다.

참고: 필드를 뷰로 끌기 전에 필드의 기본 설정을 변경하려면 필드를 마우스 오른쪽 단추로 클릭(Mac의 경우 Control 클릭)합니다. 그런 다음 상황에 맞는 메뉴에서 필드의 설정 및 기본 속성을 편집할 수 있습니다.

데이터 패널에서 필드를 사용자 지정할 수 있는 다양한 방법에 대한 자세한 내용은 [데이터 패널의 필드 구성 및 사용자 지정](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_dwfeatures.htm)과 [필드의 기본 설정 편집](https://help.tableau.com/current/pro/desktop/ko-kr/datafields_fieldproperties.htm)을 참조하십시오.

## 관계형 데이터 및 큐브 데이터

다음은 관계형 및 큐브 데이터 원본의 데이터 패널입니다. 필드가 차원과 측정값으로 구성되어 있다는 점에서 패널 모양은 두 데이터 원본에서 거의 동일합니다. 그러나 큐브 데이터 원본에는 차원을 나타내는 계층이 포함되어 있습니다. 예를 들어 큐브 데이터 패널의 Employee 차원에는 Manager Name, Employee Dept 등의 계층 멤버가 있습니다.

관계형 데이터 원본에는 기본 제공 계층이 없습니다. 그러나 내재된 계층이 있는 관련 차원이 관계형 데이터 원본에 포함되어 있는 경우가 많습니다. 예를 들어 데이터 원본에 Country, State 및 City 필드가 있고. 이 필드는 Location이라는 계층으로 그룹화될 수 있습니다. 데이터 패널에서 끌어서 놓아 관계형 계층을 조합할 수 있습니다. 자세한 내용은 [계층 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/qs_hierarchies.htm)를 참조하십시오.

**참고:** Tableau의 큐브(다차원) 데이터 원본은 Windows에서만 지원됩니다.

![나란히 배치된 두 개의 데이터 패널입니다. 하나는 모든 차원을 나열하고, 다른 하나는 차원을 그룹화하여 보여줍니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/schema4.png)

관계형 데이터(왼쪽 이미지) 및 큐브 데이터(오른쪽 이미지)가 있는 데이터 패널

관계형 데이터 패널과 큐브 데이터 패널 모두에서 화살표를 클릭하여 계층을 확장하거나 축소할 수 있습니다. 데이터 패널의 오른쪽 위에 있는 최소화 단추 ![위쪽과 아래쪽을 가리키는 두 개의 화살촉으로 표시된 데이터 이해 창 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/datafields_understanddatawindow_relational1.png)를 클릭하여 데이터 패널을 모두 숨길 수 있습니다.

큐브 데이터 원본에 대한 자세한 내용은 [큐브 데이터 원본](https://help.tableau.com/current/pro/desktop/ko-kr/cubes.htm)을 참조하십시오.
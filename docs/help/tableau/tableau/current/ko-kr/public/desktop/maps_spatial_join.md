---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8c7971e47bc160f343ea6f3b130136ea11eeac4b0729b4975779a8975402219
title: Tableau에서 공간 파일 조인
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96faf987698465fd89f1e4c915c9d5c5e27518c080bdfd94d82e2c89da26f8f1
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau에서 공간 파일 조인

Tableau에서 공간 데이터를 사용하여 맵을 만들거나 다른 차트 유형을 만들 수 있습니다. 공간 데이터 원본이 2개인 경우 공간 기능(지리 또는 기하 도형)을 사용하여 두 공간 데이터 원본을 조인할 수 있습니다. 두 공간 파일을 함께 사용하거나 공간 계산을 사용하여 위도 및 경도 필드를 포함하는 비공간 데이터와 공간 파일을 조인할 수 있습니다.

Tableau는 다음 공간 데이터 원본에 대한 연결을 지원합니다.

- 모양 파일
- MapInfo 테이블
- KML(Keyhole Markup Language) 파일
- GeoJSON 파일
- TopoJSON 파일
- Esri 파일 지리 데이터베이스

CSV 또는 Excel 파일에 WKT(잘 알려진 텍스트)가 있는 경우 데이터 원본 페이지에서 데이터를 가져온 다음 공간 데이터로 변환할 수 있습니다. 또한 MAKEPOINT를 사용하여 위도와 경도 좌표가 있는 데이터를 공간 데이터로 변환할 수 있습니다. [MAKEPOINT를 사용하여 공간 데이터 원본 만들기](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_spatial.htm#Create)를 참조하십시오.

Tableau에서 연결할 수 있는 공간 파일의 유형과 연결 방법에 대한 자세한 내용은 [공간 파일](https://help.tableau.com/current/public/desktop/ko-kr/examples_spatial_files.htm) 커넥터 예를 참조하십시오.

**중요 참고 사항:** Tableau 2021.3 이상에서는 점/다각형, 다각형/라인, 다각형/다각형 및 라인/다각형 형상 사이의 공간 조인을 만들 수 있습니다. Tableau 2021.2 이하 버전에서는 점과 다각형 사이의 공간 조인만 만들 수 있습니다.

## 공간 파일 조인

> [!TIP]
> 
> 팁: 조인을 만들거나 편집하거나 보려면 먼저 데이터 원본을 처음 열거나 만들 때 표시되는 영역인 관계 캔버스에서 논리적 테이블을 열고 조인 캔버스에 액세스해야 합니다.

1. Tableau를 열고 첫 번째 공간 데이터 원본에 연결합니다.
2. 캔버스의 테이블을 두 번 클릭하여 조인 캔버스(물리적 계층)를 여는 방법으로 데이터 원본에 대한 조인 캔버스를 엽니다.
3. 데이터 원본 페이지의 왼쪽 위에서 연결 아래에 있는 추가를 클릭합니다.
4. 연결 추가 메뉴가 나타나면 두 번째 데이터 원본에 연결합니다. 두 번째 데이터 원본을 조인 캔버스로 끌어옵니다.  
    ![공간 데이터 집합 간의 공간 조인에 대한 다이어그램입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spatial_join1.png)

1. 조인 아이콘을 클릭합니다.
2. 조인 대화 상자가 나타나면 다음을 수행합니다.

- 조인 유형을 선택합니다.
    
    각 유형에 대한 자세한 내용은 [데이터 조인](https://help.tableau.com/current/public/desktop/ko-kr/joining_tables.htm#jointypes)를 참조하십시오.
- 데이터 원본 아래에서 조인에 사용할 공간 필드를 선택합니다.
    
    참고: 공간 파일 원본의 기본 필드명은 기하 도형입니다. SQL Server에서는 예외적으로 사용자가 필드명을 만듭니다. 공간 필드에는 지구본 아이콘 ![필드에 지리적 역할이 적용되었음을 나타내는 지구본 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/globe.png)이 필드 옆에 표시됩니다.
- 두 번째 데이터 원본에 대해 다른 공간 필드를 선택합니다. 두 번째 데이터 원본이 공간 파일이 아니며 위도 및 경도 필드를 포함하는 경우 데이터를 공간 조인에 사용할 수 있도록 조인 계산 만들기를 조인 절로 선택합니다. 자세한 내용은 [공간 함수](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_spatial.htm)를 참조하십시오.
- \= 기호를 클릭하고 드롭다운 메뉴에서 교차를 선택합니다. 두 공간 필드만 교차할 수 있습니다.
    
    ![내부, 왼쪽, 오른쪽 및 완전 외부 조인에 대한 옵션이 있는 Tableau 조인 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spatial_join2.png)

4. 완료되면 조인 대화 상자를 닫습니다.
    
    각 유역의 물새 서식지 수를 표시하도록 맵이 업데이트되고 공간 데이터 분석을 시작할 수 있습니다.
    
    ![경사 평균을 나타내는 다양한 녹색 음영의 일본 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_spatial_analysis.png)
    
    서로 다른 차트 유형의 작성에 대한 자세한 내용은 [차트 작성 및 데이터 분석](https://help.tableau.com/current/public/desktop/ko-kr/design_and_analyze.htm)을 참조하십시오.

## 공간 조인 문제 해결

### SQL Server 오류: 기하 도형이 지리와 호환되지 않음

SQL Server는 지리 데이터 유형과 기하 도형 데이터 유형을 모두 지원하지만 Tableau는 SQL Server의 EPSG:WGS84 = 4326, EPSG:NAD83 = 4269, EPSG:ETRS89=4258 지리 데이터 유형만 지원합니다. 다른 지리 또는 SQL Server의 지리 필드를 분석에 추가하려고 하면 오류가 발생합니다.

### 꼭짓점 순서 지정

공간 시스템에 따라 꼭짓점 순서가 다르게 지정될 수 있습니다. 두 공간 파일의 꼭짓점 순서가 서로 다른 경우 분석에 문제가 발생할 수 있습니다. Tableau는 공간 데이터 원본의 순서에 따라 순서 지정 사양을 해석합니다.

자세한 내용은 Tableau 기술 자료에서 [공간 조인이 느려지고 모양 파일 또는 GeoJSON에서 가져온 KML 또는 SQL 공간 데이터를 사용하여 반전된 결과를 반환함(영문)](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=en-gb) 및 [Tableau에서 라인 및 다각형 가장자리를 변경하여 고급 공간 분석 지원(영문)](https://www.tableau.com/ko-kr/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau?_ga=2.102831876.545437502.1654528953-1215196164.1596129853)을 참조하십시오.

## 참고 항목:

[공간 파일](https://help.tableau.com/current/public/desktop/ko-kr/examples_spatial_files.htm)

[데이터 조인](https://help.tableau.com/current/public/desktop/ko-kr/joining_tables.htm)

[공간 파일에서 Tableau 맵 만들기](https://help.tableau.com/current/public/desktop/ko-kr/maps_shapefiles.htm)

[Tableau에서 이중 축(겹쳐진) 맵 만들기](https://help.tableau.com/current/public/desktop/ko-kr/maps_dualaxis.htm)
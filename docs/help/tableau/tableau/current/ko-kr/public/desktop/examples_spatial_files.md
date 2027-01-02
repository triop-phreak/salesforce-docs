---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c85cbcffcfbab56f382a1ce36b1676164f21a2c3643f9f9af65694e75c829b69
title: 공간 파일
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/examples_spatial_files.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/examples_spatial_files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83fbc02c04679487fd45fd3b8cc3178739fb5ee807d41ae542c61898453e5f99
description: Connect Tableau to spatial files such as Shapefiles, KML, GeoJSON, and Esri File Geodatabases.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 공간 파일

이 항목에서는 Tableau를 모양 파일, MapInfo 테이블, KML(Keyhole Markup Language) 파일, TopoJSON 파일, GeoJSON 파일 및 Esri 파일 지리 데이터베이스에 연결하는 방법을 설명합니다.

**참고:** 공간 데이터 연결 기능은 Tableau Desktop 버전 10.2 이상에서 지원됩니다.  

## 연결 전 확인 사항

공간 파일에 연결하려면 먼저 다음과 같은 파일이 모두 동일한 디렉터리에 있는지 확인하십시오.

- **Esri 모양 파일**: 폴더에 `.shp`, `.shx`, `.dbf` 및 `.prj` 파일과 Esri 모양 파일의 `.zip` 파일이 포함되어 있어야 합니다.
    
    **Esri 파일 지리 데이터베이스**: 폴더에 파일 지리 데이터베이스 `.gdb` 또는 파일 지리 데이터베이스 `.gdb.`의 `.zip`이 포함되어 있어야 합니다.
- **MapInfo 테이블**(Tableau Desktop만 해당): 폴더에 `.TAB`, `.DAT`, `.MAP` 및 `.ID` 또는 `.MID` 및 `.MIF` 파일이 포함되어 있어야 합니다.
- **KML 파일**: 폴더에 `.kml` 파일이 포함되어 있어야 합니다.(다른 파일은 필요하지 않습니다.)
- **GeoJSON 파일**: 폴더에 `.geojson` 파일이 포함되어 있어야 합니다. 참고로, 다른 파일은 필요하지 않습니다.
- **TopoJSON 파일**: 폴더에 `.json` 또는 `.topojson` 파일이 포함되어 있어야 합니다.(다른 파일은 필요하지 않습니다.)

**참고**: 플랫 파일은 전체 폴더의 내용을 가져옵니다.성능을 향상시키려면 불필요한 파일을 제거하고 파일의 데이터 양을 줄이십시오.  
  
현재 버전의 Tableau에서는 요소 기하 도형, 선형 기하 도형 및 다각형에만 연결할 수 있습니다.혼합 기하 도형 유형에는 연결할 수 없습니다.  
  
데이터에 발음 구별 부호(문자의 악센트 부호)가 제대로 표시되지 않는 경우 파일이 **UTF-8**로 인코딩되었는지 확인하십시오.  

## 연결한 후 데이터 원본 설정

Tableau Desktop: 새 데이터 원본 아이콘을 클릭하고 공간 파일을 선택합니다.  
Tableau Cloud 또는 Tableau Server(Creator 역할): 만들기 > 통합 문서를 선택합니다.파일 탭을 선택합니다.

그런 후 다음을 수행합니다.

1. 공간 데이터가 포함된 폴더로 이동하고 연결하려는 공간 파일을 선택합니다.
2. 열기를 선택합니다.

### 공간 파일 데이터 원본 예

다음은 Mac 컴퓨터에서 Tableau Desktop을 사용하는 공간 파일 데이터 원본의 예입니다.

![지상 포유류에 대한 세부 정보가 담긴 데이터 테이블을 보여주는 공간 파일 예시입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/examples_spatial_file1.png)

## 기하 도형 열 작업

필요한 경우 분석을 시작하기 전에 데이터에서 다수의 작업을 수행할 수 있습니다. 예를 들어 필드를 숨기거나 필드명을 바꿀 수 있습니다.그러나 기하 도형 열을 작업할 때는 다음 제한 사항이 적용됩니다.

- 기하 도형 열은 숨길 수 없습니다.
- 기하 도형 열은 분할할 수 없습니다.
- 데이터 원본 페이지에서 기하 도형 열을 사용하는 계산된 필드를 만들 수 없습니다.

## Tableau Desktop의 .ttde 및 .hhyper 파일 정보

컴퓨터의 디렉터리를 탐색할 때 .ttde 또는 .hhyper 파일에 주의해야 합니다. 데이터에 연결하는 Tableau 데이터 원본을 만드는 경우 Tableau가 .ttde 또는 .hhyper 파일을 만듭니다. 섀도 추출이라고도 알려진 이 파일을 사용하여 Tableau Desktop에서 데이터 원본 로드 속도를 향상시킬 수 있습니다. 섀도 추출은 표준 Tableau 추출과 유사하게 기초 데이터 및 기타 정보를 포함하지만 다른 형식으로 저장되며 데이터 복구에 사용할 수 없습니다.

**참고**: 2024.2 이후의 Tableau 버전에서는 .tde 파일이 더 이상 지원되지 않습니다. 이제 모든 추출은 .hyper 형식입니다.

## 참고 항목

[공간 파일에서 Tableau 맵 만들기](https://help.tableau.com/current/public/desktop/ko-kr/maps_shapefiles.htm)
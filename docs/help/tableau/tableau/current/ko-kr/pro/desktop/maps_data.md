---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c7a3cf424e2d3ac751aea091b421ec5700ab351066cf8d5dad82c1f2eb146fe
title: 맵 뷰 작성을 위해 Tableau가 지원하는 위치 데이터
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a542fbd107b28c261abfca3af18685572d68fa67881407c08e542a370a5bf98
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵 뷰 작성을 위해 Tableau가 지원하는 위치 데이터

Tableau는 전 세계의 공항 코드, 도시, 국가, 지역, 영토, 주, 시/도 및 일부 우편 번호와 2차 행정 구역(군에 해당하는 항목)을 지원합니다. 미국 지역 번호, CBSA(Core Based Statistical Areas), MSA(Metropolitan Statistical Areas), 하원의원 선거구 및 우편 번호도 Tableau에서 지원됩니다. 또한, 모든 위도 및 경도 좌표가 십진수 도 단위인 경우 지원됩니다.

**참고**: Tableau가 지원하는 국가별 위치 데이터의 전체 목록에 대해서는 Tableau 웹 사이트에서 [Tableau 맵 정보](https://www.tableau.com/ko-kr/mapdata#data)를 참조하십시오.

  

## Tableau가 위치 데이터를 인식하지 못하는 경우 해결 방법

- **Tableau가 위치 데이터를 인식하여 자동으로 지리적 역할을 필드에 할당하는 경우**(**데이터** 패널에서 필드 옆에 지구 아이콘 ![필드에 지리적 역할이 적용되었음을 나타내는 지구본 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/geoicon.png)이 표시됨) 맵 뷰를 작성할 수 있습니다. 지리적 필드 중 하나를 두 번 클릭하면 맵이 만들어집니다.
- **Tableau가 위치 데이터를 즉시 인식하지 않는 경우** 맵 뷰를 작성할 수 없으며 지리적 역할을 필드에 할당해야 합니다. 자세한 내용은 [필드에 지리적 역할 할당](https://help.tableau.com/current/pro/desktop/ko-kr/maps_geographicroles.htm#AssignRole) 섹션을 참조하십시오.
    
    **참고**: 이 절차는 위치 데이터가 Tableau에 지원되는 경우에만 효과가 있습니다. Tableau에서 지원되지 않는 데이터의 경우 Tableau에서 몇 가지 방법으로 해당 데이터의 매핑을 시도해 볼 수 있습니다.
    
    - [데이터 원본의 위치 이름을 Tableau 위치 이름과 일치하도록 편집](https://help.tableau.com/current/pro/desktop/ko-kr/maps_editlocation.htm)
    - [데이터 사용자 지정 지오코딩](https://help.tableau.com/current/pro/desktop/ko-kr/custom_geocoding.htm)
    - [지리적 데이터 혼합](https://help.tableau.com/current/pro/desktop/ko-kr/maps_customgeocode_ex_datablend.htm)
    - [공간 데이터를 사용하여 맵 뷰 작성](https://help.tableau.com/current/pro/desktop/ko-kr/maps_shapefiles.htm)
    
    **참고:** 공간 데이터 연결 기능은 Tableau Desktop 버전 10.2 이상에서만 지원됩니다.

## 참고 항목

[About Tableau Maps Data(Tableau 맵 데이터 정보)](https://www.tableau.com/ko-kr/mapdata#data)

[About Tableau Maps Partners(Tableau 맵 파트너 정보)](https://www.tableau.com/ko-kr/mapdata#vendors)

## 이 섹션의 다른 문서
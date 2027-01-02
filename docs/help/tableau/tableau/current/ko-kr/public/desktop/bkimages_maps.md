---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0058cb108cc2eda83544a02f8e07ef20fee669c1ce9cad28fd250d8a827be778
title: Google 지도 및 OpenStreetMap의 이미지를 Tableau에서 배경 이미지로 추가
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/bkimages_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/bkimages_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1727298968e1b91a06e999acff69d428b253f26159a5fa1adcee0714d225594e
description: Add Google Maps or OpenStreetMap images as static backgrounds and plot data using coordinates.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Google 지도 및 OpenStreetMap의 이미지를 Tableau에서 배경 이미지로 추가

Google 지도 또는 OpenStreetMap의 이미지를 Tableau에서 정적 배경 이미지로 추가한 다음 그 위에 데이터 요소를 그릴 수 있습니다. Google 지도 또는 OpenStreetMap의 배경 이미지 위에 데이터 요소를 그리려면 데이터의 위도 및 경도 좌표가 모두 필요합니다.

이 항목에서는 Google 지도 및 OpenStreetMap에 사용할 위도 및 경도 좌표를 얻는 방법과 Tableau에서 배경 이미지 위에 이러한 좌표를 그리는 방법을 설명합니다.

## 1단계: 지도 좌표 찾기

아래 단계에 따라 Google 지도 또는 OpenStreetMap에 사용할 지도 좌표를 찾습니다.

### 옵션 1: Google 지도에 데이터 요소 매핑

1. [http://www.gorissen.info/Pierre/maps/googleMapLocation.php](http://www.gorissen.info/Pierre/maps/googleMapLocation.php)으로 이동하고 데이터 요소를 차트로 나타내려는 지역을 찾습니다.
2. 원하는 지역을 찾았으면 해당 지역의 가장 동쪽을 마우스오버하고 맵 오른쪽 아래에 표시되는 경도 좌표를 기록합니다. 지역의 가장 서쪽에서도 같은 작업을 수행합니다.
3. 지역의 가장 북쪽을 마우스오버하고 위도 좌표를 기록합니다. 지역의 가장 남쪽에서도 같은 작업을 수행합니다.
    
    이제 위도 좌표 두 개(북쪽 좌표 하나와 남쪽 좌표 하나)와 경도 좌표 두 개(동쪽 좌표 하나와 서쪽 좌표 하나)가 있어야 합니다.
    
    ![네 개의 상자에 맵 좌표가 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/bkimages_maps1.png)
    
    이러한 좌표를 사용하여 Tableau에서 배경 이미지의 배율을 정의할 수 있으며 위도와 경도 좌표를 사용하여 이미지 위에 데이터 요소를 그릴 수 있습니다.
4. 맵의 스크린샷을 만들어 컴퓨터에 저장합니다.
5. "[2단계: 맵 이미지를 배경 이미지로 추가](#Step2)"의 단계에 따라 이미지를 Tableau에서 배경 이미지로 추가합니다.

### 옵션 2: OpenStreetMap의 맵에 데이터 요소 매핑

1. [http://www.openstreetmap.org](http://www.openstreetmap.org/#map=11/47.6076/-122.5484)로 이동하고 데이터 요소를 그리려는 지역을 zoom in합니다.
2. 상단 메뉴 모음에서 **Export**(내보내기)를 클릭합니다.
    
    Export(내보내기) 창에 뷰에 있는 지역의 위도 및 경도 좌표가 표시됩니다. 이들 좌표를 편집하여 다른 지역을 선택할 수 있습니다.
3. 상자에 표시된 좌표를 기록합니다.
4. 페이지의 오른쪽에서 Share(공유) 아이콘을 클릭하고 **Download**(다운로드) 단추를 클릭합니다.
5. "[2단계: 맵 이미지를 배경 이미지로 추가](#Step2)"의 단계에 따라 이미지를 Tableau에서 배경 이미지로 추가합니다.

## 2단계: 맵 이미지를 배경 이미지로 추가

1. Tableau Desktop을 열고 맵 이미지에 그리려는 데이터에 연결합니다.
2. 맵\> 배경 이미지를 선택하고 배경 이미지 위에 데이터를 그리는 데 사용할 데이터 원본을 선택합니다.
3. 배경 이미지 대화 상자에서 이미지 추가를 클릭합니다.
4. 배경 이미지 추가 대화 상자에서 찾아보기를 클릭한 다음 이전 1단계: 맵 좌표 찾기에서 만든 맵 이미지의 위치로 이동합니다.
5. 배경 이미지 추가 대화 상자에서 다음을 수행합니다.
    
    - **X 필드** 드롭다운 목록에서 경도(생성됨)을 선택합니다.
    - **왼쪽** 상자에서 맵 이미지의 가장 동쪽 경도를 입력합니다.
    - **오른쪽** 상자에서 맵 이미지의 가장 서쪽 경도를 입력합니다.
    - Y 필드 드롭다운 목록에서 위도(생성됨)를 선택합니다.
    - 아래쪽 상자에서 맵 이미지의 가장 남쪽 위도를 입력합니다.
    - 위쪽 상자에서 맵 이미지의 가장 북쪽 위도를 입력합니다.
6. 마쳤으면 배경 이미지 추가 대화 상자와 배경 이미지 대화 상자 모두에서 확인을 클릭합니다.
7. 맵\>배경 맵\>없음을 선택합니다.
    
    배경 맵이 없는 경우에만 배경 이미지가 표시됩니다.
8. 측정값 패널에서 **위도(생성됨)**를 행 선반으로 끌고 **경도(생성됨)**를 열 선반으로 끌어 옵니다.
    
    뷰에 배경 이미지가 나타나야 합니다. 나타나지 않거나 잘못된 배율로 나타나면 다음 단계를 완료하여 축을 수정하십시오.
9. 뷰에서 Y축을 두 번 클릭합니다.
10. 축 편집 대화 상자의 범위에서 **고정**을 선택합니다.
11. **고정된 시작** 텍스트 상자에 맵 이미지의 가장 아래 경도를 입력합니다.
12. **고정된 끝** 텍스트 상자에 맵 이미지의 가장 위 경도를 입력합니다.
13. **확인**을 클릭합니다.
14. 다른 축에 대해 9~13단계를 반복합니다.

배경 이미지에 데이터를 그리는 방법에 대한 자세한 내용은 [배경 이미지 좌표 찾기](https://help.tableau.com/current/public/desktop/ko-kr/bkimages_coordinates.htm)의 1, 2 및 4단계를 참조하십시오.

## 참고 항목:

[뷰에서 배경 이미지 사용](https://help.tableau.com/current/public/desktop/ko-kr/bkimages.htm)

[배경 이미지 좌표 찾기](https://help.tableau.com/current/public/desktop/ko-kr/bkimages_coordinates.htm)

[Mapbox 맵 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_mapbox.htm)

[WMS(Web Map Service) 서버 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_wms.htm)

[배경 맵 선택](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources.htm)
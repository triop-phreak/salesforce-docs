---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7929838baf0927e1aa8e1baeb2c1a512ad1df5a0f21b7998095695cdd76a6f3c
title: Mapbox 맵 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_mapsources_mapbox.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_mapbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba31489e1a3fe288a0470b2f9c71e708268d81ef7535f16b40ddda3c60daf7a8
description: Add and use Mapbox maps in your Tableau workbooks and map views.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Mapbox 맵 사용

Mapbox 맵에 액세스할 수 있으면 해당 맵을 통합 문서에 추가하거나 해당 맵을 사용하여 Tableau Desktop에서 맵 뷰를 만들 수 있습니다. 사용 가능한 국가별 데이터 목록에 대해서는 [지원되는 맵 데이터](https://www.tableau.com/ko-kr/mapdata)를 참조하십시오.

Mapbox 맵을 사용하는 뷰를 Tableau Server, Tableau Cloud 또는 Tableau Public에 게시하면 잠재 고객이 Mapbox 계정 없이도 사용자의 데이터와 Mapbox 맵을 볼 수 있습니다.

Tableau Desktop 2019.2부터 Mapbox 스타일 거리, 아웃도어 및 위성을 Tableau의 맵 계층 패널에서 기본적으로 사용할 수 있습니다. 맵 스타일 및 맵 계층에 대한 자세한 내용은 [맵 디자인 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm)을 참조하십시오.

## Mapbox 맵을 통합 문서에 추가

Tableau Desktop에서 Mapbox 맵을 통합 문서에 추가한 후 배경 맵으로 사용할 수 있습니다.

Mapbox 맵을 통합 문서에 추가하면 맵이 통합 문서와 함께 저장되어 통합 문서를 공유한 모든 사용자가 맵을 사용할 수 있습니다. Mapbox 맵을 Tableau 맵 원본(.tms) 파일로 저장하여 다른 사용자와 공유할 수 있습니다. 그러면 다른 사용자가 빠르게 Mapbox 맵에 연결하고 자신의 통합 문서에 Mapbox 맵을 사용할 수 있습니다. 자세한 내용은 [맵 원본 저장](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_export.htm)을 참조하십시오. Mapbox 맵을 추가하려면

1. Tableau Desktop에서 맵 > 배경 맵 > Mapbox 맵 추가를 선택합니다.
2. Mapbox 맵 추가 대화 상자에서 다음을 추가합니다.
    
    - 스타일 이름: Mapbox 맵의 이름을 입력합니다. 이 이름은 원하는 모든 이름이 될 수 있으며 맵을 추가한 후 배경 맵 메뉴에 나타납니다.
    - URL: 추가할 Mapbox 맵의 스타일 URL을 입력합니다.
        
        이 URL은 Mapbox 맵의 스타일 ID, 액세스 토큰 및 사용자 이름을 포함합니다. 예를 들어 다음과 유사한 형식입니다.
        
        `https://api.mapbox.com/styles/v1/<username>/<styleid>?access_token=<access token>`
    
    ![Mapbox 맵 추가 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/map_mapsources_mapbox4.png)
    
    위 항목에 대한 자세한 내용은 Mapbox API 도움말의 [액세스 토큰](https://docs.mapbox.com/api/overview/#access-tokens-and-token-scopes), [맵](https://docs.mapbox.com/api/maps/) 및 [스타일](https://docs.mapbox.com/api/maps/styles/) 섹션을 참조하십시오.
3. 작업을 마쳤으면 확인을 클릭하여 Mapbox 맵 추가 대화 상자에서 나간 후 닫기를 클릭하여 뷰로 돌아갑니다.

## Mapbox 맵을 사용하여 맵 뷰 만들기

Mapbox 맵을 사용하여 맵 뷰를 만들려면 맵 \> 배경 맵을 선택한 다음 사용하려는 Mapbox 맵을 선택합니다. 그런 다음 맵 뷰를 작성합니다. 자세한 내용은 [Tableau의 매핑 개념](https://help.tableau.com/current/public/desktop/ko-kr/maps_build.htm)을 참조하십시오.

![확장되어 '배경 맵'과 'Mapbox 맵'이 선택된 맵 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/map_mapsources_mapbox3.png)

Mapbox Studio에서 사용자 지정 맵을 만들 때 맵이 메르카토르 투영을 사용하는지 확인하십시오. Tableau는 데이터 요소를 배경 맵에 올바르게 정렬하기 위해 이 투영을 사용합니다. 맵의 투영을 조정하는 방법을 알아보려면 다음을 참조하십시오.

Mapbox 설명서 사이트에서 [맵의 투영 조정(영문)](https://docs.mapbox.com/help/tutorials/create-a-custom-style/?step=5)

### 뷰에서 맵 계층을 더하거나 빼기

Mapbox Studio 맵을 Tableau에 추가하면 맵의 모든 계층도 추가됩니다. Mapbox Studio의 계층 그룹 및 단일 계층은 Tableau의 맵 계층 패널에 개별 계층으로 표시되며 Mapbox Studio에서 설정된 계층 구성을 유지합니다.

Mapbox Studio의 계층 그룹에 해제된 하위 계층이 포함된 경우 맵이 Tableau에 추가될 때 해당 하위 계층도 해제되며 계층 그룹은 맵 계층 패널에서 단일 계층으로 나타납니다. Tableau에서 계층 그룹을 해제했다가 다시 설정하면 해당 계층 그룹의 모든 하위 계층이 설정됩니다.

맵 계층은 Tableau의 데이터 계층과 다릅니다. Tableau에서 데이터 계층은 시/도, 군 등과 같은 다양한 레벨을 기준으로 인구 통계 정보를 포함하는 미리 작성된 타일입니다. 데이터 계층과 Mapbox는 Tableau에서 서로 독립적입니다. 데이터 계층 작동 방식에 대한 자세한 내용은 [맵 디자인 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm)을 참조하십시오.

**참고:** Mapbox Studio의 사용자 지정 맵을 추가하면 해제된 계층이 있는 경우에도 Tableau가 모든 계층의 데이터를 가져옵니다. 맵에 많은 계층과 하위 계층이 포함된 경우 맵 성능이 영향을 받을 수 있습니다. 성능을 향상시키려면 맵을 Tableau에 추가하기 전에 Mapbox Studio에서 계층 및 하위 계층을 추가하거나 제거하십시오.

## 참고 항목:

[WMS(Web Map Service) 서버 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_wms.htm)

[맵 원본 저장](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_export.htm)

[맵 원본 가져오기](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_import.htm)

[배경 맵 선택](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources.htm)

[맵 디자인 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm)
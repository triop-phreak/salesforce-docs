---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a52c4862ea684ee41120834d342c7b8a306d769e742bc856eec901c630461c44
title: 배경 맵 선택
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_mapsources.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14f8eaf13c24e2ff2459832c25d079097d09845483563ff0544dbedf29c356c9
description: Select and change the background map for your map views in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 배경 맵 선택

Tableau는 맵 뷰를 만들기 위해 액세스할 수 있는 배경 맵 집합과 함께 설치됩니다.

기본적으로 Tableau 맵은 Mapbox 맵에서 제공하는 밝게 배경 계층으로 표시됩니다.

Tableau와 함께 설치되는 여덟 가지 배경 맵이 다음 표에 설명되어 있습니다.

| 배경 맵 | 설명 |
| --- | --- |
| 밝게 | 지리적 컨텍스트를 제공하면서 마크에 중점을 둔 섬세한 맵입니다. 데이터가 없는 모든 영역은 흰색 또는 밝은 회색으로 나타납니다. |
| 일반 | '밝게'와 비슷한 범용 맵입니다. 데이터가 없는 육지 영역은 흰색 또는 밝은 회색으로 표시되고 수역은 하늘색으로 표시됩니다. |
| 어둡게 | 지리적 컨텍스트를 제공하면서 마크에 중점을 둔 섬세한 맵입니다. '밝게' 맵의 반대의 맵으로, 데이터가 없는 영역은 검은색 또는 짙은 회색으로 표시됩니다. |
| 거리 | 주요 도로와 대중 교통망을 포함하는 범용 맵입니다. |
| 아웃도어 | 수역과 공원을 포함한 지형과 자연 지물을 포함하는 범용 지도입니다. |
| 위성 | 전 세계 위성 이미지가 포함된 양식화된 맵입니다. |
| 오프라인 | 인터넷에 연결되지 않아도 사용할 수 있는 맵입니다. 이 배경 맵은 성능 향상과 오프라인 액세스를 위해 맵을 구성하는 이미지를 컴퓨터의 캐시에 저장합니다. 자세한 내용은 오프라인 맵 섹션을 참조하십시오. |
| 없음 | 위도와 경도 사이의 데이터를 지도가 아닌 비주얼리제이션 유형에 표시하는 비주얼리제이션입니다. |

## 배경 맵 변경:

Tableau에서 맵 > 배경 맵을 선택하고 사용할 배경 맵을 선택합니다.

## Tableau Desktop에서 기본 배경 맵 변경(사용 중단된 기능)

> [!WARNING]
> 
> **참고:** 기본 배경 맵 변경은 Tableau Desktop의 WMS 맵에서만 작동하는 레거시 기능입니다. 이 기능은 사용하지 않는 것이 좋습니다.

기본 배경 맵을 WMS(Web Map Service) 또는 오프라인 맵으로 설정하도록 선택할 수 있습니다. WMS 맵 사용에 대한 자세한 내용은 [WMS(Web Map Service) 서버 사용](https://help.tableau.com/current/pro/desktop/ko-kr/maps_mapsources_wms.htm)을 참조하십시오.

기본 배경 맵을 지정하려면:

1. Tableau Desktop에서 맵 > 배경 맵 > WMP 맵 추가… 또는 오프라인을 선택합니다.
2. 맵 > 배경 맵 > 기본값으로 설정을 선택하여 선택한 배경 맵을 기본값으로 설정합니다.

배경 맵은 자동으로 Tableau 맵 원본(.tmsd) 파일로 저장되고 내 Tableau 리포지토리의 맵 원본 폴더에

배치됩니다. 이는 이제 모든 새 워크시트의 기본 배경 맵이 됩니다.

## 오프라인 배경 맵 사용

Tableau Desktop에 포함된 오프라인 배경 맵을 사용하여 오프라인 상태에서 맵 뷰에 데이터를 만들고 검토할 수 있습니다.

**오프라인 배경 맵을 사용하려면:**

- Tableau에서 맵 \> 배경 맵 > 오프라인을 선택합니다.

**참고**: 오프라인 배경 맵에서는 컴퓨터에 저장되어 있는 맵 이미지를 사용합니다. 이러한 이미지는 다음 위치에서 찾을 수 있습니다.

- Windows의 경우: `C:\Program Files\Tableau\<Tableau Version>\Local\Maps`
- Mac의 경우: `//Applications/<Tableau Version>.app/Contents/install/local/maps`

관련된 여러 동작이 있지만, 이러한 동작에서 Tableau가 저장되지 않은 맵 이미지를 검색해야 할 수도 있습니다. 새 맵 이미지가 컴퓨터에 저장되어 있지 않은 경우 Tableau에 포함된 온라인 맵에 다시 연결하기 전에는 해당 맵을 로드할 수 없게 됩니다.

다음 중 하나 이상을 수행하려면 온라인 맵에 다시 연결해야 합니다.

- 계층 설정 또는 해제 - 캐시에 저장되지 않은 계층을 설정하면 필요한 정보를 검색하기 위해 Tableau와의 연결이 필요합니다.
- 확대 또는 축소 - 맵을 확대하거나 축소하려면 여러 맵 이미지가 필요합니다. 지정한 확대/축소 수준의 이미지가 캐시에 없는 경우 Tableau에서 업데이트된 맵을 검색해야 합니다.
- 이동 - 이동 시 새 맵 이미지가 필요한 경우가 많습니다. 오프라인으로 작업 중이며 필요한 맵 이미지와 범례가 캐시에 저장되어 있지 않으면 새 이미지와 범례가 로드되지 않습니다.

**Tableau 맵에 다시 연결하려면**

- Tableau Desktop에서 맵 > 배경 맵 > Tableau를 선택합니다.

참고: 맵을 오프라인으로 설정한 다음 통합 문서를 게시하면 게시된 통합 문서는 계속 오프라인(저장된 맵)을 사용하며 앞서 설명한 오프라인 맵의 모든 기능과 제한 사항이 적용됩니다.
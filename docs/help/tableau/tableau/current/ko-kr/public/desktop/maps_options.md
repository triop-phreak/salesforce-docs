---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06d858bcb039b79d8a470cca95a2cf4d9974740bdf69345631c0fc6e3eee68d4
title: 맵 디자인 사용자 지정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c53fee02f0aeece0899e73a4f1aa40eafd38bd50052c3970cb4e83e6b7883939
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵 디자인 사용자 지정

이 문서에서는 Tableau에서 맵 뷰의 표시를 사용자 지정하는 방법을 설명합니다.

**참고**: 이 문서의 많은 작업에는 **맵 계층** 패널이 사용됩니다. 이 패널을 열려면 **맵** > **맵 계층**을 선택합니다. 이전 버전의 Tableau에서는 맵 \> **맵 옵션**을 선택합니다.

## Tableau 배경 맵 스타일 선택

Tableau 배경 맵에 연결한 경우 기본 제공되는 여섯 가지 배경 맵 스타일(일반, 밝게, 어둡게, 거리, 아웃도어 및 위성) 중에서 선택할 수 있습니다. 아래에서 이러한 스타일을 확인할 수 있습니다.

<table><tbody><tr><td><span class="uicontrol">일반</span></td><td><span class="uicontrol">밝게</span></td><td><span class="uicontrol">어둡게</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/map_options_normal.png" alt="Tableau에서 일반 배경 맵 스타일을 사용한 맵입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/map_options_grey.png" alt="Tableau에서 밝게 배경 맵 스타일을 사용한 맵입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/map_options_dark.png" alt="Tableau에서 어둡게 배경 맵 스타일을 사용한 맵입니다."></td></tr><tr><td><span class="uicontrol">거리</span></td><td><span class="uicontrol">아웃도어</span></td><td><span class="uicontrol">위성</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/map_options_streets.png" alt="Tableau에서 거리 배경 맵 스타일을 사용하여 해당 지역의 거리를 표시하는 맵입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/map_options_outdoors.png" alt="Tableau에서 아웃도어 배경 맵 스타일을 사용하여 해당 지역의 지형을 보여주는 맵입니다."></td><td><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/map_options_satellite.png" alt="Tableau에서 위성 배경 맵 스타일을 사용하여 해당 지역의 위성 뷰를 보여주는 맵입니다."></td></tr></tbody></table>

**Tableau 배경 맵 스타일을 선택하려면**

1. 맵 > 맵 계층을 선택합니다.
2. 작업 영역 왼쪽에 있는 맵 계층 패널의 배경 아래에서 스타일 드롭다운 메뉴를 클릭하고 배경 맵 스타일을 선택합니다.

![배경 스타일과 표시되는 계층을 구성하기 위한 옵션이 있는 맵 계층 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/layers2.png)

기본 제공되는 Tableau 배경 맵에 대한 자세한 내용은 [배경 맵 선택](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources.htm)을 참조하십시오.

## 고유한 배경 맵 가져오기

기본 제공되는 Tableau 배경 맵 스타일이 요구 사항을 충족하지 않는 경우 WMS(Web Map Service) 또는 Mapbox 맵에서 고유한 배경 맵을 가져올 수 있습니다.

고유한 배경 맵을 가져오려면

1. 맵 \> 배경 맵 > 맵 서비스를 선택합니다.
2. 맵 서비스 대화 상자에서 추가를 클릭하고 WMS 서버 또는 Mapbox 맵을 추가하도록 선택합니다.
3. 표시되는 메시지에 따라 Tableau를 선택한 맵 서비스에 연결합니다.
    
    자세한 내용은 [WMS(Web Map Service) 서버 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_wms.htm) 또는 [Mapbox 맵 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_mapbox.htm)을 참조하십시오.
4. 마쳤으면 **닫기**를 클릭합니다.
5. 맵 \> 배경 맵을 선택하고 사용할 배경 맵을 선택합니다.
    
    선택한 배경 맵을 포함하도록 맵이 업데이트됩니다.

## 정적 배경 이미지 추가

고유한 배경 맵을 가져오는 것에 더해 정적 배경 이미지를 통합 문서에 추가하고 해당 이미지에 데이터를 표시할 수 있습니다. 예를 들어 Google 지도 이미지를 가져와 데이터를 표시할 수 있습니다.

자세한 내용은 다음 항목을 참조하십시오.

- [뷰에서 배경 이미지 사용](https://help.tableau.com/current/public/desktop/ko-kr/bkimages.htm)
- [Google 지도 및 OpenStreetMap의 이미지를 Tableau에서 배경 이미지로 추가](https://help.tableau.com/current/public/desktop/ko-kr/bkimages_maps.htm)
- [배경 이미지 좌표 찾기](https://help.tableau.com/current/public/desktop/ko-kr/bkimages_coordinates.htm)

## 맵 계층 표시 또는 숨기기

Tableau 배경 맵을 사용하거나 사용자 지정 계층이 포함된 WMS 맵 또는 Mapbox 맵을 사용하는 경우 배경 맵의 계층을 표시하거나 숨겨 지리적 공간 데이터의 틀이 되는 배경 요소를 사용자 지정할 수 있습니다. 예를 들어 도로 및 고속도로 또는 미국 시군구 경계선 등을 맵에 중첩시켜 데이터에 의미를 부여할 수 있습니다.

**맵 계층을 추가 또는 제거하려면**

1. 맵 > 맵 계층을 선택합니다.
2. 맵 계층 패널의 맵 계층 섹션에서 하나 이상의 맵 계층을 선택합니다.
    
    **참고:** 일부 맵 계층은 특정 확대/축소 수준에서만 표시됩니다. 현재 확대/축소 수준에서 맵 계층을 사용할 수 없는 경우 맵 계층이 회색으로 나타납니다.  
      
    사용할 수 없는 계층을 사용하려면 뷰에서 추가로 확대하십시오.

![기본도, 토지피복도, 국가/지역 경계선, 국가/지역 명칭, 주/시/도 경계선, 주/시/도 명칭이 선택된 맵 계층 패널입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/buildmap2.png)

일부 맵 계층은 특정 스타일로 작동하도록 작성되었습니다. 다음은 사용 가능한 여러 맵 계층에 대한 설명입니다. 이러한 계층 중 일부는 특정 맵 스타일을 사용할 때만 사용할 수 있습니다.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>계층 이름</th><th>설명</th><th>표시되는 맵 스타일</th></tr></thead><tbody><tr class="Body-Body1"><td>기본도</td><td>물과 땅을 포함한 기본도 맵을 표시합니다.</td><td>전체</td></tr><tr class="Body-Body2"><td>토지피복도</td><td>황무지 영역과 공원에 음영을 지정하여 맵에 깊이를 제공합니다.</td><td>위성을 제외한 전체</td></tr><tr class="Body-Body2"><td>지형</td><td>수직 표고 변화의 기복을 표시합니다.</td><td>위성을 제외한 전체</td></tr><tr class="Body-Body1"><td>해안선</td><td>해안선을 표시합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body2"><td>도로, 고속도로, 노선</td><td>고속 도로와 시(도시) 지선을 마크합니다. 이 계층에는 고속 도로와 거리 이름도 포함됩니다.</td><td>전체</td></tr><tr class="Body-Body1"><td>국가/지역 경계선(옅은색)</td><td>국가/지역 경계선 및 이름을 연한 회색 윤곽으로 표시합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body2"><td>국가/지역 명칭(옅은색)</td><td>국가 및 지역 이름을 연한 회색으로 표시합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body1"><td>국가/지역 경계선</td><td>국가 및 지역 경계선을 진한 회색으로 하이라이트합니다.</td><td>전체</td></tr><tr class="Body-Body2"><td>국가/지역 명칭</td><td>국가 및 지역 이름을 진한 회색으로 하이라이트합니다.</td><td>전체</td></tr><tr class="Body-Body1"><td>주/시/도 경계선(옅은색)</td><td>-주/도 경계선 및 이름을 연한 회색 윤곽으로 표시합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body2"><td>주/시/도 명칭(옅은색)</td><td>주 및 도 이름을 연한 회색으로 표시합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body1"><td>주/시/도 경계선</td><td>-주/도 경계선을 진한 회색으로 하이라이트합니다.</td><td>전체</td></tr><tr class="Body-Body2"><td>주/시/도 명칭</td><td>-주/도 이름을 진한 회색으로 하이라이트합니다.</td><td>전체</td></tr><tr class="Body-Body1"><td>시군구 경계선</td><td>2단계 행정 경계 및 미국 시군구 경계선을 하이라이트합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body2"><td>시군구 명칭</td><td>2단계 행정 명칭 및 미국 시군구 명칭을 하이라이트합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body1"><td>우편번호 경계</td><td><p>미국 및 일부 국가의 우편번호와 우편번호 경계를 표시합니다. 이 계층을 보려면 확대해야 합니다.</p></td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body2"><td>우편번호 레이블</td><td>미국 및 일부 국가의 우편번호 및 우편번호 경계 레이블을 표시합니다. 이 계층을 보려면 확대해야 합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body1"><td>지역번호 경계</td><td>미국 지역번호 경계를 표시합니다. 이 계층을 보려면 확대해야 합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body2"><td>지역번호 레이블</td><td>미국 지역번호의 레이블을 표시합니다. 이 계층을 보려면 확대해야 합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body1"><td>미국 대도시 경계(CBSA)</td><td>미국 대도시 통계 지역 및 대도시 지역 경계를 표시합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body2"><td>미국 행정청 레이블(CBSA)</td><td>미국 대도시 통계 지역 및 대도시 지역의 레이블을 표시합니다.</td><td>밝게, 어둡게, 일반</td></tr><tr class="Body-Body2"><td>수계 레이블</td><td>수계의 레이블을 표시합니다.</td><td>전체</td></tr><tr class="Body-Body2"><td>시(도시)</td><td>시(도시)의 레이블을 표시합니다.</td><td>전체</td></tr><tr class="Body-Body2"><td>관심 지점</td><td>학교, 공원, 묘지, 사업체 및 중요 건물과 같은 관심 지점에 대한 레이블을 표시합니다. 이 계층은 확대/축소 수준에 종속됩니다.</td><td>전체</td></tr><tr class="Body-Body2"><td>동네</td><td>시(도시) 내 동네의 레이블을 표시합니다. 이 계층을 보려면 확대해야 합니다.</td><td>전체</td></tr><tr class="Body-Body2"><td>지하철 및 기차역</td><td>지하철 및 기차역의 이름을 표시합니다. 이 계층을 보려면 확대해야 합니다.</td><td>위성을 제외한 전체</td></tr><tr class="Body-Body1"><td>건물 외곽선</td><td>사용 가능한 경우 건물 윤곽을 표시합니다. 이 계층을 보려면 확대해야 합니다.</td><td>위성, 거리, 아웃도어</td></tr><tr class="Body-Body1"><td>번지</td><td>건물 외곽선을 포함하거나 포함하지 않고 건물의 번지를 표시합니다. 이 계층을 보려면 확대해야 합니다.</td><td>거리, 아웃도어</td></tr><tr class="Body-Body1"><td>등고선</td><td>미터 단위의 수직 표고 변화를 나타내는 선을 표시합니다. 이 계층은 확대/축소 수준에 종속됩니다.</td><td>아웃도어</td></tr></tbody></table>

## 미국 인구 통계 데이터에 대한 계층을 추가합니다.

Tableau 배경 맵을 사용하는 경우 미국 인구 조사 정보를 표시하는 미리 정의된 다양한 데이터 계층을 설정할 수 있습니다. 이러한 계층의 데이터는 미국 ACS 센서스에서 수집된 인구 통계 데이터 용입니다.

**참고:** 맵 데이터 계층은 미국 위치에만 사용할 수 있습니다.  
  
미국 이외 국가의 위치에 대한 데이터 계층을 추가하려면 원하는 인구 통계 정보가 포함된 WMS 서버에 연결하면 됩니다. 자세한 내용은 [WMS(Web Map Service) 서버 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_wms.htm)을 참조하십시오.

**맵 뷰에 미국 데이터 계층을 추가하려면**

1. 맵 > 맵 계층을 선택합니다.
2. 맵 계층 패널의 **데이터 계층**에서 다음을 수행합니다.
    
    - **계층** 드롭다운 메뉴를 클릭하고 데이터 계층을 선택합니다.
    - 기준 드롭다운 메뉴를 클릭하고 데이터를 **시/도**, **시군구**, **우편번호** 또는 **블록 그룹**을 기준으로 데이터를 계층화하도록 선택합니다.
    - 사용 드롭다운 메뉴를 클릭하여 색 구성표를 선택합니다.

![데이터 계층 패널을 하이라이트하여 데이터 요소가 겹쳐진 미국 맵을 보여주는 비주얼리제이션으로, 맵의 데이터 요소가 청록색 스펙트럼을 사용하여 주별 인구를 보여줍니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/buildmap4.png)

데이터 계층을 선택하면 맵에 음영으로 추가되며 계층의 색상을 설명하는 범례가 표시됩니다. 이 범례를 숨기거나 표시하려면 언제든지 맵 \> 맵 범례를 선택합니다.

## 마크 유형 변경

기본적으로 뷰에 지리적 필드를 추가하면 요소 맵이 만들어집니다. 이 요소 맵을 다각형 맵(채워진 맵), 라인 맵 또는 밀도 맵(히트 맵)으로 변경할 수 있습니다.

**참고**: 채워진 맵은 시(도시) 또는 우편번호 수준에서 사용할 수 없습니다.

요소 맵을 채워진 맵 또는 라인 맵으로 변경하려면

- 마크 카드에서 마크 유형 드롭다운을 클릭한 다음 맵을 선택합니다.
    
    ![맵 마크 유형이 선택된 마크 카드 드롭다운입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_marks.png)

요소 맵을 히트 맵(밀도 맵)으로 변경하려면

- 마크 카드에서 마크 유형 드롭다운을 클릭한 다음 밀도를 선택합니다.
    
    ![밀도 마크 유형이 하이라이트된 마크 유형 드롭다운입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/density_densitymark.png)

## 세부 수준 추가

맵에서는 세부 수준을 추가할 때마다 데이터가 추가로 세분화됩니다. 예를 들어 아래 예제에서와 같이 비만율을 주 수준에서 표시하거나 시군구 수준으로 드릴다운할 수 있습니다. 세부 수준을 추가하거나 제거하면 맵의 구성이 변경됩니다.

![녹색과 노란색 등 다양한 색조로 표시된 주를 나타낸 미국 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_customize7.png) ![녹색과 노란색 등 다양한 색조로 표시된 주를 나타낸 미국 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_customize8.png)

뷰에 세부 수준을 추가하려면

- 차원에서 지리적 필드를 마크 카드의 세부 정보로 끌어옵니다.

## 색상 추가

맵 뷰에 색상을 추가할 때는 두 가지 방법을 사용할 수 있습니다. 범주별로 위치에 색상을 지정하거나 양적으로 위치에 색상을 지정할 수 있습니다.

**맵의 위치에 범주별로 색상을 지정하려면**

- **데이터** 패널에서 차원을 마크 카드의 색상으로 끌어옵니다.
    
    아래의 이미지는 서부, 중부, 남부 및 동부의 지역별로 색상이 지정된 미국의 각 주를 보여 줍니다. 마크 카드의 색상에 Region 차원이 있습니다.
    
    ![지역별로 분류된 미국 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_customize3.png)

맵의 위치에 양적으로 색상을 지정하려면

- **데이터** 패널에서 측정값을 마크 카드의 색상으로 끌어옵니다.
    
    아래의 이미지는 달성한 매출액을 기준으로 색상이 지정된 미국의 각 주를 보여 줍니다. 마크 카드의 색상에 Sales 측정값이 있습니다.
    
    ![미국의 채워진 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_customize2.png)

색상에 대한 자세한 내용은 [색상표 및 효과](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties_color.htm)을 참조하십시오.

## 레이블 추가

위치에 레이블을 추가하여 더 많은 컨텍스트를 제공할 수 있습니다. 예를 들어 위치 이름 및 매출에 대한 레이블을 추가할 수 있습니다.

데이터에 레이블을 추가하려면 **데이터** 패널에서 차원 또는 측정값을 마크 카드의 레이블에 끌어옵니다.

레이블이 위치의 중앙(다각형인 경우) 또는 측면(데이터 요소인 경우)에 표시됩니다.

여러 레이블을 추가할 수 있습니다.

![국가 이름과 매출 비율을 표시한 국가별 레이블이 지정된 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_customize10.png)

## 데이터 요소의 크기 조정

데이터 요소의 크기를 조정하여 비교 및 대조하거나 작은 데이터 요소를 보기 쉽게 만들 수 있습니다.

데이터 요소의 크기를 균일하게 조정하려면

- 마크 카드에서 크기를 클릭하고 슬라이더를 왼쪽 또는 오른쪽으로 조정합니다.
    
    ![마크 크기 슬라이더 바입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_customize5.png)

데이터 요소의 크기를 양적으로 조정하려면

- 측정값에서 필드를 마크 카드의 크기로 끌어옵니다.
    
    ![미국 중서부의 도시 지역을 나타낸 요소 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_customize4.png)

## 사용자 지정 도구 설명 만들기

사용자 지정 도구 설명을 만들어 대상이 위치를 마우스오버하거나 클릭할 때 위치에 대한 추가 정보를 표시할 수 있습니다. 모든 마크에 대해 표시할 고유한 정보를 입력하거나 각 마크와 관련된 정보로 업데이트되는 필드를 추가할 수 있습니다.

![뉴멕시코 주 콜팩스 카운티에 대한 도구 설명이 표시된 미국 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_customize6.png)

**도구 설명에 필드를 추가하려면**

- 데이터 패널에서 필드를 마크 카드의 도구 설명으로 끌어옵니다.

**도구 설명을 편집하려면**

1. 마크 카드에서 도구 설명을 클릭합니다.
2. 도구 설명 편집 대화 상자에서 도구 설명을 표시할 때 사용할 서식을 지정합니다.

도구 설명 사용자 지정에 대한 자세한 내용은 [도구 설명 서식](https://help.tableau.com/current/public/desktop/ko-kr/formatting_specific_titlecaption.htm#Format_tooltips) 및 [마크에 도구 설명 추가](https://help.tableau.com/current/public/desktop/ko-kr/viewparts_marks_markproperties.htm#TooltipProp)을 참조하십시오.

## 참고 항목:

[Tableau의 매핑 개념](https://help.tableau.com/current/public/desktop/ko-kr/maps_build.htm)

[WMS(Web Map Service) 서버 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_wms.htm)

[Mapbox 맵 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_mapbox.htm)

[배경 맵 선택](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources.htm)
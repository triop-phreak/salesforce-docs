---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 794cf3e37e185b50c38989234bfc7870cabe7d30f020b558eae79d80b097ffd0
title: Tableau에서 기점과 종점 간의 경로를 표시하는 맵 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_howto_origin_destination.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_origin_destination.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bb304551b10f51f6c82acfcec6a17d27c304fe67114ca3232af26f3c5d692bf
description: Create spider (origin-destination) maps that show paths between hubs and points.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau에서 기점과 종점 간의 경로를 표시하는 맵 만들기

Tableau Desktop에서 기점과 종점 간의 경로를 표시하는 맵을 만들 수 있습니다. 이러한 유형의 맵은 스파이더 맵 또는 기점-종점 맵이라고도 합니다.

스파이더 맵은 주변의 많은 요소로 연결되는 허브로 작업할 때 매우 유용합니다. 이 맵은 원점과 하나 이상의 목적지 위치 사이에서 경로를 표시하는 뛰어난 방법입니다.

Tableau에서 여러 가지 방법으로 스파이더 맵을 만들 수 있습니다. 이 항목에서는 두 가지 예제를 사용하여 스파이더 맵을 만드는 방법을 설명합니다. 이 항목의 예제에 따라 데이터 원본을 설정하고 서로 다른 두 스파이더 맵에 사용할 뷰를 작성하는 방법을 배워 보십시오.

데이터에 적합한 다른 예제에 대해서는 다음과 같은 Tableau Public 통합 문서를 참조하십시오.

- [Puget Sound Radio Tower Bandwidth(퓨젯 사운드 방송탑 대역폭)](https://public.tableau.com/shared/Z4WHPB222?:display_count=yes)
- [Recruitment Strategies in the English Premier League(영국 프리미어 리그의 채용 전략)](https://public.tableau.com/views/EPLRecruitmentStrategies_10_0/EPLTransferMovement?:embed=y&:display_count=yes)
- [2014 U.S. Flight Departure Delays(2014년 미국 항공편 출발 지연)](https://public.tableau.com/views/OnTimeFlights2014_92/Departures?:embed=y&:display_count=yes)

참고: 다음 예제의 데이터 원본에는 각각 고유한 경로 ID가 있고 서로 다른 행에 있는 요소가 있습니다. 기점과 종점 데이터가 동일한 행에 있는 경우 MAKELINE 함수를 사용하여 두 공간 요소 사이의 라인 마크를 생성할 수 있습니다. [MAKELINE을 사용하여 비주얼리제이션 만들기](https://help.tableau.com/current/public/desktop/ko-kr/functions_functions_spatial.htm#Create2)를 참조하십시오.

## 예제 1: 프랑스 파리의 지하철역 통행량

작성 방법 알아보기

### 데이터 원본 설정

Tableau에서 이 유형의 스파이더 맵을 만들려면 데이터 원본에 다음과 같은 정보가 포함되어야 합니다.

- 모든 고유 경로에 대한 경로 ID. 자세한 내용은 아래의 [Line Group (Path ID) 열](#LineGroup)을 참조하십시오.
- 각 데이터 요소(위치)의 그리기 순서를 정의하는 숫자. 자세한 내용은 아래의 [Order of Points 열](#Order)을 참조하십시오.
- 모든 위치에 대한 위도 및 경도 좌표. 아래의 예제 테이블을 참조하십시오.
- 위치 이름이 있는 열(추천하지만 필수는 아님).

다음 표는 Tableau Public에 있는 [Tableau에서 스파이더 맵 만들기 예제 1 통합 문서](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1)에 포함된 Transports 데이터 원본의 일부입니다. 이 데이터 원본은 프랑스 파리에 있는 모든 지하철역의 통행량 데이터를 포함합니다. 두 지하철 노선의 처음 세 개 지하철역이 이 예제에 포함되어 있으며 필수 열 **Line Group (Path ID)**, **Order of Points**, **Latitude** 및 **Longitude**를 포함합니다. 또한 명확성과 구성을 위해 추가적으로 **Line**, **Station** 및 **Traffic** 열을 포함하지만, 이러한 열은 맵 뷰 작성에 필요하지 않습니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Line</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Line Group (Path ID)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Order of Points</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Station</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Traffic</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La Défense (Grande Arche)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.891934</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.237883</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14,275,382</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esplanade de la Défense</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.887843</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.250442</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9,843,051</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pont de Neuilly</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.884509</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.259892</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">6,902,931</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Boulogne-Jean-Jaurès</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.842222</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.238836</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">3,847,782</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porte d'Auteuil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.848074</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.258648</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">687,237</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Michel-Ange-Auteuil</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">48.847740</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2.264297</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2,222,709</td></tr></tbody></table>

**Line Group (Path ID) 열**

각 경로에는 고유 키 또는 문자열이 있으며, 이러한 키나 문자열이 해당 경로의 모든 위치에 추가되었습니다.

이 예제에서는 Line Group (Path ID) 열이 고유 경로를 식별하는 데 사용됩니다. 이 열을 사용하여 스파이더 맵을 만듭니다.

예를 들어 위 표에는 두 지하철 노선(1 및 10 Boucle)이 있으며 지하철 노선 각각에는 **Line Group (Path ID)** 열에 나와 있는 고유한 경로 ID가 있습니다. 지하철 노선 1의 경우 Line Group은 1입니다. 지하철 노선 10 Boucle의 경우 Line Group은 10입니다. 노선 1의 모든 위치는 Line Group 1을 포함하고 노선 10 Boucle의 모든 위치는 Line Group 10을 포함합니다.

Order of Points 열

이 열은 요소 순서와 맵에서 첫 번째 데이터 요소부터 마지막 데이터 요소까지 라인이 그려지는 방향을 정의합니다. 이 예에서는 지하철 노선의 시작과 끝에 해당합니다. 한 경로에 두 개 이상의 위치가 있는 경우 이 필드를 통해 올바른 경로가 그려지므로(점을 연결하는 것으로 생각할 수 있음) 이 필드가 매우 중요합니다.

위 예제 표에는 노선 1에 세 개의 역이 있으며. **Order of Points** 열에 있는 **1**부터 **3**까지의 숫자를 사용하여 La Défense (Grande Arche)부터 Pont de Neuilly의 순서로 나열됩니다. 10 Boucle 노선도 마찬가지입니다.

### 기본적인 맵 구성 요소:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>열 선반</b>:</td><td><i>경도</i>(경도 지리적 역할이 할당된 연속형 측정값)</td></tr><tr><td><b>행 선반</b>:</td><td><i>위도</i>(위도 지리적 역할이 할당된 연속형 측정값)</td></tr><tr><td><b>세부 정보</b>:</td><td><i>경로 ID 필드</i>(불연속형 차원)</td></tr><tr><td><b>경로</b>:</td><td><i>Order 필드</i>(연속형 차원)</td></tr><tr><td><b>마크 유형</b>:</td><td><i>라인</i></td></tr></tbody></table>

### 맵 뷰 작성

이 예제를 따라 하려면 Tableau Public에서 [Tableau에서 스파이더 맵 만들기 예제 1 통합 문서](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1)를 다운로드하고 Tableau Desktop에서 엽니다.

1. **Tableau에서 스파이더 맵 만들기 예제 통합 문서**에서 새 워크시트 아이콘을 클릭합니다.
2. 새 워크시트의 측정값에서 Longitude를 열 선반으로 끌어오고, Latitude를 행 선반으로 끌어 놓습니다.
3. 데이터 패널에서 Line Group(Path ID)(라인 그룹(경로 ID))를 마크 카드의 세부 정보로 끌어옵니다.
4. 마크 카드에서 마크 유형 드롭다운 목록을 클릭한 다음 라인을 선택합니다.
    
    모든 요소를 연결하는 라인으로 맵 뷰가 업데이트됩니다. 마크 카드에 경로 단추가 나타나야 합니다.
    
    ![맵 위의 라인 차트입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap7.png)
5. 데이터 패널에서 Point Order(요소 순서)를 마크 카드의 Path(경로)로 끌어옵니다.
    
    Point Order가 합계로 집계됩니다.
6. 마크 카드에서 SUM(Point Order) 필드를 마우스 오른쪽 단추로 클릭하고 차원을 선택합니다.
    
    각 지하철 노선에 대한 라인으로 맵 뷰가 업데이트됩니다.
    
    ![파란색 라인으로 구성된 네트워크를 보여주는 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap8.png)
7. 데이터 패널에서 Line Group (Path ID)(라인 그룹(경로 ID))를 마크 카드의 색상으로 끌어옵니다.
    
    이제 각 라인에 고유한 색상이 연결되며 뷰에 색상 범례가 추가되었습니다.
8. 데이터 패널에서 경도를 열 선반으로 끌어와 첫 번째 경도 필드 오른쪽에 배치합니다.
    
    이제 열 선반에 Longitude 필드 두 개가 있습니다. 두 개의 동일한 맵이 포함되도록 뷰가 업데이트됩니다. 두 개의 탭으로 마크 카드가 업데이트됩니다. 한 탭은 왼쪽에 있는 맵의 마크 카드이고 다른 한 탭은 오른쪽에 있는 맵의 마크 카드입니다. 이러한 탭 각각을 사용자 지정하여 각 맵 뷰의 시각적 세부 정보를 변경할 수 있습니다. 두 맵의 시각적 세부 정보를 동시에 제어하는 모두 탭도 있습니다.
    
    ![라인 마크 유형이 선택된 마크 카드 드롭다운입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap9.png)
9. 마크 카드에서 아래쪽 **AVG(Longitude)(2)** 탭을 클릭합니다.
10. 마크 카드의 아래쪽 AVG (Longitude) 탭에서 마크 유형 드롭다운을 클릭하고 자동을 선택합니다.
    
    오른쪽에 있는 맵 뷰가 업데이트되어 요소 맵이 됩니다.
    
    ![요소 맵 옆에 스파이더 맵이 있는 이중 축 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap11.png)
11. 열 선반에서 오른쪽에 있는 두 번째 AVG (Longitude) 필드를 마우스 오른쪽 단추로 클릭하고 이중 축을 선택합니다.
    
    ![요소 맵 옆에 스파이더 맵이 있는 이중 축 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap10.png)
    
    이제 맵 뷰가 서로 겹쳐집니다.
12. 데이터 패널에서 Traffic(교통량)을 아래쪽 AVG (Longitude) 마크 카드의 크기로 끌어 놓습니다.
    
    지하철역별 통행량을 표시하도록 데이터 요소의 크기가 업데이트됩니다.
13. 마크 카드에서 크기를 클릭하고 슬라이더를 오른쪽으로 이동합니다.
14. 마크 카드에서 색상을 클릭한 다음 효과에서 **테두리** 드롭다운을 클릭하고 색상을 선택합니다.
    
    이제 뷰가 완성되었습니다. 각 지하철 노선에서 통행량이 가장 많은 지하철역을 빠르게 찾을 수 있습니다.
    
    ![다양한 허브로 연결되는 선이 있는 스파이더 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap12.png)

#### 뷰의 정보량 필터링

뷰에 표시되는 라인의 양을 필터링하고 싶습니다.

- 데이터 패널에서 Line Group(라인 그룹)을 필터 선반으로 끌어옵니다.
    
    Line Group(라인 그룹) 필드를 마우스 오른쪽 클릭하고 필터 표시를 선택하여 뷰에 필터 카드를 표시할 수도 있습니다.  
    ![스파이더 맵의 라인 그룹입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_build9.png)

## 예제 2: 워싱턴주 시애틀의 자전거 공유 데이터

작성 방법 알아보기

### 데이터 원본 설정

첫 번째 예제와 유사하게, 이 유형의 스파이더 맵의 경우 데이터 원본에 다음과 같은 정보가 포함되어야 합니다.

- 모든 고유 경로에 대한 경로 ID. 자세한 내용은 아래의 [Path ID 열](#Path)을 참조하십시오.
- 모든 위치에 대한 위도 및 경도 좌표. 아래의 예제 테이블을 참조하십시오.

- 데이터 원본에서 각 경로에 대한 행 2개. 원점 위치 데이터에 대한 행 하나와 목적지 위치 데이터에 대한 행 하나가 있어야 하며, 모든 경로에 대해 반복되어야 합니다. 이 단계는 Tableau가 경로를 올바르게 그릴 수 있게 해 주는 중요한 단계입니다. 자세한 내용은 아래의 [Origin-destination 행](#Origin)을 참조하십시오.

- 위치 이름이 있는 열(추천하지만 필수는 아님).

이 예제는 [Tableau에서 스파이더 맵 만들기 예제 2 통합 문서](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample)에 포함된 시애틀 자전거 공유 데이터 원본의 일부입니다. 이 데이터 원본에는 **Origin-Destination**, **Station**, **Path ID**, **Latitude** 및 **Longitude** 열이 있습니다. 이 데이터 원본의 끝에 있는 세 열만 스파이더 맵을 만들 때 필요하며, Origin-Destination 및 Location Name 열은 명확성을 높이고 구성을 도와 줍니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Origin-Destination</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Station</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Path ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origin</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origin</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61576</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.34843</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origin</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61613</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.34108</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origin</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47.61303</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122.34410</td></tr></tbody></table>

Origin-destination 행

만들려는 고유 경로마다 데이터 원본에서 원점 위치에 대한 행, 목적지 위치에 대한 행이 필요합니다. 즉, 원점 위치가 모든 목적지 위치와 짝을 이룹니다.

예를 들어 도시에서 한 원점 자전거 공유 위치와 여러 목적지 위치 사이의 경로를 표시하는 경우 _모든 단일 경로_에 대해 원점 위치에 대한 행과 목적지 위치에 대한 행이 필요합니다.

위 예제에서 원점 스테이션 BT-01은 여러 다양한 목적지 위치(BT-01, BT-03, BT-04, BT-05)와 짝을 이루어 자전거가 BT-01 위치에서 체크아웃된 후 동일한 위치나 다른 위치에서 반환되었음을 보여 줍니다. 각 원점-목적지 쌍은 색상으로 구분되어 한 경로를 구성합니다. 이 개념을 자세히 설명하기 위해 Origin-Destination 열이 있지만 이 열은 필수적이지 않습니다.

Path ID 열

Path ID 열은 원점에서 목적지까지의 고유 경로를 식별하는 데 사용됩니다. 이 열을 사용하여 스파이더 맵을 만듭니다.

각 원점 위치와 목적지 위치에는 쌍을 식별하는 고유한 키나 문자열이 있습니다.

아래 예제에서 첫 번째 원점-목적지 경로의 Path ID는 BT-01\_BT-01이고. 두 번째 원점-목적지 경로의 Path ID는 BT-01\_BT-03입니다. 각 Path ID는 원점 위치에 대해 한 번, 목적지 위치에 한 번 나열되므로 두 번씩 나열됩니다. 이전과 마찬가지로, 각 쌍은 색상으로 구분되어 한 경로를 구성합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Origin-Destination</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Location Name</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Path ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origin</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origin</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-03</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47.61576</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122.34843</td></tr></tbody></table>

**참고**: Path ID로 무엇이든 사용할 수 있지만. 나중에 위치를 필터링할 수 있도록 복잡한 계산된 필드를 만들려면 모든 경로에서 일관된 Path ID를 사용하는 것이 좋습니다. 이렇게 하는 최상의 방법은 원점 위치 이름과 목적지 위치 이름을 결합하고 그 사이에 구분 기호를 삽입하여 Path ID를 만드는 것입니다. 예를 들어 원점 위치 BT-01과 목적지 위치 BT-03에 대한 Path ID는 BT-01\_BT-03입니다. 이렇게 해야 하는 이유를 예제를 통해 확인하려면 [옵션 2: 동적 필터 만들기:](#Filterodmaps) 섹션을 참조하십시오.

### 기본적인 맵 구성 요소:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>열 선반</b>:</td><td><i>경도</i>(경도 지리적 역할이 할당된 연속형 차원)</td></tr><tr><td><b>행 선반</b>:</td><td><i>위도</i>(위도 지리적 역할이 할당된 연속형 차원)</td></tr><tr><td><b>세부 정보</b>:</td><td><i>경로 ID 필드</i>(불연속형 차원)</td></tr><tr><td><b>마크 유형</b>:</td><td><i>라인</i></td></tr></tbody></table>

### 맵 뷰 작성

데이터 원본을 설정했으면 Tableau Desktop에 데이터 원본을 연결하고 스파이더 맵을 작성할 수 있습니다. 이 예제를 따라 하려면 Tableau Public에서 [Tableau에서 스파이더 맵 만들기 예제 2 통합 문서](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample)를 다운로드합니다.

1. 데이터 패널에서 경도를 열 선반으로 끌고 위도를 행 선반으로 끌어옵니다.
2. 열 선반에서 Longitude 필드를 마우스 오른쪽 단추로 클릭하고 차원을 선택합니다. 행 선반의 위도 필드에서 같은 작업을 반복합니다.
    
    이렇게 하면 Tableau가 원점 위치와 목적지 위치를 집계하지 않습니다.

데이터 원본의 모든 위치가 맵에 데이터 요소로 표시되어야 합니다. 이 예제에서는 데이터 원본에 모든 자전거 공유 위치에 대한 데이터 요소가 있습니다.

![시애틀 위치를 나타낸 단순한 요소 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap2.png)

5. 마크 카드에서 마크 유형 드롭다운을 클릭한 다음 라인을 선택합니다. 뷰가 업데이트되어 각 데이터 요소를 연결하는 라인이 표시되고 마크 카드가 경로 단추를 사용할 수 있도록 업데이트됩니다.
    
    ![해안선의 여러 지점을 연결하는 여러 라인이 그려진 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap5.png)
6. 데이터 패널에서 Path ID(경로 ID)를 마크 카드의 세부 정보로 끌어옵니다.

원점-목적지 쌍이 적은 경우 다음과 유사한 뷰가 나타납니다.

![중앙 노드에서 시작해서 선이 뻗어 있는 스파이더 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap3.png)

하지만 원점-목적지 쌍이 많으면 다음과 유사한 뷰가 나타납니다.

![해안선의 여러 지점을 연결하는 여러 라인이 그려진 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap4.png)

이 뷰는 매우 일반적이며 뷰에서 경로의 많은 부분을 필터링하여 수정할 수 있습니다. 이 작업을 수행하는 몇 가지 방법을 알아보려면 다음 섹션을 계속 진행하십시오.

#### 뷰의 정보량 필터링

데이터 원본에 많은 양의 원점-목적지 쌍이 포함된 경우 뷰에서 대부분의 쌍을 필터링할 수 있습니다.

**옵션 1: 간단한 필터 만들기:**

1. 데이터 패널에서 Path ID(경로 ID)를 필터 선반으로 끌어옵니다.
2. 필터 대화 상자에서 다음을 수행합니다.

- **일반** 탭에서 없음을 선택합니다.
- 와일드카드 탭을 클릭합니다.
- 와일드카드 탭에서 일치 값에 BT-01을 입력한 다음 시작 문자를 클릭합니다.
- 확인을 클릭합니다.
    
    이렇게 하면 BT-01로 시작하는 경로만 표시하도록 뷰가 필터링됩니다.

**옵션 2: 동적 필터 만들기:**

뷰에서 보려는 경로로 바로 전환할 수 있도록 계산된 필드를 만들고 매개 변수를 결합할 수 있도 있습니다. 아래의 단계를 수행하여 그 방법을 배워 보십시오.

1단계: 매개 변수 만들기

1. 데이터 패널에서 데이터 패널 드롭다운을 클릭하고 매개 변수 만들기를 선택합니다.
2. 매개 변수 만들기 대화 상자에서 다음을 수행합니다.

- 매개 변수 이름을 **StationSelected**로 지정합니다.
- 데이터 유형에 대해 문자열을 선택합니다.
- 허용되는 값에서 목록을 클릭하고 필드에서 추가를 선택한 다음 **Location Names** 필드를 선택합니다.
- **확인**을 클릭합니다.

2단계: 계산된 필드 만들기

1. 분석 > 계산된 필드 만들기를 선택합니다.
2. 계산 편집기에서 계산된 필드의 이름을 **Select by Origin-Destination**으로 지정한 후 다음 수식을 입력합니다.
    
    `IF      LEFT([Path ID], FIND([Path ID], "_") -1) = [StationSelected] THEN "Origin"      ELSEIF      RIGHT([Path ID], LEN([Path ID]) - FIND([Path ID], "_")) = [StationSelected] THEN "Destination"      ELSE      "Unselected stations"   END`
    
    [위 표](#table)에서 각 Path ID(예: BT-01\_BT-03)에는 원점 위치 이름(BT-01)과 목적지 위치 이름(BT-03)을 구분하는 구분 기호로 밑줄(**\_**)이 포함되어 있습니다. 이 구분 기호는 수식에 사용되어 Tableau에 위치(이 절차의 1단계에서 만든 매개 변수에서 선택)가 원점 위치인지, 아니면 목적지 위치인지를 알려 줍니다. 위에서 만든 매개 변수(StationSelected)가 이 수식에도 사용됩니다.
3. 계산이 유효한지 확인한 다음 확인을 클릭합니다.

3단계: 계산된 필드를 필터 선반에 추가

1. 데이터 패널에서 계산된 필드를 필터 선반으로 끌어옵니다.
2. 필터 대화 상자에서 Origin을 선택하고 **확인**을 클릭합니다.

4단계: 매개 변수 컨트롤 표시

데이터 패널에서 앞서 만든 매개 변수를 오른쪽 클릭하고 매개 변수 컨트롤 표시를 선택합니다.

이제 뷰의 매개 변수 컨트롤에서 원점을 선택하면 맵 뷰의 마크가 업데이트됩니다.

![해안선의 한 지점에서 시작해서 파란색 선으로 뻗어 있는 기점-종점 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/spidermap1.png)

## 참고 항목:

Tableau 커뮤니티 게시글: [Origin-Destination Maps (or Flow Maps)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)(기점-종점 맵(또는 흐름 맵))

[Tableau에서 특정 기간 동안의 경로를 보여 주는 맵 만들기](https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_flow.htm)

[Tableau의 매핑 개념](https://help.tableau.com/current/public/desktop/ko-kr/maps_build.htm)

[매개 변수 만들기](https://help.tableau.com/current/public/desktop/ko-kr/parameters_create.htm)

[뷰에서 데이터 필터링](https://help.tableau.com/current/public/desktop/ko-kr/filtering.htm)
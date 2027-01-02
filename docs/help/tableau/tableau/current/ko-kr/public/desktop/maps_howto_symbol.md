---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1836c9a59f6ced8ea9a25ad813d1235d2b44e0607cc009715f68648afefc69e1
title: Tableau에서 수량 값을 표시하는 맵 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_howto_symbol.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_symbol.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2621691a47c94ea10a68cc0e84452927fad33ecd07677c2ee4efcd743dcc6ec1
description: Create proportional symbol maps that show quantitative values for locations.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau에서 수량 값을 표시하는 맵 만들기

Tableau Desktop에서 수량 값을 표시하는 맵을 만들 수 있습니다. 이러한 유형의 맵은 비례 기호 맵이라고 하며,

비례식 기호 맵은 개별 위치의 수량 데이터를 표시할 때 매우 유용합니다. 위치당 하나 또는 두 개의 수량 값을 표시할 수 있습니다(필요한 경우 한 값은 크기로 인코딩하고 다른 값은 색상으로 인코딩함). 예를 들어 1981년부터 2014년 사이에 전 세계에서 기록된 지진을 맵에 표시하고 강도에 따라 크기를 조정할 수 있습니다. 시각적 세부 정보를 추가하기 위해 크기를 기준으로 데이터 요소에 색상을 지정할 수도 있습니다.

![지진 진원지와 판의 경계를 표시한 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_symbol6.png)

이 항목에서는 예제를 사용하여 비례식 기호 맵을 만드는 방법을 설명합니다. 예제에 따라 데이터 원본을 설정하고 비례식 기호 맵에 사용할 뷰를 작성하는 방법을 배워 보십시오.

## 데이터 원본

비례식 기호 맵을 만들려면 데이터 원본에 다음과 같은 유형의 정보가 포함되어야 합니다.

- 수량 값
- 위도 및 경도 좌표 또는 위치 이름(Tableau에서 인식되는 경우)

또한 데이터에 변화가 큰 값이 포함되어 있어야 합니다. 그렇지 않으면 뷰에서 기호가 거의 같은 크기로 나타납니다.

다음 표는 Tableau Public에 있는 [Tableau에서 비례식 기호 맵 만들기 예제 통합 문서](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map)에 포함된 Earthquake 데이터 원본의 일부입니다. 이 데이터 원본은 지진 강도와 강도의 10의 자승에 대한 열과 경도 및 위도 값에 대한 열을 포함합니다. 또한 명확성과 구성을 위해 날짜 및 지진 ID에 대한 열을 포함합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Earthquake Date Time</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Magnitude^10</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/1/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">centennial19730101114235</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6.00000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">17,488,747.04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-35.570</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-15.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/2/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730102005320300_66</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">25,329,516.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">-9.854</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">117.427</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/3/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730103022942800_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.80000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6,492,506.21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1.548</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">126.305</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/4/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730104003142000_33</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.50000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3,405,062.89</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.305</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-29.272</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1/5/73</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">pde19730105003948200_36</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4.70000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5,259,913.22</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">0.683</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-80.018</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">1/6/73</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">pde19730106061852300_83</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4.90000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7,979,226.63</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">-22.354</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-69.310</td></tr></tbody></table>

## 기본적인 맵 구성 요소:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>열 선반</b>:</td><td><i>경도</i>(경도 지리적 역할이 할당된 연속형 측정값)</td></tr><tr><td><b>행 선반</b>:</td><td><i>위도</i>(위도 지리적 역할이 할당된 연속형 측정값)</td></tr><tr><td><b>세부 정보</b>:</td><td>하나 이상의 차원 필드</td></tr><tr><td><b>크기</b>:</td><td>측정값 필드(집계됨)</td></tr><tr><td><b>마크 유형</b>:</td><td><i>자동</i></td></tr></tbody></table>

## 맵 뷰 작성

이 예제를 따라 하려면 Tableau Public에서 [Tableau에서 비례식 기호 맵 만들기 예제 통합 문서](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateProportionalSymbolMapsinTableauExampleWorkbook/Map)를 다운로드하여 Tableau Desktop에서 엽니다.

1. 새 워크시트를 엽니다.
2. 데이터 패널에서 **위도**와 **경도**를 두 번 클릭합니다.
    
    Latitude는 행 선반에 추가되고 Longitude는 열 선반에 추가됩니다. 데이터 요소 하나가 있는 맵 뷰가 만들어집니다.
3. 데이터 패널에서 **ID**를 마크 카드의 세부 정보로 끌어 놓습니다. 경고 대화 상자에서 모든 멤버 추가를 클릭합니다.
    
    뷰에 낮은 세부 수준이 추가됩니다.
    
    ![지진 발생 위치를 표시한 세계 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_symbol1.png)
4. 데이터 패널에서 **Magnitude^10**를 마크 카드의 크기로 끌어옵니다.
    
    Magnitude^10 필드는 크기를 분류하기 위해 Magnitude 필드 대신 사용됩니다. 이렇게 하는 이유는 Magnitude^10이 훨씬 넓은 범위의 값을 포함하여 값 간의 차이를 시각적으로 확인할 수 있기 때문입니다.
    
    ![미국을 나타낸 요소 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_symbol4.png)
    
    이제 비례식 기호 맵이 만들어졌습니다. 데이터 요소 크기가 크면 강도가 큰 지진을 나타내고 데이터 요소 크기가 작으면 강도가 작은 지진을 나타냅니다.
    
    단일 위치의 수량 값을 표시하려면 대부분의 경우 이 정도면 충분합니다. 하지만 이 경우에는 뷰에 데이터 요소가 매우 많기 때문에 지진 강도 간의 차이를 구분하고 추세를 파악할 수 있도록 추가적인 시각적 세부 정보가 필요합니다.
5. 데이터 패널에서 **Magnitude**(진도)를 마크 카드의 색상으로 끌어 놓습니다.
6. 마크 카드에서 색상 \> 색상 편집을 클릭합니다.
7. 색상 편집 대화 상자에서 다음을 수행합니다.

- 색상 드롭다운을 클릭하고 목록에서 주황색-파란색 다중 색상표를 선택합니다.
- 단계별 색상을 선택한 다음 8을 입력합니다.
    
    주황색 음영 4개와 파란색 음영 4개의 8개 색상이 만들어집니다.
- 반전을 선택합니다.
    
    주황색이 파란색보다 높은 강도를 나타내도록 색상표가 반전됩니다.
- 고급을 클릭하고 가운데를 선택한 다음 **7**을 입력합니다.
    
    색상표가 전환되어 강도 7.0 이상인 모든 지진이 주황색으로 표시되고 7.0 미만의 모든 지진은 파란색으로 표시됩니다.
- 확인을 클릭합니다.

9. 마크 카드에서 색상을 다시 클릭한 후 다음을 수행합니다.

- **불투명도**에 대해 **70%**를 입력합니다.
- 효과 아래에서 **테두리** 드롭다운 메뉴를 클릭하고 진한 파란색 테두리 색상을 선택합니다.

맵 뷰가 새 색상으로 업데이트됩니다. 진한 주황색 데이터 요소는 강도가 높은 지진을 나타내고, 진한 파란색 데이터 요소는 강도가 낮은 지진을 나타냅니다. 마크의 불투명도가 70%이므로 데이터 요소가 겹치는 위치를 볼 수 있습니다.

![지진 강도를 표시하기 위해 크기와 색상으로 인코딩된 마크가 있는 세계 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_symbol2.png)

13. 마크 카드에서 **ID** 필드를 마우스 오른쪽 단추로 클릭하고 정렬을 선택합니다.
14. 정렬 대화 상자에서 다음을 수행합니다.

- 정렬 기준으로 필드를 선택한 다음 드롭다운을 클릭하고 **Magnitude**를 선택합니다.
- 정렬 순서에서 내림차순을 선택합니다.
- 확인을 클릭합니다.

큰 강도가 상단에 표시되도록 뷰의 데이터 요소가 정렬됩니다.

이제 비례 기호 맵이 완성되었습니다.

![지진 강도를 표시하기 위해 크기와 색상으로 인코딩된 마크가 있는 세계 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_symbol3.png)

## 요소 위치 및 특성 의미

맵의 기호가 실제 바닥 면적을 나타내는 것으로 잘못 해석되는 경우가 가끔 발생할 수 있습니다. 예를 들어 북미 전역의 지면에 충돌 분화구를 그리고 각 기호의 크기를 충돌 분화구의 직경(킬로미터)으로 지정하는 맵 뷰의 경우 다음과 같이 표시될 수 있습니다.

![크기별로 인코딩된 마크가 있는 미국의 요소 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_symbol5.png)

이 특정 예에서는 이러한 데이터 요소의 크기가 분화구의 실제 바닥 면적을 나타내는 것으로 잘못 해석하기가 쉽습니다. 그러면 독자가 미국 몬태나 주 남서부의 대부분이 분화구로 파괴된 것으로 잘못 가정할 수 있습니다. 실제로 몬태나의 분화구는 데이터 원본에서 큰 분화구 중 하나일 뿐이며 그에 따라 크기가 조정된 것입니다.

주석을 포함하거나 크기가 실제로 나타내는 항목에 대한 설명을 추가하여 오해를 방지하는 것이 좋습니다. 확실히 알 수 있는 경우에도 마찬가지입니다.

## 참고 항목:

[Tableau의 매핑 개념](https://help.tableau.com/current/public/desktop/ko-kr/maps_build.htm)

[지리적 역할 할당](https://help.tableau.com/current/public/desktop/ko-kr/maps_geographicroles.htm)
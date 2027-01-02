---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2877e0479090762fe87682b86c72ead650e9302f56f400d361947bd94c60d252
title: Tableau에서 데이터의 시각적 군집을 하이라이트하는 맵 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd9da567b7157821fdeed335252b441493411cdb1630bc75a30220294305ccb0
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau에서 데이터의 시각적 군집을 하이라이트하는 맵 만들기

Tableau Desktop에서 아래 예와 유사한 시각적 군집을 강조할 수 있는 맵을 만들 수 있습니다. 이러한 유형의 맵은 요소 분포 맵이라고 합니다.

요소 분포 맵은 데이터 요소의 위치가 분포된 방식을 표시할 때 매우 유용합니다.

이 항목에서는 예제를 사용하여 요소 분포 맵을 만드는 방법을 설명합니다. 이 항목의 예제에 따라 데이터 원본을 설정하고 요소 분포 맵에 사용할 뷰를 작성하는 방법을 배워 보십시오.

![미국 동부에 밀집된 데이터 요소를 나타낸 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pointdistribution_maps1.png)

## 데이터 원본

요소 분포 맵을 만들려면 데이터 원본에 다음과 같은 유형의 정보가 포함되어야 합니다.

- 모든 위치에 대한 위도 및 경도 좌표

예를 들어 다음 표는 Tableau Public에 있는 [Tableau에서 요소 분포 맵 만들기 예제 통합 문서](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap)에 포함된 Hail 데이터 원본의 일부입니다. 이 데이터 원본은 1955년부터 2013년까지 미국 전역에서 발생한 우박을 동반한 폭풍우의 위도 및 경도 좌표에 대한 열을 포함합니다.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101.5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38.5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92.5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89.6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39.2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39.5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90.0800</td></tr></tbody></table>

## 기본 맵 구성 요소

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>열 선반</b>:</td><td><i>경도</i>(경도 지리적 역할이 할당된 연속형 차원)</td></tr><tr><td><b>행 선반</b>:</td><td><i>위도</i>(위도 지리적 역할이 할당된 연속형 차원)</td></tr><tr><td><b>마크 유형</b>:</td><td><i>자동</i></td></tr></tbody></table>

## 맵 뷰 작성

이 예제를 따라 하려면 Tableau Public에서 [Tableau에서 요소 분포 맵 만들기 예제 통합 문서](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap)를 다운로드하고 Tableau Desktop에서 엽니다.

1. 새 워크시트를 엽니다.
2. **Latitude** 지리적 역할을 위도 필드에 할당하고 **Longitude** 지리적 역할을 경도 필드에 할당했는지 확인합니다.
    
    자세한 내용은 [필드에 지리적 역할 할당](https://help.tableau.com/current/public/desktop/ko-kr/maps_geographicroles.htm#AssignRole)을 참조하십시오.
3. 데이터 패널에서 **Latitude**와 **Longitude**를 두 번 클릭하여 뷰에 추가합니다.
    
    Latitude(위도) 및 Longitude(경도) 필드가 열 및 행 선반에 추가되고 데이터 요소가 하나인 맵 뷰가 만들어집니다.
    
    ![미주리 주를 파란색 점으로 표시한 미국 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pointdistribution_maps2.png)
4. 열 선반에서 **Longitude**를 마우스 오른쪽 단추로 클릭하고 차원을 선택합니다.
    
    ![평균 경도의 차원을 필터링, 서식 지정 및 변경하는 옵션이 있는 드롭다운 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pointdistribution_maps3.png)
5. 행 선반에서 **위도**를 마우스 오른쪽 단추로 클릭하고 차원을 선택합니다.
    
    데이터 원본의 모든 위치를 사용하여 맵 뷰가 업데이트됩니다.
    
    **참고:** 뷰에서 일부 데이터 요소를 필터링해야 할 수도 있습니다.
6. 마크 카드에서 크기를 클릭하고 슬라이더를 왼쪽으로 이동합니다.
    
    ![마크 카드 크기 슬라이더 바입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pointdistribution_maps4.png)

이제 요소 분포 맵이 완성되었습니다. 데이터 원본의 모든 위치에 대한 데이터 요소가 맵에 그려집니다(뷰에서 필터링된 요소는 제외). 이제 우박을 동반한 폭풍우가 대부분 미국 동부에서 발생한다는 것을 알 수 있습니다.

![파란색 마커가 데이터 요소를 나타내는 미국 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/pointdistribution_maps5.png)

## 참고 항목:

[Tableau의 매핑 개념](https://help.tableau.com/current/public/desktop/ko-kr/maps_build.htm)

[Tableau에서 수량 값을 표시하는 맵 만들기](https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_symbol.htm)
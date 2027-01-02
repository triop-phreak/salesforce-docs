---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf1e75cab322b84cfa429a6867b8aaede2fa634ab2129a523b121c811fbad3ed
title: 알 수 없거나 모호한 위치 편집
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 129f98779bf3f0686cfd989998f26c2f1b2b74c281e604fc7bfe2d04f424c07c
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 알 수 없거나 모호한 위치 편집

Tableau에서 사용자 데이터에 있는 하나 이상의 위치 이름이 인식되지 않는 경우도 있습니다. 이러한 경우 해당 값은 맵 뷰의 오른쪽 아래에 **알 수 없음**으로 표시됩니다. Tableau가 인식하지 못하는 위치 또는 약어가 있거나 위치가 모호하고 여러 장소에 있을 수 있는 경우에 이 문제가 발생할 수 있습니다.

이 경우 뷰에 추가적인 정보를 추가하여 위치를 정의하거나 알 수 없는 위치 이름을 편집하여 알려진 위치에 매핑할 수 있습니다.

## 뷰에 다른 필드 추가

데이터 집합에 모호한 위치(예: 여러 주 또는 국가에 나타날 수 있는 "Aberdeen")가 포함된 경우 State(시/도) 또는 Country(국가)와 같은 다른 지리적 필드를 뷰에 추가하여 해당 데이터의 정확한 위치를 정의합니다. 데이터 패널에 계층이 있는 경우 Tableau는 자동으로 적절한 계층 수준을 사용하여 위치 모호성을 해결합니다.

## 특수 값 메뉴에서 위치 편집

철자가 잘못되었거나 다른 문제가 있어서 알 수 없는 위치가 나타나는 경우가 있습니다. 이 경우 특수 값 메뉴를 사용하여 데이터에서 알 수 없거나 모호한 위치를 해결할 수 있습니다. 이렇게 하려면 다음을 수행합니다. 

1. 뷰의 오른쪽 맨 아래에서 맵의 알 수 없는 위치 수를 표시하는 특수 값 표시기를 클릭합니다. 이렇게 하면 특수 값 메뉴가 열립니다.
2. 특수 값 대화 상자에서 위치 편집을 선택합니다.
    
    ![데이터 요소를 나타내는 파란색 원으로 표시된 미국 맵에 식별되지 않은 세 위치에 대한 메시지가 표시되어 있습니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/editlocation1.png)

**참고:** 특수 값 표시기가 보이지 않는 경우 맵 > 위치 편집을 선택해도 됩니다.

위치 편집 대화 상자를 사용하여 Tableau의 위치에 대해 인식할 수 없거나 모호한 값을 해결할 수 있습니다.

### 모호한 위치 편집

인식할 수 없는 위치와 모호한 위치 모두 위치 편집 대화 상자에 나열할 수 있습니다.

데이터에 단일 시/도 또는 국가만 포함되어 있으면 값을 하드 코딩하고, 그렇지 않으면 Tableau에 해당 정보를 나타내는 필드를 지정하는 방식으로 데이터의 특정 필드에서 각 시(도시)에 대해 국가/지역 및/또는 주/시/도를 지정하여 일부 모호한 위치를 해결할 수 있습니다. 이 옵션은 위치 편집 대화 상자의 지리적 역할 섹션에 있습니다. 예를 들어 위치가 모호한 시(도시) 여러 개가 있다면 주/시/도를 지정하여 수정할 수 있습니다.

![주/시/도 드롭다운 목록이 확장되어 '없음'에서 '시작' 필드(시/도 또는 주/도)로의 변경이 표시된 위치 편집 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/editlocation4.png)

위치 편집 메뉴의 국가/지역 또는 주/시/도 탭에 모호한 위치나 알 수 없는 위치가 있는 경우 이러한 위치를 먼저 해결하면 시(도시)와 같은 더 작은 지리적 역할의 일부 모호한 위치가 해결될 수 있습니다.

### 알 수 없는 위치 편집

위치 편집 대화 상자에서 인식할 수 없는 셀 중 하나를 클릭하여 알려진 데이터를 알 수 없는 데이터와 일치시킵니다. 인식할 수 없는 셀을 클릭하면 검색 상자가 나타납니다. 검색 상자에 항목을 입력하면 가능한 위치 목록이 생성됩니다. 목록에서 위치를 선택합니다.

![지리적 역할을 설정하는 옵션이 있고 '위치에 대한 값 일치' 섹션의 드롭다운 목록에서 시(도시) 옵션이 확장된 위치 편집 창입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/editlocation2_482x412.png)

또는 위도 및 경도를 입력하여 수동으로 값을 지도 위의 한 요소 위치로 매핑할 수 있습니다. 이렇게 하려면 인식할 수 없는 셀에 입력하고 드롭다운 메뉴에서 위도 및 경도 입력을 선택합니다.

![인식할 수 없는 지리적 데이터의 위도 및 경도 입력 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_editlocation.png)

**참고:** 위도 및 경도를 입력할 때는 값을 실수 형식으로 입력하십시오. 예를 들어 Addis Ababa(아디스아바바)는 위도: 9.033140, 경도: 38.750080입니다.

### 목록의 위치 제한

기본적으로 드롭다운 메뉴에는 가능한 모든 위치가 나열됩니다. 아직 데이터에 일치되지 않은 위치만 표시되도록 목록을 제한하려면 위치 편집 대화 상자의 왼쪽 맨 아래에 있는 드롭다운 목록 옵션에서 일치하지 않는 위치만 표시를 선택합니다.

## 참고 항목:

[지리적 역할 할당](https://help.tableau.com/current/public/desktop/ko-kr/maps_geographicroles.htm)

[맵 뷰 작성을 위해 Tableau가 지원하는 위치 데이터](https://help.tableau.com/current/public/desktop/ko-kr/maps_data.htm)
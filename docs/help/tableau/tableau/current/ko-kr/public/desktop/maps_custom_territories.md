---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b8d67a880e253ef2f573e7d684f0a5a4064650afa9adc666c9cf0bd93a0d747
title: 맵에 영역 만들기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_custom_territories.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_custom_territories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5355adb27b30d926d05249b7ded2b06c0ece1a17633bdda6f6d6e1434c200a4d
description: Create custom territories on a map by grouping locations or geographic fields.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵에 영역 만들기

맵 뷰에서 데이터를 분석하는 경우 _기존_ 위치를 하나로 그룹화하여 고유한 영역 또는 지역(예: 조직의 영업 지역)을 만드는 것이 좋을 수 있습니다.

Tableau에서 영역을 만드는 방법은 여러 가지입니다.

- [옵션 1: 맵에서 위치를 선택하고 그룹화](#OnMap)
- [옵션 2: 지리적 필드에서 영역 만들기](#group)
- [옵션 3: 다른 지리적 필드를 사용하여 영역 필드 지오코딩](#table)

## 옵션 1: 맵에서 위치를 선택하고 그룹화

맵 뷰를 만든 경우 맵에서 위치(마크)를 선택하고 그룹화하여 영역을 만들 수 있습니다.

예를 들어 다음 맵 뷰에는 Australia 전체 회사의 우편 번호별로 총 매출이 표시되어 있습니다.

![전국적으로 매출을 올리는 회사의 우편 번호별 총 매출을 보여주는 오스트레일리아 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories1.png)

처음에 이 뷰를 보면 우편 번호가 너무 많다는 생각이 들 것입니다. 실제로 이 맵 뷰에는 Australia의 모든 4자리 우편 번호에 대한 마크가 있고 각 마크에는 매출 합계에 대한 집계가 있습니다. Australia의 모든 우편 번호에 대한 매출 정보를 찾고 있다면 이 뷰가 적합합니다.

그러나 맵 뷰의 개별 위치를 분석해야 하거나 고유한 구역, 지역 또는 영역을 전체적으로 분석해야 하는 경우가 있을 수 있습니다. 예를 들어 회사에서 Australia를 5개 판매 영역으로 분리한 경우 각 영역에 대한 총 매출을 분석해야 합니다.

이 경우 이미 맵 뷰를 만들었으므로 맵에서 바로 위치를 선택하고 그룹화하여 고유한 영역을 만들 수 있습니다. 아래의 단계를 수행하여 그 방법을 배워 보십시오.

### 1단계: 맵에서 영역으로 그룹화할 위치 선택

맵 뷰에서 고유한 영역으로 그룹화할 위치(마크)를 선택합니다. 마크를 선택하는 방법에 대한 자세한 내용은 [마크 선택](https://help.tableau.com/current/public/desktop/ko-kr/inspectdata_pan_zoom.htm#Select)을 참조하십시오.

### 2단계: 첫 번째 그룹(첫 번째 영역) 만들기

뷰에서 마크를 선택하거나 선택 항목을 마우스오버하면 도구 설명이 표시됩니다. 도구 설명에서 그룹 아이콘을 클릭한 다음 위치를 그룹화할 때 사용할 세부 정보 수준을 선택합니다.

![도구 설명에서 우편 번호, 국가 세부 수준 옵션이 선택된 오스트레일리아 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories3.png)

새 그룹 필드가 데이터 패널에 추가되고 그룹 아이콘이 옆에 표시됩니다. 언제든지 영역 그룹의 위치를 편집하려는 경우 데이터 패널의 그룹 필드를 마우스 오른쪽 단추로 클릭하고 그룹 편집을 선택합니다.

![우편 번호 및 국가 그룹 차원이 있는 데이터 패널의 차원 섹션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories4.png)

새 필드는 마크 카드의 색상에도 추가됩니다.

![우편 번호와 국가 차원이 있는 마크 카드의 색상 섹션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories5.png)

선택한 마크에 모두 동일한 색이 지정된 것을 알 수 있습니다.

### 3단계: 데이터 그룹화를 계속하여 영역 추가

추가 영역을 만들려면 1단계와 2단계를 반복합니다. 각 영역이 2단계에서 만든 그룹 필드에 그룹으로 추가됩니다. 영역을 원하는 만큼 만들 수 있습니다.

### 4단계: 뷰에 그룹 필드 추가

데이터 패널에서 새로 만들어진 그룹 필드를 마크 카드의 세부 정보로 끌어 놓습니다. 다음으로 각 영역이 단일 마크로 표시되도록 하려면 뷰에서 관련된 지리적 필드를 제거해야 합니다.

예를 들어 **Post Code, Country** 수준에서 우편 번호를 그룹화한 경우 뷰에서 **Post Code**와 **Country** 필드를 제거해야 합니다.

아래의 이미지에서는 **Post Code**와 **Country** 필드가 **Post Coded & Country(그룹)** 필드로 대체되었기 때문에 더 이상 **마크** 카드의 **세부 정보**에 표시되지 않습니다.

이 예에서는 Post Code & Country(그룹) 필드 안에 5개의 그룹이 있으므로 5개 영역이 맵에 표시됩니다. 합계(Sales)와 같은 집계는 영역 내의 각 위치에 대해 따로 계산되지 않고 영역 수준에서 계산됩니다.

이제 각 영역에 대한 합계(Sales)를 색상별로 볼 수 있습니다. 영역 5의 매출이 가장 높습니다.

![6개 영역 내에 Post Code & Country 그룹이 표시된 오스트레일리아 맵입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories6.png)

## 옵션 2: 지리적 필드에서 영역 만들기

데이터 패널에서 그룹을 만들어 영역을 만들 수도 있습니다.

1. 데이터 패널에서 지리적 필드(예: 도시또는 주)를 마우스 오른쪽 단추로 클릭하고 만들기 > 그룹을 선택합니다.
2. 그룹 만들기 대화 상자에서 첫 번째 영역에 포함할 위치를 선택하고 그룹을 클릭합니다. 만드는 각 그룹은 영역을 나타냅니다.
3. 2단계를 반복하여 모든 영역을 만든 후 확인을 클릭합니다.
    
    새 그룹 필드가 데이터 패널에 추가됩니다.
4. 데이터 패널에서 새로 만들어진 그룹 필드를 마크 카드의 세부 정보로 끌어 놓습니다.
    
    필드를 마크 카드의 색상 또는 레이블로 끌어 각 영역을 구분할 수도 있습니다.

### 영역 그룹에서 위치 변경

언제든지 영역 그룹의 위치를 변경하려는 경우 데이터 패널의 그룹 필드를 마우스 오른쪽 단추로 클릭하고 그룹 편집을 선택합니다.

## 옵션 3: 다른 지리적 필드를 사용하여 영역 필드 지오코딩

데이터 원본에 이미 사용자 지정 영역 필드가 포함되어 있는 경우 데이터 원본의 기존 지리적 필드를 사용하여 해당 영역 필드를 Tableau의 맵에 빠르게 지오코딩할 수 있습니다.

예를 들어 다음 데이터 원본은 **Zone geographique**라는 지리적 영역에 대한 사용자 지정 영역 필드를 포함합니다. 이 필드는 값으로 **North**, **Central** 및 **South**를 포함합니다.

이 필드만 Tableau로 가져올 경우 지리적 데이터로 인식되지 않습니다.

하지만 이 데이터 원본은 Tableau가 자동으로 _인식_하는 세 개의 지리적 필드 **국가**, **지역** 및 **도시**를 포함하고 있습니다.

이 데이터 원본의 각 행에는 Country, Region, City 및 지리적 영역에 대한 값이 포함됩니다. 따라서 사용자 지정 영역 필드의 값이 각 위치에 할당됩니다.

![국가, 지역, 도시 및 사용자 지정 지오코딩 영역 필드가 있는 Tableau의 테이블입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories10.png)

Zone geographique 필드와 Tableau가 인식하는 위치를 포함하는 지리적 필드가 함께 있으므로 이러한 필드 중 하나의 세부 수준에서 Zone geographique 필드를 지오코딩할 수 있습니다.

다른 지리적 필드를 사용하여 영역 필드를 지오코딩하려면 다음 단계를 수행하십시오.

### 1단계: 영역 필드에 지리적 역할 할당

데이터 원본 페이지에서 사용자 지정 영역 필드에 대한 데이터 유형 아이콘을 클릭하고 지리적 역할 > 만들기 원본을 선택한 다음 필드를 집계할 세부 수준을 선택합니다.

![데이터 테이블 위에 하이라이트된 데이터 유형 아이콘입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories9.png)

표시되는 옵션은 데이터 원본에서 사용할 수 있는 지리적 필드에 따라 결정됩니다. 보려는 집계 수준을 선택합니다. 뷰에 미치는 영향을 알고 싶은 경우 서로 다른 세부 수준을 시도해 봅니다. 언제든지 실행 취소하고 다시 시도할 수 있습니다.

영역 필드에 지리적 역할을 할당하면 위치 계층 구조에서 해당하는 위치에 영역 필드가 추가됩니다. 다른 워크시트로 이동하면 데이터 패널에서 이를 확인할 수 있습니다.

![지리적 차원의 위치 계층을 보여주는 데이터 패널의 위치 섹션입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories8.png)

**참고:** 데이터 패널에서 필드 옆에 있는 데이터 유형 아이콘을 클릭해도 위 절차에 따라 영역을 지오코딩할 수 있습니다.

### 2단계: 뷰에 영역 필드 추가

맵 뷰를 만들고 마크 카드에 새로 지오코딩된 영역을 추가합니다. 세부 정보, 색상, 레이블 또는 도구 설명에 배치할 수 있습니다. 세부 정보의 필드에 따라 뷰의 집계 수준이 결정됩니다.

사용자 지정 영역 필드는 다른 지리적 필드와 기능이 유사합니다.

아래 예에서는 사용자 지정 영역 필드(Zone geographique)가 마크 카드의 세부 정보와 색상에 있습니다. 각 영역에 대한 평균 수익이 표시되어 있습니다(가장 낮은 세부 수준이 영역 필드이므로).

Contry 필드(Pays)와 같은 다른 지리적 필드를 마크 카드의 세부 정보에 추가하면 해당 세부 수준의 정보를 표시하도록 집계가 업데이트됩니다.

![영역 필드가 추가된 뷰입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/maps_custom_territories7.png)

### 사용자 지정 영역 데이터 혼합

데이터 원본에 영역 필드가 포함되지 않는 경우 데이터 원본의 다른 지리적 필드와 영역 필드를 혼합할 수 있습니다. 자세한 내용은 [지리적 데이터 혼합](https://help.tableau.com/current/public/desktop/ko-kr/maps_customgeocode_ex_datablend.htm)을 참조하십시오. 사용자 지정 영역 필드를 다른 필드와 혼합한 후 [1단계: 사용자 지정 영역 필드에 지리적 역할 할당](#step1)의 절차를 수행하여 영역 필드를 지오코딩합니다.
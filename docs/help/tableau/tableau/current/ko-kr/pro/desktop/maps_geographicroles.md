---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5269472f75fdd1f1140ecb9a0ef2822725744f172bb4ea70ab2cfee27f03e3b0
title: Tableau에서 지리적 필드 서식 지정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cbf2a604381808a910cc72bcc1f62a9fbd5b84d02a0ac718578ec32a46ea7c41
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 지리적 역할 할당

이 문서에서는 Tableau에서 맵 뷰를 만드는 데 사용할 수 있도록 필드에 지리적 역할을 할당하는 방법에 대해 설명합니다.

_지리적 역할_은 필드의 각 값을 위도 및 경도 값과 연결합니다. 지리적 역할을 필드에 할당하면 Tableau 맵 서버(Tableau Map Service)에 이미 내장된 데이터를 기반으로 데이터의 각 위치에 위도 및 경도 값이 할당됩니다.

## 필드에 지리적 역할 할당

위치 유형(예: 시/도 및 우편번호)을 기반으로 지리적 역할을 할당하면 데이터를 맵 뷰에 올바로 그릴 수 있습니다. 예를 들어 City 지리적 역할은 시(도시) 이름 목록이 포함된 필드에 할당할 수 있습니다.

필드에 지리적 역할이 할당된 경우 **마크** 카드의 **세부 수준**에 필드를 추가하면 맵 뷰가 만들어집니다. 즉, Tableau가 해당 필드에 정보를 _지오코딩_합니다.

**필드에 지리적 역할을 할당하려면**

- 데이터 패널에서 필드 옆에 있는 데이터 유형 아이콘을 클릭하고 지리적 역할을 선택한 후 필드에 할당할 지리적 역할을 선택합니다.

![지리적 역할 유형을 선택하는 지리적 역할 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/georoles1.png)

필드에 지리적 역할을 할당하면 데이터 패널의 측정값 영역에 두 가지 필드 위도(생성됨) 및 경도(생성됨)가 추가됩니다.

이 필드에는 위도 및 경도 값이 포함되어 있으며 위도 및 경도 지리적 역할이 할당되어 있습니다. 이런 필드를 두 번 클릭하면 열 및 행 선반이 추가되고 Tableau 배경 맵을 사용하여 맵 뷰가 만들어집니다.  
![Tableau에서 생성된 위도 및 경도 측정값입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/georoles2.png)

## Tableau의 지리적 역할 유형

다음 표에는 Tableau에서 사용할 수 있는 지리적 역할이 나와 있습니다. 대부분의 역할은 전 세계에 적용되지만 일부는 미국으로만 제한됩니다.

필드에 포함된 지리적 데이터의 유형을 기반으로 필드에 지리적 역할을 할당할 수 있습니다. 예를 들어 IATA(International Air Transport Association) 코드가 포함된 필드에 공항의 지리적 역할을 할당할 수 있습니다.

위치 데이터가 이 역할 중 하나에 맞지 않을 경우 맵에 데이터를 배치하려면 사용자 지정 지오코딩을 가져와야 합니다. 자세한 내용은 [Tableau가 인식하지 못하는 위치 지오코딩 및 맵에 해당 위치 그리기](https://help.tableau.com/current/pro/desktop/ko-kr/custom_geocoding.htm)을 참조하십시오.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>지리적 역할</b></td><td class="BodyD-Column1-Body1"><b>다음이 포함된 필드에 할당</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">공항</td><td class="BodyD-Column1-Body2">IATA(International Air Transport Association) 또는 ICAO(International Civil Aviation Organization) 공항 코드</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">지역번호(미국)</td><td class="BodyD-Column1-Body1">US 전화 지역번호(숫자만 사용)입니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA(미국)</td><td class="BodyD-Column1-Body2">미국 예산관리국(US Office of Management and Budget)이 정의한 MSA(Metropolitan Statistical Areas)가 포함된 미국 CBSA(Core Based Statistical Areas)입니다. CBSA/MSA 코드 및 이름이 인식됩니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">시(도시)</td><td class="BodyD-Column1-Body1">인구 15,000명이 넘는 전 세계의 시(도시)입니다. 이름은 영어(UK 또는 US), 프랑스어, 독일어, 스페인어, 포르투갈어(브라질), 일본어, 한국어, 중국어(간체 및 번체)로 표시됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">하원의원 선거구(미국)</td><td class="BodyD-Column1-Body2">미국 하원의원 선거구 이름입니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">국가/지역</td><td class="BodyD-Column1-Body1">전 세계의 국가 및 지역입니다. 이름은 영어(영국 또는 미국), 프랑스어(캐나다 및 프랑스), 독일어, 스페인어, 포르투갈어(브라질), 일본어, 한국어, 중국어(간체 및 번체), 스웨덴어, 태국어 및 네덜란드어로 표시됩니다. Tableau는 FIPS 10, ISO 3166-1 alpha 2 및 ISO 3166-1 alpha 3도 인식합니다. 이름은 긴 형식, 짧은 형식, 다양한 약어 등 여러 가지 형식으로 포함됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">시군구</td><td class="BodyD-Column1-Body2">선택한 국가의 두 번째 수준 행정 구역입니다. 예를 들어 미국의 경우 counties, 프랑스의 경우 departements, 독일의 경우 kriese입니다.<br><br><b>참고:</b> 두 번째 수준 행정 구역 정의는 국가마다 다릅니다. Tableau에서 모든 두 번째 수준 행정 구역은 군 지리적 역할로 지오코딩됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/maps_data.htm#Counties" class="xref">맵 뷰 작성을 위해 Tableau가 지원하는 위치 데이터</a> 섹션을 참조하십시오.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">통계지역단위명명법-유럽</td><td class="BodyD-Column1-Body1">NUTS(Nomenclature of Territorial Units for Statistics) 수준 1~3 코드입니다. 코드 및 이름(동의어 포함)이 지원됩니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Latitude</td><td class="BodyD-Column1-Body2">DD(Decimal Degree)로 표시된 위도입니다. 숫자 필드에만 사용할 수 있습니다.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Longitude</td><td class="BodyD-Column1-Body1">DD(Decimal Degree)로 표시된 경도입니다. 숫자 필드에만 사용할 수 있습니다.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">주/시/도</td><td class="BodyD-Column1-Body2">전 세계의 시/도 및 기타 1차 행정 구역입니다. 이름은 영어(영국 또는 미국), 프랑스어, 독일어, 스페인어, 포르투갈어(브라질), 일본어, 한국어, 중국어(간체 및 번체)로 표시됩니다. <b>참고:</b> 몇몇 이름은 현지 형식으로만 사용할 수 있습니다.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">우편번호</td><td class="BodyA-Column1-Body1">선택한 국가의 ZIP 코드 및 우편번호입니다. 예를 들어 미국 5자리 우편번호, 오스트레일리아 4자리 우편번호, 독일 5자리 우편번호 등이 여기에 포함됩니다. 자세한 내용은 <a href="https://help.tableau.com/current/pro/desktop/ko-kr/maps_data.htm#ZIP" target="_blank" class="xref">맵 뷰 작성을 위해 Tableau가 지원하는 위치 데이터</a> 섹션을 참조하십시오.</td></tr></tbody></table>

## 참고 항목:

[맵 뷰 작성을 위해 Tableau가 지원하는 위치 데이터](https://help.tableau.com/current/pro/desktop/ko-kr/maps_data.htm)

[Tableau가 인식하지 못하는 위치 지오코딩 및 맵에 해당 위치 그리기](https://help.tableau.com/current/pro/desktop/ko-kr/custom_geocoding.htm)

[지리적 데이터 혼합](https://help.tableau.com/current/pro/desktop/ko-kr/maps_customgeocode_ex_datablend.htm)

[공간 파일에서 Tableau 맵 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/maps_shapefiles.htm)

[알 수 없거나 모호한 위치 편집](https://help.tableau.com/current/pro/desktop/ko-kr/maps_editlocation.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b42a5aeab831bb3e7ea52d5ae87b758e341ad0cfc34132e9a30e743e3736c97c
title: WMS(Web Map Service) 서버 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_mapsources_wms.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_wms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c63b38cad72a4e8779568db0ddd5e4f054f8a586a0b602db3dbe5611ed59b82e
description: Connect to and use Web Map Service (WMS) servers as background maps in Tableau.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# WMS(Web Map Service) 서버 사용

Tableau Desktop에서는 WMS(Web Map Service) 프로토콜을 사용하여 맵 서버에 연결할 수 있습니다. WMS는 지리적으로 참조한 이미지를 요청하거나 받는 데 사용되는 표준 프로토콜입니다.

WMS 1.0.0, 1.1.0 또는 1.1.1 표준을 지원하는 모든 WMS 서버에 연결할 수 있습니다.

## WMS 서버에 연결

1. Tableau Desktop에서 맵 > 배경 맵 > WMS 서버를 선택합니다.
2. WMS 서버 추가 대화 상자에서 Tableau와 연결할 서버 URL을 입력한 다음 확인을 클릭합니다.

![서버 URL에 대한 빈 필드가 있는 WMS 서버 추가 대화 상자입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/map_mapsources_wms1.png)

원하는 개수만큼 맵 서버를 통합 문서에 추가할 수 있습니다. 추가한 각 WMS 서버는 **백그라운드 맵** 메뉴에 백그라운드 맵으로 나타납니다.

### WMS 서버를 Tableau 맵 원본으로 저장

WMS 서버를 통합 문서에 추가하면 통합 문서와 함께 저장되어 통합 문서를 공유한 모든 사용자가 WMS 서버를 사용할 수 있습니다. WMS 서버를 Tableau 맵 원본(.tms) 파일로 저장하여 다른 사용자와 공유할 수 있습니다. 그러면 다른 사용자가 빠르게 WMS 서버에 연결하고 자신의 통합 문서에 WMS 서버를 사용할 수 있습니다.

맵을 Tableau 맵 원본으로 저장하는 방법에 대한 자세한 내용은 [맵 원본 저장](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_export.htm)을 참조하십시오.

## WMS 배경 맵 사용

WMS 서버에 연결했으면 Tableau에서 만든 WMS 배경 맵을 사용하여 맵 뷰를 만들 수 있습니다.

**WMS 서버를 사용하여 맵 뷰를 만들려면:**

1. Tableau Desktop에서 맵 \> 배경 맵을 선택한 다음 뷰에서 사용할 WMS 배경 맵을 선택합니다.
    
    ![확장되어 배경 맵과 GeoServer Web Map Service가 선택된 맵 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/map_mapsources_wms4.png)
2. 뷰에 지리적 필드를 추가합니다.
    
    자세한 내용은 [Tableau의 매핑 개념](https://help.tableau.com/current/public/desktop/ko-kr/maps_build.htm)을 참조하십시오.
    
    ![미국 맵의 뷰에 추가된 두 개의 지리적 필드(국가와 시/도)입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/map_mapsources_wms5.png)
3. 맵 > 맵 계층을 선택한 후 뷰에 표시할 맵 계층을 선택합니다.
    
    자세한 내용은 [맵 디자인 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm)을 참조하십시오.
    
    ![뷰에 적용할 수 있는 맵 레이어 목록입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/map_mapsources_wms6.png)

## 성능 고려 사항

WMS 서버의 콘텐츠, 속도 및 성능은 네트워크와 WMS 공급자에 좌우됩니다. 인터넷 연결이 중단되거나 보안 수준이 높은 방화벽 내에서 작업하는 경우 Tableau Desktop과 함께 설치된 오프라인 배경 맵을 사용하면 맵 뷰를 만드는 동안 성능 문제를 방지할 수 있습니다. 언제라도 자신의 WMS 서버로 전환할 수 있습니다.

**참고:** 오프라인 배경 맵을 사용하는 경우 최대 4단계까지만 확대/축소가 지원됩니다. 자세한 내용은 [배경 맵 선택](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources.htm)을 참조하십시오.

## 지원되는 SRS

Tableau는 다음 목록의 SRS(Spatial Reference System)/EPSG(European Petroleum Survey Group) 코드를 자동으로 지원합니다. WMS 서버가 Tableau 매핑 기능과 호환되려면 다음과 같은 SRS 중 하나 이상을 지원해야 합니다.

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p><b>Tableau에서 지원되는 SRS/EPSG 코드:</b></p></td></tr><tr><td><p>3857 - WGS 84 / Pseudo-Mercator [기본값]</p><p>4326 - WGS 84</p><p>4269 - NAD83</p><p>3824 - TWD97</p><p>3889 - IGRS</p><p>4019 - GRS 80 타원체에 기반하는 알 수 없는 데이텀</p><p>4023 - MOLDREF99</p><p>4030 - WGS 84 타원체에 기반하는 알 수 없는 데이텀</p><p>4031 - GEM 10C 타원체에 기반하는 알 수 없는 데이텀</p><p>4046 - RGRDC 2005</p><p>4075 - SREF98</p><p>4081 - REGCAN95</p><p>4126 - LKS94(ETRS89)</p><p>4130 - Moznet</p><p>4140 - NAD83(CSRS98)</p><p>4148 - Hartebeesthoek94</p><p>4151 - CHTRF95</p><p>4152 - NAD83(HARN)</p><p>4163 - Yemen NGN96</p><p>4166 - Korean 1995</p><p>4167 - NZGD2000</p><p>4170 - SIRGAS 1995</p><p>4171 - RGF93</p><p>4172 - POSGAR</p><p>4173 - IRENET95</p><p>4176 - Australian Antarctic</p><p>4180 - EST97</p><p>4189 - REGVEN</p><p>4190 - POSGAR 98</p><p>4258 - ETRS89</p><p>4283 - GDA94</p><p>4319 - KUDAMS</p><p>4612 - JGD2000</p><p>4617 - NAD83(CSRS)</p><p>4619 - SWEREF99</p><p>4627 - RGR92</p><p>4640 - RRAF 1991</p><p>4645 - RGNC 1991</p><p>4659 - ISN93</p><p>4661 - LKS92</p><p>4667 - IKBD-92</p><p>4669 - LKS94</p><p>4670 - IGM95</p><p>4674 - SIRGAS 2000</p><p>4686 - MAGNA-SIRGAS</p><p>4687 - RGPF</p><p>4693 - Nakhl-e Ghanem</p><p>4694 - POSGAR 94</p><p>4702 - Mauritania 1999</p><p>4737 - Korea 2000</p><p>4742 - GDM2000</p><p>4747 - GR96</p><p>4749 - RGNC91-93</p><p>4755 - DGN95</p><p>4756 - VN-2000</p><p>4757 - SVY21</p><p>4758 - JAD2001</p><p>4759 - NAD83(NSRS2007)</p><p>4761 - HTRS96</p><p>4762 - BDA2000</p><p>4763 - Pitcairn 2006</p><p>4764 - RSRGD2000</p><p>4765 - Slovenia 1996</p><p>102100 - WGS 84 Web Mercator(Auxiliary Sphere)</p></td></tr></tbody></table>

## 참고 항목:

[Mapbox 맵 사용](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_mapbox.htm)

[맵 원본 저장](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_export.htm)

[맵 원본 가져오기](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_import.htm)

[배경 맵 선택](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources.htm)

[맵 디자인 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm)
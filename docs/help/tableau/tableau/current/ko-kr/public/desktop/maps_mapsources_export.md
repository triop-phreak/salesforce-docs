---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5068c09f96de9fee623fdf27c725117463c01563b52db37281a00b324eaf378
title: 맵 원본 저장
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_mapsources_export.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c4f0d94432d01512cf3f17594194271bd4b3daabfbcd424b2ca30e1feab868c
description: Save a Mapbox map or WMS server as a Tableau map source (.tms) to share.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵 원본 저장

통합 문서에 Mapbox 맵 또는 WMS 서버를 추가한 후 이를 Tableau 맵 원본(.tms)으로 저장할 수 있습니다.

Mapbox 맵 또는 WMS 서버를 Tableau 맵 원본으로 저장하면 맵을 다른 사용자와 공유할 수 있고, 다른 사용자가 맵을 자신의 통합 문서로 빠르게 가져와 새 맵 뷰를 만드는 데 사용할 수 있습니다. 통합 문서로 Tableau 맵 원본을 가져오는 방법에 대한 자세한 내용은 [맵 원본 가져오기](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources_import.htm)를 참조하십시오.

1. 맵 > 배경 맵 > 맵 서비스를 선택합니다. 그러면 맵 서비스 대화 상자가 열립니다.
2. Tableau 맵 원본으로 저장할 맵을 선택한 다음 내보내기를 클릭합니다. 그러면 연결 내보내기 대화 상자가 열립니다.
3. 파일 이름을 입력하고 위치를 선택한 후 저장을 클릭합니다.

Tableau 맵 원본에는 통합 문서에 지정한 모든 기본 맵 계층 설정이 포함됩니다. 예를 들어 맵 원본에는 기본적으로 표시되도록 지정한 사용자 정의 맵 계층 집합이 모두 포함됩니다. 자세한 내용은 '맵 계층 설정' 항목의 [맵 디자인 사용자 지정](https://help.tableau.com/current/public/desktop/ko-kr/maps_options.htm#SetDefaultMapLayers)을 참조하십시오.

**참고:** 맵 계층 옵션의 기본 설정을 변경하는 경우 맵을 다시 내보내 새 설정을 Tableau 맵 원본 파일에 포함해야 합니다.

## 참고 항목:

[배경 맵 선택](https://help.tableau.com/current/public/desktop/ko-kr/maps_mapsources.htm)
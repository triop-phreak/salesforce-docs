---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 743a554875a067ed3d036991328d303ba93ab37bed2084056da12fe51df5cb9d
title: 맵 저장
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 503bc9939a91fb95a7c66cc7caaeeeea4f5b951a8e3107fc2b65f03f2acf7e78
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 맵 저장

온라인 맵 공급자를 사용하여 맵 뷰를 만드는 경우 맵을 구성하는 이미지가 캐시에 저장됩니다. 이런 방식으로 분석을 계속하면 맵이 검색될 때까지 기다릴 필요가 없습니다. 또한 맵을 저장하여 오프라인 상태일 때 특정 작업을 수행할 수 있습니다. 자세한 내용은 [배경 맵 선택](https://help.tableau.com/current/pro/desktop/ko-kr/maps_mapsources.htm)을 참조하십시오.

맵 캐시는 임시 인터넷 파일에 저장되며 언제든지 브라우저에서 임시 파일을 삭제하여 지울 수 있습니다.

저장된 맵 이미지와 범례는 약 30일 동안 유효합니다. 30일 이후에는 저장된 이미지가 사용되지 않으며, 다시 연결하여 업데이트된 맵을 가져와야 합니다. 이렇게 하면 오래된 맵 이미지가 사용되는 것을 방지할 수 있습니다.
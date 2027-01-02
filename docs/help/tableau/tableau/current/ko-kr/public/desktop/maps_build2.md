---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 351c19fd69408719207ba4979455b6d40c1d933367932d50bf1f837150a6de8d
title: Tableau에서 맵 작성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/maps_build2.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/maps_build2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26088e5567c5febf71d44c49eba7b34bc1c0fcb0d6443531e7b6f19afab7f5b4
description: Overview of building different map types in Tableau, from simple to choropleth.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau에서 맵 작성

  
  

## 어떤 유형의 맵을 만들고 싶으십니까?

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_simple.htm"><h3 is="heading-item" :level="3" id="단순한-맵">단순한 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/maps_build2.1.1.png" alt="미국의 단순한 맵입니다."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_shapefiles.htm"><h3 is="heading-item" :level="3" id="공간-파일의-맵">공간 파일의 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/spatialdata12.png" alt="3개 국가가 하이라이트된 아프리카 맵입니다."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_symbol.htm"><h3 is="heading-item" :level="3" id="비례식-기호-맵">비례식 기호 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/maps_symbol6.png" alt="지진 진원지와 판의 경계를 표시한 맵입니다."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_pointdistribution.htm"><h3 is="heading-item" :level="3" id="요소-분포-맵">요소 분포 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/pointdistribution_maps1.png" alt="미국 동부에 밀집된 데이터 요소를 나타낸 맵입니다."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_heatmap.htm"><h3 is="heading-item" :level="3" id="히트-맵밀도-맵">히트 맵(밀도 맵)</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/maps_density.png" alt="뉴욕시의 밀도 맵입니다."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_choropleth.htm"><h3 is="heading-item" :level="3" id="채워진단계-구분-맵">채워진(단계 구분) 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/choropleth_maps1.png" alt="미국의 단계 구분도입니다."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_flow.htm"><h3 is="heading-item" :level="3" id="흐름경로-맵">흐름(경로) 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/flow_maps1.png" alt="동아시아와 태평양을 색 구분하여 표시한 맵으로, 항공 경로를 나타냅니다."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_origin_destination.htm"><h3 is="heading-item" :level="3" id="기점종점-맵">기점-종점 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/spidermap1.png" alt="해안선의 한 지점에서 시작해서 파란색 선으로 뻗어 있는 기점-종점 맵입니다."></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_dualaxis.htm"><h3 is="heading-item" :level="3" id="이중-축겹쳐진-맵">이중 축(겹쳐진) 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/maps_build2.3.png" alt="미국의 이중 축(겹쳐진) 맵입니다."></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ko-kr/maps_howto_filledpiechart.htm"><h3 is="heading-item" :level="3" id="파이-차트로-채워진-맵">파이 차트로 채워진 맵</h3><p><img src="https://help.tableau.com/current/public/desktop/ko-kr/Img/maps_build2.2.png" alt="미국의 파이 차트로 채워진 맵입니다."></p></a></td></tr></tbody></table>

## 이 섹션의 다른 문서
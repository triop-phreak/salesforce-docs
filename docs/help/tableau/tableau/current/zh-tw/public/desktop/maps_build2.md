---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 635aedc6dda14b2b3459ba845a33b5ad98ab444b35dd3428b580b28610012b78
title: 在 Tableau 中組建地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_build2.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_build2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 075fa4a003433bbc23bddadbc6333f23cbf3ef5bf4b3a4912ca33c519858a5ca
description: Overview of building different map types in Tableau, from simple to choropleth.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在 Tableau 中組建地圖

  
  

## 您要建立何種類型的地圖?

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_simple.htm"><h3 is="heading-item" :level="3" id="簡單地圖">簡單地圖</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/maps_build2.1.1.png" alt="簡單的美國地圖。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_shapefiles.htm"><h3 is="heading-item" :level="3" id="空間檔案的地圖">空間檔案的地圖</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/spatialdata12.png" alt="非洲地圖，其中醒目提示三個國家/地區。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_symbol.htm"><h3 is="heading-item" :level="3" id="比例符號地圖">比例符號地圖</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/maps_symbol6.png" alt="顯示地震震央和板塊邊界的地圖。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_pointdistribution.htm"><h3 is="heading-item" :level="3" id="點分佈圖">點分佈圖</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/pointdistribution_maps1.png" alt="含美國東部資料點叢集的地圖。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_heatmap.htm"><h3 is="heading-item" :level="3" id="熱度圖（密度地圖）">熱度圖（密度地圖）</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/maps_density.png" alt="紐約市的密度圖。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_choropleth.htm"><h3 is="heading-item" :level="3" id="填充地圖（面量圖）">填充地圖（面量圖）</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/choropleth_maps1.png" alt="美國的等值統計圖。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_flow.htm"><h3 is="heading-item" :level="3" id="流程（路徑）圖">流程（路徑）圖</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/flow_maps1.png" alt="地圖上有東亞和太平洋上空的色彩代碼線，指示飛行路線。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_origin_destination.htm"><h3 is="heading-item" :level="3" id="起點終點地圖">起點-終點地圖</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/spidermap1.png" alt="起點-目的地地圖，其中包含從海岸線上的某一點延伸出來的藍色線路。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_dualaxis.htm"><h3 is="heading-item" :level="3" id="雙軸（分層）地圖">雙軸（分層）地圖</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/maps_build2.3.png" alt="美國雙軸（分層）地圖。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_filledpiechart.htm"><h3 is="heading-item" :level="3" id="包含圓形圖的填充地圖">包含圓形圖的填充地圖</h3><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/maps_build2.2.png" alt="帶有美國圓形圖的區域分布圖。"></p></a></td></tr></tbody></table>

## 此區段的其他文章
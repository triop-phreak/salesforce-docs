---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 284a77c2c3223b06dd00aeff084c5d77e81c0488ab63952fb430b934e10c51dd
title: Tableau でのマップの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_build2.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_build2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58e5be252f8e0d3c92cb7e576665ab598030ed8ec73bb750c86a39bc5a52a999
description: Overview of building different map types in Tableau, from simple to choropleth.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau でのマップの作成

  
  

## どのタイプのマップを作成する必要がありますか。

<table style="width: 100%;"><colgroup><col> <col></colgroup><tbody><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_simple.htm"><h3 is="heading-item" :level="3" id="シンプルなマップ">シンプルなマップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/maps_build2.1.1.png" alt="米国のシンプルなマップ。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_shapefiles.htm"><h3 is="heading-item" :level="3" id="空間ファイルからのマップ">空間ファイルからのマップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/spatialdata12.png" alt="3 つの国が強調表示されたアフリカのマップ。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_symbol.htm"><h3 is="heading-item" :level="3" id="比例シンボル-マップ">比例シンボル マップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/maps_symbol6.png" alt="地震の震源とプレート境界が表示されたマップ。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_pointdistribution.htm"><h3 is="heading-item" :level="3" id="点数分布マップ">点数分布マップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/pointdistribution_maps1.png" alt="米国東部にデータ ポイントが集中しているマップ。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_heatmap.htm"><h3 is="heading-item" :level="3" id="ヒートマップ-密度マップ">ヒートマップ (密度マップ)</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/maps_density.png" alt="ニューヨーク市のヒートマップ。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_choropleth.htm"><h3 is="heading-item" :level="3" id="色塗り-コロプレス-マップ">色塗り (コロプレス) マップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/choropleth_maps1.png" alt="米国のコロプレス マップ。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_flow.htm"><h3 is="heading-item" :level="3" id="フロー-パス-マップ">フロー (パス) マップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/flow_maps1.png" alt="東アジアと太平洋上の航空路を示す色分けされた線が付いたマップ。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_origin_destination.htm"><h3 is="heading-item" :level="3" id="起点--終点マップ">起点 - 終点マップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/spidermap1.png" alt="海岸線の一点から青い線が伸びている起点 - 終点マップ。"></p></a></td></tr><tr><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">&nbsp;</td></tr><tr><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_dualaxis.htm"><h3 is="heading-item" :level="3" id="二重軸-レイヤー-マップ">二重軸 (レイヤー) マップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/maps_build2.3.png" alt="米国の二重軸 (レイヤー) マップ。"></p></a></td><td style="text-align: center;"><a href="https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_filledpiechart.htm"><h3 is="heading-item" :level="3" id="円グラフを使用した色塗りマップ">円グラフを使用した色塗りマップ</h3><p><img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/maps_build2.2.png" alt="米国の円グラフを使用した色塗りマップ。"></p></a></td></tr></tbody></table>

## このセクションの他の記事
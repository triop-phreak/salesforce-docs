---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adb8321fae202a0cf41051025d34203ef2426d0ca6e25dd7ff1d5306f7a06a8b
title: データの視覚的クラスターをハイライトするマップを Tableau で作成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_howto_pointdistribution.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_pointdistribution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e15902529783e5e04ea8c155e5caafa9e6491a8331556fc2cccd4aff10cae57
description: Create point distribution maps that highlight visual clusters of data points.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# データの視覚的クラスターをハイライトするマップを Tableau で作成する

Tableau Desktop では、視覚的クラスターを探すのに役立つマップを例のように作成できます。このようなタイプのマップは、ポイント分布マップと呼ばれます。

ポイント分布マップは、ユーザーのデータ ポイントがどのような場所に分布しているかを示すのに最適です。

このトピックでは、サンプルを使用してポイント分布マップを作成する方法を説明します。このトピックの例に従ってデータ ソースの設定方法を学習し、ポイント分布マップ用にビューを構築します。

![米国東部にデータ ポイントが集中しているマップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pointdistribution_maps1.png)

## データ ソース

ポイント分布マップを作成するには、データ ソースに次のタイプの情報を含める必要があります。

- すべての場所の緯度と経度の座標

たとえば、次の表は、Tableau Public の[「Tableau サンプル ワークブックでのポイント分布マップの作成」](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap)に含まれている "Hail (雹)" データ ソースのスニペットです。ここには、1955 年から 2013 年に米国で発生した雹を伴う嵐の緯度と経度の座標の列が含まれています。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>緯度</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>経度</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">32.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-101.5000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">38.5800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-92.5800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-89.6800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">39.2800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">41.7800</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-87.7800</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">39.5000</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-90.0800</td></tr></tbody></table>

## 基本のマップ構築ブロック

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col> <col></colgroup><tbody><tr><td><b>[列] シェルフ</b>:</td><td><i>経度</i> (連続ディメンション、経度の地理的役割が割り当てられる)</td></tr><tr><td><b>[行] シェルフ</b>:</td><td><i>緯度</i> (連続ディメンション、緯度の地理的役割が割り当てられる)</td></tr><tr><td><b>マーク タイプ</b>:</td><td><i>自動</i></td></tr></tbody></table>

## マップ ビューの作成

この例に従うには、Tableau Public から[「Tableau サンプル ワークブックでのポイント分布マップの作成」](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreatePointDistributionMapsinTableauExampleWorkbook/Hailstormmap)をダウンロードし、Tableau Desktop で開きます。

1. 新しいワークシートを開きます。
2. "Latitude (緯度)" フィールドに **"Latitude (緯度)"** の地理的役割が割り当てられ、"Longitude (経度)" フィールドに **"Longitude (経度)"** の地理的役割が割り当てられていることを確認してください。
    
    詳細については、[地理的役割をフィールドに割り当てる](https://help.tableau.com/current/public/desktop/ja-jp/maps_geographicroles.htm#AssignRole)を参照してください。
3. \[データ\] ペインで、**"Latitude (緯度)"**、**"Longitude (経度)"** の順にダブルクリックしてビューに追加します。
    
    \[Latitude (緯度)\] および \[Longitude (経度)\] フィールドが \[列\] および \[行\] シェルフに追加され、1 つのデータ ポイントを含むマップ ビューが作成されます。
    
    ![ミズーリ州を青い点で示すアメリカ合衆国の地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pointdistribution_maps2.png)
4. \[列\] シェルフで、**"Longitude (経度)"** を右クリックして、\[ディメンション\] を選択します。
    
    ![平均経度のフィルタリング、書式設定、ディメンションの変更を行うオプションを含むドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pointdistribution_maps3.png)
5. \[行\] シェルフで、**"Latitude (緯度)"** を右クリックして、\[ディメンション\] を選択します。
    
    マップ ビューはデータ ソースにあるすべての場所で更新されます。
    
    **注**:ビューの一部のデータ ポイントについて、フィルターが必要になる場合があります。
6. \[マーク\] カードで、\[サイズ\] をクリックし、スライダーを左まで動かします。
    
    ![マーク カードのサイズ スライダー バー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pointdistribution_maps4.png)

これでポイント分布マップは完成です。これで、マップにはデータ ソース内のすべての場所のデータ ポイントがプロットされています (ビューにフィルターを適用したポイントは除きます)。米国の東部半分で発生した雹を伴う嵐の大部分を確認することができるようになりました。

![データ ポイントを示す青いマーカーが付いた米国の地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/pointdistribution_maps5.png)

## 関連項目:

[Tableau でのマッピングの概念](https://help.tableau.com/current/public/desktop/ja-jp/maps_build.htm)

[Tableau で定量的な値を示すマップを作成する](https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_symbol.htm)
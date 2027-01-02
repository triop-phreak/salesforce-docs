---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5335edd26164af22b30623879a2514aeea515f24ff6885fe4dd6c79dc5ad7af
title: Tableau で空間ファイルを結合する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e70db75fd705d1f4df62bde6803d91d9db836f600d46976ad7564b44fb993e0a
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# Tableau で空間ファイルを結合する

Tableau では、空間データを使用してマップやその他のタイプのチャートを作成することができます。空間データ ソースが 2 つある場合、それらの空間機能 (地形または形状) を使用して結合することができます。2 つの空間ファイルを結合するか空間計算を使用すると、空間ファイルを緯度と経度のフィールドを含む非空間データと結合することができます。

Tableau は、次の空間データ ソースへの接続をサポートしています。

- シェープファイル
- MapInfo テーブル
- キーホール マークアップ言語 (KML) ファイル
- GeoJSON ファイル
- TopoJSON ファイル
- Esri ファイル Geodatabases

CSV または Excel ファイルに WKT (既知のテキスト) がある場合は、データをインポートしてから、\[データ ソース\] ページで空間データに変換できます。MAKEPOINT を使用して、緯度と経度の座標を持つデータを空間データに変換することもできます。「[MAKEPOINT を使用した空間データ ソースの作成](https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_spatial.htm#Create)」を参照してください。

Tableau で接続可能な空間ファイルのタイプの詳細や、そのファイルへの接続方法については、「[空間ファイル](https://help.tableau.com/current/public/desktop/ja-jp/examples_spatial_files.htm)」のコネクタの例を参照してください。

**重要な注意:** Tableau 2021.3 以降では、ポイントとポリゴン、ポリゴンとライン、ポリゴンとポリゴン、ラインとポリゴンの機能間で空間結合を作成できます。Tableau 2021.2 以前のバージョンでは、ポイントとポリゴンの間にのみ空間結合を作成できます。

## 空間ファイルの結合

> [!TIP]
> 
> ヒント: 空間結合を作成、編集、表示するには、関係キャンバスで論理テーブル (データ ソースを初めて最初開くか作成する際に表示される領域) をまず開き、結合キャンバスにアクセスする必要があります。

1. Tableau を開き、1 番目の空間データ ソースに接続します。
2. キャンバス上のテーブルをダブルクリックしてデータ ソースの結合キャンバスを開き、結合キャンバス (物理層) を開きます。
3. \[データ ソース\] ページの左上の \[接続\] で \[追加\] をクリックします。
4. 表示される \[接続の追加\] メニューで、2 番目のデータ ソースに接続します。2 番目のデータ ソースを結合キャンバスにドラッグします。  
    ![空間データ セット間の空間結合の図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spatial_join1.png)

1. \[結合\] アイコンをクリックします。
2. 表示される \[結合\] ダイアログ ボックスで、次のように実行します。

- 結合タイプを選択します。
    
    こうした各タイプの詳細については、[データの結合](https://help.tableau.com/current/public/desktop/ja-jp/joining_tables.htm#jointypes)を参照してください。
- \[データ ソース\] で、結合の基準となる空間フィールドを選択します。
    
    注: ジオメトリは、ユーザーがフィールド名を作成する SQL サーバーの場合を除き、空間ファイル ソースのデフォルトのフィールド名になります。空間フィールドは、隣に地球のアイコン ![フィールドに地理的役割が適用されていることを示す地球儀アイコン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/globe.png) があります。
- 2 番目のデータ ソースでは別の空間フィールドを選択します。2 番目のデータ ソースが空間ファイルではなく、緯度と経度のフィールドが含まれる場合は、結合句として \[結合計算の作成\] を選択し、データを空間結合で使用できるようにします。詳細については、[空間関数](https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_spatial.htm)を参照してください。
- \= 記号をクリックしてから、\[交点\] をドロップダウンメニューから選択します。結合できるのは 2 つの空間フィールドだけです。
    
    ![内部結合、左結合、右結合、完全外部結合のオプションを備えた Tableau 結合ダイアログ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spatial_join2.png)

4. 終了したら、\[結合\] ダイアログ ボックスを閉じます。
    
    マップが更新され、各流域での水鳥の目撃数が表示されます。これで、空間データの分析を開始する準備が整いました。
    
    ![傾斜の平均を示すさまざまな緑の濃淡が表示された日本の地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_spatial_analysis.png)
    
    異なるチャートタイプの構築の詳細については、[グラフの構築とデータの分析](https://help.tableau.com/current/public/desktop/ja-jp/design_and_analyze.htm)を参照してください。

## 空間結合のトラブルシューティング

### SQL Server エラー: 形状が地形に合わない

SQL Server は地形および形状データ型両方に対応していますが、 Tableau は以下の地形からの SQL Server の地形データ型にしか対応していません: EPSG:WGS84 = 4326、EPSG:NAD83 = 4269、EPSG:ETRS89=4258。異なる地形を追加、または SQL Server からの形状フィールドを分析に追加しようとすると、エラーを受信します。

### Vertex オーダー

異なる形状システムは、交点を異なってオーダーしている場合があります。2 つの空間ファイルが、2 つの異なる交点オーダーを含んでいる場合、分析に問題が生じます。Tableau は仕様のオーダーを、空間データ ソースのオーダーに準じて解釈します。

詳細については、「[シェープファイルまたは GeoJSON からインポートされた KML または SQL 空間データを使用するとき、空間結合が遅く、反転した結果を返す](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=ja-jp)」および Tableau ナレッジベースの「[Tableau で線とポリゴンのエッジが変更され、高度な空間分析を参照してください。サポート](https://www.tableau.com/ja-jp/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau?_ga=2.102831876.545437502.1654528953-1215196164.1596129853)」を参照してください。

## 次も参照してください。

[空間ファイル](https://help.tableau.com/current/public/desktop/ja-jp/examples_spatial_files.htm)

[データの結合](https://help.tableau.com/current/public/desktop/ja-jp/joining_tables.htm)

[空間ファイルから Tableau マップを作成する](https://help.tableau.com/current/public/desktop/ja-jp/maps_shapefiles.htm)

[Tableau での二重軸 (レイヤー) マップの作成](https://help.tableau.com/current/public/desktop/ja-jp/maps_dualaxis.htm)
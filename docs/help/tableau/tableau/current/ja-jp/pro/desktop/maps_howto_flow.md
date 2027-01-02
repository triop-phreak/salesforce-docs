---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03536266d0c6e2e373d6fdc456746329cee5b82fb8520aba57d867a6b8964fd2
title: 時間の推移を示すマップを Tableau で作成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/maps_howto_flow.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/maps_howto_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ae192cfb66a7182f5dcbf0eed3d5ac57e7cc770ab1906b45325b5374eedcd1e
description: Create flow (path) maps that show movement over time, such as a storm path.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 時間の推移を示すマップを Tableau で作成する

Tableau Desktop では、時間の経過に応じてパスを表示するマップを例のように作成できます。このような種類のマップはフロー マップまたはパス マップと呼ばれます。

フロー マップは、嵐の経路など、時間の経過とともに変化するものを表示する場合に最適です。

このトピックでは、サンプルを使用してフロー マップを作成する方法を説明します。以下の例に従ってデータ ソースの設定方法を学習し、フロー マップ用のビューを構築してください。

![Tableau のフロー マップ](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/flow_maps1.png)

## データ ソース

**注**: バージョン 10.4 以降の Tableau では線形ジオメトリを含む空間ファイルに接続できます。線形ジオメトリが含まれた空間データがある場合、以下の手順が不要になる場合があります。線形ジオメトリが含まれた空間データでマップを作成する方法の詳細については、[空間ファイルから Tableau マップを作成する](https://help.tableau.com/current/pro/desktop/ja-jp/maps_shapefiles.htm)を参照してください。

フロー マップを作成するには、データ ソースに次のタイプの情報を含める必要があります。

- パスの各データ ポイントの緯度と経度の座標
- ポイントの接続順序を定義する列 (これは日付情報にすることも、1、2、3、4、5 のように手動で番号を適用することもできます)
- 各パスの一意の ID
- 各パスを線に形成するのに十分な数のデータ ポイント

たとえば、次の表は、Tableau Public の[「Tableau サンプル ワークブックでのフロー マップの作成」](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet)に含まれている "Storm (嵐)"データ ソースのスニペットです。このスニペットには嵐の経路のデータと、**"Latitude (緯度)"**、**"Longitude (経度)"**、**\[日付\]**、**"Storm Name (嵐の名前)"** の列が含まれています。この例では、データ ポイントを接続する順序として \[日付\] 列が使用され、嵐の各経路の一意の ID として "Storm Name (嵐の名前)" 列が使用されています。

この例では、嵐 PAKHAR のデータ ポイント数個のみを示していますが、実際のデータ ソースには、2012 年に記録されたすべての嵐の詳細な経路を提供するのに十分な数のエントリが含まれています。

表には 2 つのオプションの列である、"Basin (海盆)" および "Speed (風速)" も含まれています。これらのフィールドを使用すると、ビューに素早くフィルターを適用し、視覚的な詳細を追加できます。実際の手順は、[マップ ビューの作成](#Build)セクションで確認できます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>嵐の名前</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>日付</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>緯度</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>経度</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>海盆</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>風速 (kt)</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 12:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.700</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">西部太平洋</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 6:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.400</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">西部太平洋</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 12:00:00 PM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.5000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">115.100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">西部太平洋</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/26/12 6:00:00 PM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114.800</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">西部太平洋</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3/27/12 12:00:00 AM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">114.500</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">西部太平洋</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">PAKHAR</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3/27/12 6:00:00 AM</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">9.4000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">114.300</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">西部太平洋</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">35</td></tr></tbody></table>

## 基本のマップ構築ブロック:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col> <col></colgroup><tbody><tr><td><b>[列] シェルフ</b>:</td><td><i>"経度"</i> (連続メジャー、経度の地理的役割が割り当てられる)</td></tr><tr><td><b>[行] シェルフ</b>:</td><td><i>"緯度"</i> (連続メジャー、緯度の地理的役割が割り当てられる)</td></tr><tr><td><b>詳細</b>:</td><td><i>ディメンション</i> (各経路の一意の ID)</td></tr><tr><td><b>パス</b>:</td><td><i>日付フィールド</i>または<i>順序フィールド</i>でデータ ポイントの接続順序を定義</td></tr><tr><td><b>マーク タイプ</b>:</td><td><i>折れ線グラフ</i></td></tr></tbody></table>

## マップ ビューの作成

この例に従うには、Tableau Public から[「Tableau サンプル ワークブックでのフロー マップの作成」](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateFlowMapsinTableauExampleWorkbook/StormMapSheet)をダウンロードし、Tableau Desktop で開きます。

1. 新しいワークシートを開きます。
2. \[データ\] ペインの \[メジャー\] で、**"Latitude (緯度)"**、**"Longitude (経度)"** の順にダブルクリックします。
    
    \[Latitude (緯度)\] および \[Longitude (経度)\] フィールドが \[列\] および \[行\] シェルフに追加され、1 つのデータ ポイントを含むマップ ビューが作成されます。
3. \[ディメンション\] から **"Storm Name (嵐の名前)"** をマーク カードの \[詳細\] までドラッグします。
    
    マップ ビューは、データ ソースにあるすべての嵐のデータ ポイントで更新されます。次のステップでは、2012 年に西部太平洋で発生した嵐のみに絞り込みます。
4. \[ディメンション\] から **\[日付\]** を \[フィルター\] シェルフまでドラッグします。
5. \[フィールドのフィルター\] の \[日付\] ダイアログ ボックスで \[年\] を選択し、\[次へ\] をクリックします。
6. 表示されるフィルターの \[日付の年\] ダイアログ ボックスで \[2012\] をクリックし、\[OK\] をクリックします。
    
    マップ ビューが更新され、2012 年に発生した嵐のみが表示されます。
7. \[ディメンション\] から "Basin (海盆)" を \[フィルター\] シェルフまでドラッグします。
8. フィルターのフィールド \[沿岸\] ダイアログ ボックスで **\[西部太平洋\]** を選択し、\[OK\] をクリックします。
    
    マップ ビューが更新され、西部太平洋で発生した嵐のみが表示されます。
    
    ![嵐の位置を表す青い円が西太平洋全体に分布している地図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/flow_maps2.png)
9. \[マーク\] カードで、\[マークの種類\] ドロップダウンをクリックし、\[ライン\] を選択します。
    
    ![マーク カードのドロップダウン メニューが展開され、折れ線グラフが選択された状態でさまざまなグラフ タイプのオプションが表示されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/flow_maps3.png)
    
    \[マーク\] カードに \[パス\] ボタンが付き、マップ ビューが更新され、すべてのデータ ポイントを接続したラインが表示されます。
    
    ![2012 年の東アジアにおける嵐の進路を示す地図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/flow_maps4.png)
10. \[ディメンション\] から **\[日付\]** を \[マーク\] カードの \[パス\] までドラッグします。
    
    ラインが見えなくなります。これは、\[日付\] フィールドに不連続の年が設定されたためです。"Storm (嵐)" データ ソースの日付フィールドには日、月、年、時刻が含まれるため、これはフィールドの正しい詳細レベルではありません。
11. \[マーク\] カードで **YEAR(Date)** フィールドを右クリックし、\[正確な日付\] を選択します。
    
    すると、マップ ビューは、記録されたすべてのデータ ポイントの日付と日時で更新されます。これでそれぞれの嵐の個々の経路を見ることができるようになります。
    
    ![2012 年の東アジアにおける嵐の進路を示す地図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/flow_maps5.png)
12. \[メジャー\] から **"Wind Speed (風速)"** を \[マーク\] カードの \[サイズ\] までドラッグします。
    
    マップ ビューが更新され、嵐の各経路とともに、変化する風速が表示されます。
13. \[マーク\] カードで **SUM(Wind Speed)** フィールドを右クリックして、\[メジャー\]、\[平均\] の順に選択します。
14. \[ディメンション\] から **"Storm Name (嵐の名前)"** をマーク カードの \[色\] までドラッグします。
    
    嵐の経路ごとに色が割り当てられ、フロー マップが完成します。

これで、2012 年に西部太平洋海盆で記録されたすべての嵐の経路を見ることができます。また、その経路や風速で最強だったのがどのポイントかも確認できます。

![2012 年の東アジアにおける嵐の進路を示す地図。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/flow_maps6.png)

## 関連項目:

[Tableau でのマッピングの概念](https://help.tableau.com/current/pro/desktop/ja-jp/maps_build.htm)

[Tableau で起点と終点の間のパスを示すマップを作成する](https://help.tableau.com/current/pro/desktop/ja-jp/maps_howto_origin_destination.htm)

Tableau コミュニティの投稿: [(起点 - 終点マップ (またはフロー マップ)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)
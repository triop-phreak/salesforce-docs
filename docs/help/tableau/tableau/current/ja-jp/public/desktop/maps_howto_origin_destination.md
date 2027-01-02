---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96fa6c061b0b005f9ccdea763b3532f97c66ecdc140cb33b08e9525d3548cf3c
title: Tableau で起点と終点の間のパスを示すマップを作成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_howto_origin_destination.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_origin_destination.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5366a8bd1933396474506ea667879b4b50338cb06e020a069f3140c301c0bbb
description: Create spider (origin-destination) maps that show paths between hubs and points.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau で起点と終点の間のパスを示すマップを作成する

Tableau Desktop では、起点と終点の間のパスを示すマップを例のように作成できます。このようなタイプのマップはスパイダー マップまたは起点 - 終点マップと呼ばれます。

スパイダー マップは、周囲の多くのポイントと接続するハブを操作する場合に便利です。これらは、起点と 2 つ以上の終点の場所の間のパスを示す優れた方法です。

Tableau では、スパイダー マップの作成方法はたくさんあります。このトピックでは、2 つの例を使用してスパイダー マップを作成する方法を示します。このトピックの例に従って、データ ソースを設定する方法と、2 つの異なるスパイダー マップのビューを構築する方法を学習します。

お使いのデータにより近いその他の例については、Tableau Public の次のワークブックを参照してください。

- [Puget Sound Radio Tower Bandwidth (ピュージェット サウンドの電波塔の帯域幅)](https://public.tableau.com/shared/Z4WHPB222?:display_count=yes)
- [Recruitment Strategies in the English Premier League (イギリス プレミア リーグにおけるリクルート戦略)](https://public.tableau.com/views/EPLRecruitmentStrategies_10_0/EPLTransferMovement?:embed=y&:display_count=yes)
- [2014 U.S. Flight Departure Delays (2014 年の米国のフライト出発遅延)](https://public.tableau.com/views/OnTimeFlights2014_92/Departures?:embed=y&:display_count=yes)

注: 次の例では、データ ソースに含まれているポイントは、それぞれが一意のパス ID を持ち、それぞれが異なる行にあります。出発地と目的地のデータが同じ行にある場合は、MAKELINE 関数を使用して 2 つの空間ポイント間に線のマークを生成できます。「[MAKELINE を使用してビジュアライゼーションを作成する](https://help.tableau.com/current/public/desktop/ja-jp/functions_functions_spatial.htm#Create2)」を参照してください。

## 例 1:フランス、パリ市の地下鉄駅のトラフィック

作成方法を学習します。

### データ ソースの設定

Tableau でこのタイプのスパイダー マップを作成するには、データ ソースに次の情報を含める必要があります。

- すべての一意のパスに対するパス ID。詳細については、以下の[\[ライン グループ (パス ID)\] 列](#LineGroup)を参照してください。
- 各データ ポイント (場所) の描画順序を定義する数字。詳細については、以下の[\[ポイントの順序\] 列](#Order)を参照してください。
- 各場所の緯度と経度の座標。以下の表の例を参照してください。
- 場所の名前を含む列 (推奨されますが、必須ではありません)。

次の表は、Tableau Public の[「Tableau サンプル ワークブック 1 でのスパイダー マップの作成」](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1)に含まれている "Transport (交通)" データ ソースのスニペットです。これには、フランスのパリのすべての地下鉄路線に関するトラフィック データが含まれます。2 つの地下鉄路線の最初の 3 つの地下鉄駅はこの例に含まれており、必須列 **\[ライン グループ (パス ID)\]**、**\[ポイントの順序\]**、**\[緯度\]**、および **\[経度\]** を含んでいます。また、わかりやすさと整理上の目的で追加の列 **\[ライン\]**、**\[駅\]**、および **\[トラフィック\]** も含まれていますが、これらはマップ ビューの作成には必要ありません。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>折れ線グラフ</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ライン グループ (パス ID)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ポイントの順序</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>駅</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>緯度</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>経度</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>トラフィック</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La Défense (Grande Arche)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.891934</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.237883</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14,275,382</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esplanade de la Défense</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.887843</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.250442</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9,843,051</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pont de Neuilly</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.884509</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.259892</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">6,902,931</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Boulogne-Jean-Jaurès</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.842222</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.238836</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">3,847,782</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porte d'Auteuil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.848074</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.258648</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">687,237</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Michel-Ange-Auteuil</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">48.847740</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2.264297</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2,222,709</td></tr></tbody></table>

**\[ライン グループ (パス ID)\] 列**

各パスに対して、そのパスのすべての場所に追加される一意のキーまたは文字列があります。

この例では、一意のパスをそれぞれ識別するため、"ライン グループ (パス ID)" が使用されています。この列を使用してスパイダー マップを作成します。

たとえば、上記の表では、2 つの地下鉄路線 (1 および 10 Boucle) があり、これらの地下鉄路線にはそれぞれ、**\[ライン グループ (パス ID)\]** 列にリストされている一意のパス ID があります。地下鉄路線 1 の場合、ライン グループは 1 です。地下鉄路線 10 Boucle の場合、ライン グループは 10 です。ライン 1 のすべての場所はライン グループ 1 に含まれ、ライン 10 Boucle のすべての場所はライン グループ 10 に含まれます。

\[ポイントの順序\] 列

この列は、マップ上の最初のデータ ポイントから最後のデータ ポイントに描画されるラインとなり、ポイントの順序と向きを定義します。この例では、地下鉄路線の起点と終点です。パスに 2 より多い場所がある場合、希望する順序でパスを描画するため、このフィールドは非常に重要です。(これはドットのつながりのようなものと考えることができます)。

上記の表の例では、ライン 1 に 3 つの駅があります。それらは **\[ポイントの順序\]** 列の番号 **1** から **3** を使用して、"La Défense (Grande Arche)" から "Pont de Neuilly" の順序でリストされます。ライン 10 Boucle にも同じことが当てはまります。

### 基本のマップ構築ブロック:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col> <col></colgroup><tbody><tr><td><b>[列] シェルフ</b>:</td><td><i>"経度"</i> (連続メジャー、経度の地理的役割が割り当てられる)</td></tr><tr><td><b>[行] シェルフ</b>:</td><td><i>"緯度"</i> (連続メジャー、緯度の地理的役割が割り当てられる)</td></tr><tr><td><b>詳細</b>:</td><td><i>[パス ID] フィールド</i> (不連続ディメンション)</td></tr><tr><td><b>パス</b>:</td><td><i>順序フィールド</i> (連続ディメンション)</td></tr><tr><td><b>マーク タイプ</b>:</td><td><i>折れ線グラフ</i></td></tr></tbody></table>

### マップ ビューの作成

この例に従うには、Tableau Public から[「Tableau サンプル ワークブック 1 でのスパイダー マップの作成」](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1)をダウンロードし、Tableau Desktop で開きます。

1. **\[Tableau のワークブックの例でスパイダー マップを作成する\]** で、\[新規ワークシート\] アイコンをクリックします。
2. 新しいワークシートの \[メジャー\] から、\[列\] シェルフに \[緯度\] を、\[行\] シェルフに \[経度\] をドラッグします。
3. \[データ\] ペインで \[ライン グループ (パス ID)\] を \[マーク\] カードの \[詳細\] にドラッグします。
4. \[マーク\] カードで、\[マークの種類\] ドロップダウンをクリックし、\[ライン\] を選択します。
    
    すべてのポイントを接続するラインを使用してマップ ビューが更新されます。\[パス\] ボタンが \[マーク\] カードに表示されます。
    
    ![地図上の折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap7.png)
5. \[データ\] ペインで \[ポイントの順序\] を \[マーク\] カードの \[パス\] にドラッグします。
    
    \[ポイントの順序\] は合計として集計されます。
6. \[マーク\] カードで、\[SUM(ポイントの順序))\] フィールドを右クリックし、\[ディメンション\] を選択します。
    
    マップ ビューは、すべての地下鉄路線に対するラインを使用して更新されます。
    
    ![青い線のネットワークを示す地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap8.png)
7. \[データ\] ペインで \[ライン グループ (パス ID)\] を \[マーク\] カードの \[色\] にドラッグします。
    
    各ラインには独自の色が関連付けられており、ビューに色の凡例が追加されます。
8. \[データ\] ペインで \[経度\] を \[列\] シェルフにドラッグし、最初の \[経度\] フィールドの右側に配置します。
    
    これで \[列\] シェルフには、2 つの \[緯度\] フィールドがあります。ビューは、2 つの同一のマップを使用して更新されます。\[マーク\] カードは 2 つのタブを使用して更新されます (1 つは左側のマップ、1 つは右側のマップ用)。これらのタブをそれぞれカスタマイズして、各マップ ビューの視覚的な詳細を変更できます。同時に、両方のマップの視覚的な詳細をコントロールするための \[すべて\] タブがあります。
    
    ![線マーク タイプが選択されたマーク カード ドロップダウン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap9.png)
9. \[マーク\] カードで、下の **\[AVG(経度)(2)\]** タブをクリックします。
10. \[マーク\] カードで、下の \[AVG (経度)\] タブの下で \[マーク タイプ\] ドロップダウンをクリックし、\[自動\] を選択します。
    
    右側のマップ ビューが更新され、ポイント マップとなります。
    
    ![ポイント マップの横にスパイダー マップとして表示される二重軸マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap11.png)
11. \[列\] シェルフで 2 つ目の \[AVG (経度)\] フィールド (右側) を右クリックして、\[二重軸\] を選択します。
    
    ![ポイント マップの横にスパイダー マップとして表示される二重軸マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap10.png)
    
    マップ ビューが上下にレイヤーで重ねられます。
12. \[データ\] ペインペインで \[トラフィック\] を \[AVG (経度)\] マーク カードの下部にある \[サイズ\] にドラッグします。
    
    データ ポイントのサイズが、駅あたりの交通量を表すよう更新されます。
13. \[マーク\] カードで、\[サイズ\] をクリックし、スライダーを右まで動かします。
14. \[マーク\] カードで \[色\] をクリックし、\[効果\] から **\[枠線\]** ドロップダウンをクリックして \[色\] を選択します。
    
    ビューが完全になりました。最も交通量が多い、各地下鉄路線の駅を素早く見つけることができます。
    
    ![さまざまなハブに接続する線が付いたスパイダー マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap12.png)

#### ビューに表示する情報の量をフィルターする

ビューに表示されるラインの量をフィルターする場合:

- \[データ\] ペインで \[ライン グループ\] を \[フィルター\] シェルフにドラッグします。
    
    \[ライン グループ\] フィールドを右クリックして \[フィルターの表示\] を選択し、ビューでフィルター カードを表示することもできます。  
    ![スパイダー マップ内の線グループ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_build9.png)

## 例 2:ワシントン州シアトルの自転車シェア データ

作成方法を学習します。

### データ ソースの設定

最初の例のように、このタイプのスパイダー マップでは、データ ソースには次の情報を含める必要があります。

- すべての一意のパスに対するパス ID。詳細については、以下の[\[パス ID\] 列](#Path)を参照してください。
- 各場所の緯度と経度の座標。以下の表の例を参照してください。

- パスごとにデータ ソース内の 2 つの行。出発地データに対して 1 つの行、目的地データに対して 1 つの行が必要であり、これをすべてのパスに対して繰り返します。これは、Tableau によるパスの正確な描画を可能にする重要なステップです。詳細については、以下の[\[始点 - 終点\] 行](#Origin)を参照してください。

- 場所の名前を含む列 (推奨されますが、必須ではありません)。

次の表は、[「Tableau サンプル ワークブック 2 でのスパイダー マップの作成」](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample)に含まれている、"Seattle bike share (シアトルの自転車シェア)" データ ソースのスニペットです。これには、**\[始点 - 終点\]**、**\[駅\]**、**\[パス ID\]**、**\[緯度\]**、および **\[経度\]** の列があります。スパイダー マップの作成には必要なのはこのデータ ソースの最後の 3 つの列のみですが、わかりやすさと整理のため、\[起点 - 終点\] および \[場所名\] 列が提供されます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>始点 - 終点</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>駅</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>パス ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>緯度</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>経度</b></td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">始点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">終点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">始点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">終点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61576</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.34843</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">始点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">終点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61613</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.34108</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">始点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">終点</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47.61303</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122.34410</td></tr></tbody></table>

\[始点 - 終点\] 行

作成する一意のパスに対しそれぞれ、データ ソース内の起点となる場所用の行が 1 つと、終点となる場所用の行が 1 つ必要です。つまり、起点の場所はすべての終点の場所とペアになります。

たとえば、市内の自転車シェアの始点の場所といくつかの終点の場所の間のパスを示す場合は、_すべてのパスに対して_、始点の場所用に 1 つの列、終点の場所用に 1 つの列が必要となります。

上記の例では、起点の場所 BT-01 はいくつかの異なる終点の場所 (BT-01、BT-03、BT-04、BT-05) とペアになっており、自転車が BT-01 の場所でチェックアウトされ、同じ場所または異なる場所のいずれかで返却されたことを示します。起点 - 終点の各ペアは色コーディングされ、1 つのパスを形成していることを示します。この概念を詳しく示す \[起点 - 終点\] の列がありますが、この列は必要ありません。

\[パス ID\] 列

\[パス ID\] 列は、一意の各始点 - 終点パスの識別に使用されます。この列を使用してスパイダー マップを作成します。

起点と終点のそれぞれの場所に対して、それらをペアとして識別する一意のキーまたは文字列があります。

下の例では、最初の起点 - 終点パスの場合、パス ID は BT-01\_BT-01 です。2 つめの起点 - 終点パスの場合、パス ID は BT-01\_BT-03 です。各パス ID は、元の場所で 1 回、終点の場所で 1 回の 2 回リストされます。ここでも、各ペアは色コーディングされ、1 つのパスを形成していることを示します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>始点 - 終点</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>場所名</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>パス ID</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>緯度</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>経度</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">始点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">終点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">始点</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">終点</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-03</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47.61576</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122.34843</td></tr></tbody></table>

**注**:パス ID には、任意のものを使用できます。ただし、場所を後でフィルターするのに役立つ複雑な計算フィールドを作成する場合は、すべてのパスでパス ID が一貫していると便利です。これを行う優れた方法は、起点と終点の場所名を組み合わせ、区切り記号で区切ったパス ID を作成することです。たとえば、起点の場所 BT-01 と終点の場所 BT-03 のパス ID は BT-01\_BT-03 です。これを実行する理由の例については、 [オプション 2:動的フィルターの作成:](#Filterodmaps)セクションを参照してください。

### 基本のマップ構築ブロック:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col> <col></colgroup><tbody><tr><td><b>[列] シェルフ</b>:</td><td><i>経度</i> (連続ディメンション、経度の地理的役割が割り当てられる)</td></tr><tr><td><b>[行] シェルフ</b>:</td><td><i>緯度</i> (連続ディメンション、緯度の地理的役割が割り当てられる)</td></tr><tr><td><b>詳細</b>:</td><td><i>[パス ID] フィールド</i> (不連続ディメンション)</td></tr><tr><td><b>マーク タイプ</b>:</td><td><i>折れ線グラフ</i></td></tr></tbody></table>

### マップ ビューの作成

データ ソースの設定後、それを Tableau Desktop に接続し、スパイダー マップを作成します。この例に従うには、 Tableau Public から[「Tableau サンプル ワークブック 2 でのスパイダー マップの作成」](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample)をダウンロードします。

1. \[データ\] ペインで \[経度\] を \[列\] シェルフに、\[緯度\] を \[行\] シェルフにドラッグします。
2. \[列\] シェルフで、\[緯度\] フィールドを右クリックして \[ディメンション\] を選択します。\[行\] シェルフの \[緯度\] フィールドで同様の操作を行います。
    
    これにより、Tableau が起点と終点の場所を集計するのを防ぎます。

データ ソースのすべての場所を、マップ上のデータ ポイントとして見る必要があります。この例では、データ ソースのすべての自転車シェア地点にデータ ポイントがあります。

![シアトルの場所を示すシンプルなポイント マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap2.png)

5. \[マーク\] カードで、\[マーク タイプ\] ドロップダウンをクリックし、\[線\] を選択します。ビューが更新されて各データ ポイントを接続するラインを表示され、\[マーク\] カードはが更新されて \[パス\] ボタンが付きます。
    
    ![海岸線上の点を結んだ多くの線が描かれた地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap5.png)
6. \[データ\] ペインで \[パス ID\] を \[マーク\] カードの \[詳細\] にドラッグします。

ただし、始点 - 終点ペアの数が少ない場合、ビューは次のようになります。

![中央のノードから線が伸びているスパイダー マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap3.png)

ただし、多くの始点 - 終点ペアがある場合、ビューは次のようになります。

![海岸線上の点を結んだ多くの線が描かれた地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap4.png)

これは非常に一般的であり、パスの大部分をビューからフィルターすることによって修正できます。次のセクションに進み、これを実行するためのいくつかの方法を学習します。

#### ビューに表示する情報の量をフィルターする

データ ソースに多数の起点 - 終点のペアが含まれる場合は、それらのほとんどをフィルターしてビューから除外することができます。

**オプション 1:シンプル フィルターの作成:**

1. \[データ\] ペインで \[パス ID\] を \[フィルター\] シェルフにドラッグします。
2. 開かれた \[フィルター\] ダイアログ ボックスで、次の手順を行います。

- **\[全般\]** タブで、\[なし\] を選択します。
- \[ワイルドカード\] タブをクリックします。
- \[ワイルドカード\] タブの \[値の一致\] で、「BT-01」と入力してから、\[で始まる\] をクリックします。
- \[OK\] をクリックします。
    
    これにより、BT-01 で開始するパスのみを示すよう、ビューをフィルターします。

**オプション 2:動的フィルターの作成:**

また、計算フィールドを作成し、それをパラメーターと組み合わせ、ビューで表示するパスを切り替えることもできます。以下のステップからその方法を学べます。

ステップ 1:パラメーターの作成

1. \[データ\] ペインで \[データ\] ペインのドロップダウン矢印をクリックし、\[パラメーターの作成\] を選択します。
2. \[パラメーターの作成\] ダイアログ ボックスで、次の手順を行います。

- パラメーターに**「StationSelected」**と名付けます。
- \[データ型\] で \[文字列\] を選択します
- \[許容値\] で \[リスト\] をクリックし、\[フィールドから追加\]、**\[場所名\]** フィールドの順に選択します。
- **\[OK\]** をクリックします。

ステップ 2:計算フィールドの作成

1. \[分析\] > \[計算フィールドの作成\] を選択します。
2. 計算エディターで、計算フィールドに「**Select by Origin-Destination (起点 - 終点によって選択)」**と名前を付けてから、次の式を入力します。
    
    `IF      LEFT([Path ID], FIND([Path ID], "_") -1) = [StationSelected] THEN "Origin"      ELSEIF      RIGHT([Path ID], LEN([Path ID]) - FIND([Path ID], "_")) = [StationSelected] THEN "Destination"      ELSE      "Unselected stations"   END`
    
    [上記の表](#table)では、各パス ID (例:BT-01\_BT-03) には、起点名 (BT-01) 名と終点名 (BT-03) を分ける区切り記号としてアンダーバー (**\_**) が使用されています。区切り記号は、Tableau に対し、どの場所が起点で、どの場所が終点かを伝える (この手順のステップ 1 で作成したパラメーターで選択しました) ために、式で使用されます。上記で作成したパラメーターも式 (StationSelected) で使用されます。
3. 計算が有効であることを確認してから、\[OK\] をクリックします。

ステップ 3:\[フィルター\] シェルフに計算フィールドを追加する

1. \[データ\] ペインで計算フィールドを \[フィルター\] シェルフにドラッグします。
2. \[フィルター\] ダイアログ ボックスで、\[出発地\] を選択し、**\[OK\]** をクリックします。

ステップ 4:パラメーター コントロールを表示

\[データ\] ペインで、作成したパラメーターを右クリックして \[パラメーター コントロールの表示\] を選択します。

ビューのパラメーター コントロールから起点を選択し、マップ ビューのマークが更新されるようになりました。

![海岸線の一点から青い線が伸びている起点 - 終点マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/spidermap1.png)

## 関連項目:

Tableau コミュニティの投稿: [(起点 - 終点マップ (またはフロー マップ)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)

[時間の推移を示すマップを Tableau で作成する](https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_flow.htm)

[Tableau でのマッピングの概念](https://help.tableau.com/current/public/desktop/ja-jp/maps_build.htm)

[パラメーターの作成](https://help.tableau.com/current/public/desktop/ja-jp/parameters_create.htm)

[ビューからのデータのフィルター](https://help.tableau.com/current/public/desktop/ja-jp/filtering.htm)
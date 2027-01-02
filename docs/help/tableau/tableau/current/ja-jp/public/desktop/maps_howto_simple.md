---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a43edb4c52b2e74cb982131c8519ccb97d61e70e44534555ee2fb82e5182f85
title: シンプルなマップの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96c176753b0c0357ea6a556e7c5e6525fd2977942baf4bf3e506e7be40de4376
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# シンプルなマップの作成

Tableau では、地理的分析のために数種類のマップを作成できます。マップを初めて使用する場合や、Tableau で用意されている組み込みのマッピング機能を利用するだけでよい場合、以下の例のようなシンプルなポイント マップまたは色塗り (多角形) マップを作成できます。

**前提条件**: シンプルなマップを作成するには、データ ソースに場所データ (例えば、場所の名前、または緯度や経度の座標など) が含まれている必要があります。データ ソースに場所データが含まれていない場合、場所データに接続する方法については、「[データのマッピング](https://help.tableau.com/current/public/desktop/ja-jp/maps_data.htm)」を参照してください。

<table>
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/maps_simple6.png" alt="マーク サイズでエンコードされた州別の売上データを含む米国のポイント マップ。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/maps_simple5.png" alt="アメリカ合衆国のシンプルな塗りつぶしマップ。">
                            </td>
                        </tr>
                        <tr>
                            <td>&nbsp;</td>
                            <td>&nbsp;</td>
                        </tr>
                    </tbody>
                </table>

このトピックでは、サンプルを使用してシンプルなマップを作成する方法を説明します。以下の例に沿った手順を行うには、Tableau Desktop を開き、Tableau に付属の **"Sample - Superstore (サンプル - スーパーストア)"** データ ソースに接続します。

## シンプルなポイント マップの作成

1. ワークシートに移動します。
2. \[**データ**\] ペインで、\[場所\] フォルダーを開き、\[都道府県\] をダブルクリックします。
    
    "State (都道府県)" フィールドは地理的フィールドのため、マップ ビューが自動的に作成されます。地理的フィールドとその作成方法の詳細については、[地理的役割をフィールドに割り当てる](https://help.tableau.com/current/public/desktop/ja-jp/maps_geographicroles.htm#AssignRole)を参照してください。
    
    ![シンプルなポイント マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple1.png)
3. \[データ\] ペインの \[オーダー\] 表から、\[マーク\] カードの **\[テキスト\]** に **\[売上\]** をドラッグします。
    
    マップ上のデータ ポイントが、売上高に比例して表示されるように更新されます。
    
    ![マーク サイズでエンコードされた州別の売上データを含む米国のポイント マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple2.png)
4. **\[マップ\]** > **\[バックグラウンド レイヤー\]** の順に選択します。
5. \[バックグラウンド\] ペインで \[スタイル\] ドロップダウンをクリックして \[標準\] を選択します。
6. \[バックグラウンド マップ レイヤー\] で \[国名/地域名\] をオフにします。バックグラウンド マップは新しい設定で更新されます。  
    ![マーク サイズにエンコードされた州別の売上データと背景レイヤー ペインが表示された米国のポイント マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple7.png)

## シンプルな色塗り (多角形) マップの作成

1. 新しいワークシートに移動します。
2. \[**データ**\] ペインで、\[場所\] フォルダーを開き、\[**都道府県**\] をダブルクリックします。
    
    マップ ビューが自動的に作成されます。
    
    ![シンプルなポイント マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple1.png)
3. \[マーク\] カードで、\[マーク タイプ\] ドロップダウンをクリックし、**\[マップ\]** を選択します。
    
    ![マークの種類のドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple3.png)
    
    マップ ビューは色塗り (多角形) マップに更新されます。
    
    ![州境を描いたアメリカ合衆国の地図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple4.png)
4. \[データ\] ペインの \[オーダー\] 表から、\[マーク\] カードの **\[色\]** に **\[売上\]** をドラッグします。
    
    マップ上の多角形が、色により売上高が表示されるように更新されます。
    
    ![アメリカ合衆国のシンプルな塗りつぶしマップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple5.png)

## ヒートマップ (密度マップ) の作成

ヒートマップ (密度マップとも呼ばれます) は、データ ポイントの数が多い場所か少ない場所かを特定するのに便利です。ヒートマップは、多くのデータ ポイントを含むデータセットで、マップ上のマークとマークが大幅に重なっている場合に最も効果的です。

ヒートマップ、およびヒートマップを作成してカスタマイズする方法の詳細については、「[Tableau での傾向や密度を表示するヒートマップの作成](https://help.tableau.com/current/public/desktop/ja-jp/maps_howto_heatmap.htm)」を参照してください。

この例に従って作業するには、「[heatmap\_taxi\_howto サンプル ワークブック](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/ja-jp/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag)」をダウンロード(右上隅の \[ダウンロード\] をクリック) し、Tableau Desktop で開きます。

1. 新しいワークシートに移動します。
2. \[データ\] ペインから、\[乗車経度\] と \[乗車緯度\] の両方をキャンバスにドラッグします。

マップ ビューが自動的に作成されます。  
![ニューヨーク市の地図。タクシーの乗車場所を表す青い点が 1 つあります。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple10.png)

注: Tableau はデータの緯度と経度を平均しているため、キャンバスにはマークが 1 つしかありません。これは、メジャーを追加すると更新されます。

1. \[マーク\] カードの \[詳細\] に、ID などのメジャー フィールドをドラッグします。
2. \[マーク\] カードで、\[マーク タイプ\] ドロップダウンをクリックし、\[密度\] を選択します。  
    ![マークの種類のドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple3.png)

マークが地図上で更新され、タクシーへの乗車の集中度が場所ごとに表示されます。

暗い色は乗車が多い場所を示し、明るい色は乗車が少ない場所を示します。  
![ニューヨーク市のタクシー乗車密度マップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/maps_simple9.png)

## 関連項目:

[Tableau でのマッピングの概念](https://help.tableau.com/current/public/desktop/ja-jp/maps_build.htm)

[Tableau でのマップの作成](https://help.tableau.com/current/public/desktop/ja-jp/maps_build2.htm)

[マップの外観のカスタマイズ](https://help.tableau.com/current/public/desktop/ja-jp/maps_options.htm)
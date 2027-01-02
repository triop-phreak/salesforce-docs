---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7aa85dd7053c22c85e60e240ca3850853ba77dcb85c02d5d6c9fb3c10c47b0e7
title: 散布図の作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23cfa08d2d8f60ad69f2b43c67b8ac1321f7acb0e4dfae69f9c73159a7fc22f4
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 散布図の作成

散布図を使用すると、数値変数の間の関係を視覚化できます。

Tableau では、\[列\] シェルフと \[行\] シェルフの両方に 1 つ以上のメジャーを配置することによって、散布図を作成します。これらのシェルフにディメンションとメジャーの両方が含まれている場合は、メジャーが最深部のフィールドとして配置されます。つまりこのメジャーは常に、これらのシェルフにも配置されている任意のディメンションの右側にあります。この場合における "最深部" という言葉は、表の構造に言及しています。

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>シンプルな散布図の作成</b>
                            </td>
                            <td><b>散布図マトリックスの作成</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/dataview_examples_scatter1a.png" alt="列シェルフの売上メジャーの合計と、行シェルフの利益メジャーの合計。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/dataview_examples_scatter1b.png" alt="列シェルフの売上メジャーの地域と合計と、行シェルフの利益メジャーのカテゴリと合計。">
                            </td>
                        </tr>
                    </tbody>
                </table>

散布図では複数のマーク タイプを使用できます。既定では、Tableau は形状マーク タイプを使用します。データによっては、円や四角形などの他のマーク タイプを使用する場合もあります。詳細については、[ビュー内のマークのタイプを変更する](https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_marktypes.htm)を参照してください。

散布図と傾向線を使用して売上高と収益を比較するには、次の手順に従います。

1. サンプル - スーパーストアのデータ ソースを開きます (必要に応じて「 [Tableau Public サンプル データ ページ](https://public.tableau.com/app/learn/sample-data)」からダウンロードできます)。
2. \[列\] に \[売上\] メジャーをドラッグします。
    
    メジャーが合計として集計され、横軸が作成されます。
3. \[行\] に \[収益\] メジャーをドラッグします。
    
    メジャーが合計として集計され、縦軸が作成されます。
    
    メジャーは連続する数値データで構成できます。一方の数値を他方の数値に対してプロットする場合、2 つの数値が比較されます。結果のグラフは x 座標と y 座標を持つ直交座標グラフに似ています。
    
    これで、次のような 1 マークの散布図が表示されます。
    
    ![売上と利益の合計を 1 つのマークで表示する散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/scatter_16.png)
4. \[マーク\] カードの \[色\] に "Category (カテゴリー)" ディメンションをドラッグします。
    
    これによりデータは各ディメンション メンバーに対応する 3 つのマークに分類され、マークは色を使用してエンコードされます。
    
    ![売上と利益の合計を 3 つのマークで表示する散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/scatter_18.png)
5. \[マーク\] カードの \[詳細\] に "Region (地域)" ディメンションをドラッグします。
    
    ビューには多くのマークがあります。マークの数は、データ ソース内の個別の地域の数にカテゴリの数を掛けた数と等しくなります。(関心がある場合は、ツールバーの \[元に戻す\] ボタンを使用して、\[地域\] ディメンションを \[詳細\] の代わりに **\[形状\]** に配置するとどうなるか確認してください。)
    
    ![製品カテゴリ別の売上と利益の散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/scatter_19.png)
6. 傾向線を追加するには、\[アナリティクス\] ペインからビューまで \[傾向線\] モデルをドラッグし、モデル タイプの上にドロップします。
    
    ![散布図に直線の傾向線を追加するプロセス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/scatter_22.png)
    
    傾向線により、2 つの数値間関係の統計的定義が提供されます。傾向線をビューに追加するには、両方の軸に数値として解釈できるフィールドが含まれている必要があります。定義上、それは常に散布図に当てはまります。
    
    この場合は、3 つのカテゴリーを区別するために使用している各色に対応する 3 本の線形傾向線が追加されています。
    
    ![傾向線のある製品カテゴリ別の売上と利益の散布図。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/scatter_20.png)
7. 傾向線にカーソルをポイントすると、傾向線の作成に使用したモデルについての統計情報を参照することができます。
    
    ![傾向線のある散布図のツールヒント。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/scatter_21.png)
    
    詳細については、[傾向線の有意性の評価](https://help.tableau.com/current/public/desktop/ja-jp/trendlines_add.htm#significance)を参照してください。また、傾向線をカスタマイズして、さまざまなモデル タイプを使用したり信頼区間を含めたりすることもできます。詳細については、[ビジュアライゼーションへの傾向線の追加](https://help.tableau.com/current/public/desktop/ja-jp/trendlines_add.htm)を参照してください。
    
    ### 関連項目
    
    [例: 散布図、集計、および粒度](https://help.tableau.com/current/public/desktop/ja-jp/calculations_aggregation.htm#ExampleScatter)
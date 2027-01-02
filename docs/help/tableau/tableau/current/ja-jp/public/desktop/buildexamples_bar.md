---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be4fc73d17030dd27a34c28f2031d8f0d01279ec51f80194ea54293d8bd072ac
title: 棒グラフの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 593b6a73dd4237d913aac6992901e31e956c7508fc8bd0ea1ccd5a517fddf449
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[メイン コンテンツに進む](#main-content)

# 棒グラフの作成

カテゴリー間でデータを比較するには、棒グラフを使用してください。\[行\] シェルフにディメンションを、\[列\] シェルフにメジャーを配置するか、その逆を行うことによって、棒グラフを作成します。

棒グラフは、バー マーク タイプを使用します。Tableau は、データ ビューが後述する 2 つのフィールド構成のいずれかに一致した場合、このマーク タイプを選択します。これらのシェルフにフィールドを追加できます。\[バー\] マーク タイプの詳細については、[棒マーク](https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_marktypes.htm#BarMark)を参照してください。

<table align="center" class="table--plain">
                    <colgroup><col>
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <td><b>縦棒の作成</b>
                            </td>
                            <td><b>横棒の作成</b>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/dataview_examples_bar1a.png" alt="列シェルフのカテゴリ メジャーと行シェルフの利益合計メジャー。">
                            </td>
                            <td>
                                <img src="https://help.tableau.com/current/public/desktop/ja-jp/Img/dataview_examples_bar1b.png" alt="列シェルフの利益メジャーの合計と、行シェルフのカテゴリ メジャー。">
                            </td>
                        </tr>
                    </tbody>
                </table>

4 年間の売上の合計を表示する棒グラフを作成するには、次の手順に従います。

**注**: 最後に追加した手順は、棒の上部に合計を表示するためのものです。

1. サンプル - スーパーストアのデータ ソースに接続します (必要に応じて「[Tableau Public サンプル データ ページ](https://public.tableau.com/app/learn/sample-data)」からダウンロードできます)。
2. \[注文日\] ディメンションを \[列\] にドラッグし、\[売上高\] メジャーを \[行\] にドラッグします。

データは年別に集計され、列ヘッダーが表示されることに注目してください。Sales （セールス）メジャーは合計として集計され、軸が作成され、列ヘッダーはビューの下部に移動します。日付ディメンションを追加したので、Tableau はマーク タイプに線を使用します。

![売上の上昇傾向を表す折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_1.png)

5. **\[マーク\]** カードで、ドロップダウン リストから \[棒\] を選択します。

![マーク カードにある棒グラフのドロップダウン オプション。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_2.png)

ビューが棒グラフに変化します。

![2011 年から 2014 年までの年間売上を示す棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_3.png)

軸が垂直であるため、マーク (ここでは棒) は垂直になります。各マークの長さは、その年の売上高の合計を表します。サンプル データが時折変わるため、ここに表示される実際の数値が、見ている数値と一致しない場合があります。

![選択した棒の年と合計売上を表示するツールヒント。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_4.png)

11. **\[Ship Mode (出荷モード)\]** ディメンションを \[マーク\] カードの \[色\] にドラッグします。

ビューには、さまざまな出荷モードが一定の期間における総売上高に対してどのように貢献しているかが表示されます。比率は毎年一貫しているように見えます。

![出荷モードと年別に売上を表示する積み重ね棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_21.png)

14. "Region (地域)" ディメンションを \[行\] にドラッグして、"Sales (売上高)" の左側にドロップし、地域ごとの売上高に対して複数の軸を作成します。

![地域別および年別の売上を表示する積み重ね棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_22.png)

16. 西部のデータのみ表示するには、他の地域を除外できます。これを行うには、データ ウィンドウの "Region (地域)" ディメンションを今度は \[データ\] ペインから \[フィルター\] シェルフに再びドラッグします。

![データ ペイン、ページ シェルフ、フィルター シェルフ、およびマーク カード。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_23.png)

18. \[地域をフィルター\] ダイアログ ボックスで、\[中部\]、\[東部\]、\[南部\] のチェック ボックスをオフにし、\[OK\] をクリックします。

![西部地域の出荷モードと年別の売上を表示する積み重ね棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_25.png)

このビューでは、たとえば西部で 4 年間のうちに出荷モードがどのように変化したかなど、データに関して深く理解することができます。

## 残り 1 ステップ: スタック バーへ合計を追加する

ツールバーの \[マーク ラベルを表示\] アイコンをクリックするだけで、グラフ内のバーの上部に合計を追加できます。ただし、バーが色やサイズによって分類されている場合は、バーの合計ではなく、各個別セグメントのラベルが表示されます。棒グラフが細分化されていても、少しの手順で、各棒の上部に合計ラベルを追加できます。次の手順では、技術的にリファレンス ラインを追加します。ただし、その "ライン" を特定の方法で構成することにより、最終的に希望するラベルを表示できます。

1. \[アナリティクス\] ペインから、\[リファレンス ライン\] をビューにドラッグし、\[セル\] にドロップします。
    
    ![カスタムの参照線を追加するオプションが表示された分析ペイン。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_26.png)
2. ダイアログ ボックスで、\[SUM(売上)\] の集計を \[合計\] に、\[ラベル\] を \[値\] に、\[書式設定\] の \[線\] を \[なし\] に設定します。
    
    ![グラフの参照線、バンド、ボックスを編集するためのダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_27.png)
    
    次に、\[OK\] をクリックして \[リファレンス ライン、リファレンス バンド、またはリファレンス ボックスの編集\] ダイアログ ボックスを閉じます。

ビューの各棒の上部に通貨の合計が表示されるようになりました。

![西部地域の年ごとの売上を表示する積み重ね棒グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_28.png)

ビューが正しく表示されるよう、調節が必要になる場合があります。棒が細すぎる場合は、数字が切り捨てられています。これを修正するには、キーボードで Ctrl + 右矢印を押して棒の幅を広くします。または、棒の上の合計を中央揃えにしたい場合 (既定では左揃えになっています)、次を実行します。

6. 棒グラフのいずれかの合計を右クリックし、\[書式設定\] を選択します。
7. \[書式設定\] ウィンドウの \[リファレンス ライン ラベル\] エリアで、\[配置\] コントロールを開き、\[水平方向\] の配置で \[中央\] オプションを選択します。
    
    ![リファレンス ラインの書式を設定し、リファレンス ラインのラベルのカスタム配置を設定するためのダイアログ ボックス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/bar_29.png)

## 他のリソース

[「グループ化された棒グラフの作成」](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=ja-jp): 並列棒グラフとも呼ばれるグループ化された棒グラフの作成方法を説明するビデオが埋め込まれたナレッジ ベース記事
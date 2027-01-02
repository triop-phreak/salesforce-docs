---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc0af85e49d5f7f08b76abe770adf6b4ff9304f8c85f79b13e80562b20713577
title: パック バブル チャートの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccc9f049096c5219d696e6c6f3ab287d8529250ad0de4fc837548b2347eeeb15
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# パック バブル チャートの作成

円のクラスタでデータを表示するには、パック バブル チャートを使用します。ディメンションは個々のバブルを定義し、メジャーは個々の円のサイズや色を定義します。

パック バブル チャートは、以下の基本のブロックで構成されています。

- **マーク タイプ**: 円
- **詳細**: ディメンション
- **サイズ**: メジャー
- **色**: ディメンションまたはメジャー
- **ラベル (オプション)**: ディメンションまたはメジャー

異なる製品カテゴリーの売上高と収益情報を表示する基本的なパック バブル チャートを作成するには、次の手順に従います。

1. サンプル - スーパーストアのデータ ソースに接続します (必要に応じて[「Tableau Public サンプル データ ページ」](https://public.tableau.com/app/learn/sample-data)からダウンロードできます)。
2. \[列\] に "Category (カテゴリー)" ディメンションをドラッグします。横軸は製品カテゴリを表示します。
3. \[行\] に "Sales (売上高)" メジャーをドラッグします。メジャーは合計として集計され、縦軸が表示されます。Tableau は棒グラフを描画します。これは、\[列\] シェルフにディメンションがあり、\[行\] シェルフにメジャーがある場合の既定のグラフ タイプです。
4. ツール バーの \[表示形式\] をクリックし、パック バブル グラフ タイプを選択します。
    
    ![いくつかの Viz タイプ オプションがある \[表示形式\] ペイン。パック バブルが選択され、「パック バブルの場合、1 つまたは複数のディメンションと 1 つまたは 2 つのメジャーを試してください」というテキストが表示されています。](Img/bubbles_1.png)
    
    Tableau は、次のパック バブル チャートを描画します。
    
    ![\[Furniture (家具)\] カテゴリ、\[Office Supplies (事務用品)\] カテゴリ、\[Technology (テクノロジー)\] カテゴリのラベルが付いた 3 つの別個の円があるバブル チャート。](Img/bubbles_2_10.0.png)
5. "Region (地域)" を \[マーク\] カードの \[詳細\] へドラッグすると、より多くのバブルがビューに表示されます。
    
    ![\[Furniture (家具)\]、\[Office Supplies (事務用品)\]、\[Technology (テクノロジー)\] の各カテゴリごとに、4 つの別個の円があるバブル チャート。](Img/bubbles_3_10.0.png)

次に、情報の他のレイヤーをビューに追加します。

1. \[マーク\] カードの \[色\] に "Profit (収益)" をドラッグします。
    
    ![\[Furniture (家具)\]、\[Office Supplies (事務用品)\]、\[Technology (テクノロジー)\] の各カテゴリごとに、東部、中部、南部、西部の地域に分類された別個の円があるバブル チャート。バブルの色は、SUM(収益) メジャーを反映するように変化します。](Img/bubbles_4_10.0.png)
2. "Region (地域)" を \[マーク\] カードの **\[ラベル\]** へドラッグすると、各バブルが何を表すかが明確になります。
    
    ![\[Furniture (家具)\]、\[Office Supplies (事務用品)\]、\[Technology (テクノロジー)\] の各カテゴリごとに、4 つの別個の円があるバブル チャート。バブルの色は、SUM(Profit) メジャーを反映するように変化します。](Img/bubbles_5_10.0.png)
    
    バブルのサイズは、地域とカテゴリーの異なる組み合わせの売上高を表します。バブルの色は収益を表します (青が濃いほど収益は大きくなります)。
    
    マーク ラベルのフォーマットに関する情報については、[マーク ラベルの表示、非表示、および書式設定](https://help.tableau.com/current/public/desktop/ja-jp/annotations_marklabels_showhideworksheet.htm)を参照してください。

\[利益\] の色を編集すると負の利益を別の色で表示することができ、このビューをさらに発展させることができます。または、利益を売上で割った利益率を表示する計算フィールドを作成し、利益の代わりに \[色 \] にドロップします。詳細については、[カラー パレットと色効果](https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_markproperties_color.htm)を参照してください。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ed2cee0a53e5718ae34009caf24fba88d834c0521be89af6f5acdcb7fd0a3ab
title: ツリーマップの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4a56015d0048b41b2a71c35614b50d2bbb1ee833c209e9a6197c71f64b955b2
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ツリーマップの作成

ツリーマップは、ネストされた長方形にデータを表示します。ディメンションを使用してツリーマップの構造を定義し、メジャーを使用して個々の長方形のサイズまたは色を定義します。ツリーマップは、比較的単純なデータ可視化であり、視覚的に魅力的な形式です。

ツリーマップは、以下の基本のブロックで構成されています。

- **マーク タイプ**: 自動または正方形
- **色**: ディメンションまたはメジャー
- **サイズ:** メジャー
- **ラベル** または 詳細: ディメンション

広範な製品カテゴリーにわたり集計された合計売上高を表示するツリーマップを作成するには、次の手順に従います。

1. サンプル - スーパーストアのデータ ソースに接続します (必要に応じて「[Tableau Public サンプル データ ページ](https://public.tableau.com/app/learn/sample-data)」からダウンロードできます)。
2. \[列\] に "Sub-Category (サブカテゴリー)" ディメンションをドラッグします。
    
    製品カテゴリーを示す横軸が表示されます。
3. \[行\] に "Sales (売上高)" メジャーをドラッグします。
    
    Tableau は、メジャーを合計で集計して縦軸を作成し、棒グラフにします。これは、\[列\] シェルフにディメンションがあり、\[行\] シェルフにメジャーがある場合の既定のチャート タイプです。
4. ツール バーの \[表示形式\] をクリックし、ツリーマップ グラフ タイプを選択します。
    
    ![ツリー マップのチャート タイプを強調表示するチャート選択ツール。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/tree_1.png)
    
    次のツリーマップが表示されます。
    
    ![さまざまな事務用品のサブカテゴリの売上を表示するツリーマップ。電話と椅子が最も売れていることが強調表示されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/tree_2_10.0.png)
    
    このツリーマップでは、長方形のサイズと長方形の色の両方は"Sales (売上高)"の値によって決定されています。各カテゴリーにおける売上高の合計が大きいほど、ボックスが大きくて濃くなります。
5. \[Ship Mode (出荷モード)\] ディメンションを \[マーク\] カードの \[色\] にドラッグします。結果として表示されるビューでは、"Ship Mode (出荷モード)" によって長方形の色が決定し、4 つに分かれたエリアをそれぞれ並べ替えます。"Sales (売上高)" が長方形の大きさを決定します。
    
    ![さまざまな製品サブカテゴリの売上を表示するツリーマップ チャート。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/tree_3_10.0.png)
6. ツリーマップを変更する他のオプションを試す:**\[元に戻す\]** ボタンをクリックして、ビューから "Ship Mode (出荷モード)" を削除します。
7. \[マーク\] カードの \[色\] に "Profit (収益)" メジャーをドラッグします。今度は "Profit (収益)" が長方形の色を決定し、"Sales (売上高)" が長方形のサイズを決定しています。
    
    ![利益合計別に製品のサブカテゴリを表示するツリーマップ チャート。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/tree_4_10.0.png)

ツリーマップを使用する場合、サイズと色は重要な要素です。\[サイズ\] と \[色\] にメジャーを配置できますが、他の場所に配置すると効果はありません。ツリーマップは複数のディメンションに \[色\] の 1 つまたは 2 つのディメンションなど、ディメンションをいくつでも含めることができます。それ以外にも、ディメンションを追加すると、マップはさらに多数の小さな長方形に分割されます。ツリーマップの \[色\] に 2 つのディメンションを配置する方法の詳細については、[例 – \[色\] の複数フィールド](viewparts_marks_markproperties_color_ex1.htm)を参照してください。
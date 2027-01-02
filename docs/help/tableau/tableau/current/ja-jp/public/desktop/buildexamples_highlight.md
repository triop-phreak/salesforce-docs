---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34b78c4dd5ce0abe7edfb389c1ad850c2a4a0a352d97efe84b5b3ddd012f3197
title: ハイライト表またはヒート マップを作成する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ee9e06647b5964b28cc345ba94bf3085a5fc36089845bc9b353521c68ce351a
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# ハイライト表またはヒート マップを作成する

色を使用してカテゴリー データを比較するには、ハイライト表を使用します。

Tableau では、\[列\] シェルフと \[行\] シェルフにそれぞれ 1 つ以上のディメンションを配置することによって、ハイライト表を作成します。マーク タイプに \[四角\] を選択し、\[色\] シェルフに目的のメジャーを配置します。

この基本的なハイライト表は、表内のセルのサイズや形状を設定してヒート マップを作成することで強化できます。

収益が地域、製品サブカテゴリー、顧客区分によってどのように変わるのかを示すハイライト表を作成するには、次の手順に従います。

1. サンプル - スーパーストアのデータ ソースに接続します (必要に応じて「[Tableau Public サンプル データ ページ](https://public.tableau.com/app/learn/sample-data)」からダウンロードできます)。
2. \[列\] に "Segment (区分)" ディメンションをドラッグします。
    
    ディメンション メンバーの名前に由来するラベルを持つヘッダーが作成されます。
3. \[行\] に "Region (地域)" と "Category (カテゴリー)" ディメンションをドラッグし、"Region (地域)" の右側に "Category (カテゴリー)" をドロップします。
    
    これで、カテゴリー データのネストされた表が作成されました ("Sub-Category (サブカテゴリー)" ディメンションは "Region (地域)" ディメンションの中にネストされています)。
4. \[マーク\] カードの \[色\] に "Profit (収益)" メジャーをドラッグします。
    
    メジャーが合計として集計されます。色の凡例には、連続するデータ範囲が表示されます。
    
    ![セグメント、地域、サブカテゴリ全体の利益を表示するヒートマップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/heat_6.png)
    
    このビューでは、中部地域のデータのみを参照できます。その他の地域のデータを参照するには、下にスクロールします。
    
    中部地域では、「コピー機」が最も利益の高いサブカテゴリ (濃い青) で、「バインダー」と「家電製品」が最も利益の低いサブカテゴリ (濃いオレンジ) であることがわかります。
5. \[マーク\] カードの \[色\] をクリックして、構成オプションを表示します。\[枠線\] ドロップダウン リストで、セルの枠線に中位の灰色を選択します。これで、ビュー内の個々のセルがより見やすくなりました。
    
    ![セルの枠線に中位の灰色を使用して更新したヒートマップ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/heat_8.png)
6. 既定カラー パレットは、オレンジ/青分岐です。利益には、\[赤 - 黒の分化\] パレットがより適しているでしょう。カラー パレットを変更し、色をよりはっきりと区別するには、次を実行します。
    
    - SUM(Profit) の色の凡例をポイントし、その後表示されるドロップダウン矢印をクリックしてから、\[色の編集\] を選択します。
    - \[色の編集\] ダイアログ ボックスの \[パレット\] フィールドで、ドロップダウン リストから \[赤 - 黒の分化\] を選択します。
    - \[フル カラー レンジを使用\] チェック ボックスを選択し、\[適用\]、\[OK\] の順にクリックします。
        
        ![赤 - 黒に分化するカラー スケールのカラー パレットのウィンドウ。カラー スケールの範囲は、マイナス 5,300 ドルから 12,790 ドルまでです。「フル カラー範囲を使用する」オプションが選択されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/heat_10.png)
        
        このオプションを選択した場合、Tableau は最初の数値と最後の数値に一番濃い色を割り当てます。範囲が -10 ～ 100 の場合、負の数を表す色は、正の数を表す色より速いペースで色のシェードが変化します。
        
        \[フル カラー レンジを使用\] を選択しない場合、Tableau は -100 ～ 100 の場合と同じように色の濃度を割り当てるので、0 の両側の色のシェードは同じペースで変化します。この効果により、ビュー内の色の対比がよりはっきりと区別できるようになります。
        
        色のオプションの詳細については、[カラー パレットと色効果](https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_markproperties_color.htm)を参照してください。
    
    ![\[赤 - 黒の分化\] カラー パレットで更新されたビュー。](Img/heat_11.png)

## サイズを変更してヒート マップを作成する

1. \[マーク\] カードの \[サイズ\] に "Sales (売上高)" メジャーをドラッグすることで、"Sales (売上高)" メジャーによってボックスのサイズを制御します。絶対的な販売数 (ボックスのサイズ別) と収益 (色別) を比較できます。
    
    初めは、マークは次のように表示されます。
    
    ![元のボックス サイズを表示するビュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/heat_12.png)
2. マークを拡大するには、\[マーク\] カードの **\[サイズ\]** をクリックしてサイズのスライダーを表示します。
    
    ![色、サイズ、ラベル、詳細、スライダーのオプションがあるメニュー。「合計(利益)」と「合計(売上)」というラベルの付いた 2 つのボタンがあります。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/heat_13.png)
3. ビュー内のボックスが最適なサイズになるまで、スライダーを右にドラッグします。これでビューが完成しました。
    
    ![ボックスのサイズが変更されたビュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/heat_14.png)
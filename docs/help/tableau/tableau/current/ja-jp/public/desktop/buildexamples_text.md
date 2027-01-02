---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c45586c4f2ce2f30a9263df9d239b77060b83fef2193498a0620a16dd44ecea
title: テキスト テーブルの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50116875617991e31ddb902e93ca67c8cb2d9d090ccb8918e3b3874ad6cae8ad
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# テキスト テーブルの作成

通常、Tableau では一方のディメンションを \[行\] シェルフに、他方のディメンションを \[列\] シェルフに配置することで、テキスト テーブル (クロス集計またはピボット表とも呼ばれる) を作成します。その後、1 つ以上のメジャーを \[マーク\] カードの \[テキスト\] にドラッグしてビューを完成させます。

テキスト テーブルではテキストのマーク タイプを使用します。ビューがディメンションのみで作成される場合、Tableau は自動的にこのマーク タイプを使用します (マーク タイプが "Automatic" に設定されていると仮定します)。テキストのマーク タイプの詳細については、[テキスト マーク](https://help.tableau.com/current/public/desktop/ja-jp/viewparts_marks_marktypes.htm#TextMark)を参照してください。

## 生の値を含むテキスト テーブルの作成

年およびカテゴリー別に合計売上高を示すテキスト テーブルを作るには、次の手順に従います。

1. **サンプル - スーパーストア**のデータ ソースに接続します (必要に応じて「[Tableau Public サンプル データ ページ](https://public.tableau.com/app/learn/sample-data)」からダウンロードできます)。
2. \[列\] に "Order Date (発注日)" ディメンションをドラッグします。
    
    Tableau は年別に日付を集計し、列ヘッダーを作成します。
3. \[行\] に "Sub-Category (サブカテゴリー)" ディメンションをドラッグします。
    
    行ヘッダーが作成されます。ヘッダーのある列に加えて、ヘッダーのある行があるということは、有効な表の構造が存在するということを意味します。行ヘッダーと列ヘッダーのレイアウトの変更の詳細については、「 [表構造の定義](https://help.tableau.com/current/public/desktop/ja-jp/formatting_tableoptions.htm)」を参照してください。
    
    これで、実際のデータを参照するためにメジャーをビューに追加できます。
4. \[マーク\] カードの \[テキスト\] に "Sales (売上高)" メジャーをドラッグします。
    
    メジャーが合計として集計されます。
    
    ![2011 年から 2014 年までの各サブカテゴリの売上表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_3.png)
    
    Tableau ではテキストがマーク タイプとして使用されます。表のそれぞれのセルには、特定の年とサブカテゴリーに対する売上高の合計が表示されます。"Chairs (椅子)" および "Phones (電話機)" サブカテゴリーの売上高が毎年最も高かったことがわかります。
5. \[行\] に "Region (地域)" ディメンションをドラッグし、"Sub-Category (サブカテゴリー)" の左側にドロップします。新しいフィールドが既存のフィールドの左側に挿入されることを示す、小さな三角形が表示されます。
    
    ![表には、2011 年と 2012 年のサブカテゴリ別の売上の詳細が記載されています。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_8.png)
    
    ビューが更新され、年度とサブカテゴリーに加えて地域ごとに売上高が分割されます。地域はアルファベット順にリストされます。
    
    ![2011 年から 2014 年までの地域別およびサブカテゴリ別の売上データを示す表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_9.png)
    
    "Sub-Category (サブカテゴリー)" の右側に "Region (地域)" をドラッグすることで、ビューがまず製品カテゴリー別に整理され、次に地域別に整理されます。
    
    ![2011 年から 2014 年までの事務用品のサブカテゴリ別および地域別の売上表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_12.png)

## 値から割合への変更

1. 割合を表示する表計算を作成するには、\[マーク\] カードの "SUM(Sales)" フィールドを右クリック (Mac では Control を押しながらクリック) し、\[表計算の追加\] を選択します。
    
    ![表計算を書式設定、フィルタリング、編集するためのオプションを含むドロップダウン メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_11.png)
2. \[表計算\] ダイアログ ボックスで、\[計算タイプ\] を \[合計に対する割合\] に設定します。
    
    ダイアログ ボックスのオプションは、選択する計算の種類に応じて変更されます。表計算の使用の詳細については、[表計算での値の変換](https://help.tableau.com/current/public/desktop/ja-jp/calculations_tablecalculations.htm)を参照してください。
    
    ![売上合計に対する割合を計算するための表計算メニュー。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_13.png)
3. 計算の定義の場合、\[ペイン (下)\] を選択してから \[表計算\] ダイアログ ボックスを閉じます。
    
    各サブカテゴリ内で各地域別に年度ごとに計算された割合が表示されます。各ペイン (強調表示されている領域) 内の数値は、足すと 100% になります。
    
    ![2020 年から 2022 年までの各年のサブカテゴリ別の売上合計を表示する表。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_14.png)
    
    表の各ペイン内で年ごとに縦に計算を行う必要があると指定されているため、\[ペイン (下)\] は適切な選択です。
    
    表には縦のディメンションが 2 つあるため、\[表 (下)\] を選択すると、\[サブカテゴリ\] ディメンションを無視して表全体における上から下までの合計の割合が計算されていた可能性があります。
    
    ![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_14_tabledown.png "表 (下) を表示する表計算")
    
    \[ペイン\] を選択すると、ペイン全体にわたって、年ごとに計算します。
    
    ![](/tableau/current/ja-jp/public/desktop/ja-jp/Img/text_14_pane.png "ペインを表示する表計算")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0bc1cdbf45c155c48f1d9c9718b8d84309123502dbda8afd0bf8c9e11fdcf55
title: スライス フィルターの作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a80328b15f60644d8aa4e4505a19b0728ffe511b6c7e52fc7fdaac2d680036c3
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# スライス フィルターの作成

フィルターのスライス (スライサーまたは計算フィルター) はディメンション フィルターであり、リレーショナル データ ソースに対する多次元データ ソースの処理とは異なる動作を行います。

Tableau では、Windows のみで多次元データ ソースをサポートしています。

スライス フィルターは、次のような場合に存在します。

- \[フィルター\] シェルフに配置したディメンションが、他のシェルフで使用されていない場合。
- 複数の値を含めるようにフィルターが定義されている場合。例は次のとおりです。
    
    ![\[一般\] タブが選択され、カテゴリ リストから家具と事務用品のカテゴリが選択された計算フィルター ダイアログ。](Img/caclfilter_1.png)

リレーショナル データベースの場合、フィルターのスライスに関して特に目立ったことはありません。Tableau は構成済みの集計を使用して、各メジャーの値を再計算します。

ただし、多次元データ ソースにはデータ ソースに集計されるデータが含まれているため、ディメンション フィルターが個々のメジャーの値を切断する「スライス」に集計を定義することはできません。従って、Tableau は自動的に合計を実行します。複数の値が定義されているため、結果は合計グループの合計です。

たとえば、下のビューには、地域および州ごとの収益が表示されています。

![州および地域別に利益を表示する棒グラフ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/hve_calcfilter1.png)

"Quarter (四半期)" ディメンションの Q3 (第 3 四半期) および Q4 (第 4 四半期) メンバーを含むスライス フィルターがデータに適用されます。

![「一般」、「条件」、「上位」、「すべて」、「0」、「1」、「第 1 四半期」、「第 2 四半期」、「第 3 四半期」、「第 4 四半期」のオプションを表示するスプレッドシートのフィルター メニュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/hve_calcfilter2.png)

結果のビューでは、オレゴンの収益が 2,567 ドルとなっています。この数値は第 3 四半期と第 4 四半期のデータを合計して計算されました。

![州別の利益を表示する棒グラフ。西オレゴン州の利益が最も高くなっています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/hve_calcfilter3.png)

上記のビューの \[フィルター\] シェルフにある合計記号 (Σ) は、それがスライス フィルターであることを示します。フィールドの元の集計が非加算的 (Count Distinct など) な場合、スライス フィルターを適用した後に表示される値が予期しないものとなる可能性があります。
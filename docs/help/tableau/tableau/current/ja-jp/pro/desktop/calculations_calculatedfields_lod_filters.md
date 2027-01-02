---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b4b14fa7357f7a560b89e2b207b7a818285c7f50bac81f84bec85109626e4f3
title: フィルターと詳細レベル表現
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d7199d70430c4d5e06ce1b924eedb22064d673c821b20e7de36b13e7789a974
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# フィルターと詳細レベル表現

Tableau にはいくつか異なる種類のフィルターが含まれており、それらは上から下へ次の順序で実行されます。

![フィルター タイプのリストには、抽出、データ ソース、コンテキスト、ディメンション、メジャー、表計算フィルターが含まれています。 ](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/calculations_lod_filters.png)

右側のテキストは、このシーケンスで詳細レベル表現が評価される位置を表します。

抽出フィルター (オレンジ色) は、Tableau Extract をデータ ソースから作成する場合にのみ関係します。表計算フィルター (ダーク ブルー) は、計算が実行された後に適用されるので、計算に使用される参照元のデータを除外せずにマークを非表示にします。

SQL に詳しいのであれば、メジャー フィルターがクエリ内の HAVING 句に相当し、ディメンション フィルターが WHERE 句に相当すると考えることができます。

FIXED 計算はディメンション フィルターの前に適用されるので、\[フィルター\] シェルフ上のフィールドを [コンテキスト フィルターの使用](https://help.tableau.com/current/pro/desktop/ja-jp/filtering_context.htm) にプロモートしない限り、フィールドは無視されます。たとえば、ビューの中で、1 つのシェルフに次のような計算があり、別のシェルフに \[State\] があるとします。

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

この計算からは、総売上高に対する州の売上高の比率が計算されます。

その後、\[フィルター\] シェルフに \[State\] を配置して州の一部を非表示にすると、フィルターは計算の分子の部分にのみ影響します。分母は FIXED 詳細レベルの式なので、ビューに表示されたままの州の売上が、ビューから除外された州を含む全州の総売上に対して割り算されます。

INCLUDE および EXCLUDE 詳細レベル表現は、ディメンション フィルターの後に考慮されます。そのため、FIXED 詳細レベル表現にはフィルターを適用するけれども、コンテキスト フィルターは使用しないのであれば、INCLUDE 式または EXCLUDE 式としてフィルターを書き換えることを考慮してください。
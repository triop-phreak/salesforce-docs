---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 899d899a236353ef4592db39968b7e2630281a673ca4d37e2e222f04455ed069
title: ワークブック内のフィールドとシートの詳細の取得
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/inspectdata_describe.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/inspectdata_describe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc7f88d7a1a9f255982a99534ff3bd07b1a1347527391dff46d13f207dee3c35
description: Get details about fields and sheets in a workbook using Describe Sheet and Describe.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# ワークブック内のフィールドとシートの詳細の取得

Viz で使用されている要素の詳細を表示するには、**\[ワークシート\]** メニューを選択し、**\[シートの説明\]** をクリックします。

フィールド (データの役割、データ型、定義域、集計、計算式など) の詳細については、**\[データ\]** ペインにあるフィールドのコンテキスト メニューの **\[説明\]** をクリックします。その後、サマリー テキストをコピーして、他のユーザーと詳細を共有できます。

**注**: 関連情報については、Tableau ビジョナリの Ryan Sleeper (PlayfairData) と Bridget Cogley (TableauFit) のブログ記事「[説明機能が Tableau の使用を支援する 3 つの方法 (英語)](https://playfairdata.com/3-ways-describe-feature-can-help-use-tableau/)」および「[他のユーザーのワークブックを渡された際に役立つ Tableau の 10 個の簡単なヒント (英語)](https://www.tableaufit.com/10-intro-tips-tableau-youre-handed-someone-elses-workbooks/)」を参照してください。

## シートの詳細を表示する

\[ワークシート\] > \[シートの説明\] をクリックすると、現在のワークシートのワークブック、データ ソース、フィールド、およびレイアウトの説明を表示できます。このサマリーの最初の行にはキャプションが表示され、他の重要なサマリー情報について説明しています。この情報をコピーして他のアプリケーションに貼り付けることができます。

![ワークシート タブを使用してワークシートを説明します。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/describesheet.gif)

**注:** \[傾向線\] をオンにした場合、\[シートの説明\] ダイアログ ボックスには、傾向線モデルについての情報が表示されます。詳細については、「[傾向線の有意性の評価](https://help.tableau.com/current/public/desktop/ja-jp/trendlines_add.htm#significance)」を参照してください。\[予測\] をオンにした場合、\[シートの説明\] ダイアログ ボックスには、推定値についての情報が表示されます。詳細については、「[予測の説明](https://help.tableau.com/current/public/desktop/ja-jp/forecast_describe.htm)」を参照してください。

## フィールドの詳細を表示する

\[データ\] ペインにあるフィールドのコンテキスト メニューの \[説明\] をクリックすると、現在のワークシートのワークブック、データ ソース、フィールド、およびレイアウトの説明を表示できます。このサマリーの最初の行にはキャプションが表示され、他の重要なサマリー情報について説明しています。この情報をコピーして他のアプリケーションに貼り付けることができます。

![\[データ\] ペインでフィールドを説明します。](Img/describefield.gif)

## \[データ\] ペイン内でフィールドを検索

ビューのフィールドから、\[データ\] ペイン内で同じフィールドを簡単に見つけることができます。これは、フィールドの長いリストの中の特定のフィールドを操作する必要がある場合や、フィールド名が似ている場合に便利です。

\[データ\] ペインでフィールドを見つけるには、次の操作を行います。

1. ビュー内のピルを右クリックして、ドロップダウン メニューを開きます
2. **\[データ ペイン内で検索\]** を選択します

\[データ\] ペイン内のフィールドが、クリックしたときと同じようにハイライト表示されます。

![\[ジャンル\] フィールドのドロップダウン メニューと、\[データ\] ペインで強調表示された同じフィールド](Img/inspectdata_find-in-data-pane.png)
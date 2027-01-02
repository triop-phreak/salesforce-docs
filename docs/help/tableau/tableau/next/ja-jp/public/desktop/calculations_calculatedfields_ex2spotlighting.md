---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 60f29ebc7a4ab59414218441c801522dd73507c1d15c43b12e9dedd7526d36dd
title: 例 - 計算を使用したスポットライト
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01da8f4e3d5e234e47bc503ccb4928c579595719f52343ba0ae1b9271010ef8e
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 例 - 計算を使用したスポットライト

スポットライトとは、メジャーの値に基づいて別々のしきい値を示すテクニックです。たとえば、10,000 を超える場合は緑色、10,000 未満の場合は赤色で表示するように売上を色分けすることができます。スポットライトの計算は、結果が不連続メジャーになる特殊なケースの計算です。連続メジャーは従属変数の計算 (したがってメジャー) ですが、結果は連続ではなく不連続になります。それで不連続メジャーという名前になっています。以下に例を示します。

![IIF 関数を使用して条件を満たしているかどうかを判定し、true の場合は 1 つ目の値、false の場合は 2 つ目の値、不明な場合はオプションで 3 つ目の値もしくは Null を返す数式を示す計算ダイアログ。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/calc_spotlight1.png)

この例の式では、Sales Spotlight という不連続メジャーを定義しています。不連続メジャーは、\[データ\] ペイン内では常に青い abc アイコンで表示されます。Sales Spotlight (売上高スポットライト) は、別のメジャーの関数であるため、Tableau内でメジャーとして分類されます。このメジャーは、不連続値 ("Good" および "Bad") を生成するため、不連続です。次に、このカテゴリー メジャーの使用例を示します。

![消費者、企業、ホームオフィスの 3 つのセグメントにわたるさまざまなカテゴリとサブカテゴリの売上を示す Viz 内の表。](/tableau/next/ja-jp/public/desktop/ja-jp/Img/calc_spotlight2.png)

ここでは、Sales Spotlight (売上高スポットライト) が \[マーク\] カードの \[色\] にあります。これは集計関数なので、AGG プレフィックスと共に表示されています。10,000 を超える値と 10,000 未満の値には異なる色が割り当てられています。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3e36d8e838a72ab949b92907543de14e45fa4d52478bf064487d985491e2d58
title: 例 - 計算を使用したスポットライト
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00edce11c43fd54657a1a812fa29dc6c10eb0eee5f461aac1b790766cf975d79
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

![IIF 関数を使用して条件を満たしているかどうかを判定し、true の場合は 1 つ目の値、false の場合は 2 つ目の値、不明な場合はオプションで 3 つ目の値もしくは Null を返す数式を示す計算ダイアログ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/calc_spotlight1.png)

この例の式では、Sales Spotlight という不連続メジャーを定義しています。不連続メジャーは、\[データ\] ペイン内では常に青い abc アイコンで表示されます。Sales Spotlight (売上高スポットライト) は、別のメジャーの関数であるため、Tableau内でメジャーとして分類されます。このメジャーは、不連続値 ("Good" および "Bad") を生成するため、不連続です。次に、このカテゴリー メジャーの使用例を示します。

![消費者、企業、ホームオフィスの 3 つのセグメントにわたるさまざまなカテゴリとサブカテゴリの売上を示す Viz 内の表。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/calc_spotlight2.png)

ここでは、Sales Spotlight (売上高スポットライト) が \[マーク\] カードの \[色\] にあります。これは集計関数なので、AGG プレフィックスと共に表示されています。10,000 を超える値と 10,000 未満の値には異なる色が割り当てられています。
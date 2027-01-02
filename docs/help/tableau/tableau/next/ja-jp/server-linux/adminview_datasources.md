---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 927d0c5672fcc87a2110107c0f0e053f03b398f24979abaa342a236fc3c76953
title: データ ソースへのアクセス量
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae95ce02ccdfcc1c136be08d84286c0f585cd8a8347543ab71b6e6a337a37041
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[メイン コンテンツに進む](#main-content)

# データ ソースへのアクセス量

\[データ ソースへのアクセス量\] ビューは、Tableau Server インストールのデータ ソースの使用状況を表示する機能を提供します。これにより、最も頻繁に使用されているデータ ソースや比較的使用頻度の低いデータ ソースを特定できます。データ ソース、そのデータ ソースに実行されるアクション、および時間範囲を選択することで、表示される情報をフィルターリングできます。サーバー管理者はサイトを指定できます。

![折れ線グラフには、過去 7 日間のデータ ソースの毎日の合計使用量が表示され、1 月 30 日の 35 でピークに達します。](/tableau/next/ja-jp/server-linux/ja-jp/Img/adminview_datasource.png)

ビューの最上部にあるタイム ラインには、指定した時間範囲 (デフォルトは過去7日間) にわたって使用されているデータ ソースが表示されます。

- 日ごとのデータ ソースの合計使用量 - これは、設定されたフィルターに基づいて、日ごとのデータ ソースの合計使用量を示しています。カウントを表示するには、線上の点にマウスのポインターを置きます。選択に基づいてビューの他のセクションを更新するための点を選択します。

ビューの下部にある 2 つの棒グラフには、ビューの上部に \[最小限の操作\] フィルターによってフィルターリングされた結果が表示されます。これらは、最も使用されたデータ ソースや、どのユーザーが最も頻繁にデータ ソースを使用したかを示します。最小限の操作以上の操作カウントを持つデータ ソースとユーザーのみが表示されます。

- 最も使用されたデータ ソース - これは、最も使用されたデータ ソースのリストです。ビューの他のセクションと同様、フィルターや任意の選択によって情報が制限されます。
- 最もデータ ソースを使用したユーザー - これは、最もデータ ソースを使用したユーザーを示します。これは、フィルターやユーザーによる選択によって影響を受けます。
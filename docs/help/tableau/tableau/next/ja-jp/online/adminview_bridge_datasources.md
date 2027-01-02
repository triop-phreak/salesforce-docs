---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 910894ce1cb849011e4b61fe2a44612bf5fce8ed96f92cdc7b12ff40e1aa2339
title: ブリッジ接続されたデータ ソースへのトラフィック
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/v0.0/online/ja-jp/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa68f457ec61cf037ff606c901499c026fbe7eecdf3829eb847993bffa14c5f6
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# ブリッジ接続されたデータ ソースへのトラフィック

\[ブリッジ接続されたデータ ソースへのトラフィック\] 管理ビューで、サイト管理者は ライブ接続したデータ ソース の使用状況を表示できます。このビューで、最もよく使用されているデータ ソースやあまり使用されていないデータ ソースを特定できます。Bridge クライアント名、データ ソース、および時間範囲を選択することで、表示される情報をフィルターリングできます。

このビューには、過去 30 日間の Tableau Cloud アクティビティのスナップショットが表示されます。

![過去 7 日間の Bridge データ ソースの使用状況とユーザー アクティビティを表示するダッシュボード。](/tableau/next/ja-jp/online/ja-jp/Img/adminview_bridge_datasources.png)

ビューの最上部には、指定した時間範囲 (デフォルトは過去7日間) にわたって使用されているデータ ソースが表示されます。

- プロジェクトごとのデータソースの使用量 - 設定したフィルターに基づいて、プロジェクトごとのデータ ソースの合計使用量を表示します。マークにカーソルを合わせると、データ ソースが使用された回数が表示されます。選択に基づいてビューの他のセクションを更新するためのデータポイントを選択します。
- 日ごとのデータ ソースの合計使用量 - 設定したフィルターに基づいて、日ごとのデータ ソースの合計使用量を表示します。カウントを表示するには、線上の点にカーソルを合わせます。選択に基づいてビューの他のセクションを更新するための点を選択します。

ビューの下部にある 2 つの棒グラフには、\[最小限の操作\] によってフィルターリングされた結果が表示されます。これらは、最も使用されたデータ ソースや、どのユーザーが最も頻繁にデータ ソースを使用したかを示します。最小限の操作以上の操作カウントを持つデータ ソースとユーザーのみが表示されます。

- 最も使用されたデータ ソース - これは最も使用されたデータ ソースのリストです。ビューの他のセクションと同様、フィルターや任意の選択によって情報が制限されます。
- 最もデータ ソースを使用したユーザー - 最もデータ ソースを使用したユーザーを表示します。これは、フィルターやユーザーによる選択によって影響を受けます。
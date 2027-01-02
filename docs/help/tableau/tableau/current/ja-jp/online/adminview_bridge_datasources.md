---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7728471ac2a1004c2f779eb8c5473f3e513f9c3d7c242dae5cd290cc475e8d57
title: ブリッジ接続されたデータ ソースへのトラフィック
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/current/online/ja-jp/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64a443c3574464112461233cba0f18f2db4f3fb8e84f1463f1695bac5bd09ca9
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# ブリッジ接続されたデータ ソースへのトラフィック

\[ブリッジ接続されたデータ ソースへのトラフィック\] 管理ビューで、サイト管理者は ライブ接続したデータ ソース の使用状況を表示できます。このビューで、最もよく使用されているデータ ソースやあまり使用されていないデータ ソースを特定できます。Bridge クライアント名、データ ソース、および時間範囲を選択することで、表示される情報をフィルターリングできます。

このビューには、過去 30 日間の Tableau Cloud アクティビティのスナップショットが表示されます。

![過去 7 日間の Bridge データ ソースの使用状況とユーザー アクティビティを表示するダッシュボード。](/tableau/current/ja-jp/online/ja-jp/Img/adminview_bridge_datasources.png)

ビューの最上部には、指定した時間範囲 (デフォルトは過去7日間) にわたって使用されているデータ ソースが表示されます。

- プロジェクトごとのデータソースの使用量 - 設定したフィルターに基づいて、プロジェクトごとのデータ ソースの合計使用量を表示します。マークにカーソルを合わせると、データ ソースが使用された回数が表示されます。選択に基づいてビューの他のセクションを更新するためのデータポイントを選択します。
- 日ごとのデータ ソースの合計使用量 - 設定したフィルターに基づいて、日ごとのデータ ソースの合計使用量を表示します。カウントを表示するには、線上の点にカーソルを合わせます。選択に基づいてビューの他のセクションを更新するための点を選択します。

ビューの下部にある 2 つの棒グラフには、\[最小限の操作\] によってフィルターリングされた結果が表示されます。これらは、最も使用されたデータ ソースや、どのユーザーが最も頻繁にデータ ソースを使用したかを示します。最小限の操作以上の操作カウントを持つデータ ソースとユーザーのみが表示されます。

- 最も使用されたデータ ソース - これは最も使用されたデータ ソースのリストです。ビューの他のセクションと同様、フィルターや任意の選択によって情報が制限されます。
- 最もデータ ソースを使用したユーザー - 最もデータ ソースを使用したユーザーを表示します。これは、フィルターやユーザーによる選択によって影響を受けます。
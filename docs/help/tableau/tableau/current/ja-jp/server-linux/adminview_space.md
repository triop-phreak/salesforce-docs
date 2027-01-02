---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f20819d9d5a412199efd5633d4028a4b15a7c7afe45039a4ebdba780351c6ce8
title: 領域使用量の統計
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0932b0ee9c14daee957cdb99733aa21ee0166199aa74d95c8384c3b3fd87763c
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[メイン コンテンツに進む](#main-content)

# 領域使用量の統計

\[領域使用量の統計\] ビューを使用すると、サーバーでディスク空き容量を最も多く使用している Tableau コンテンツを特定できます。ディスク空き容量の使用率は、ユーザー別、プロジェクト別、および Tableau コンテンツ (ワークブック、データ ソース、フロー出力、または仮想接続) のサイズ別に表示され、最も近い整数に切り捨てられます。

仮想接続には データ管理 が必要であることに注意してください。詳細については、「[データ管理 について](https://help.tableau.com/current/server-linux/ja-jp/dm_overview.htm) について」を参照してください。

このビューを開くには、左側のナビゲーションで \[サイトの状態\] をクリックし、\[ダッシュボード\] で \[領域使用量の統計\] をクリックします。

![管理ビューの棒グラフには、ユーザー、プロジェクト、ワークブック、データ ソース別に分類されたサイトのスペース使用量が表示されます。](/tableau/current/ja-jp/server-linux/ja-jp/Img/adminview_space.png)

\[最小サイズ\] フィルターを使用して、使用する領域に基づいてどの Tableau コンテンツを表示するか制御します。

3 つの棒グラフは、Tableau Server 上の領域の使用状況についての情報を表示します。

- 領域を最も多く使用しているユーザー - 領域を最も多く使用しているデータ ソースおよびワークブックを持つユーザーが表示されます。ユーザー名をクリックすると、次の 2 つのグラフをそのユーザーでフィルターできます。ユーザーのオブジェクトの種類に関する次の 2 つのグラフをフィルターするには、そのユーザーのデータ ソース バーまたはブックバーをクリックします。選択をクリアするには、ユーザーまたはバーをクリックします。
- 領域を最も多く使用しているプロジェクト - 領域を最も多く使用しているデータ ソースおよびワークブックを持つプロジェクトが表示されます。\[領域を最も多く使用しているユーザー\] グラフで、ユーザーまたはオブジェクトのタイプが選択されている場合、その選択内容に固有の情報が表示されます。
- 領域を最も多く使用しているワークブック、データ ソース、フロー、および仮想接続 - 領域を最も多く使用している Tableau コンテンツが表示されます。棒グラフは、前回の更新からの時間の長さに基づいて色分けされています。

サイズ バー上にカーソルを移動すると、詳しい使用率が表示されます。

![ユーザーはサイトごとに整理され、それぞれのスペース使用量が管理ビューの棒グラフに表示されます。](/tableau/current/ja-jp/server-linux/ja-jp/Img/adminview_space_usage02.png)

棒グラフをクリックして選択し、選択に基づいてビューの他の領域を更新します。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7442ed077d701904c1cd6644721fb19f611756207745811dac831281e0613a81
title: サーバーのディスク容量
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0ef219e6b83fea35b47095bb0ff9bd44536fdd40bf949a5389e5b13feeee246
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[メイン コンテンツに進む](#main-content)

# サーバーのディスク容量

**注:** このビューは、サーバー管理者のみが使用できます。マルチサイト展開でサーバー ビューにアクセスするには、サイト メニューをクリックし、**\[すべてのサイトを管理\]** を選択します。管理ビューへの移動方法の詳細については、[管理ビュー](https://help.tableau.com/v0.0/server/ja-jp/adminview.htm) を参照してください。

Tableau Server を実行するコンピューターで使用中のディスク容量を見るには、\[サーバーのディスク容量\] ビューを使用します。ここで、ディスク領域は Tableau Server がインストールされているパーティションのみを参照します。また、このビューを使用して、ディスク使用量の突然の変更を特定することもできます。

このビューでは、ディスク領域の使用量が 10 進数の GB 値としてレポートされます。Tableau Server コンピューターのオペレーティング システムがバイナリ GB を使用してレポートを報告する場合、使用量の値が異なる場合があります。

分散インストールの場合は、クラスタ内の各コンピューターに関する情報がビューに表示されます。

![棒グラフには最新のディスク容量の使用状況が表示され、折れ線グラフには 5 つの異なるサーバーの過去 1 か月間の空きディスク容量の使用状況 (ギガバイト単位) が表示されます。](/tableau/next/ja-jp/server/ja-jp/Img/adminview_space_all_nodes.png)

\[サーバーディスク容量\] ビューには 2 つのグラフが含まれます。

- **最新のディスク使用量は?**— このグラフは、過去 30 日間のディスク使用量をギガビットとパーセンテージの両方で示します。ディスク容量は、Tableau Server がインストールされているパーティションのみを参照します。
- **先月のディスク容量の傾向は?**— このグラフは、先月のディスク使用量の変化を示します。ある時点の正確なディスク空き容量を見るには、ラインにポインターを重ねます。

Tableau Server のディスク容量が低下すると、ファイルを削除して空き容量を増やすことができます。

詳細については、[Tableau Server ノードのディスク使用量に関するトラブルシューティング](https://help.tableau.com/v0.0/server/ja-jp/trouble_disk_space.htm)を参照してください。

**ヒント:** ディスク空き容量が指定したしきい値を下回ったときに Tableau Server 通知を受信できます。詳細については、[サーバー イベント通知の構成](https://help.tableau.com/v0.0/server/ja-jp/email.htm)を参照してください。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5418ffe5c4832489af5018d7f8f22ea970db4d75cd4e553ae77eea52e8403483
title: ロード時間の統計
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server/ja-jp/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe8b770dbf458961c6de68d836a78d422c6d8e8d07d07fde91d6050234c14797
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[メイン コンテンツに進む](#main-content)

# ロード時間の統計

\[読み込み時間の統計\] を使用すると、サーバーのパフォーマンスに最も大きな影響を与えているビューを確認できます。ビューと時間範囲でフィルターリングできます。サーバー管理者はサイトごとにフィルターリングできます。また、変動する \[読み込み時間\] フィルターを使用して、秒単位の読み込み時間に基づいてビューを制限することができます。読み込み時間はサーバー用です。クライアント ブラウザーとネットワークに応じて、実際の読み込み時間が若干異なる場合があります。

\[平均読み込み時間\] グラフは、設定したフィルターに基づいてビューの平均読み込み時間を示します。詳細を参照するには点の上にマウスを移動します。線上の点を選択し、選択に関するビューの残りの部分を更新します。

![折れ線グラフには過去 1 時間のビューの読み込み時間が表示され、散布図には個々のビューの読み込み時間が視覚化されています。](/tableau/current/ja-jp/server/ja-jp/Img/adminview_loadtime.png)

\[正確な読み込み時間\] ビューには、リストされたビューを読み込むのにかかる正確な時間が表示されます。垂直の線は、各ビューの平均読み込み時間を示しています。ビューの読み込みの特定のインスタンスの詳細を表示するには、マークを選択します。

![ビューとその読み込み時間のリストを含む表。](/tableau/current/ja-jp/server/ja-jp/Img/adminview_load_time_exact.png)
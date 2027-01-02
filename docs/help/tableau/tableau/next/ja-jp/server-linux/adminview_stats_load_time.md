---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f185afde746a4170bb887eae91ee4aefa2284151ec2f268d022fb7ed03ec899
title: ロード時間の統計
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9212565cb6ca65fd0266019a214c91638047e7d3b689dd806c2f27cf46db45d2
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[メイン コンテンツに進む](#main-content)

# ロード時間の統計

\[読み込み時間の統計\] を使用すると、サーバーのパフォーマンスに最も大きな影響を与えているビューを確認できます。ビューと時間範囲でフィルターリングできます。サーバー管理者はサイトごとにフィルターリングできます。また、変動する \[読み込み時間\] フィルターを使用して、秒単位の読み込み時間に基づいてビューを制限することができます。読み込み時間はサーバー用です。クライアント ブラウザーとネットワークに応じて、実際の読み込み時間が若干異なる場合があります。

\[平均読み込み時間\] グラフは、設定したフィルターに基づいてビューの平均読み込み時間を示します。詳細を参照するには点の上にマウスを移動します。線上の点を選択し、選択に関するビューの残りの部分を更新します。

![折れ線グラフには過去 1 時間のビューの読み込み時間が表示され、散布図には個々のビューの読み込み時間が視覚化されています。](/tableau/next/ja-jp/server-linux/ja-jp/Img/adminview_loadtime.png)

\[正確な読み込み時間\] ビューには、リストされたビューを読み込むのにかかる正確な時間が表示されます。垂直の線は、各ビューの平均読み込み時間を示しています。ビューの読み込みの特定のインスタンスの詳細を表示するには、マークを選択します。

![ビューとその読み込み時間のリストを含む表。](/tableau/next/ja-jp/server-linux/ja-jp/Img/adminview_load_time_exact.png)
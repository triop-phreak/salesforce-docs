---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3586b160853391da5397ae8f905b7bff41ac02b7354c22f46d9ba8f7368079d
title: ビューのパフォーマンス
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e4ebc238d1d5c77d44312902a1360a426601994ab43f4452e191ea3c8870ce3
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[メイン コンテンツに進む](#main-content)

# ビューのパフォーマンス

**注:** このビューは、サーバー管理者のみが使用できます。マルチサイト展開でサーバー ビューにアクセスするには、サイト メニューをクリックし、**\[すべてのサイトを管理\]** を選択します。管理ビューへの移動方法の詳細については、[管理ビュー](https://help.tableau.com/v0.0/server-linux/ja-jp/adminview.htm) を参照してください。

\[ビューのパフォーマンス\] 管理ビューには、ビューの読み込みにかかる時間と、サーバーで一度に実行できるセッションの数が表示されます。

**重要:** 古いバージョンの Tableau Server からバージョン 2025.1.x 以降にアップグレードすると、ビューを表示する計算方法のために、読み込み時間が大幅に長くなったように見えます。これは、ビューのパフォーマンスの実際の変化を反映したものではありません。グラフを表示する方法の変更によるものです。

![時系列のグラフには、過去 1 週間のビューの読み込み時間が表示され、棒グラフにはセッション数が表示され、横棒グラフには個々のビューが示されます。](/tableau/next/ja-jp/server-linux/ja-jp/Img/adminview_performance_of_views.png)

セッション数の急増と読み込み時間の低下の急増を比較し、高いユーザー トラフィックによってサーバーの速度が低下する時刻を識別することができます。また、読み込み時間別に個々のビューを見て、読み込みに最も時間がかかるビューを理解できます。

一部のビューでは、閲覧する時刻に関係なく読み込みに時間がかかる場合があります。\[読み込み時間の統計\] 管理ビューでは、最適化する必要があるワークブックを識別できます。ワークブックを最適化する簡単な方法の一部を次に示します。

- 各ビューに表示する情報を減らす。
- ビューを分割する。
- フィルターの数を減らす。
- データ抽出を使用する。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40721f1e01ad599af9a594a33f168f99361cfdb4e1e749bf522c1fc0c9ee344b
title: パフォーマンス記録の作成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63c2ac2a921203784d5d8d180dea4a87b05496cd86cd232c444ccf66f0d141f2
description: Enable and create a performance recording for a view on Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# パフォーマンス記録の作成

Tableau のパフォーマンス記録機能は、ワークブックの操作中に主要なイベントのパフォーマンス情報を記録します。次に、Tableau が作成するワークブックでパフォーマンス メトリクスを確認し、パフォーマンスに影響することが知られているさまざまなイベントの分析やトラブルシューティングを行うことができます。

- クエリの実行
- クエリのコンパイル
- ジオコーディング
- データ ソースへの接続
- レイアウト計算
- 抽出の生成
- データのブレンド
- サーバー レンダリング (Tableau Server のみ)

Tableau サポートにより、パフォーマンス問題の診断を支援するため、パフォーマンス ワークブックの作成が要請されることがあります。

Tableau Server on Windows については、[「パフォーマンス記録の作成」](https://help.tableau.com/current/server/ja-jp/perf_record_create_server.htm "新しいブラウザー タブでトピックを開く")を参照してください。

## サイトのパフォーマンス記録を開始する

既定では、サイトのパフォーマンス記録は有効になっていません。サーバー管理者は、サイトごとの記録を有効にするかどうかを決定します。

1. パフォーマンス記録を有効にしたいサイトへ移動します。
2. \[設定\] を選択します。
    
    ![ワークブックのパフォーマンス メトリクス ページ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/server-workbook-perf-metrics-settings.png)
3. \[ワークブック パフォーマンス メトリクス\] で、\[ワークブック パフォーマンス メトリクスを記録\] を選択します。
4. \[保存\] を選択します。

## ビューのパフォーマンス記録の開始

1. パフォーマンスを記録したいビューを開きます。
    
    ビューを開くと、Tableau Server により URL の後に ":iid=<_n_\>" が追加されます。これはセッション ID です。例:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. セッション ID の直前、表示 URL の末尾に `:record_performance=yes&` と入力します。例:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. ツールバーで、**\[更新\]** ボタンを選択します。
4. ビューを読み込みます。

## パフォーマンス記録の表示

パフォーマンス記録を実行中は、メニュー バーに新しいアイコンが表示されます。

![](/tableau/current/ja-jp/server-linux/ja-jp/Img/server_perf_recording.png)

パフォーマンス記録を表示するには、これを使用します。

1. \[パフォーマンス記録データを見る\] アイコンをクリックすると、パフォーマンス ワークブックが開きます。これはパフォーマンス データの最新スナップショットです。ビューを継続して操作しながら続けて追加のスナップショットを取ることができ、パフォーマンス データが累積されます。
2. 別のページへ移動するか URL から `:record_performance=yes` を削除すると、記録が停止します。

## パフォーマンス記録の使用

パフォーマンス記録の解釈方法については、[パフォーマンスの記録の解釈](https://help.tableau.com/current/server-linux/ja-jp/perf_record_interpret_server.htm)を参照してください。
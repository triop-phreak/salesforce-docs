---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68460e21bb19d9e21e4bca9b61e6591fb04c29ffce352247d990c0af464fe552
title: 抽出クエリのロード バランシング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/load_balancing_eq.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/load_balancing_eq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c302f447153676dcff175187d41f09846820d87500232bb0648a083b13ff757
description: Understand extract query load balancing improvements in Tableau Server.
products:
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 抽出クエリのロード バランシング

Tableau Server バージョン 2020.2 以降では、抽出ベースのクエリの負荷分散が改善され、抽出ベースのダッシュボードの読み込み時間が速くなっています。抽出が多く、ダッシュボードの負荷が大きい大規模な展開では、特にスタンドアロン ノードで Hyper が実行されている場合に最も改善が見られます。他のサーバー プロセスと共有されるノードで Hyper が実行されている小規模な展開でも、パフォーマンスが改善されています。

Hyper では、消費しているリソースの量に関するサーバー ヘルス メトリックをログに記録し、同じサーバー ノードで実行されている可能性がある他の Tableau プロセスによるアカウントの負荷も考慮に入れます。この情報に基づいて、抽出クエリは、クエリの処理に使用可能なリソースを持つノードに送信されます。システム リソースの評価に加えて、ロード バランサーでルーティングされるノードの抽出が既にキャッシュされている可能性が高まります。これにより、ノード間で重複する抽出の数が減り、メモリと I/O の使用状況が改善されます。

この機能を使用するには、キャッシュ サーバー プロセスがアクティブになっている必要があります。詳細については、[Tableau Server のキャッシュ サーバー](https://help.tableau.com/current/server-linux/ja-jp/server_process_cache-server.htm)を参照してください。キャッシュ サーバー プロセスが有効になっていない場合、負荷分散は自動的に以前の機能に戻ります。

この機能は既定で有効になっています。無効にするには、次の tsm コマンドを使用します。

`tsm configuration set -k hyper_standalone.consistent_hashing.enabled -v false`

`tsm configuration set -k hyper_standalone.health.enabled -v false`

次の tsm コマンドを使用して変更を適用します: `tsm pending-changes apply`。

詳細については、[tsm configuration set のオプション](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration-set_tsm.htm)を参照してください。
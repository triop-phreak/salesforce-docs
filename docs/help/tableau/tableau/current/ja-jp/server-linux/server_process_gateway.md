---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a2041afc48b8e313cfde579e64469e1e3ab558dfd26946ec652f284d1a89e80
title: Tableau Server ゲートウェイ プロセス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de5e9e9e536fb90410131c44a79dbf43e0c8aa6ad6899615e1743b7874b498a9
description: Understand the Tableau Server Gateway process based on Apache web server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server ゲートウェイ プロセス

Tableau Server ゲートウェイ プロセスは Apache Web サーバー コンポーネント (`httpd.exe`) です。ロールは、すべてのクライアント (Tableau Desktop、モバイル デバイス、プロキシ、ロード バランサーなど) からサーバーへの要求を処理することです。

サーバーはゲートウェイ プロセスの 1 つのインスタンスを実行します。マシン 1 台に対して複数のインスタンスを実行することはできません。ゲートウェイ プロセスは VizQL Server または Vizportal のインスタンスがあるノードで必要です。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ゲートウェイ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gatewayのステータスは [ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">リポジトリが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>httpd</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td></tr></tbody></table>

## ポートの割り当て

既定ではゲートウェイ プロセスはポート 80 (HTTP 要求の場合) および 443 (SSL 要求の場合) 上の要求をリスンします。コンピューターに Tableau Server をインストールすると、サーバー構成の一部は、コンピューターのファイアウォールでこのポートが開いていることを確認します。コンピューターが HTTP に対してポート 80 を要求する別のプロセスを実行中の場合、インストール中にゲートウェイ プロセスに対するポートの割り当てを変更できます(SSL/HTTPS ポートを変更することはできません)。

![デフォルトのゲートウェイのポート番号は 80 です。](/tableau/current/ja-jp/server-linux/ja-jp/Img/config_setup_gw.png)

インストール後に HTTP ポートの設定が必要な場合には、以下の TSM コマンドを実行します。ここで、_node_ はノード番号 (`node1` など)、_nn_ は新しいポート番号です。

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

リバース プロキシ サーバーを使用して Tableau Server を実行している場合は、Tableau Server で他のポートおよびホストに関連した設定を構成する必要があります。[Tableau Server のプロキシとロード バランサーの設定](https://help.tableau.com/current/server-linux/ja-jp/proxy.htm)を参照してください。

## ゲートウェイ プロセスのログ ファイル

ゲートウェイ プロセスにより以下の 2 つのセットのログ ファイルが作成されます。

- アクティビティ ログ。これらのログ ファイルの名前の書式は `access._yy_mm_dd_hh_mm_ss_.log.` のようになります。
- エラー ログ。すべてのエラーは `error.log` という名前の単一のファイルに記録されます。

詳細については、[ログ ファイルのスナップショット (ログのアーカイブ)](https://help.tableau.com/current/server-linux/ja-jp/logs_archive.htm)を参照してください。

## クラスターのゲートウェイ プロセス

サーバー環境が複数のマシンに分散されている場合、クラスターの各ノード上で単一のゲートウェイ プロセスを実行できます。クラスター内で複数のコンピューター上のゲートウェイ プロセスを実行する最も一般的なシナリオとして、クラスターの前にロード バランサーがあるものです。このシナリオでは、ロード バランサーはクラスター内の任意のゲートウェイに要求を配信します。ノードをオフラインにする必要がある場合 (例: そのノードのメンテナンスを実行するため、そのマシンに対するロード バランサーのルーティングを無効にできます。メンテナンスが完了したら、ロード バランサーでノードを再度有効化できます。

クラスター内の 1 台以上のコンピューター上でゲートウェイ プロセスを実行する必要があります。プライマリ サーバーからゲートウェイ プロセスを削除する場合、クラスター内の他のコンピューターがゲートウェイ プロセスを実行していることを確認する必要があります。また、クライアントがコンピューターにアクセス可能なことを確認する必要があります。

VizQL サーバー、Vizportal、Tableau Prep Flow Authoring のいずれかのプロセスやサービス用に構成されているノードでは、ゲートウェイ プロセスのインスタンスが必要です。

Tableau Server が SSL を使用するよう構成されている場合、SSL サポートに対する証明書が、ゲートウェイ プロセスを実行しているすべてのコンピューター上の同じ場所にあることを確認する必要があります。SSL の使用の詳細について、「[Tableau Server との双方向の外部 HTTP トラフィック用に SSL を構成する](https://help.tableau.com/current/server-linux/ja-jp/ssl_config.htm)」を参照してください。

同様に、サーバー インストールがカスタム ロゴを使用している場合、ロゴはゲートウェイ プロセスを実行するすべてのコンピューター内で同一の場所に置かれる必要があります。

ゲートウェイ プロセスがリスンするポートの番号を変更する場合は、構成ダイアログボックスを使用するか、ゲートウェイプロセスを実行している各ワーカー コンピューターに対して次のコマンドを実行できます。

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

## 追加情報

[Tableau Server のプロキシとロード バランサーの設定](https://help.tableau.com/current/server-linux/ja-jp/proxy.htm)

[ロード バランサーの追加](https://help.tableau.com/current/server-linux/ja-jp/distrib_lb.htm)
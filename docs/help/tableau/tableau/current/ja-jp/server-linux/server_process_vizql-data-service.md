---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 02636f63e31f8749e1839ba2300ee62266fcbf59d62124dffafc8abf316557d3
title: Tableau Server VizQL Data Service
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 113ce0cbc9098813b3e214e68f2a5d23d434c4082ed1e9cc853cb6a874dd6a87
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server VizQL Data Service

VizQL Data Service (VDS) は、ビジュアライゼーションではなくプログラムによるクエリを通じて Tableau でパブリッシュされたデータ ソースにアクセスできるようにする API です。

VizQL Data Service の可用性を高くするには、1 つまたは複数の VizQL Data Service プロセスをクラスターの複数のノードで実行するように設定します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service プロセスのステータスは、サービスば無効になっていても、[ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">VizQL Data Service プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code> にあります。詳細については、「<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。</td></tr></tbody></table>

VizQL Data Service のプロセスが失敗するとどうなりますか? VizQL Data Service のプロセスを介して実行されるクエリは失敗し、その結果、すべてのプログラム クエリは、顧客アプリケーション、自動化ワークフローなどでパブリッシュされたデータ ソースへ直接アクセスすることができなくなります。Tableau Server の UI と viz 作成の機能は、VizQL データ サービスに依存しません。

1 つのノード上で実行される既定の VizQL Data Service のプロセスは 1 つです。高可用性を実現するには、VizQL Data Service と VizData サービスのインスタンスを冗長化して設定する必要があります。VizQL Data Service のプロセスを複数実行する場合、1 つのプロセスでエラーが発生すると、すべてのクエリでエラーが発生し、エラー発生時点でのクエリ結果が失われます。その後の要求は、Tableau Server クラスター上で機能している他の VizQL Data Service のプロセスにルーティングされます。
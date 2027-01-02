---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad0d0b93c1c4a491de2bcead455df7645ee278540cb8363bfb6c3cbd22e1aef9
title: Tableau Server VizQL Data Service
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9899969f924d657ce4fc3a279e8b0407d89903c3dd855568d490235f045afc2b
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server VizQL Data Service

VizQL Data Service (VDS) は、ビジュアライゼーションではなくプログラムによるクエリを通じて Tableau でパブリッシュされたデータ ソースにアクセスできるようにする API です。

VizQL Data Service の可用性を高くするには、1 つまたは複数の VizQL Data Service プロセスをクラスターの複数のノードで実行するように設定します。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service プロセスのステータスは、サービスば無効になっていても、[ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/v0.0/server/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">VizQL Data Service プロセスが生成したログは <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>vizqldataservice</code> にあります。詳細については、「<a href="https://help.tableau.com/v0.0/server/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>」を参照してください。</td></tr></tbody></table>

VizQL Data Service のプロセスが失敗するとどうなりますか? VizQL Data Service のプロセスを介して実行されるクエリは失敗し、その結果、すべてのプログラム クエリは、顧客アプリケーション、自動化ワークフローなどでパブリッシュされたデータ ソースへ直接アクセスすることができなくなります。Tableau Server の UI と viz 作成の機能は、VizQL データ サービスに依存しません。

1 つのノード上で実行される既定の VizQL Data Service のプロセスは 1 つです。高可用性を実現するには、VizQL Data Service と VizData サービスのインスタンスを冗長化して設定する必要があります。VizQL Data Service のプロセスを複数実行する場合、1 つのプロセスでエラーが発生すると、すべてのクエリでエラーが発生し、エラー発生時点でのクエリ結果が失われます。その後の要求は、Tableau Server クラスター上で機能している他の VizQL Data Service のプロセスにルーティングされます。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28430592b6c862fe0fa08230b79c5637b711e91c380576223a49cce112171dcd
title: Tableau Server 内部データ ソース プロパティ サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4134b82b7308ff1793f3232abb250cf75f3f08b04b3574df358834f42438f95
description: Understand the Tableau Server Internal Data Source Properties service.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server 内部データ ソース プロパティ サービス

バージョン 2020.1.0 で導入された Tableau Server 内部データ ソース プロパティ サービスは、データ ソース プロパティ サービスと通信します。これは Tableau Server によって内部的に管理され、管理者が構成することはできません。

内部データ ソース プロパティ サービスのインスタンスは、データ ソース プロパティ サービスのインスタンスがあるノードで自動的に構成されます。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">内部データ ソース プロパティ サービス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">内部データ ソース プロパティ サービスの状態は、[ステータス] ページに表示されるほか、コマンド ラインで<code> tsm status -v</code> コマンドを使用して確認できます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">内部データ ソース プロパティ サービスによって生成されたログは、<code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td></tr></tbody></table>

## 内部データ ソースプロパティ サービスのログ ファイル

内部データ ソース プロパティ サービスでは、次の 2 つのログ ファイル セットが作成されます。

- `control-tdsnativeservice_*.log`。これらのログには、開始したり有効にしたりするサービスに関する情報が含まれます。
- `nativeapi_tdsnativeservice_*.log`。エラーや問題は、ここに記録されます。

詳細については、[ログ ファイルのスナップショット (ログのアーカイブ)](https://help.tableau.com/current/server-linux/ja-jp/logs_archive.htm)を参照してください。

## マルチノード クラスタでの内部データ ソース プロパティ サービス

データ ソース プロパティのインスタンスが構成されている各ノードに、内部データ ソース プロパティ サービスの 1 つのインスタンスが追加されます。内部データ ソース プロパティ サービスは Tableau によって内部的に管理されるため、管理者がこのサービスに関連して構成できることはありません。
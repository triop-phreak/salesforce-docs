---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 887c3f52d711d8f1e7339bb2d870a9af2a792d9f3b11300bab6eb3864fc6fd53
title: Tableau Server データ ソース プロパティ サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c88b0f0c0e59c0f46d7988b8d6a451e969a36d68982134e801d5be698fc43051
description: Understand the Tableau Server Data Source Properties service.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server データ ソース プロパティ サービス

バージョン 2020.1.0 で導入された Tableau Server データ ソース プロパティ サービスは、アプリケーション サーバー (VizPortal) から「データに聞く」などのクライアント サービスにパブリッシュされたデータ ソースのメタデータを提供します。

> [!WARNING]
> 
> **注**: 「データに聞く」機能とメトリクス機能は、2024 年 2 月の Tableau Cloud および Tableau Server バージョン 2024.2 で廃止されました。

データ ソース プロパティ サービスの 1 つのインスタンスは、Tableau Server の初期ノードで構成されます。初期ノードや分散インストールの他のノードにインスタンスを追加できます。アプリケーション サーバーのインスタンスが含まれるノードでは、データ ソース プロパティ サービスを少なくとも 1つ 構成する必要があります。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">データ ソース プロパティ サービス</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">データ ソース プロパティ サービスのステータスは、<code> tsm status -v</code> コマンドを使用して [ステータス] ページとコマンド ラインから表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">データ ソース プロパティ サービスによって生成されたログは、<code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td></tr></tbody></table>

## データ ソース プロパティ サービスのログ ファイル

データ ソース プロパティ サービスでは、次の 2 つのログ ファイル セットを作成します。

- `control-tdsservice*.log`。これらのログには、開始したり有効にしたりするサービスに関する情報が含まれます。
- `tdsservice_*.log`。エラーや問題は、ここに記録されます。

詳細については、[ログ ファイルのスナップショット (ログのアーカイブ)](https://help.tableau.com/current/server-linux/ja-jp/logs_archive.htm)を参照してください。

## マルチノード クラスタのデータ ソース プロパティ サービス

マルチノード クラスタでデータ ソース プロパティ サービスを設定する方法は、ノードの構成方法によって異なります。Tableau Server のインストール時には、サービスのインスタンスが最低 1 つ必要です。また、アプリケーション サーバー (VizPortal) で構成されているノードでは、データ ソース プロパティのインスタンスを少なくとも 1 つ構成する必要があります。
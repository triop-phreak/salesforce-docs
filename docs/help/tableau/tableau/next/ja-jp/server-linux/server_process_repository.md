---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d1dd0c235cd2342c7cd3070cd78f25bae50f3594c1720d0019af57cba47789a
title: Tableau Server リポジトリ
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6789317a8de8be10f8260adfdef3579b6a256e6486c743c1e14d4dc32e40611
description: Understand the Tableau Server Repository PostgreSQL database.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server リポジトリ

Tableau Server リポジトリは、サーバー データを格納するデータベースです。このデータには、Tableau Server のユーザー、グループとグループ割り当て、パーミッション、プロジェクト、データ ソース、ワークブック、抽出のメタデータと更新に関する情報が含まれています。

リポジトリは _PostgreSQL_ リポジトリまたはデータベースとも呼ばれます。

**重要:** リポジトリを直接変更しないでください。Tableau Server が破損するおそれがあります。お客様がリポジトリを変更した場合、そのインストールは Tableau でサポートされなくなります。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">リポジトリ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">リポジトリのステータスは [ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/v0.0/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">リポジトリが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code> にあります。詳細については、<a href="https://help.tableau.com/v0.0/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td></tr></tbody></table>

## 優先するアクティブなリポジトリ

Tableau Server を構成するとき、優先アクティブ リポジトリとしてノードを指定することができます。Tableau Server がリポジトリ フェールオーバー用に構成されている場合、この優先アクティブ リポジトリ ノードがアクティブ リポジトリ用に使用されます。このステップはオプションです。優先アクティブ リポジトリ ノードを指定しない場合、Tableau Server は起動時にアクティブ リポジトリ ノードを選択します。

優先アクティブ リポジトリを構成するには、`tsm configuration set` コマンドを使用して、`pgsql.preferred_host` オプションを次のように構成します。

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**注:** `host_name` は大文字と小文字が区別され、`tsm status -v` の出力に表示されるノード名と一致する必要があります。

Tableau Server が起動時に特定のノードを選択するようにする場合は、優先するアクティブなリポジトリを設定します。アクティブなリポジトリ (たとえば、ディスク容量やメモリの大きいコンピューター) に特定のサーバーを使用する場合や、カスタムの管理ビューを使用している場合、この操作が必要となる場合があります。カスタム管理ビューには、ビューを作成したリポジトリを参照する接続情報が埋め込まれています。Tableau Server リポジトリへの接続の詳細については、[Tableau Server リポジトリでデータを収集する](https://help.tableau.com/v0.0/server-linux/ja-jp/perf_collect_server_repo.htm)を参照してください。

## failoverrepository コマンド

フェールオーバーが発生し、パッシブ リポジトリがアクティブなリポジトリになった場合、そのリポジトリは Tableau Server を再起動するか、`tsm topology failover-repository` コマンドを使用して元に戻すまでアクティブなままとなります。アクティブにしたいリポジトリを選択するか、優先するアクティブなリポジトリ (設定している場合) を指定するともう一度アクティブになります。詳細については、[tsm topology failover-repository](https://help.tableau.com/v0.0/server-linux/ja-jp/cli_topology_tsm.htm#TSMFailoverRepository)を参照してください。

## このセクションの他の記事
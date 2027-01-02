---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d42a77b0ad4aaa57a93c1d6c751f5b4d8bcaf09eb22a51a59652790151c0e651
title: Tableau Server ファイル ストア
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a78ac876ab6ed1bdccdc19c86f1b55d29ba49f117ec97aedb3ad496b2b15406e
description: Understand the Tableau Server File Store process for storing extracts.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server ファイル ストア

このトピックでは、Tableau Server でローカルに実行されるようにファイル ストア プロセスを構成した場合について説明します。ただし、ファイル ストアはローカルだけでなく Tableau Server の外部でも実行できます。Tableau Server 外部ファイル ストアの詳細については、[Tableau Server 外部ファイル ストア](https://help.tableau.com/current/server-linux/ja-jp/server_external_filestore_storage.htm)を参照してください。

Tableau Server File Store プロセスは、抽出のストレージを管理します。ファイル ストアのインストール時に、ノードにデータ エンジンのインスタンスがなければ、Data Engine のインスタンスもインストールされます。高可用性 (HA) 環境では、File Storeは抽出が他のファイル ストア ノードと同期されていることを確認し、1 つのファイル ストア ノードが停止した場合に利用できるようにします。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"> <col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Storeのステータスは [ステータス] ページに表示されます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">File Store プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td></tr></tbody></table>

## decommission コマンド

ファイル ストア インスタンスを削除する場合は、`tsm topology filestore decommission` コマンドを使用して最初にファイル ストアのコミッションを解除する必要があります。ファイル ストアのコミッションを解除せずに削除しようとした場合、解除するようにメッセージが表示されます。コミッションを解除すると、ファイル ストア インスタンスは読み取り専用モードになり、インスタンス内に含まれる一意のデータはクラスタ内の別のファイル ストアへコピーされます。ファイル ストア インスタンスのコミッションが解除される間、これらのデータは \[ステータス\] ページに表示されますが、一意のコンテンツがすべて別のファイル ストア ノードにコピーされると、コミッション解除されたノードは削除準備完了として表示されます。

### ファイル ストアが管理コントローラーと同じ場所にある場合のコミッション解除

Tableau のバックアップが最も速いのは、ファイル ストアのインスタンスが TSM 管理コントローラーと同じノードにある場合です。コントローラーと同じ場所にあるファイル ストアのインスタンスを削除する場合は、バックアップのパフォーマンスへの影響に関する警告が表示されます。
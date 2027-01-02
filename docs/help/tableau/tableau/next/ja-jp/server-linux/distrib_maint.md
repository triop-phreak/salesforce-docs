---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9927dfb7a47ef7c0fc289d94391cc20ffeb77f6790e8fc14565cfa7f9058eb5a
title: 分散環境の管理
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de63e03cfd9d30f2a1a3baf7a4dbbe1b93863dc6314a95c2b054c0aad2f9142b
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[メイン コンテンツに進む](#main-content)

# 分散環境の管理

最初のノードと分散型のインストール環境用に追加する 1 台以上のノードを設定すると、TSM CLI を使用して最初のノードから、またはブラウザーおよび TSM Web インターフェイスを使用してすべてのコンピューターから以降のすべての構成および更新を実行できるようになります。

追加ノードをインストールする場合、コンピューター名で追加されます。ノードのコンピューター名が変更になる場合は、ノードを削除して再インストールする必要があります。ノード削除の詳細については、[ノードの削除](https://help.tableau.com/v0.0/server-linux/ja-jp/distrib_worker_remove.htm)を参照してください。

Tableau Server クラスタのステータスは、\[TSM ステータス\] ページで監視できます。詳細については、[サーバー プロセス ステータスの表示](https://help.tableau.com/v0.0/server-linux/ja-jp/service_viewstatus.htm)を参照してください。

分散環境を維持するために必要となる可能性のある追加のアクションは、次のとおりです。

## このセクションの他の記事
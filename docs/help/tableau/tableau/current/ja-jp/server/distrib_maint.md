---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39efb997587b55a6a904617c7cae405f1d8ea32554254fd3e8f9da6ee2276eb0
title: 分散環境の管理
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/distrib_maint.md
canonical_url: https://help.tableau.com/current/server/ja-jp/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fc562b3733cabe87f8040625e3881582d2031f4e970afaf2f4c902bcb462826
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[メイン コンテンツに進む](#main-content)

# 分散環境の管理

最初のノードと分散型のインストール環境用に追加する 1 台以上のノードを設定すると、TSM CLI を使用して最初のノードから、またはブラウザーおよび TSM Web インターフェイスを使用してすべてのコンピューターから以降のすべての構成および更新を実行できるようになります。

追加ノードをインストールする場合、コンピューター名で追加されます。ノードのコンピューター名が変更になる場合は、ノードを削除して再インストールする必要があります。ノード削除の詳細については、[ノードの削除](https://help.tableau.com/current/server/ja-jp/distrib_worker_remove.htm)を参照してください。

Tableau Server クラスタのステータスは、\[TSM ステータス\] ページで監視できます。詳細については、[サーバー プロセス ステータスの表示](https://help.tableau.com/current/server/ja-jp/service_viewstatus.htm)を参照してください。

分散環境を維持するために必要となる可能性のある追加のアクションは、次のとおりです。

## このセクションの他の記事
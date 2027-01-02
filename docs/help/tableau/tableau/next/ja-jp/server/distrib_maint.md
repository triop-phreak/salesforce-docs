---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 228d4cfdbbe34c64f6b257770096fcc59c55347622dd7f8701dffe3d35c49d32
title: 分散環境の管理
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c0b7b8877fe0839e749c07eafd67249071829cb807ec0c55eb36c1a30b9002e
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[メイン コンテンツに進む](#main-content)

# 分散環境の管理

最初のノードと分散型のインストール環境用に追加する 1 台以上のノードを設定すると、TSM CLI を使用して最初のノードから、またはブラウザーおよび TSM Web インターフェイスを使用してすべてのコンピューターから以降のすべての構成および更新を実行できるようになります。

追加ノードをインストールする場合、コンピューター名で追加されます。ノードのコンピューター名が変更になる場合は、ノードを削除して再インストールする必要があります。ノード削除の詳細については、[ノードの削除](https://help.tableau.com/v0.0/server/ja-jp/distrib_worker_remove.htm)を参照してください。

Tableau Server クラスタのステータスは、\[TSM ステータス\] ページで監視できます。詳細については、[サーバー プロセス ステータスの表示](https://help.tableau.com/v0.0/server/ja-jp/service_viewstatus.htm)を参照してください。

分散環境を維持するために必要となる可能性のある追加のアクションは、次のとおりです。

## このセクションの他の記事
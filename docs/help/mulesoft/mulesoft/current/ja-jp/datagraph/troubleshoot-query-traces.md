---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2b3d218d9365db4fb601d81ffe4e00c4bf887ecf45106cd8f21565146dfd0b71
title: クエリトレースを使用したクエリのパフォーマンスのトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/datagraph/troubleshoot-query-traces.md
canonical_url: https://docs.mulesoft.com/jp/datagraph/troubleshoot-query-traces
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad7c2f472e3a1e02b96422e88fcaa3e36abec84364b9ecf770ac103991defe7c
description: MuleSoft Documentation Site
products:
  - DataGraph
latest: true
---
# クエリトレースを使用したクエリのパフォーマンスのトラブルシューティング

Anypoint DataGraph でクエリトレースを使用すると、特定のクエリで統合スキーマのソース API に対して実行された各コールをトレースするという方法で、クエリのパフォーマンスを分析できます。

トレースの結果には次の情報が示されます。

![クエリトレースの詳細ビュー](/mulesoft/current/ja-jp/datagraph/_images/query-trace-details.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>Anypoint DataGraph でクエリの解析と検証に要した時間</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>クエリ全体の合計応答時間</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>クエリの実行中に検出されたエラー</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td>トレース情報の不足 (ぼやけた線で示されます)</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td>クエリでの各ソース API への要求時間</td></tr></tbody></table>

## [](#前提条件)前提条件

クエリトレースを使用するには、​[「寄稿」または「管理」権限](https://docs.mulesoft.com/jp/datagraph/permissions)​が必要です。

## [](#クエリトレースを実行する)クエリトレースを実行する

操作を実行するとすぐにクエリトレースの結果が表示されます。

1. アクションメニュー (​**…​**​) から、​**\[Trace Query (クエリをトレース)\]**​ を選択します。
2. クエリを作成します。
3. **\[Run (実行)\]**​ をクリックします。
    
    クエリのトレースパネルが開き、結果が表示されます。
    
    ![クエリで有効になっているクエリトレース](/mulesoft/current/ja-jp/datagraph/_images/datagraph-qsg-query-traces.png)
    
    クエリのトレースパネルは必要に応じて折りたたんだり展開したりすることができます。

## [](#関連リソース)関連リソース

- [応答ログを使用したクエリのトラブルシューティング](https://docs.mulesoft.com/jp/datagraph/troubleshoot-query-logs)
- [クエリおよび変異の実行](https://docs.mulesoft.com/jp/datagraph/query-unified-schema)
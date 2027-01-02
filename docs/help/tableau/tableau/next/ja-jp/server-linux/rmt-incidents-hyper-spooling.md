---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52784777aedea2aabf5c986f545e5e94533e36405a981a2bb7ac98eb3e53f2f3
title: Hyper スプーリング インシデント
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be598470d0c83617c7c4bec0cde3cf455cd22553aa5eee9dfc39c06c86058d45
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Hyper スプーリング インシデント

_Hyper スプーリング_ インシデントは、Hyper クエリがディスクにスプールされるときに警告としてログに記録されます。これは通常、十分なメモリがないときに、Tableau Server データ エンジンが、一時的にディスクに書き込むことによってスプーリングに移行する場合に発生します。詳細は、「[Tableau Server データ エンジン](https://help.tableau.com/v0.0/server-linux/ja-jp/data_engine2_intro.htm)」トピックの「メモリ使用率」のセクションに記載されています。

## 実行可能なユーザー

**"Server/Environment Management (サーバー/環境管理)"** の役割を持つ Resource Monitoring Tool 管理者や Resource Monitoring Tool ユーザー。
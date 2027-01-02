---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5424205a9ef0116a97c7776c6e9c2dace51a49ac2ad26f84c4e7eb51d4bcce82
title: Hyper スプーリング インシデント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0eac28520cadc2542bbb7fcab661d2ba38cc9eb807ba794c2feb9bbe26c8d4d6
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Hyper スプーリング インシデント

_Hyper スプーリング_ インシデントは、Hyper クエリがディスクにスプールされるときに警告としてログに記録されます。これは通常、十分なメモリがないときに、Tableau Server データ エンジンが、一時的にディスクに書き込むことによってスプーリングに移行する場合に発生します。詳細は、「[Tableau Server データ エンジン](https://help.tableau.com/current/server-linux/ja-jp/data_engine2_intro.htm)」トピックの「メモリ使用率」のセクションに記載されています。

## 実行可能なユーザー

**"Server/Environment Management (サーバー/環境管理)"** の役割を持つ Resource Monitoring Tool 管理者や Resource Monitoring Tool ユーザー。
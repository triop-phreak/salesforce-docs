---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33d9f898455d50d6664f5502bf7fffbc4d053281b7adc5bae3fef1d7cabe20ed
title: Hyper スプーリング インシデント
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2e18b9c5e590b4ee96315f862f71b784be392b8da8782a17c50caf8ad68eb07
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Hyper スプーリング インシデント

_Hyper スプーリング_ インシデントは、Hyper クエリがディスクにスプールされるときに警告としてログに記録されます。これは通常、十分なメモリがないときに、Tableau Server データ エンジンが、一時的にディスクに書き込むことによってスプーリングに移行する場合に発生します。詳細は、「[Tableau Server データ エンジン](https://help.tableau.com/v0.0/server/ja-jp/data_engine2_intro.htm)」トピックの「メモリ使用率」のセクションに記載されています。

## 実行可能なユーザー

**"Server/Environment Management (サーバー/環境管理)"** の役割を持つ Resource Monitoring Tool 管理者や Resource Monitoring Tool ユーザー。
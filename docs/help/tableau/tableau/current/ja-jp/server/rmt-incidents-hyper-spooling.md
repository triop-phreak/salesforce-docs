---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4109989a670ea7ae8ff40ac33651a5c3b7d38a40c1ecbd0b1cd010655928556b
title: Hyper スプーリング インシデント
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ee6d01225e92e1452c0ec2b2cc439e2adae285203da10d49fe32443e81a9342
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Hyper スプーリング インシデント

_Hyper スプーリング_ インシデントは、Hyper クエリがディスクにスプールされるときに警告としてログに記録されます。これは通常、十分なメモリがないときに、Tableau Server データ エンジンが、一時的にディスクに書き込むことによってスプーリングに移行する場合に発生します。詳細は、「[Tableau Server データ エンジン](https://help.tableau.com/current/server/ja-jp/data_engine2_intro.htm)」トピックの「メモリ使用率」のセクションに記載されています。

## 実行可能なユーザー

**"Server/Environment Management (サーバー/環境管理)"** の役割を持つ Resource Monitoring Tool 管理者や Resource Monitoring Tool ユーザー。
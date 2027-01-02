---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 754f716abd928b2c69cedeb572c46b755cf0313aaa64d988c0428b94214bc92a
title: Tableau Server パフォーマンスの概要
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/perf.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/perf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 61e0ad9b6bc42c04217ab46ed90bab4a7366cd905950e4bac9cb856de3afa5a0
description: Overview of understanding and acting on Tableau Server performance.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server パフォーマンスの概要

時間をかけて Tableau Server のパフォーマンスを理解すると、Tableau Server の効率を改善することで、ユーザーへの対応がより容易になります。各サーバー環境は一意であり、パフォーマンスに影響する多数の変数が存在しますが、Tableau Server でのパフォーマンス データを理解し、それに基づいて行動するための一般的な手順は同じです。

- **通知。**重要なサーバー イベントにメール通知を設定します。たとえば、サーバー プロセスを利用できないときや、サーバーのディスク空き容量が少なくなっているときに通知を受信できます。
- **モニタリング**。サーバーのパフォーマンスがどの程度うまくいっているかを理解するため、Tableau Server に関するデータを収集して分析します。
- **チューニング**。タスクやプロセス構成などを調節して、Tableau Server のパフォーマンスを改善します。
- **トラブルシューティング**。リソース、ワークブックなどにおける弱点を特定し、Tableau Server のパフォーマンスを改善します。
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 953d47cf79160e967bc8b558475703d60adae73f8b399cc6400831e04393983d
title: Resource Monitoring Tool について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/rmt-intro.md
canonical_url: https://help.tableau.com/current/server/ja-jp/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 588980eee241b41d7e4c545e168dd39ab107e5bed3cda39279ad4a8ea5702921
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool について

このドキュメントでは、Tableau Resource Monitoring Tool の概要を説明します。

## Resource Monitoring Tool とは

Resource Monitoring Tool は、Tableau Server の正常性とパフォーマンスを監視するために使用できるツールです。Tableau Server からデータが収集されるので、その正常性を包括的に確認できます。このツールを使用すると、読み込み時間の遅延、抽出の失敗、その他の重要な問題の原因を特定することができます。Resource Monitoring Tool を使用するには、Advanced Management をサーバーで有効にする必要があります。Advanced Management の詳細については、[Tableau Server 上の Tableau Advanced Management について](https://help.tableau.com/current/server/ja-jp/itm_intro.htm)を参照してください、

Resource Monitoring Tool には、Resource Monitoring Tool サーバー (RMT サーバー) とエージェントという 2 つの主要なコンポーネントがあります。

- RMT サーバーは、Tableau Server からのデータが Web インターフェイスを介して照合され、提供される場所です。ここでは、Tableau Server の正常性とパフォーマンスを構成、監視、および分析することもできます。
- エージェントは Tableau クラスタ内の各ノードで実行され、パフォーマンスやアクティビティを監視します。次の図は、Tableau Server ノードと RMT サーバー間の相互作用を示しています。

![マスター サーバーからノードへのデータの流れを示す図。](/tableau/current/ja-jp/server/ja-jp/Img/rmt-data-flow.png)

## このセクションの他の記事
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a961bd380721f399f3a2c8fb1d2a93f124db45597eedc5b739921efa22c5cc8
title: Resource Monitoring Tool について
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 059876c3eb0c30d1aaefa14b79fd7bd1efaa86c1ff5f75e892d5fc5a73e72b52
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool について

このドキュメントでは、Tableau Resource Monitoring Tool の概要を説明します。

## Resource Monitoring Tool とは

Resource Monitoring Tool は、Tableau Server の正常性とパフォーマンスを監視するために使用できるツールです。Tableau Server からデータが収集されるので、その正常性を包括的に確認できます。このツールを使用すると、読み込み時間の遅延、抽出の失敗、その他の重要な問題の原因を特定することができます。Resource Monitoring Tool を使用するには、Advanced Management をサーバーで有効にする必要があります。Advanced Management の詳細については、[Tableau Server 上の Tableau Advanced Management について](https://help.tableau.com/v0.0/server-linux/ja-jp/itm_intro.htm)を参照してください、

Resource Monitoring Tool には、Resource Monitoring Tool サーバー (RMT サーバー) とエージェントという 2 つの主要なコンポーネントがあります。

- RMT サーバーは、Tableau Server からのデータが Web インターフェイスを介して照合され、提供される場所です。ここでは、Tableau Server の正常性とパフォーマンスを構成、監視、および分析することもできます。
- エージェントは Tableau クラスタ内の各ノードで実行され、パフォーマンスやアクティビティを監視します。次の図は、Tableau Server ノードと RMT サーバー間の相互作用を示しています。

![ハードウェアのメトリクス、使用状況およびパフォーマンスのメトリクス、およびそれらに対応するユーザー フレンドリな名前とデータ構造がマスター サーバーからノードに送信される様子を示す図。](/tableau/next/ja-jp/server-linux/ja-jp/Img/rmt-data-flows-linux.png)

## このセクションの他の記事
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a29bac779331a684da3081a9b6309b19d1d95d3b7a12017178cb92190250d965
title: Resource Monitoring Tool について
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb3e3b5a9ef70aaf5a781c7c3838e588cc5e8876607b63497b820064f1b4910b
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Resource Monitoring Tool について

このドキュメントでは、Tableau Resource Monitoring Tool の概要を説明します。

## Resource Monitoring Tool とは

Resource Monitoring Tool は、Tableau Server の正常性とパフォーマンスを監視するために使用できるツールです。Tableau Server からデータが収集されるので、その正常性を包括的に確認できます。このツールを使用すると、読み込み時間の遅延、抽出の失敗、その他の重要な問題の原因を特定することができます。Resource Monitoring Tool を使用するには、Advanced Management をサーバーで有効にする必要があります。Advanced Management の詳細については、[Tableau Server 上の Tableau Advanced Management について](https://help.tableau.com/current/server-linux/ja-jp/itm_intro.htm)を参照してください、

Resource Monitoring Tool には、Resource Monitoring Tool サーバー (RMT サーバー) とエージェントという 2 つの主要なコンポーネントがあります。

- RMT サーバーは、Tableau Server からのデータが Web インターフェイスを介して照合され、提供される場所です。ここでは、Tableau Server の正常性とパフォーマンスを構成、監視、および分析することもできます。
- エージェントは Tableau クラスタ内の各ノードで実行され、パフォーマンスやアクティビティを監視します。次の図は、Tableau Server ノードと RMT サーバー間の相互作用を示しています。

![ハードウェアのメトリクス、使用状況およびパフォーマンスのメトリクス、およびそれらに対応するユーザー フレンドリな名前とデータ構造がマスター サーバーからノードに送信される様子を示す図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/rmt-data-flows-linux.png)

## このセクションの他の記事
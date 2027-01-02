---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0a66ac910b7eecf1eaa844846027da216a56a9e9ec4a9d94216f15eb5ea0a816
title: Flex Gateway ポリシー開発キット (PDK) の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/pdk/1.4/policies-pdk-overview.md
canonical_url: https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5186435c26de3451ab706e1913a69cb41c0d78cc4d6e6e04c1f0cd8b10defa3d
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.4"
latest: false
---
# Flex Gateway ポリシー開発キット (PDK) の概要

ポリシーは、セキュリティの管理、トラフィックの制御、API の適応性の向上に役立つ規制を適用します。Flex Gateway には多くの​[ポリシーが用意されています](https://docs.mulesoft.com/gateway/latest/policies-included-directory)​が、ビジネスニーズをすべてカバーできるとは限りません。

Flex Gateway ポリシー開発キット (PDK) は、カスタムポリシーを簡単に開発できるようにするソフトウェア開発キットです。

PDK は、Rust ソースコードの実装から Exchange でのポリシーのリリースまで、ポリシー開発のライフサイクルをガイドする手順を提供します。あらかじめ用意されているポリシーと同様に、接続モードで動作している Flex Gateway には API Manager を使用し、ローカルモードで動作している Flex Gateway には YAML 設定ファイルを使用して、カスタムポリシーを適用できます。

PDK は、ポリシー作成を始めるのに便利な​[ポリシー例](https://docs.mulesoft.com/pdk/latest/policies-pdk-policy-templates)​も提供しています。

PDK の「Product Spotlight (製品スポットライト)」動画で PDK の概要を確認してください。

Unresolved include directive in modules/ROOT/pages/policies-pdk-overview.adoc - include::\_partials/pdk-spotlight-video.html\[\]

## [](#関連情報)関連情報

- [アーキテクチャの確認](https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-architecture)
- [前提条件の確認](https://docs.mulesoft.com/jp/pdk/1.4/policies-pdk-prerequisites)
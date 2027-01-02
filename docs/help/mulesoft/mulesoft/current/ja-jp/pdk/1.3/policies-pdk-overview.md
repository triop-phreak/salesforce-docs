---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1996663bd1a2fb1ba30a152a039734199e6b712d71f077a0a8e9a2e0ec64b1ff
title: Flex Gateway ポリシー開発キット (PDK) の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/pdk/1.3/policies-pdk-overview.md
canonical_url: https://docs.mulesoft.com/jp/pdk/1.3/policies-pdk-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e6c9090d29b76b86558f496aebe88c402748806f4a82b0a0345a1296346d8d2b
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.3"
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

- [アーキテクチャの確認](https://docs.mulesoft.com/jp/pdk/1.3/policies-pdk-architecture)
- [前提条件の確認](https://docs.mulesoft.com/jp/pdk/1.3/policies-pdk-prerequisites)
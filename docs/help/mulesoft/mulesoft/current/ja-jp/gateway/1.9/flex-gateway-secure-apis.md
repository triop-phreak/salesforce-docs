---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 262ed9d25b33f6c08e890c13db01e4b8d3ea73656feae810616277ca207daaa7
title: ポリシーを使用した Flex Gateway API の保護
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/flex-gateway-secure-apis.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/flex-gateway-secure-apis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d6a4271129962d307e775a2ad7a0c521b0865e7f3439678f60ced21a982b22ff
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# ポリシーを使用した Flex Gateway API の保護

ポリシーは、Flex Gateway が要求を処理するときにルールを適用し、Flex Gateway API を保護および管理できるようにします。

MuleSoft では、Anypoint Platform または宣言型設定ファイルを介して API に適用できるポリシーが提供されます。提供されるポリシーには、レート制限、キャッシュ、認証、承認、脅威保護、監視、ログ記録が含まれます。MuleSoft によって提供されるポリシーについての詳細は、​[インバウンドポリシーディレクトリ](https://docs.mulesoft.com/jp/gateway/1.9/policies-included-directory) and [アウトバウンドポリシーディレクトリ](https://docs.mulesoft.com/jp/gateway/1.9/policies-outbound-directory)​を参照してください。

既存の機能を拡張したり、新しい機能を定義したりするには、特定のビジネス要件に基づいてカスタムポリシーを作成し、それらを API に適用します。カスタムポリシーの作成については、[Omni Gateway Policy Development Kit (PDK) Overview](https://docs.mulesoft.com/pdk/latest/policies-pdk-overview)を参照してください。

自動ポリシーでは、同じポリシーのセットが Flex Gateway で実行されるすべての API に適用されるため、API インスタンスを共通のセキュリティ要件とロギング要件に準拠させることができます。詳細は、[自動ポリシー](https://docs.mulesoft.com/jp/gateway/1.9/policies-automated-overview)を参照してください。

管理 Flex Gateway または接続モードでポリシーを適用するには、[管理 Flex Gateway と接続モードでのポリシーの適用](https://docs.mulesoft.com/jp/gateway/1.9/flex-gateway-secure-conn)を参照してください。

ローカルモードでポリシーを適用するには、[ローカルモードでのポリシーの適用](https://docs.mulesoft.com/jp/gateway/1.9/flex-gateway-secure-local)を参照してください。

ポリシーの並び替えにいついての詳細は、[ポリシーの順序付け](https://docs.mulesoft.com/jp/gateway/1.9/policies-reorder)を参照してください。

DataWeave サポートについての詳細は、[Flex Gateway ポリシーでの DataWeave のサポート](https://docs.mulesoft.com/jp/gateway/1.9/policies-flex-dataweave-support)を参照してください。

## [](#関連情報)関連情報

- [Flex Gateway の概要](https://docs.mulesoft.com/jp/gateway/1.9/)
- [Flex Gateway の使用開始](https://docs.mulesoft.com/jp/gateway/1.9/flex-gateway-getting-started-overview)
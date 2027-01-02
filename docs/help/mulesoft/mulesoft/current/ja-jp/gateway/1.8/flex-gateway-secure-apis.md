---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 157fa904f16ef1412af7256d6fb30180867d0d5d72613e77de8113cd61265569
title: Flex Gateway API の保護と管理
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/flex-gateway-secure-apis.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-secure-apis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 48aa06d7d71081d256491a677182df5dd222907289254885cd53fd3d90fbc9b3
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# Flex Gateway API の保護と管理

ポリシーは、Flex Gateway が要求を処理するときにルールを適用し、Flex Gateway API を保護および管理できるようにします。

MuleSoft では、Anypoint Platform (接続モード) または宣言型設定ファイル (ローカルモード) を介して API に適用できるポリシーが提供されます。提供されるポリシーには、レート制限、キャッシュ、認証、承認、脅威保護、監視、ログ記録が含まれます。MuleSoft によって提供されるポリシーについての詳細は、[policies-includeed-directory.adoc](#policies-includeed-directory.adoc)を参照してください。

既存の機能を拡張したり、新しい機能を定義したりするには、特定のビジネス要件に基づいてカスタムポリシーを作成し、それらを API に適用します。カスタムポリシーの作成については、[カスタムポリシー](https://docs.mulesoft.com/jp/gateway/1.8/policies-custom-overview)を参照してください。

自動ポリシーでは、同じポリシーのセットが Flex Gateway で実行されるすべての API に適用されるため、API インスタンスを共通のセキュリティ要件とロギング要件に準拠させることができます。詳細は、[自動ポリシー](https://docs.mulesoft.com/jp/gateway/1.8/policies-automated-overview)を参照してください。

接続モードでポリシーを適用するには、[接続モードでの API の保護および制御](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-secure-conn)を参照してください。

ローカルモードでポリシーを適用するには、[ローカルモードでの API の保護および制御](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-secure-local)を参照してください。

ポリシーの並び替えにいついての詳細は、[ポリシーの順序付け](https://docs.mulesoft.com/jp/gateway/1.8/policies-reorder)を参照してください。

DataWeave サポートについての詳細は、[Flex Gateway ポリシーでの DataWeave のサポート](https://docs.mulesoft.com/jp/gateway/1.8/policies-flex-dataweave-support)を参照してください。

## [](#関連情報)関連情報

- [Flex Gateway の概要](https://docs.mulesoft.com/jp/gateway/1.8/)
- [Flex Gateway の使用開始](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-getting-started)
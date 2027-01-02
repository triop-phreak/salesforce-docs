---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6afe5fb48445fadc9f856f92d07cc3d5c0d5e8da1861ce0994237d29da2a55ff
title: SOAP API のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/flex-troubleshoot-soap-apis.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/flex-troubleshoot-soap-apis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78ca4e92b7e295e3fdfcd7fe9648fe49910ade99b7affb9c2525df721fc7cf12
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# SOAP API のトラブルシューティング

Flex Gateway では SOAP API がネイティブではサポートされず、XML のスキーマ検証が一切提供されません。ただし、HTTP API インスタンスをセキュアな SOAP アップストリームサービスにパブリッシュすることはできます。

セキュアな SOAP API アップストリームサービスに対する HTTP API インスタンスを作成するには、以下を参照してください。

- [接続モードでの Flex Gateway API のパブリッシュ](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-publish-apis-conn)
- [ローカルモードでの Flex Gateway API のパブリッシュ](https://docs.mulesoft.com/jp/gateway/1.8/flex-gateway-publish-apis-local)

## [](#soap-api-のパブリッシュ)Soap API のパブリッシュ

SOAP API を HTTP API インスタンスとしてパブリッシュする方法に関する詳細情報は、次の動画を参照してください。

![](https://play.vidyard.com/egZPDMSw2nMkfXxYPvbWUx.jpg)

## [](#soap-api-ポリシーに関する制限事項)SOAP API ポリシーに関する制限事項

Flex Gateway ポリシーでは、ポリシーが要求をブロックしたときに JSON エラーメッセージが返されます。ほとんどの SOAP クライアントは JSON メッセージを読み取ることができません。

SOAP API では、次のポリシーはサポートされていません。

- [スキーマ検証ポリシー](https://docs.mulesoft.com/jp/gateway/1.8/policies-included-schema-validation)
- [JSON 脅威保護ポリシー](https://docs.mulesoft.com/jp/gateway/1.8/policies-included-json-threat-protection)
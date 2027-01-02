---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5b64d2900ae546d49b96415cbfafe63b0a673766385b015e1c0e8380b85a290e
title: SOAP API のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/flex-troubleshoot-soap-apis.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/flex-troubleshoot-soap-apis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 32f833a22fbcb0f86ec12c47a512753424ac89e3dd51d9e89980e4e6a10578ab
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# SOAP API のトラブルシューティング

Flex Gateway では SOAP API がネイティブではサポートされず、XML のスキーマ検証が一切提供されません。ただし、HTTP API インスタンスをセキュアな SOAP アップストリームサービスにパブリッシュすることはできます。

セキュアな SOAP API アップストリームサービスに対する HTTP API インスタンスを作成するには、以下を参照してください。

- [管理ゲートウェイと接続モード API のパブリッシュ](https://docs.mulesoft.com/jp/gateway/1.9/flex-gateway-publish-apis-conn)
- [ローカルモード API のパブリッシュ](https://docs.mulesoft.com/jp/gateway/1.9/flex-gateway-publish-apis-local)

## [](#soap-api-のパブリッシュ)Soap API のパブリッシュ

SOAP API を HTTP API インスタンスとしてパブリッシュする方法に関する詳細情報は、次の動画を参照してください。

Unresolved include directive in modules/ROOT/pages/flex-troubleshoot-soap-apis.adoc - include::\_partials/soap-api-video.html\[\]

## [](#soap-api-ポリシーに関する制限事項)SOAP API ポリシーに関する制限事項

Flex Gateway ポリシーでは、ポリシーが要求をブロックしたときに JSON エラーメッセージが返されます。ほとんどの SOAP クライアントは JSON メッセージを読み取ることができません。

SOAP API では、次のポリシーはサポートされていません。

- [スキーマ検証ポリシー](https://docs.mulesoft.com/jp/gateway/1.9/policies-included-schema-validation)
- [JSON 脅威保護ポリシー](https://docs.mulesoft.com/jp/gateway/1.9/policies-included-json-threat-protection)
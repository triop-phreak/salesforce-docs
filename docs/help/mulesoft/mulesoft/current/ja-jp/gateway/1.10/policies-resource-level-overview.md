---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c5fcc70c81c45f70e0a6b68a8116822801084a7c64c215203de3bafa96250811
title: リソースレベルのポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/policies-resource-level-overview.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/policies-resource-level-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5cab58d04be507799839952b921607922df0fce6b8ee0eabc5ab08da4aa1bbf3
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# リソースレベルのポリシー

他の設定を行わない限り、ポリシーはデフォルトでは API 全体に適用されます。ただし、条件に基づいてアクセスが制御されるポリシーの粒度レベルを追加して実装できます。この粒度のポリシーは​_リソースレベルポリシー_​と呼ばれます。

粒度のリソースレベルでは、ポリシーは条件に一致する要求のみに適用されます。 クロスオリジンリソース共有 (CORS) ポリシーを除くすべてのポリシーは、リソースレベルです。

接続モードで実行されている Flex Gateway では、API Manager でリソースレベルのポリシーを設定します。

ローカルモードで実行されている Flex Gateway のリソースレベルのポリシーの設定については、[リソースレベルの自動ポリシーを使用した API の保護](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-secure-api-with-auto-policy)を参照してください。
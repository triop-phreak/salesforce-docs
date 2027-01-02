---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2d13a1d63e7c6dc28347cd94b39add7e070c21a8293611aa07be0965f2abbf31
title: リソースレベルのポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/policies-resource-level-overview.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/policies-resource-level-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 96f69fea0f6e82310e65445f95370d8605fd8b92bf188db2fb6250f72f8dc8dc
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# リソースレベルのポリシー

他の設定を行わない限り、ポリシーはデフォルトでは API 全体に適用されます。ただし、条件に基づいてアクセスが制御されるポリシーの粒度レベルを追加して実装できます。この粒度のポリシーは​_リソースレベルポリシー_​と呼ばれます。

粒度のリソースレベルでは、ポリシーは条件に一致する要求のみに適用されます。 クロスオリジンリソース共有 (CORS) ポリシーを除くすべてのポリシーは、リソースレベルです。

接続モードで実行されている Flex Gateway では、API Manager でリソースレベルのポリシーを設定します。

ローカルモードで実行されている Flex Gateway のリソースレベルのポリシーの設定については、[リソースレベルの自動ポリシーを使用した API の保護](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-secure-api-with-auto-policy)を参照してください。
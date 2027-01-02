---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8ee039205ec9492258761be6d50689f0479e1d26af5807bb47b02a3efec265e8
title: リソースレベルのポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/policies-resource-level-overview.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/policies-resource-level-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 08afb93ba25b483ed995db61f0256328a297bb220a92aab69beb9226d0279f1c
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# リソースレベルのポリシー

他の設定を行わない限り、ポリシーはデフォルトでは API 全体に適用されます。ただし、条件に基づいてアクセスが制御されるポリシーの粒度レベルを追加して実装できます。この粒度のポリシーは​_リソースレベルポリシー_​と呼ばれます。

粒度のリソースレベルでは、ポリシーは条件に一致する要求のみに適用されます。 クロスオリジンリソース共有 (CORS) ポリシーを除くすべてのポリシーは、リソースレベルです。

接続モードで実行されている Flex Gateway では、API Manager でリソースレベルのポリシーを設定します。

ローカルモードで実行されている Flex Gateway のリソースレベルのポリシーの設定については、[リソースレベルの自動ポリシーを使用した API の保護](https://docs.mulesoft.com/jp/gateway/1.8/flex-local-secure-api-with-auto-policy)を参照してください。
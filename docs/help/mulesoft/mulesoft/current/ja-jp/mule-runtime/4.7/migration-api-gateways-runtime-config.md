---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d37d850a0bd7f20671fe70a0ff98dd41effe7b329259f758b68596ecdc35a7c6
title: "API ゲートウェイの移行: Mule Runtime の設定"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.7/migration-api-gateways-runtime-config.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.7/migration-api-gateways-runtime-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f03b3bfefe8d24617b9f694a5a5ca6a213eeb841ea0ff6a30f8be66178db22f
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.7"
latest: false
---
# API ゲートウェイの移行: Mule Runtime の設定

Mule 4 では、API ゲートウェイの Runtime の設定プロパティが変更されています。

Mule 3 を API ゲートウェイとして機能させるためには、​`wrapper.conf`​ で設定プロパティを次のとおり定義する必要があります。

```text
-M-Danypoint.platform.client_id=clientId
-M-Danypoint.platform.client_secret=clientSecret
-M-Danypoint.platform.platform_base_uri=https://anypoint.mulesoft.com/apiplatform
-M-Danypoint.platform.coreservice_base_uri=https://anypoint.mulesoft.com/accounts
-M-Danypoint.platform.contracts_base_uri=https://anypoint.mulesoft.com/apigateway/ccs
-M-Danypoint.platform.analytics_base_uri=https://analytics-ingest.anypoint.mulesoft.com
```

Mule 4 以降を API ゲートウェイとして機能させるためには、​`wrapper.conf`​ で設定プロパティを次のとおり定義する必要があります。

```text
-M-Danypoint.platform.client_id=clientId
-M-Danypoint.platform.client_secret=clientSecret
-M-Danypoint.platform.base_uri=https://anypoint.mulesoft.com
-M-Danypoint.platform.analytics_base_uri=https://analytics-ingest.anypoint.mulesoft.com
```

## [](#関連情報)関連情報

[API ゲートウェイの移行](https://docs.mulesoft.com/jp/mule-runtime/4.7/migration-api-gateways)

[API ゲートウェイの移行: Autodiscovery](https://docs.mulesoft.com/jp/mule-runtime/4.7/migration-api-gateways-autodiscovery)

[API ゲートウェイの移行: ポリシー](https://docs.mulesoft.com/jp/mule-runtime/4.7/migration-api-gateways-policies)
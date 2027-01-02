---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d533372d6361872f0b23d9278dfabef7d55f20555f67ee1ad0e1e8185136c7d0
title: "API ゲートウェイの移行: Mule Runtime の設定"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.3/migration-api-gateways-runtime-config.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.3/migration-api-gateways-runtime-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1a5e554a05c37b0b94b3135f4c40e57d194ca867f4ed281f26cff2eb4fe8aad3
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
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

[API ゲートウェイの移行](https://docs.mulesoft.com/jp/mule-runtime/4.3/migration-api-gateways)

[API ゲートウェイの移行: Autodiscovery](https://docs.mulesoft.com/jp/mule-runtime/4.3/migration-api-gateways-autodiscovery)

[API ゲートウェイの移行: ポリシー](https://docs.mulesoft.com/jp/mule-runtime/4.3/migration-api-gateways-policies)
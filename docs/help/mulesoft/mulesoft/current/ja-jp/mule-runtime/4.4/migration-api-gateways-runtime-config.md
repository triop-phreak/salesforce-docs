---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e948b9f188bf3116f045d15f04141e46413ac53e5b7553eb8fd2b218f3fb9654
title: "API ゲートウェイの移行: Mule Runtime の設定"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/mule-runtime/4.4/migration-api-gateways-runtime-config.md
canonical_url: https://docs.mulesoft.com/jp/mule-runtime/4.4/migration-api-gateways-runtime-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d8e77879616e64c07f73e0636273969a733c3ea06e7fab90d034a740ff52fb7c
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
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

[API ゲートウェイの移行](https://docs.mulesoft.com/jp/mule-runtime/4.4/migration-api-gateways)

[API ゲートウェイの移行: Autodiscovery](https://docs.mulesoft.com/jp/mule-runtime/4.4/migration-api-gateways-autodiscovery)

[API ゲートウェイの移行: ポリシー](https://docs.mulesoft.com/jp/mule-runtime/4.4/migration-api-gateways-policies)
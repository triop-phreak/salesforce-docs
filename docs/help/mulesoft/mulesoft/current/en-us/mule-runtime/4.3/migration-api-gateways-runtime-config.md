---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6a7c13d19714da6f7864c174ce3c7ceef5823378d6e12da3e7f6cfce05b913b2
title: "Migrating API Gateways: Mule Runtime Configuration"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.3/migration-api-gateways-runtime-config.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.3/migration-api-gateways-runtime-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d1acfb498c5fb8de5387c07c2f04308d59e0a26c6ddaebd452234e84ca251aa7
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.3"
latest: false
---
---
product: Mule Runtime
version: 4.3
---

# Migrating API Gateways: Mule Runtime Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configuration properties for API Gateway Runtime changed in Mule 4.

These properties have to be defined in the `wrapper.conf` for Mule 3 to work as API Gateway:

```text
-M-Danypoint.platform.client_id=clientId
-M-Danypoint.platform.client_secret=clientSecret
-M-Danypoint.platform.platform_base_uri=https://anypoint.mulesoft.com/apiplatform
-M-Danypoint.platform.coreservice_base_uri=https://anypoint.mulesoft.com/accounts
-M-Danypoint.platform.contracts_base_uri=https://anypoint.mulesoft.com/apigateway/ccs
-M-Danypoint.platform.analytics_base_uri=https://analytics-ingest.anypoint.mulesoft.com
```

Starting from Mule 4, these properties have to be defined in the `wrapper.conf` in order to work as
an API Gateway:

```text
-M-Danypoint.platform.client_id=clientId
-M-Danypoint.platform.client_secret=clientSecret
-M-Danypoint.platform.base_uri=https://anypoint.mulesoft.com
-M-Danypoint.platform.analytics_base_uri=https://analytics-ingest.anypoint.mulesoft.com
```

## See Also

[Migrating API Gateways](https://docs.mulesoft.com/mule-runtime/4.3/migration-api-gateways)

[Migrating API Gateways: Autodiscovery](https://docs.mulesoft.com/mule-runtime/4.3/migration-api-gateways-autodiscovery)

[Migrating API Gateways: Policies](https://docs.mulesoft.com/mule-runtime/4.3/migration-api-gateways-policies)

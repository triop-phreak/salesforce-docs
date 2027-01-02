---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e7818599a69229a73683bcee062a18e7b95953bfc0cc3965842aba74b4d2507
title: "Migrating API Gateways: Mule Runtime Configuration"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.4/migration-api-gateways-runtime-config.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.4/migration-api-gateways-runtime-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2a9b3e35c38b79863ae0b7cf24d8c2dbbcc98f5033246fedc6a81ebb8c15149d
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
---
product: Mule Runtime
version: 4.4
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

[Migrating API Gateways](https://docs.mulesoft.com/mule-runtime/4.4/migration-api-gateways)

[Migrating API Gateways: Autodiscovery](https://docs.mulesoft.com/mule-runtime/4.4/migration-api-gateways-autodiscovery)

[Migrating API Gateways: Policies](https://docs.mulesoft.com/mule-runtime/4.4/migration-api-gateways-policies)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 11ff7467dfb07ab30759263f540b25ddca84e0ccd4069a4e8c83b44edd666263
title: "Use Case 4: Non-Organization-Owned API Exposed to a Non-Organization-Owned API Consumer"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/gateway-architecture-uc4.md
canonical_url: https://docs.mulesoft.com/gateway/latest/gateway-architecture-uc4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ce714e5cf5235ed4b6a393f1c935bee2db1d4b9d51734378316dfeebb62629bc
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
---

# Use Case 4: Non-Organization-Owned API Exposed to a Non-Organization-Owned API Consumer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use case four has one pattern that supports the scenario in which a non-organization API is exposed
to a non-organization API consumer.

## Pattern 9: Non-Organization External API exposed to a Non-Organization External Consumer

In pattern nine, Omni Gateway acts as an intermediary between two external entities; for example,
when an external customer consumes a travel information service offered by an external airline.

![Omni Gateway acts as an intermediary between an external application and external API](/mulesoft/current/en-us/gateway/latest/_images/ad-uc-1-p-4.png)

The following diagram shows the physical implementation of a scenario in which a non-organization
external API is exposed to a non-organization external consumer on Kubernetes. The diagram assumes
that the firewall terminates the incoming external mTLS connection.

![A detailed view of pattern nine, which contains the necessary services to support Omni Gateway](/mulesoft/current/en-us/gateway/latest/_images/ad-uc-4-p-9-physical.png)

## See Also

- [Use Case 1: Organization-Owned API Exposed to an Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/latest/gateway-architecture-uc1)

- [Use Case 2: Organization-Owned API Exposed to a Non-Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/latest/gateway-architecture-uc2)

- [Use Case 3: Non-Organization-Owned API Exposed to an Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/latest/gateway-architecture-uc3)

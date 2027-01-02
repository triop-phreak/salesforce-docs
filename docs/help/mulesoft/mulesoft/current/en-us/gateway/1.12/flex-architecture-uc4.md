---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dbd4b949d39d3a817a4f948e9ab68e37757831aafaa90ba66b236da6256a0f53
title: "Use Case 4: Non-Organization-Owned API Exposed to a Non-Organization-Owned API Consumer"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/flex-architecture-uc4.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/flex-architecture-uc4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d3a1f58ec8c1d487ed9d71473c7aa60407a9c2a4124b921d477018f42a00aaff
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.12"
latest: false
---
---
product: Omni Gateway
version: 1.12
---

# Use Case 4: Non-Organization-Owned API Exposed to a Non-Organization-Owned API Consumer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use case four has one pattern that supports the scenario in which a non-organization API is exposed
to a non-organization API consumer.

## Pattern 9: Non-Organization External API exposed to a Non-Organization External Consumer

In pattern nine, Flex Gateway acts as an intermediary between two external entities; for example,
when an external customer consumes a travel information service offered by an external airline.

![Flex Gateway acts as an intermediary between an external application and external API](/mulesoft/current/en-us/gateway/1.12/_images/ad-uc-1-p-4.png)

The following diagram shows the physical implementation of a scenario in which a non-organization
external API is exposed to a non-organization external consumer on Kubernetes. The diagram assumes
that the firewall terminates the incoming external mTLS connection.

![A detailed view of pattern nine, which contains the necessary services to support Flex Gateway](/mulesoft/current/en-us/gateway/1.12/_images/ad-uc-4-p-9-physical.png)

## See Also

- [Use Case 1: Organization-Owned API Exposed to an Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/1.12/flex-architecture-uc1)

- [Use Case 2: Organization-Owned API Exposed to a Non-Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/1.12/flex-architecture-uc2)

- [Use Case 3: Non-Organization-Owned API Exposed to an Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/1.12/flex-architecture-uc3)

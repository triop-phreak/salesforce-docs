---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 412be9ac5f188b4e2a2c0e77b038ac0bde4100be84e48d10cfec31374939008c
title: "Use Case 4: Non-Organization-Owned API Exposed to a Non-Organization-Owned API Consumer"
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.9/flex-architecture-uc4.md
canonical_url: https://docs.mulesoft.com/gateway/1.9/flex-architecture-uc4
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 874cba654fbdf0bf3565e6c3ef09a90c81ade1f25838260b0be2527c6b74a7e0
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
---
product: Omni Gateway
version: 1.9
---

# Use Case 4: Non-Organization-Owned API Exposed to a Non-Organization-Owned API Consumer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use case four has one pattern that supports the scenario in which a non-organization API is exposed
to a non-organization API consumer.

## Pattern 9: Non-Organization External API exposed to a Non-Organization External Consumer

In pattern nine, Flex Gateway acts as an intermediary between two external entities; for example,
when an external customer consumes a travel information service offered by an external airline.

![Flex Gateway acts as an intermediary between an external application and external API](/mulesoft/current/en-us/gateway/1.9/_images/ad-uc-1-p-4.png)

The following diagram shows the physical implementation of a scenario in which a non-organization
external API is exposed to a non-organization external consumer on Kubernetes. The diagram assumes
that the firewall terminates the incoming external mTLS connection.

![A detailed view of pattern nine, which contains the necessary services to support Flex Gateway](/mulesoft/current/en-us/gateway/1.9/_images/ad-uc-4-p-9-physical.png)

## See Also

- [Use Case 1: Organization-Owned API Exposed to an Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/1.9/flex-architecture-uc1)

- [Use Case 2: Organization-Owned API Exposed to a Non-Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/1.9/flex-architecture-uc2)

- [Use Case 3: Non-Organization-Owned API Exposed to an Organization-Owned API Consumer](https://docs.mulesoft.com/gateway/1.9/flex-architecture-uc3)

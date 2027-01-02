---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b65b713de0bdd364c54ab952195913b85ea501167b7e1dc453e7bc3fa6dbd3a3
title: Securing Omni Gateway Instances with Policies
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/gateway-secure-apis.md
canonical_url: https://docs.mulesoft.com/gateway/latest/gateway-secure-apis
source_site: docs.mulesoft.com
content_type: documentation
content_hash: adbe87aea36a384c1cededcbd43ef1f6aa179bbb0f1f052fb58155e19d91806c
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

# Securing Omni Gateway Instances with Policies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Policies enforce rules when Omni Gateway processes requests, enabling you to secure and govern your
Omni Gateway API, agent, and tool instances.

MuleSoft provides policies that you can apply to your instances via Anypoint Platform or declarative
configuration files. The provided policies include rate limiting, caching, authentication,
authorization, threat protection, monitoring, logging. For more information about MuleSoft-provided
policies, see the [Inbound Policies Directory](https://docs.mulesoft.com/gateway/latest/policies-included-directory) and
[Outbound Policies Directory](https://docs.mulesoft.com/gateway/latest/policies-outbound-directory).

To extend existing functionality or define new functionality, create custom policies based on your
specific business requirements. For information about creating custom policies, see
[Omni Gateway Policy Development Kit (PDK) Overview](https://docs.mulesoft.com/pdk/latest/policies-pdk-overview).

Automated policies enable your instances to comply with common security and logging requirements by
automatically applying the same set of policies to all instances running in Omni Gateway. See
[Automated Policies](https://docs.mulesoft.com/gateway/latest/policies-automated-overview) for more information.

To apply a policy for Managed Omni Gateway or Connected Mode, see
[Applying Policies for Managed Omni Gateways and Connected Mode](https://docs.mulesoft.com/gateway/latest/gateway-secure-conn).

To apply a policy in Local Mode, see [Applying Policies in Local Mode](https://docs.mulesoft.com/gateway/latest/gateway-secure-local).

For information about policy reordering, see [Ordering Policies](https://docs.mulesoft.com/gateway/latest/policies-reorder).

For information about DataWeave support, see
[DataWeave Support in Omni Gateway Policies](https://docs.mulesoft.com/gateway/latest/policies-dataweave-support).

## See Also

- [Omni Gateway Overview](https://docs.mulesoft.com/gateway/latest/)

- [Getting Started with Omni Gateway](https://docs.mulesoft.com/gateway/latest/gateway-getting-started-overview)

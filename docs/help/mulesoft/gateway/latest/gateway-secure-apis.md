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
policies, see the [Inbound Policies Directory](policies-included-directory) and
[Outbound Policies Directory](policies-outbound-directory).

To extend existing functionality or define new functionality, create custom policies based on your
specific business requirements. For information about creating custom policies, see
[Omni Gateway Policy Development Kit (PDK) Overview](../../pdk/latest/policies-pdk-overview).

Automated policies enable your instances to comply with common security and logging requirements by
automatically applying the same set of policies to all instances running in Omni Gateway. See
[Automated Policies](policies-automated-overview) for more information.

To apply a policy for Managed Omni Gateway or Connected Mode, see
[Applying Policies for Managed Omni Gateways and Connected Mode](gateway-secure-conn).

To apply a policy in Local Mode, see [Applying Policies in Local Mode](gateway-secure-local).

For information about policy reordering, see [Ordering Policies](policies-reorder).

For information about DataWeave support, see
[DataWeave Support in Omni Gateway Policies](policies-dataweave-support).

## See Also

- [Omni Gateway Overview](./)

- [Getting Started with Omni Gateway](gateway-getting-started-overview)

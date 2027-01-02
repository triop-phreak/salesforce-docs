---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5dad82eaef9b1350140aabe76704e7aa11946a9358fc61d9afddfb02a5497812
title: Migrate from CloudHub to CloudHub 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-migration-overview.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-migration-overview
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c7e4616364740e7bac6a3a925938696c324875784182496d976a18c3587ceec6
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Migrate from CloudHub to CloudHub 2.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Migrate CloudHub applications and infrastructure to CloudHub 2.0. Review the platform differences,
choose a migration path, and complete each step in order.

## Migration Journey Overview

Migrate from CloudHub to CloudHub 2.0 in these five steps.

1.  [Plan the Migration](https://docs.mulesoft.com/cloudhub-2/ch2-migration-plan). Audit apps, assess entitlements, estimate timelines,
    and choose a migration strategy.

2.  [Prepare Infrastructure](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure). Create a private space or upgrade an
    eligible VPC, then configure network connectivity.

3.  [Migrate Applications](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps). Update app code, deploy to CloudHub 2.0, and
    configure app properties.

4.  [Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate). Switch traffic gradually, monitor for
    issues, and complete DNS cutover.

5.  [Finalize and Decommission](https://docs.mulesoft.com/cloudhub-2/ch2-migration-finalize). Decommission CloudHub resources and release
    entitlements.

## Choose Your Migration Path

Choose the path that fits your infrastructure.

- Create a new private space if your VPC doesn’t meet upgrade eligibility requirements or if
  CloudHub 2.0 needs a different CIDR block.

- Upgrade your VPC to a private space if it meets the eligibility requirements and you need to
  retain the existing CIDR block and infrastructure configuration.

> [!IMPORTANT] Private spaces created by the VPC upgrade tool don’t support inbound Private Link. If
> you require inbound Private Link, create a new private space instead.

For eligibility criteria and help choosing a migration path, see
[Determine Your Migration Path](https://docs.mulesoft.com/cloudhub-2/ch2-migration-plan#determine-your-migration-path). For setup
procedures for each path, see [Prepare Infrastructure](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure).

## Assess Migration Impacts

Before planning your migration, review the differences that can require infrastructure or
application changes.

- Infrastructure and networking: private spaces, connectivity, firewall rules, static IP addresses,
  load balancing, domains, and TLS.

- Traffic routing: DLB mapping rules, ingress endpoints and paths, certificates, access-control
  rules, and traffic switching behavior.

- App deployment: Mule runtime compatibility, deployment configuration, app properties,
  worker-to-replica sizing, clustering, and alerts.

- App behavior: persistent VM queues, logging, internal app communication, injected HTTP headers,
  and connection timeout behavior.

For the complete CloudHub and CloudHub 2.0 comparison, including DLB-to-ingress migration
considerations, see [Compare CloudHub and CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-migration-comparison).

## See Also

- [Compare CloudHub and CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-migration-comparison)

- [Step 1: Plan the Migration](https://docs.mulesoft.com/cloudhub-2/ch2-migration-plan)

- [Step 2: Prepare Infrastructure](https://docs.mulesoft.com/cloudhub-2/ch2-migration-infrastructure)

- [Step 3: Migrate Applications](https://docs.mulesoft.com/cloudhub-2/ch2-migration-apps)

- [Step 4: Validate and Switch Traffic](https://docs.mulesoft.com/cloudhub-2/ch2-migration-validate)

- [Step 5: Finalize and Decommission](https://docs.mulesoft.com/cloudhub-2/ch2-migration-finalize)

- [Troubleshoot Migration Issues](https://docs.mulesoft.com/cloudhub-2/ch2-migration-troubleshoot)

[Compare CloudHub and CloudHub 2.0](https://docs.mulesoft.com/cloudhub-2/ch2-migration-comparison)

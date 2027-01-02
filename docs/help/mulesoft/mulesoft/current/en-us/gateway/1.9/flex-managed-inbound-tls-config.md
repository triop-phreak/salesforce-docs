---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3627f25662eeac026c768d4629e28e3ca7b2cf0f14efe4b0554680eef08be8ec
title: Configuring Inbound TLS for Managed Flex Gateway
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.9/flex-managed-inbound-tls-config.md
canonical_url: https://docs.mulesoft.com/gateway/1.9/flex-managed-inbound-tls-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6e6fdb086af1ac701f1bc8c6c6fad1cdeadce7a45d82557ba704913eedd2d923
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

# Configuring Inbound TLS for Managed Flex Gateway

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

For Managed Flex Gateway deployed on CloudHub 2.0, the CloudHub 2.0 private space manages the
inbound TLS.

To configure a TLS context for the private space you’re deploying your Managed Flex Gateway to, see
[Configuring Domains and Certificates (TLS Context) for a Private Space](https://docs.mulesoft.com/cloudhub-2/ps-config-domains).

Configuring a TLS context for your private space means all APIs deployed to Managed Flex Gateways in
the private space are HTTPS and secure.

To configure outbound TLS context, see
[Configuring Outbound TLS for Managed Flex Gateway](https://docs.mulesoft.com/gateway/1.9/flex-managed-outbound-tls-config).

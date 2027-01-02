---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b146b96a38b15d3082777a35ca761e6c8d1805ea71fa5b904c1e90e226854650
title: Anypoint VPN Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gov-cloud/gov-cloud-anypoint-vpn.md
canonical_url: https://docs.mulesoft.com/gov-cloud/gov-cloud-anypoint-vpn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 05f2a5ebe360e8a007ca3847889770522be90aca47f5e674285746f51d3688ee
description: MuleSoft Documentation Site
products:
  - MuleSoft Government Cloud
latest: true
---
---
product: MuleSoft Government Cloud
---

# Anypoint VPN Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use [Anypoint VPN](https://docs.mulesoft.com/cloudhub/vpn-about) to create a secure connection between your MuleSoft
Government Cloud deployment environment inside a Virtual Private Cloud (VPC) and your on-premises
network. You can create multiple site-to-site VPNs if required.

## Government Cloud IPsec Settings

Anypoint VPN supports the following IPsec settings in the Government Cloud environment:

- IKE version 1

- IKE version 2 for route-based VPNs only

- AES 128 or 256-bit encryption operating in the CBC and GCM

- SHA-2 (256, 384, 512) hashing

- Diffie-Hellman Phase 1 groups 14-21

- Diffie-Hellman Phase 2 groups 14-21

- Timeouts for IKEv1

  - IKE (Phase 1) Lifetime: 28800 seconds (8 hours)

  - IPsec (Phase 2) Lifetime: 3600 seconds (1 hour)

- Timeouts for IKEv2

  - IKE (Phase 1) Lifetime: 28000 seconds (7 hours and 50 minutes)

  - IPsec (Phase 2) Lifetime: 3000 seconds (50 minutes)

## See Also

- [Anypoint VPN](https://docs.mulesoft.com/cloudhub/vpn-about)

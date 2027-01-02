---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8d003bc6a7bc35439d996311cbc87a3bc34cc2491a7da51b7dafcb2840c7dd58
title: Shared Spaces
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ch2-shared-space-about.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ch2-shared-space-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5fde6c4a94e7c771d211b871d56f65627dcf1eae2a46d12bb41c9120fd3dce66
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Shared Spaces

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

A _shared space_ is an elastic cloud of resources that includes Mule instances running in a
multi-tenant environment. CloudHub 2.0 provides one shared space in each supported
[region](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#private-network-region), to which you deploy your integration
applications.

Deploying to a shared space requires no setup or maintenance of the underlying infrastructure.

You can deploy apps to the shared space in a region if:

- You don’t require isolation from the public cloud.

- Your apps don’t need to connect to an on-premises data center.

- Your apps can use the `cloudhub.io` domain name (rather than a vanity domain name).

- You don’t need to configure custom certificates.

Any of the following features and functionality requires a private space:

- Single-tenancy for your apps

- Network connection (VPN or transit gateway attachment) to a data center

- Vanity domain names

- Custom certificates

- Private endpoints

- Static application source IP addresses

## See Also

- [Private Spaces](https://docs.mulesoft.com/cloudhub-2/ch2-private-space-about)

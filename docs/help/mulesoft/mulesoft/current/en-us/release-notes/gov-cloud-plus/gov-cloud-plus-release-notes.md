---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4939eb70ad0c39337f91f126b641a20d45c2db46833f4bc4519e37c7fb76f48b
title: MuleSoft Government Cloud Plus Release Notes
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/gov-cloud-plus/gov-cloud-plus-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/gov-cloud-plus/gov-cloud-plus-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 921d60caf7d68b34d4381b234a2bb674e5ef0feae9565629a679dd7508facd5b
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
---

# MuleSoft Government Cloud Plus Release Notes

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

These release notes describe updates to MuleSoft Anypoint Platform on Salesforce Government Cloud
Plus (MuleSoft Government Cloud Plus) from its initial availability on October 26, 2026.

## October 27, 2026

### What’s New

- MuleSoft Anypoint Platform on Salesforce Government Cloud Plus (MuleSoft Government Cloud Plus) is
  now generally available as a US public-sector Hyperforce control plane for Anypoint Platform.

  MuleSoft Government Cloud Plus and [MuleSoft Government Cloud](https://docs.mulesoft.com/gov-cloud/) are distinct
  cloud platforms with different authorization boundaries, infrastructure, and feature sets.

  Key capabilities in this release:

  - Mule runtime engine  
    Supports both LTS and Edge release channels.

  - Anypoint Omni Gateway  
    Versions 1.13.0 and later are supported.

  - CloudHub 2.0 Private Space

    - Private Spaces are available.

    - Shared Spaces aren’t supported.

    - End-to-end cryptographic encryption is enabled by default.

    - External load balancers aren’t available. All external inbound and outbound traffic requires
      transit networking (IPSec VPN, AWS Transit Gateway, or AWS PrivateLink).

  - Connectors  
    Only connectors tagged `fips-140-3-verified` in Anypoint Exchange are supported.

    For the full list of supported features, see
    [Features Supported on Hyperforce](https://docs.mulesoft.com/hyperforce/#features-supported-on-hyperforce).

    For more information, see [MuleSoft Government Cloud Plus](https://docs.mulesoft.com/govcloud-plus/).

## See Also

- [MuleSoft Government Cloud Plus](https://docs.mulesoft.com/govcloud-plus/)

- [Features Supported on Hyperforce](https://docs.mulesoft.com/hyperforce/#features-supported-on-hyperforce)

- [Known Issues](https://help.salesforce.com/s/issues)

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

  MuleSoft Government Cloud Plus and [MuleSoft Government Cloud](../../gov-cloud/) are distinct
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
    [Features Supported on Hyperforce](../../hyperforce/#features-supported-on-hyperforce).

    For more information, see [MuleSoft Government Cloud Plus](../../govcloud-plus/).

## See Also

- [MuleSoft Government Cloud Plus](../../govcloud-plus/)

- [Features Supported on Hyperforce](../../hyperforce/#features-supported-on-hyperforce)

- [Known Issues](https://help.salesforce.com/s/issues)

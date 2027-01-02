---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: eb76abf56bcd58ff1929ccedeb5a1abd922450b0bdb335edb0a49dcf3b3f7702
title: MuleSoft Government Cloud Plus Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gov-cloud-plus/gov-cloud-plus-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gov-cloud-plus/gov-cloud-plus-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 875de2df63c37d187f83804fb22a9f7425f653c260d84a75fdbe5148542bfaff
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MuleSoft Government Cloud Plus Release Notes

These release notes describe updates to MuleSoft Anypoint Platform on Salesforce Government Cloud Plus (MuleSoft Government Cloud Plus) from its initial availability on October 26, 2026.

## [](#october-2026)October 27, 2026

### What’s New

- MuleSoft Anypoint Platform on Salesforce Government Cloud Plus (MuleSoft Government Cloud Plus) is now generally available as a US public-sector Hyperforce control plane for Anypoint Platform.
    
    MuleSoft Government Cloud Plus and [MuleSoft Government Cloud](https://docs.mulesoft.com/jp/gov-cloud/) are distinct cloud platforms with different authorization boundaries, infrastructure, and feature sets.
    
    Key capabilities in this release:
    
    - Mule runtime engine  
        Supports both LTS and Edge release channels.
    - Anypoint Omni Gateway  
        Versions 1.13.0 and later are supported.
    - CloudHub 2.0 Private Space
        
        - Private Spaces are available.
        - Shared Spaces aren’t supported.
        - End-to-end cryptographic encryption is enabled by default.
        - External load balancers aren’t available. All external inbound and outbound traffic requires transit networking (IPSec VPN, AWS Transit Gateway, or AWS PrivateLink).
    - Connectors  
        Only connectors tagged `fips-140-3-verified` in Anypoint Exchange are supported.
        
        For the full list of supported features, see [Features Supported on Hyperforce](https://docs.mulesoft.com/hyperforce/#features-supported-on-hyperforce).
        
        For more information, see [MuleSoft Government Cloud Plus](https://docs.mulesoft.com/govcloud-plus/).

## [](#see-also)See Also

- [MuleSoft Government Cloud Plus](https://docs.mulesoft.com/govcloud-plus/)
- [Features Supported on Hyperforce](https://docs.mulesoft.com/hyperforce/#features-supported-on-hyperforce)
- [Known Issues](https://help.salesforce.com/s/issues)
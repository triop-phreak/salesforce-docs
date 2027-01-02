---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e77ede2da5694cae9cf1a6645b169c51420bf536a58810edc9e03e02a6a137d1
title: MuleSoft Government Cloud Release Notes
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gov-cloud/gov-cloud-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gov-cloud/gov-cloud-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0bfbc3b0bacd9abdb5927a0924871367afa14ea5121deac14ce499f8dad1df04
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# MuleSoft Government Cloud Release Notes

These release notes describe updates to MuleSoft Government Cloud as from January 10, 2024.

## [](#june-19-2026)June 19, 2026

### What’s New

- MuleSoft Government Cloud now supports FIPS 140-3 compliance for Mule runtime engine 4.9.
    
    FIPS 140-3 replaces FIPS 140-2 as the supported cryptographic standard in Government Cloud. This update introduces support for Bouncy Castle 2.0.0 as the certified security provider, requires Java 17 or later, and mandates BCFKS keystore format and TLS 1.2 or TLS 1.3.
    
    For migration steps and configuration details, see [FIPS 140-3 Compliance Support](#gov-cloud::gov-cloud-fips-140-3-support.adoc).

## [](#april-8-2025)April 8, 2025

### What’s New

- MuleSoft Government Cloud now supports Mule runtime engine version 4.9.3.

## [](#may-8-2024)May 8, 2024

### What’s New

- MuleSoft Government Cloud now supports Java 17.
    
    For more information, visit [Java Support](https://docs.mulesoft.com/jp/general/java-support).

## [](#march-12-2024)March 12, 2024

### What’s New

- MuleSoft Government Cloud now supports Mule runtime engine version 4.6.
    
    The March CloudHub 1.0 release introduces patches for Runtime versions 4.3.0 and 4.4.0 and Runtime 4.6. This update is a breaking change as it enforces compliance with FIPS 140-2 on runtime versions 4.6, 4.4, and 4.3 for CloudHub applications within the MuleSoft Government Cloud.
    
    For more details about the impact of this update, check this article:
    
    - [GovCloud - March 2024 - Updates on FIPS Enforcement.](https://help.salesforce.com/s/articleView?id=001186489&type=1)

## [](#january-10-2024)January 10, 2024

### What’s New

- Trusted domains allowlisting is now available in MuleSoft Government Cloud.
    
    For more information, visit [Allowing Trusted Domains for API Platform Proxies](https://docs.mulesoft.com/jp/gov-cloud/gov-cloud-security#allowing-trusted-domains-for-api-platform-proxies).

## [](#see-also)See Also

- [Known Issues](https://help.salesforce.com/s/issues)
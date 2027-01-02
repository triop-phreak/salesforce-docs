---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 02b5a5fb5efc13122ea12ddea87df6f31c641d3370c8959f613833a4a42a15b3
title: OpenID Connect OAuth 2.0 Token Enforcement
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gateway/policies/openid-token-enforcement-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gateway/policies/openid-token-enforcement-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bb82dc34561dd4c948bca6314617e2a4b48d57383b2a4ae2e9fffa6b202424c1
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# OpenID Connect OAuth 2.0 Token Enforcement

The OpenID Connect OAuth 2.0 Token Enforcement policy allows access only to authorized client applications.

For configuration details, see [OpenID Connect OAuth 2.0 Token Enforcement Policy](https://docs.mulesoft.com/gateway/latest/policies-included-openid-token-enforcement).

## [](#september-2-2026)September 2, 2026

### What’s New

- The **Validated Token TTL** (`maxFederationExpirationTime`) and **Maximum Cache Entries** (`maxCacheSize`) settings are now exposed in Connected Mode, so you can control how long validated tokens are cached and how many are stored from the policy configuration.
    
    See [OpenID Connect OAuth 2.0 Token Enforcement Policy](https://docs.mulesoft.com/gateway/latest/policies-included-openid-token-enforcement).
- OpenID Connect OAuth 2.0 Token Enforcement policy implementation version 1.5.0 is now supported by Omni Gateway.
- OpenID Connect OAuth 2.0 Token Enforcement policy definition version 0.11.0 is now supported by Omni Gateway.

## [](#february-27-2025)February 27, 2025

### What’s New

- OpenID Connect OAuth 2.0 Token Enforcement policy implementation version 0.9.0 is now supported by Omni Gateway.
- OpenID Connect OAuth 2.0 Token Enforcement policy definition version 0.9.0 is now supported by Omni Gateway.
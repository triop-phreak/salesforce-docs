---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3e625dad2de631d7c3250d53ea8081409c6f53c127bf9ec1c62788bb413ab537
title: Credential Injection OAuth 2.0
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gateway/policies/outbound-oauth-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gateway/policies/outbound-oauth-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 96cceff093abb5778daf913b2ff455234565882a4f430bb04ecfa03938c92f0f
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Credential Injection OAuth 2.0

The Credential Injection OAuth 2.0 policy injects an OAuth 2.0 authorization header into outgoing requests.

For configuration details, see [Credential Injection OAuth 2.0 Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth).

## [](#september-2-2026)September 2, 2026

### What’s New

- The policy now supports adding custom parameters, such as `audience`, to the OAuth 2.0 token request body. Each parameter has a `name` and a `value`, where the `value` can be a static string or a DataWeave expression.
- Credential Injection OAuth 2.0 policy implementation version 1.2.1 is now supported by Omni Gateway.
- Credential Injection OAuth 2.0 policy definition version 1.2.1 is now supported by Omni Gateway.

## [](#november-20-2025)November 20, 2025

### What’s New

- Credential Injection OAuth 2.0 policy implementation version 1.2.0 is now supported by Omni Gateway.
- Credential Injection OAuth 2.0 policy definition version 1.2.0 is now supported by Omni Gateway.
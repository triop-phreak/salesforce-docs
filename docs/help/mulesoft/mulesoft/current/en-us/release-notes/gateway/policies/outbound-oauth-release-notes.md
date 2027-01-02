---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7d1c4a571f4704e95711157aacc12903b711b56729a9348ba21f9af9d3381554
title: Credential Injection OAuth 2.0
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/gateway/policies/outbound-oauth-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/gateway/policies/outbound-oauth-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 709b0747661836301e539b3ade44ad9a562b92c4b41bc66d21a712f5f42170ec
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: release notes, omni gateway, policies, outbound oauth
---

# Credential Injection OAuth 2.0

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Credential Injection OAuth 2.0 policy injects an OAuth 2.0 authorization header into outgoing
requests.

For configuration details, see
[Credential Injection OAuth 2.0 Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-oauth).

## September 2, 2026

### What’s New

- The policy now supports adding custom parameters, such as `audience`, to the OAuth 2.0 token
  request body. Each parameter has a `name` and a `value`, where the `value` can be a static string
  or a DataWeave expression.

- Credential Injection OAuth 2.0 policy implementation version 1.2.1 is now supported by Omni
  Gateway.

- Credential Injection OAuth 2.0 policy definition version 1.2.1 is now supported by Omni Gateway.

## November 20, 2025

### What’s New

- Credential Injection OAuth 2.0 policy implementation version 1.2.0 is now supported by Omni
  Gateway.

- Credential Injection OAuth 2.0 policy definition version 1.2.0 is now supported by Omni Gateway.

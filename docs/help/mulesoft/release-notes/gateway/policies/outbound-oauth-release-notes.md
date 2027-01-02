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
[Credential Injection OAuth 2.0 Policy](../../../gateway/latest/policies-outbound-oauth).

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

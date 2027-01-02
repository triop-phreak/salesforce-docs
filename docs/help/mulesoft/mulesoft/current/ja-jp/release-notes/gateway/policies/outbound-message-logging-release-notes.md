---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4ead0a7d861637911dc703d0c0c5a8c5e9dbb20f3994a726fafdfdb4d5b9d668
title: Outbound Message Logging
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gateway/policies/outbound-message-logging-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gateway/policies/outbound-message-logging-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7c9bc4b74b6c50812ecfdce2aa805f7e57c0d4cd59000ecc8468864c41d0430a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Outbound Message Logging

The Outbound Message Logging policy logs custom messages from outbound requests sent to upstream services, responses from upstream services, or information from other outbound policies applied to the same upstream service.

For configuration details, see [Outbound Message Logging Policy](https://docs.mulesoft.com/gateway/latest/policies-outbound-message-logging).

## [](#december-11-2026)December 11, 2026

### What’s New

- The policy now supports data masking to detect and mask personally identifiable information (PII), such as email addresses, in log messages before they are written. You can select built-in PII types (Email, US SSN, Credit Card, and Phone Number) or add custom regular expressions. Request and response bodies are forwarded to the upstream service unchanged.
- Outbound Message Logging policy implementation version 1.3.1 is now supported by Omni Gateway.
- Outbound Message Logging policy definition version 2.1.1 is now supported by Omni Gateway.

## [](#september-2-2026)September 2, 2026

### What’s New

- The policy now supports data masking to detect and mask personally identifiable information (PII), such as email addresses, in log messages before they are written. You can select built-in PII types (Email, US SSN, Credit Card, and Phone Number) or add custom regex patterns. Request and response bodies are forwarded to the upstream service unchanged.
- Outbound Message Logging policy implementation version 1.3.0 is now supported by Omni Gateway.
- Outbound Message Logging policy definition version 2.1.0 is now supported by Omni Gateway.

## [](#february-24-2025)February 24, 2025

### What’s New

- Outbound Message Logging policy implementation version 1.2.1 is now supported by Omni Gateway.
- Outbound Message Logging policy definition version 2.0.2 is now supported by Omni Gateway.
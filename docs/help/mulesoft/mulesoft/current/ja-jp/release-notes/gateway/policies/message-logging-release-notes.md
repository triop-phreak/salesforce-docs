---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3d725e850ec6cb68f5d49757d8a59f3bd1b32ceafd84fdc8e9a9d719f5002bc8
title: Message Logging
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/release-notes/gateway/policies/message-logging-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/release-notes/gateway/policies/message-logging-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c4ec8f34e92e30a71b617281417398a7e8de3bfa3c37ed7288d256231ee09567
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
# Message Logging

The Message Logging policy logs custom messages using information from incoming requests, responses from the backend, or information from other policies applied to the same API endpoint.

For configuration details, see [Message Logging Policy](https://docs.mulesoft.com/gateway/latest/policies-included-message-logging).

## [](#december-11-2026)December 11, 2026

### What’s New

- The policy now supports data masking to detect and mask personally identifiable information (PII), such as email addresses, in log messages before they are written. You can select built-in PII types (Email, US SSN, Credit Card, and Phone Number) or add custom regular expressions. Request and response bodies are forwarded to the upstream service unchanged.
- Message Logging policy implementation version 1.3.1 is now supported by Omni Gateway.
- Message Logging policy definition version 2.1.1 is now supported by Omni Gateway.

## [](#october-1-2026)October 1, 2026

### What’s New

- Message Logging policy definition version 2.0.3 is now supported by Omni Gateway.
- This release updates policy metadata only. There’s no functional change.

## [](#september-2-2026)September 2, 2026

### What’s New

- The policy now supports data masking to detect and mask personally identifiable information (PII), such as email addresses, in log messages before they are written. You can select built-in PII types (Email, US SSN, Credit Card, and Phone Number) or add custom regex patterns. Request and response bodies are forwarded to the upstream service unchanged.
- Message Logging policy implementation version 1.3.0 is now supported by Omni Gateway.
- Message Logging policy definition version 2.1.0 is now supported by Omni Gateway.

## [](#february-27-2025)February 27, 2025

### What’s New

- Message Logging policy implementation version 1.2.1 is now supported by Omni Gateway.
- Message Logging policy definition version 2.0.1 is now supported by Omni Gateway.
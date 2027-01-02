---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cef996f72d5aabbe86f400ed21f35475e7789118b8351699c79c868abdd217e1
title: Message Logging
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/release-notes/gateway/policies/message-logging-release-notes.md
canonical_url: https://docs.mulesoft.com/release-notes/gateway/policies/message-logging-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 33b2bf6ea0d4644afb9122360c71a8f9008830d7f64a6ab371359ca3a7f2ce6a
description: MuleSoft Documentation Site
products:
  - Release Notes
latest: true
---
---
product: Release Notes
version: master
keywords: release notes, omni gateway, policies, message logging
---

# Message Logging

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Message Logging policy logs custom messages using information from incoming requests, responses
from the backend, or information from other policies applied to the same API endpoint.

For configuration details, see
[Message Logging Policy](https://docs.mulesoft.com/gateway/latest/policies-included-message-logging).

## December 11, 2026

### What’s New

- The policy now supports data masking to detect and mask personally identifiable information (PII),
  such as email addresses, in log messages before they are written. You can select built-in PII
  types (Email, US SSN, Credit Card, and Phone Number) or add custom regular expressions. Request
  and response bodies are forwarded to the upstream service unchanged.

- Message Logging policy implementation version 1.3.1 is now supported by Omni Gateway.

- Message Logging policy definition version 2.1.1 is now supported by Omni Gateway.

## October 1, 2026

### What’s New

- Message Logging policy definition version 2.0.3 is now supported by Omni Gateway.

- This release updates policy metadata only. There’s no functional change.

## September 2, 2026

### What’s New

- The policy now supports data masking to detect and mask personally identifiable information (PII),
  such as email addresses, in log messages before they are written. You can select built-in PII
  types (Email, US SSN, Credit Card, and Phone Number) or add custom regex patterns. Request and
  response bodies are forwarded to the upstream service unchanged.

- Message Logging policy implementation version 1.3.0 is now supported by Omni Gateway.

- Message Logging policy definition version 2.1.0 is now supported by Omni Gateway.

## February 27, 2025

### What’s New

- Message Logging policy implementation version 1.2.1 is now supported by Omni Gateway.

- Message Logging policy definition version 2.0.1 is now supported by Omni Gateway.

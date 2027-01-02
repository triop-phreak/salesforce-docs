---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aee43cc83b1d7ec313ea838f2e15d58b7a9aa61a358079941116a35901c36f6a
title: AgentforceUIApiRecordTypeInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/agentforce-ui-api-record-type-info-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-ui-api-record-type-info-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 457788764d85538d4648db8c74819c3f8f6c137993032bde59b5746481f9d5f4
products:
  - Agentforce
---
# AgentforceUIApiRecordTypeInfo

## Overview

A data structure that represents record type information from the UI API in Agentforce conversations. It provides metadata about record types including availability, mapping, and identification information.

## Declaration

```swift
struct AgentforceUIAPIRecordTypeInfo
```

## Properties

| Property                   | Type      | Description                                     |
| -------------------------- | --------- | ----------------------------------------------- |
| `available`                | `Bool`    | Whether the record type is available            |
| `defaultRecordTypeMapping` | `Bool`    | Whether this is the default record type mapping |
| `master`                   | `Bool`    | Whether this is the master record type          |
| `name`                     | `String`  | The name of the record type                     |
| `recordTypeId`             | `String?` | The unique identifier of the record type        |

## Methods

| Method                                                               | Signature                                                                                                        | Description                                                      |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| `init(available:defaultRecordTypeMapping:master:name:recordTypeId:)` | `init(available: Bool, defaultRecordTypeMapping: Bool, master: Bool, name: String, recordTypeId: String? = nil)` | Creates a new record type info with metadata                     |
| `init(from:)`                                                        | `init(from decoder: Decoder) throws`                                                                             | Creates a new instance from a decoder (inherited from Decodable) |

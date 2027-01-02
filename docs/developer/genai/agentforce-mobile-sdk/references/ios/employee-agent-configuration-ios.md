---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a009671c3af60913def975a4ba13b61d3c65f3603773de818b140621ff8233f
title: EmployeeAgentConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/employee-agent-configuration-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/employee-agent-configuration-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11fcdf9087c4534679fd17e930b18e31e326a4d2a9921d378c12848ed7253fc9
products:
  - Agentforce
---
# EmployeeAgentConfiguration

## Overview

Streamlined configuration for employee agent integrations with automatic defaults. Provides configuration settings specifically for employee agent interactions with simplified setup.

## Declaration

```swift
struct EmployeeAgentConfiguration
```

## Properties

| Property               | Type  | Description                                         |
| ---------------------- | ----- | --------------------------------------------------- |
| _No public properties_ | _N/A_ | Configuration is set through initializer parameters |

## Methods

| Method                            | Signature                                       | Description                                                       |
| --------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------- |
| `init(user:forceConfigEndpoint:)` | `init(user: User, forceConfigEndpoint: String)` | Creates a new employee agent configuration with user and endpoint |

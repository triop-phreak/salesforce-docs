---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef43f57dd6762b2f57516fe1130d711e60a7019c73a7981371097f5915181f6e
title: AgentforceThemeManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/agentforce-theme-manager-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-theme-manager-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 015868048201f37d22ceddbde6fcc7df493279bc979bd2532c99b1916b950592
products:
  - Agentforce
---
# AgentforceThemeManager

## Overview

Primary theme management interface combining theming capabilities with state observation. This typealias represents the complete theme management contract required by the Agentforce SDK, combining visual theme properties with reactive state management and color scheme control.

## Declaration

```swift
typealias AgentforceThemeManager = AgentforceTheme & AgentforceThemeControllable & Observable
```

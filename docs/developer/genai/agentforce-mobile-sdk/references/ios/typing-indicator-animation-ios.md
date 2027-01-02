---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 87b4f6f81833e5ab52e00eaac4242a7933e2bb795ddd805660d80a15484f67aa
title: TypingIndicatorAnimation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/typing-indicator-animation-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/typing-indicator-animation-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ea399bfbbb0a5db081a67380478d1ce24d51eaf65483f6b9ed5ccdcd17f4fe7
products:
  - Agentforce
---
# TypingIndicatorAnimation

## Overview

Animation styles for typing indicators. Defines the visual animation behavior used to indicate that the AI agent is processing a response.

## Declaration

```swift
enum TypingIndicatorAnimation
```

## Properties

| Property | Type | Description             |
| -------- | ---- | ----------------------- |
| dots     | case | Animated dots animation |
| none     | case | No animation            |
| pulse    | case | Pulsing animation       |
| wave     | case | Wave animation          |

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13e366706062f32c1e41c8f4e258cd04129368516dcf92844d7449ee580ae15d
title: ParticipantInteraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/participant-interaction-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/participant-interaction-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a299e624792b8a22bb01f61daf32b4aba13373dcf29c3b0fd5f6be4496045b7e
products:
  - Agentforce
---
# ParticipantInteraction

## Overview

Interaction types for participant views.

## Declaration

```swift
enum ParticipantInteraction
```

## Enumeration Cases

| Case            | Signature               | Description                            |
| --------------- | ----------------------- | -------------------------------------- |
| `directMessage` | `directMessage(String)` | Send a direct message to a participant |
| `mute`          | `mute(String)`          | Mute a participant                     |
| `viewProfile`   | `viewProfile(String)`   | View a participant's profile           |

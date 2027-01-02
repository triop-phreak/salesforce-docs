---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8748ff2a6d44960befff02b042b39f7d09e2fea3d1acbad552a94921adedbc52
title: AgentforceIconType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/agentforce-icon-type-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-icon-type-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27482f19f8ee234aa73c415435978c7f7e8ed2696edee9e45b187de949b6b95c
products:
  - Agentforce
---
# AgentforceIconType

`AgentforceIconType` identifies the 23 icon slots that your app can replace in the Agentforce SDK UI. Map a slot to an `AgentforceIcon` in an overrides bag, or return the map from a custom theme manager.

```swift
existingConfiguration.setTheming(.overrides(
    icons: [
        .actionSend: AgentforceIcon(Image("MySend")),
        .statusError: AgentforceIcon(
            lightModeIcon: Image("ErrorLight"),
            darkModeIcon: Image("ErrorDark")
        ),
    ]
))
```

Supply one image for both appearances, or separate light and dark images. A slot you omit keeps the SDK default.

## Values

| Slot | Group | Where it appears |
| --- | --- | --- |
| `aiAgent` | Avatar | AI agent avatar across the chat feed, launcher, and pre-chat form |
| `humanAgent` | Avatar | Live human-agent messages |
| `actionAttachFile` | Input action | Attachment menu, upload a file |
| `actionAttachPhoto` | Input action | Attachment menu, photo library |
| `actionTakePhoto` | Input action | Attachment menu, take a photo |
| `actionSend` | Input action | Send button in the input bar |
| `actionDownload` | Input action | Download transcript and save from viewer |
| `actionDelete` | Input action | Remove an image preview in the input bar |
| `uiAdd` | Input action | Multimodal input action button |
| `uiOptionsMenu` | Input action | More-menu button in the title bar |
| `statusError` | Status | Inline chat-response error |
| `statusFailed` | Status | Failed-send indicator on a user message |
| `statusWarning` | Status | Attachment and warning states |
| `iconForm` | Menu and content | More menu, view pre-chat form |
| `iconClearChat` | Menu and content | More menu, clear chat |
| `iconSecureForm` | Menu and content | Secure-form link |
| `iconWebLink` | Menu and content | Web-link chip |
| `iconPDF` | Menu and content | PDF error placeholder |
| `iconCopy` | Menu and content | Copy button under a message |
| `iconFeedbackPositive` | Menu and content | Thumbs-up button under a message |
| `iconFeedbackNegative` | Menu and content | Thumbs-down button under a message |
| `iconImagePlaceholder` | Menu and content | Placeholder shown while an image loads |
| `iconClose` | Menu and content | Dismiss and close controls |

Most icons are tinted by the component's color token, so use a single-color template glyph. Custom `aiAgent` and `humanAgent` avatars always retain their own colors.

## See also

- [Theming](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/theming-overview-ios.md)
- [Color Token Reference](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-color-token-reference-ios.md)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16e92a462f9ddfe3f0bac5860d2bfc6981501f24eb1890af1e8dc8037036899c
title: AgentforceDimensions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/agentforce-dimensions-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-dimensions-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3eb67b647684616798592dc99e5686781e51285a6b4ab48772c5b8c19196985c
products:
  - Agentforce
---
# AgentforceDimensions

`AgentforceDimensions` extends the shared UI dimensions with `AgentforceSizing.messageTextMaximumWidth`, an optional upper bound for agent-authored text.

Dimensions belong to a theme manager, not an `AgentforceThemeOverrides` bag. Set them on a custom manager and apply it with `setTheming(_:)`.

```swift
final class AppThemeManager: AgentforceDefaultThemeManager {
    override init(
        themeMode: AgentforceThemeMode = .system,
        dynamicFonts: Bool = true
    ) {
        super.init(themeMode: themeMode, dynamicFonts: dynamicFonts)
        dimensions = AgentforceCosmosDimensions(messageTextMaximumWidth: 600)
    }
}

let configuration = existingConfiguration
    .setTheming(.customManager(AppThemeManager()))
```

## AgentforceSizing

| Property | Type | Default | Behavior |
| --- | --- | --- | --- |
| `messageTextMaximumWidth` | `CGFloat?` | `nil` | Caps agent-authored plain text, Markdown, and rich text. It doesn't limit user-authored messages. |

`nil`, zero, and negative values are unbounded. If the value is wider than the parent view, the parent still determines the rendered width.

## See also

- [Theming](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/theming-overview-ios.md)
- [AgentforceDefaultThemeManager](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-default-theme-manager-ios.md)

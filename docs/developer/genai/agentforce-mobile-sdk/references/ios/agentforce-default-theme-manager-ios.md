---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3b04a0510f72f4022fd178e7a412b6ecb19c31c3b5a21ea1f0db85785a2785c
title: AgentforceDefaultThemeManager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/ios/agentforce-default-theme-manager-ios.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-default-theme-manager-ios.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8f010267628d28403f993ea1fab2334cb81a3a6c4eca462d07f1c499898ea3f
products:
  - Agentforce
---
# AgentforceDefaultThemeManager

## Overview

Default implementation of the Agentforce theme management system with built-in Salesforce design tokens. `AgentforceDefaultThemeManager` provides a complete theming solution that handles light/dark mode switching, dynamic font sizing, and comprehensive visual customization using Salesforce's Cosmos design system. It serves as both a production-ready theme manager and a reference implementation for custom theme development.

## Declaration

```swift
class AgentforceDefaultThemeManager
```

## Properties

| Property                        | Type                         | Description                                                                                 |
| ------------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------- |
| `colorScheme`                   | `ColorScheme`                | Current color scheme applied to UI components                                               |
| `colors`                        | `AgentforceTheme.Colors`     | Active color palette automatically selected based on current color scheme                   |
| `dimensions`                    | `AgentforceTheme.Dimensions` | Spacing, sizing, and layout measurements from Salesforce Cosmos design system               |
| `dynamicFonts`                  | `Bool`                       | Controls whether fonts use dynamic sizing based on accessibility preferences                |
| `fonts`                         | `AgentforceTheme.Fonts`      | Active font system automatically selected based on dynamic font preferences                 |
| `overrideColorSchemeWithSystem` | `Bool`                       | Determines whether UI components should respect system-wide color scheme preferences        |
| `shapes`                        | `AgentforceTheme.Shapes`     | Border radius, corner styles, and geometric properties from Salesforce Cosmos design system |
| `icons`                         | `[AgentforceIconType: AgentforceIcon]` | Replacement icons supplied by the manager                                           |
| `displayNames`                  | `[AgentforceDisplayNameType: String]` | Replacement user-visible strings supplied by the manager                            |

## Methods

| Method                          | Signature                                                  | Description                                                                         |
| ------------------------------- | ---------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `init(themeMode:dynamicFonts:)` | `init(themeMode: AgentforceThemeMode, dynamicFonts: Bool)` | Creates a new theme manager with specified appearance and accessibility preferences |

## Usage Patterns

### Basic Configuration

```swift
let themeManager = AgentforceDefaultThemeManager(
    themeMode: .system,
    dynamicFonts: true
)
```

### Custom Theme Mode

```swift
let darkThemeManager = AgentforceDefaultThemeManager(
    themeMode: .dark,
    dynamicFonts: false
)
```

Apply a manager through `setTheming(_:)`:

```swift
let configuration = existingConfiguration
    .setTheming(.customManager(themeManager))
```

For message-width customization, see [AgentforceDimensions](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-dimensions-ios.md). For sparse color, font, icon, and display-name changes, prefer [iOS Theming Overview](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/theming-overview-ios.md).

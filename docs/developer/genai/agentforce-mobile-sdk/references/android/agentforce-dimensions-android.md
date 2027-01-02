---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 045bc6b3e708ffc8a9900051dcfb23964775fd56b6b98d7b21e866b48bcc69a6
title: AgentforceDimensions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/agentforce-dimensions-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-dimensions-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37b144098dbc11ce4b8cc9c93ae5a5655ec9b8cd716eea7b5e844186dce00eaa
products:
  - Agentforce
---
# AgentforceDimensions

`open class AgentforceDimensions : Dimensions`

Agentforce dimensions extend Salesforce SharedUI `Dimensions` and use the existing `dimensions` slot on `createCustomAgentforceThemeManager(...)` and `AgentforceThemeOverrides`.

All theming types live in the package `com.salesforce.android.agentforcesdk.components.theme`.

The SDK-specific token is `AgentforceSizing.messageTextMaximumWidth`, which caps the width of agent-authored plain text, Markdown, and rich text.

## Types

| Type                   | Extends               | Purpose                                                  |
| ---------------------- | --------------------- | -------------------------------------------------------- |
| `AgentforceDimensions` | SharedUI `Dimensions` | Pass this as the `dimensions` value.                     |
| `AgentforceSizing`     | SharedUI `Sizing`     | Holds `messageTextMaximumWidth`.                         |

SharedUI exposes `dimensions.sizing` as the base type. Use `agentforceSizing` when you need to read `messageTextMaximumWidth`.

The `dimensions` parameter stays typed as SharedUI `Dimensions` so existing integrations remain source- and binary-compatible. Construct an `AgentforceDimensions` and pass it in.

## Supply a maximum message width

Prefer a sparse `AgentforceThemeOverrides` bag. Leave `dimensions` unset to keep agent text unbounded.

```kotlin
import androidx.compose.ui.unit.dp
import com.salesforce.android.agentforcesdk.components.theme.AgentforceDimensions
import com.salesforce.android.agentforcesdk.components.theme.AgentforceSizing
import com.salesforce.android.agentforcesdk.components.theme.AgentforceThemeOverrides
import com.salesforce.android.agentforcesdk.components.theme.AgentforceTheming

val theming = AgentforceTheming.Overrides(
    AgentforceThemeOverrides(
        dimensions = AgentforceDimensions(
            sizing = AgentforceSizing(messageTextMaximumWidth = 600.dp)
        )
    )
)
```

For Java callers:

```java
AgentforceDimensions dimensions = AgentforceDimensions.withMessageTextMaximumWidthDp(600f);
```

## messageTextMaximumWidth

`messageTextMaximumWidth` is an optional sizing token. Rendering behavior is unchanged when you omit it.

| Behavior               | Detail                                                               |
| ---------------------- | -------------------------------------------------------------------- |
| Default                | `null` (unbounded)                                                    |
| What it limits         | Agent-authored plain text, Markdown, and rich text                    |
| What it doesn't limit  | User-authored messages                                                |
| Invalid values         | `null`, `0.dp` or less, `NaN`, and infinities are treated as unbounded |
| Larger than the parent | The parent still wins; the token is an upper bound, not a stretch     |

`messageTextMaximumWidthDp` is the Java-friendly `Float?` form of the same token.

## Read the token in your own components

```kotlin
val theme = LocalAgentforceTheme.current
val maximumWidth = (theme.dimensions() as? AgentforceDimensions)
    ?.agentforceSizing
    ?.messageTextMaximumWidth
```

## See also

- [AgentforceThemeManager](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-theme-manager-android.md) — exposes the active scale through `dimensions()`.
- [AgentforceTypography](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-typography-android.md) — the text styles you pair with these sizes.
- [Theming](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/theming-overview-android.md) — the complete Android theming reference.

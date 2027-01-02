---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 247e3902b528a97f23e91cd6150507e22b69e879d137423c751a9e2ed16b96f4
title: Migrate to setTheming
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/theming-migration-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/theming-migration-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b84b31cd9d145363e67c77ba60289bfa3a59fe53576c37890159c8895b3ca4d
products:
  - Agentforce
---
# Migrate to setTheming

Use this guide when upgrading to the release that removes the deprecated theme APIs. The removed methods no longer compile. Pass one `AgentforceTheming` value to `setTheming(...)` instead.

If you already call `setTheming(...)`, no change is required.

## Configuration builder

Before:

```kotlin
val configuration = AgentforceConfiguration.builder(authCredentialProvider)
    .setThemeManager(createCustomAgentforceThemeManager(lightColors = appLightColors))
    .build()
```

After:

```kotlin
import com.salesforce.android.agentforcesdk.components.theme.AgentforceTheming

val configuration = AgentforceConfiguration.builder(authCredentialProvider)
    .setTheming(
        AgentforceTheming.CustomManager(
            createCustomAgentforceThemeManager(lightColors = appLightColors)
        )
    )
    .build()
```

## Sparse theme overrides

Before:

```kotlin
val configuration = AgentforceConfiguration.builder(authCredentialProvider)
    .setThemeOverrides(
        AgentforceThemeOverrides(
            lightColors = lightColorOverrides,
            darkColors = darkColorOverrides
        )
    )
    .build()
```

After:

```kotlin
val configuration = AgentforceConfiguration.builder(authCredentialProvider)
    .setTheming(
        AgentforceTheming.Overrides(
            AgentforceThemeOverrides(
                lightColors = lightColorOverrides,
                darkColors = darkColorOverrides
            )
        )
    )
    .build()
```

## Null or default theme

Before:

```kotlin
builder.setThemeManager(null)
// or
builder.setThemeOverrides(null)
```

After:

```kotlin
builder.setTheming(AgentforceTheming.Default)
```

## Plugin initialization

The `agentforceThemeManager` parameter is removed from `AgentforcePlugin.initialize` and `AgentforceSDKManager.initialize`. Pass `agentforceTheming` instead.

Before:

```kotlin
plugin.initialize(
    authCredentialProvider = authCredentialProvider,
    agentforceThemeManager = createCustomAgentforceThemeManager(lightColors = appLightColors)
)
```

After:

```kotlin
plugin.initialize(
    authCredentialProvider = authCredentialProvider,
    agentforceTheming = AgentforceTheming.CustomManager(
        createCustomAgentforceThemeManager(lightColors = appLightColors)
    )
)
```

`agentforceThemeManager` was between `agentforceDelegate` and `hybridViewProvider`. Java positional overloads must not pass a manager in that slot because it is now `HybridViewProvider`. Pass `AgentforceTheming` as the last `agentforceTheming` argument.

Omitting every theme argument now resolves to `AgentforceTheming.Default`. Previously, initialization wrapped `createDefaultAgentforceThemeManager()` as `CustomManager`, which kept org branding from overlaying colors and typography. To keep that behavior:

```kotlin
plugin.initialize(
    authCredentialProvider = authCredentialProvider,
    agentforceTheming = AgentforceTheming.CustomManager(createDefaultAgentforceThemeManager())
)
```

## Mapping

| Removed                                                     | Use instead                                                        |
| ----------------------------------------------------------- | ------------------------------------------------------------------ |
| `setThemeManager(manager)`                                  | `setTheming(AgentforceTheming.CustomManager(manager))`              |
| `setThemeManager(null)`                                     | `setTheming(AgentforceTheming.Default)`                             |
| `setThemeOverrides(overrides)`                              | `setTheming(AgentforceTheming.Overrides(overrides))`                |
| `setThemeOverrides(null)`                                   | `setTheming(AgentforceTheming.Default)`                             |
| Both methods on the same builder                            | Pick one `AgentforceTheming` value. Prefer `Overrides`.             |
| `initialize(..., agentforceThemeManager = manager, ...)`    | `initialize(..., agentforceTheming = AgentforceTheming.CustomManager(manager), ...)` |

`createCustomAgentforceThemeManager(...)`, `createDefaultAgentforceThemeManager()`, and `AgentforceThemeOverrides` are unchanged.

## See also

- [Theming](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/theming-overview-android.md) — current Android theming APIs.
- [AgentforceThemeManager](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-theme-manager-android.md) — theme factories and `AgentforceTheming` options.

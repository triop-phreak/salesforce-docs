---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98933cc9fa3c650845da9ea3454bbfd24703e49f78426037b8fa9c7fe91afdd8
title: AgentforceTypography
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/agentforce-typography-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-typography-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42d59118abb21d4488720e41f6c66dc2772ce1a969672aa98aefaf7806d720c3
products:
  - Agentforce
---
# AgentforceTypography

`class AgentforceTypography private constructor(tokenMap: Map<String, TextStyle>) : Typography`

The Agentforce type scale: a set of 23 text styles covering every text element the SDK draws, extending the Salesforce SharedUI `Typography` base class. `AgentforceTypography.Default` is the ready-made instance — start from it rather than constructing your own.

Declared in package `com.salesforce.android.agentforcesdk.components.theme`.

## Properties

All 23 styles use `FontFamily.Default` until you apply your own font family. Color isn't part of a style. Components apply color separately so that the same style works with any color token.

### Body

| Property                     | Weight   | Size | Line height |
| ---------------------------- | -------- | ---- | ----------- |
| `bodyFontScaleNeg2Regular`   | Normal   | 10sp | 14sp        |
| `bodyFontScaleNeg2Semibold`  | Semibold | 10sp | 14sp        |
| `bodyFontScaleNeg2Bold`      | Bold     | 10sp | 14sp        |
| `bodyFontScaleNeg1Regular`   | Normal   | 12sp | 17sp        |
| `bodyFontScaleNeg1Semibold`  | Semibold | 12sp | 17sp        |
| `bodyFontScaleNeg1Bold`      | Bold     | 12sp | 17sp        |
| `bodyFontScaleBaseRegular`   | Normal   | 13sp | 18sp        |
| `bodyFontScaleBaseSemibold`  | Semibold | 13sp | 18sp        |
| `bodyFontScaleBaseBold`      | Bold     | 13sp | 18sp        |
| `bodyFontScale1Regular`      | Normal   | 14sp | 19sp        |
| `bodyFontScale1Semibold`     | Semibold | 14sp | 19sp        |
| `bodyFontScale1Bold`         | Bold     | 14sp | 19sp        |
| `bodyFontScale2Regular`      | Normal   | 16sp | 22sp        |
| `bodyFontScale2Semibold`     | Semibold | 16sp | 22sp        |
| `bodyFontScale2Bold`         | Bold     | 16sp | 22sp        |

### Titles

| Property                      | Weight   | Size | Line height |
| ----------------------------- | -------- | ---- | ----------- |
| `titlesFontScale3Regular`     | Normal   | 20sp | 28sp        |
| `titlesFontScale3Semibold`    | Semibold | 20sp | 28sp        |
| `titlesFontScale4Regular`     | Normal   | 24sp | 32sp        |
| `titlesFontScale4Semibold`    | Semibold | 24sp | 32sp        |
| `titlesFontScale5Regular`     | Normal   | 28sp | 35sp        |
| `titlesFontScale6Regular`     | Normal   | 32sp | 40sp        |

### Display

| Property                 | Weight | Size | Line height |
| ------------------------ | ------ | ---- | ----------- |
| `displayFontScale7Light` | Light  | 40sp | 50sp        |
| `displayFontScale8Light` | Light  | 48sp | 60sp        |

## Set a font family for the whole scale

`copyWithFontFamily(...)` returns a new `AgentforceTypography` with every style set to the given font family, leaving weight, size, and line height untouched.

```kotlin
import androidx.compose.ui.text.font.FontFamily
import com.salesforce.android.agentforcesdk.components.theme.AgentforceTypography

val brandFont = FontFamily(/* your Font(...) resources */)
val typography = AgentforceTypography.Default.copyWithFontFamily(brandFont)
```

## Override individual styles

To change the weight, size, or line height of specific styles rather than the whole scale, derive from `AgentforceTypography.Default` and apply `mergeWith(...)`, which returns a new `Typography` with only the given styles replaced:

```kotlin
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.unit.sp
import com.salesforce.android.agentforcesdk.components.theme.AgentforceTypography

val typography = AgentforceTypography.Default.mergeWith(
    mapOf(
        "bodyFontScale1Regular" to AgentforceTypography.Default.bodyFontScale1Regular.copy(
            fontSize = 16.sp,
            lineHeight = 22.sp,
        )
    )
)
```

Always derive from `AgentforceTypography.Default`. A hand-built typography map that omits a style can fail when the UI reads the missing key. `mergeWith(...)` returns the SharedUI `Typography` base type, so apply `copyWithFontFamily(...)` before `mergeWith(...)` when you use both.

Pass the result into `createCustomAgentforceThemeManager(typography = typography)`, or set it on `AgentforceThemeOverrides` if you're overriding through `AgentforceTheming.Overrides`.

## See also

- [AgentforceThemeManager](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-theme-manager-android.md) — exposes the active typography through `typography()`.
- [AgentforceColors](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-colors-android.md) — the matching color palette.
- [Android Theming Overview](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/theming-overview-android.md) — how typography fits into the overall theming system.

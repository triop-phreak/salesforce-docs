---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f215ec5b0c610df002de6aafedb97a8509499e08c921fdf76205fd09ee60da1c
title: ChatResponseButton
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/chat-response-button-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/chat-response-button-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9ac6b1bf454699ae32d06b2f0d202be3c19283b9b94a778c00e64b9dd18f0a2
products:
  - Agentforce
---
# ChatResponseButton

`@Composable fun ChatResponseButton`

Displays the Button in Chat Response component.

## Signature

```kotlin
@Composable
fun ChatResponseButton(
    modifier: Modifier = Modifier,
    label: String,
    checkedLabel: String? = null,
    enabled: Boolean = true,
    checked: Boolean = false,
    primaryAction: Boolean = false,
    background: Long? = LocalAgentforceTheme.current.colors().surface1.value.toLong(),
    textColor: Long? = LocalAgentforceTheme.current.colors().accent1.value.toLong(),
    onClick: () -> Unit = {}
)
```

## Related Documentation

- [AgentforceComponent](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/android/agentforce-component-android.md) - Base component system
- [AgentforceTheme](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-theme-manager-android.md) - Theme management
- [AgentforceAPI](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/android/agentforce-api-android.md) - Backend response handling

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cb0a747b3f2d6e914e0a989fcdf11953e5f6c0d654c859b3ddfc61430a0db8f
title: EmployeeAgentConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/employee-agent-configuration-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/employee-agent-configuration-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 752027e61bf2a50b933a152c52cd44d4f99fa69e9e22b44d281eabcadfb6ee91
products:
  - Agentforce
---
# EmployeeAgentConfiguration

`class EmployeeAgentConfiguration`

## Types

### Builder

```kotlin
class Builder(user: User, forceConfigEndpoint: String)
```

Constructor for creating EmployeeAgentConfiguration instances.

#### Functions

```kotlin
fun build(): EmployeeAgentConfiguration
```

Creates an EmployeeAgentConfiguration instance.

### Companion

```kotlin
object Companion
```

## Properties

| Property              | Type     | Description                  |
| --------------------- | -------- | ---------------------------- |
| `forceConfigEndpoint` | `String` | Salesforce instance endpoint |
| `user`                | `User`   | User instance                |

## Related Documentation

- [AgentforceMode](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-mode-android.md)
- [AgentforceConfiguration](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-configuration-android.md)

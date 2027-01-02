---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f4ec517db07f02ea45808d8b9d6e5d1a0a8ab5856dbe7ddae5ed76edbdf74d4
title: AgentforceConversationState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/agentforce-conversation-state-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-conversation-state-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c4b460b26c03d0b5feb1b3493c01f186d51c0232dfad23fe3e3b583c1320762
products:
  - Agentforce
---
# AgentforceConversationState

```kotlin
enum AgentforceConversationState : Enum<AgentforceConversationState>
```

## Properties

| Property | Type                                      | Mutability | Description             |
| -------- | ----------------------------------------- | ---------- | ----------------------- |
| entries  | `EnumEntries<AgentforceConversationState>`| val        | Enum entries collection |
| name     | String                                    | val        | Enum constant name      |
| ordinal  | Int                                       | val        | Enum constant ordinal   |

## Functions

| Function | Signature                                          | Description                                                                                                                                                                                                      |
| -------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| valueOf  | `fun valueOf(String): AgentforceConversationState` | Returns the enum constant of this type with the specified name. The string must match exactly an identifier used to declare an enum constant in this type. (Extraneous whitespace characters are not permitted.) |
| values   | `fun values(): Array<AgentforceConversationState>` | Returns an array containing the constants of this enum type, in the order they're declared.                                                                                                                      |

## Enum Constants

- `INITIALIZING`
- `ACTIVE`
- `ERROR`
- `REFRESHING`

## Inherited Functions

- clone, equals, finalize, getClass, hashCode, notify, notifyAll, toString, wait, wait, wait

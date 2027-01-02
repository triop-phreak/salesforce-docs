---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ec63497cc01e8fc8f2d920bca5b297601aa491630b507397cbd16da70d17281
title: AgentforceAuthCredentialProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce-mobile-sdk/references/android/agentforce-auth-credential-provider-android.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-auth-credential-provider-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0587dee64900ba14f5997e8c52f8527d73b0e4c539cbc628d6240c381dc81f57
products:
  - Agentforce
---
# AgentforceAuthCredentialProvider

`interface AgentforceAuthCredentialProvider`

## Signature

```kotlin
interface AgentforceAuthCredentialProvider
```

## Properties

| Property      | Type      | Description                              |
| ------------- | --------- | ---------------------------------------- |
| `isGuestUser` | `Boolean` | Returns true if the user is a guest user |

## Methods

| Method               | Signature                                             | Description                                       |
| -------------------- | ----------------------------------------------------- | ------------------------------------------------- |
| `getAuthCredentials` | `fun getAuthCredentials(): AgentforceAuthCredentials` | Returns the auth credentials for the current user |

## Related Documentation

- [AgentforceAuthCredentials](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-auth-credentials-android.md)
- [AgentforceConfiguration](https://developer.salesforce.com/docs/ai/agentforce-mobile-sdk/references/agentforce-mobile-sdk/agentforce-configuration-android.md)

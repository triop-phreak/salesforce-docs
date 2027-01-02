---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a51149703b9a501071f8bd9ab80571a0486ae8642cf0c4d814ff741d9d60d42
title: com.salesforce.marketingcloud.messages.inbox.InboxMessage.Media
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/references/android-sdk-v11/marketing-cloud-sdk/com-salesforce-marketingcloud-messages-inbox/classes/messages-inbox_InboxMessage.Media.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/references/engagement-mobile-sdk-reference/messages-inbox_InboxMessage.Media.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77fe145cc4334a35594eeb9301cdc0aacbec0f2f5e8fdcdc07e058784824a5cb
products:
  - Marketing Cloud Engagement
---
# com.salesforce.marketingcloud.messages.inbox.InboxMessage.Media

**Package:** `com.salesforce.marketingcloud.messages.inbox`

**Type:** Data Class

**Platform:** androidJvm

## Description

A data class representing media content associated with an inbox message in the Salesforce Marketing Cloud SDK.

## Declaration

```kotlin
data class Media
```

## Properties

### altText

```kotlin
val altText: String?
```

Alternative text description for the media content. This property is nullable.

---

### url

```kotlin
val url: String?
```

The URL location of the media resource. This property is nullable.

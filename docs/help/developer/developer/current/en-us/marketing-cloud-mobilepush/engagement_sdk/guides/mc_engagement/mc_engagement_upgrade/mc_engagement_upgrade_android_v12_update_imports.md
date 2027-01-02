---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7c7d1c5d1156fbef14f515d161bfcbc31f8469cfbb664494b4574543c18aac1
title: Update Imports in Android Apps That Use SDK Version 12
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v12_update_imports.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v12_update_imports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62b74dc002b41f4580bb8c36cb418060fb25794ec7ab47a05bf57bf524daecf5
products:
  - Marketing Cloud Engagement
---
# Update Imports in Android Apps That Use SDK Version 12

To migrate your Android apps to version 12 of the SDK, replace the version 11 Inbox imports with these imports.

| Version 11                                                                               | Version 12                                                                                                 |
| ---------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `com.salesforce.marketingcloud.messages.inbox.InboxMessageManager`                       | `com.salesforce.marketingcloud.inboxfeature.InboxMessageManager`                                           |
| `com.salesforce.marketingcloud.messages.inbox.InboxMessageManager.InboxResponseListener` | `com.salesforce.marketingcloud.inboxfeature.InboxMessageManager.InboxResponseListener`                     |
| `com.salesforce.marketingcloud.messages.inbox.InboxMessageManager.InboxRefreshListener`  | `com.salesforce.marketingcloud.inboxfeature.InboxMessageManager.InboxRefreshListener`                      |
| `com.salesforce.marketingcloud.MarketingCloudSdk` (`getInboxMessageManager`)             | `com.salesforce.marketingcloud.inboxfeature.InboxFeature`                                                  |
| Inbox settings on `MarketingCloudConfig.Builder`                                         | `com.salesforce.marketingcloud.inboxfeature.config.InboxFeatureConfig`                                     |
| `com.salesforce.marketingcloud.messages.inbox.InboxMessage`                              | `com.salesforce.marketingcloud.inboxmodels.InboxMessage`                                                   |
| `com.salesforce.marketingcloud.messages.inbox.InboxMessage.Media`                        | `com.salesforce.marketingcloud.inboxmodels.InboxMessage.InboxMedia`                                        |
| `com.salesforce.marketingcloud.messages.inbox.InboxMessage.InboxMessageType`             | `com.salesforce.marketingcloud.inboxmodels.InboxMessage.InboxMessageType`                                  |
| `com.salesforce.marketingcloud.notifications.NotificationMessage`                        | `com.salesforce.marketingcloud.pushmodels.NotificationMessage`                                             |
| —                                                                                        | `com.salesforce.marketingcloud.inboxmodels.InboxMessage.InboxAction`, `InboxButton`, and `InboxStyledText` |
| —                                                                                        | `com.salesforce.marketingcloud.inboxmodels.InboxMessageInteraction` and `InboxInteractionType`             |
| —                                                                                        | `com.salesforce.marketingcloud.sfmcsdk.components.events.Event`, for the `Event.Producer` listener source  |

```kotlin
import com.salesforce.marketingcloud.inboxfeature.InboxFeature
import com.salesforce.marketingcloud.inboxfeature.InboxMessageManager
import com.salesforce.marketingcloud.inboxfeature.config.InboxFeatureConfig
import com.salesforce.marketingcloud.inboxmodels.InboxMessage
import com.salesforce.marketingcloud.sfmcsdk.components.events.Event
```

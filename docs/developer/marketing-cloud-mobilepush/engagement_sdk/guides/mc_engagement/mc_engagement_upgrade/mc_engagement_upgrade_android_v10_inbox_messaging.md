---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a09679aaab832c1a838df759310ea4f412f693cc78a52ce84bdcb484fa8a8e3
title: Inbox Messaging in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_inbox_messaging.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_inbox_messaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 975cd456f6f9ef5849646585a5ebb64bf6cf0047d59c68e055d58a89ec9590aa
products:
  - Marketing Cloud Engagement
---
# Inbox Messaging in Android Apps That Use SDK Version 10

The steps for implementing inbox messaging have been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md) -->. Then, use this code example to update the inbox messaging code in your app.

```kotlin
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
  engagementModuleConfig = MarketingCloudConfig.builder().apply {
    // Other configuration values
    setInboxEnabled(true) // Enable Inbox messaging, default = false
  }.build(applicationContext)
}) {
  // TODO handle initialization status
}
```

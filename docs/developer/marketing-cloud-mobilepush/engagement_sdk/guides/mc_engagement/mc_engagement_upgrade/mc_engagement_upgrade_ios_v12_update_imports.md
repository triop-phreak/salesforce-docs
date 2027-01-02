---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4dc6d4b030f3dac0dc7bc2ec20502dd1974c83a8ef03352581b0d6861a9e7a1c
title: Update Imports in iOS Apps That Use SDK Version 12
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v12_update_imports.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v12_update_imports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13cd3e7ec8c797741608b22144cacf9d6fb95be23257b6378c1f45f4e189ae5a
products:
  - Marketing Cloud Engagement
---
# Update Imports in iOS Apps That Use SDK Version 12

To migrate your iOS apps to version 12 of the SDK, remove the existing SDK imports and add these imports:

```swift
import MarketingCloudSDK
import PushFeatureSDK
import InAppMessagingFeatureSDK
import InboxFeatureSDK
```

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51a248c7e48c4faa6acb37d1d58e8dc1cef8823c8e5746e26f6e8c9e6e00f634
title: Update Imports in iOS Apps That Use SDK Version 11
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v11_update_imports.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v11_update_imports.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d240eb0561efd2b54603572c2c4296b633d6e399bef4a43f7f80d1463300572b
products:
  - Marketing Cloud Engagement
---
# Update Imports in iOS Apps That Use SDK Version 11

To migrate your iOS apps to version 11 of the SDK, remove the existing SDK imports and add these imports:

```swift
import MarketingCloudSDK
import PushFeatureSDK
import InAppMessagingFeatureSDK
```

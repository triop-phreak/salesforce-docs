---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68d7d29a78c020d84a427d617bed9225824c230dc0ae5888314ba432a04e4a7c
title: Set Contact Tags in iOS Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_contact_tags.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_contact_tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22db382f30bdaeb9cb5272a809bb5b4aaf4486ca98808b9d7ab50b150d8ab892
products:
  - Marketing Cloud Engagement
---
# Set Contact Tags in iOS Apps That Use SDK Version 10

The process for setting contact tags has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.md). Then, use this code example to update the contact tag setting code in your app.

```swift
MarketingCloudSdk.requestSdk { mc in
  // Add a tag
  mc?.addTag("Hiking Supplies")
  // Remove a tag
  mc?.removeTag("Boating Gear")
  // Get all tags
  let tags = mc?.tags()
}
```

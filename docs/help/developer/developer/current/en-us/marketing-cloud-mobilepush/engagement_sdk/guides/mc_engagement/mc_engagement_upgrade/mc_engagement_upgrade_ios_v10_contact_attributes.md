---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bc4f65aeda0dcadbb3edb89adbac8827ed7b751949b2237529d415d4e0dd94b
title: Set Contact Attributes in iOS Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_contact_attributes.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_contact_attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 231f280844cc78355ae2db1bae7c48f75ab8bf2ea84a27fe7b198ca78fbef5c2
products:
  - Marketing Cloud Engagement
---
# Set Contact Attributes in iOS Apps That Use SDK Version 10

The process for setting contact attributes has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.md). Then, use this code example to update the contact attribute setting code in your app.

```swift
// Set a single attribute
SFMCSdk.identity.edit { [self] model in
  model.addAttribute(key: "FavoriteTeamName", value: "favoriteTeamName")
  return model
}

// Set multiple attributes
SFMCSdk.identity.edit { [self] model in
  model.addAttributes(attributes: ["FavoriteTeamName": "favoriteTeamName"])
  return model
}

// Clear a single attribute
SFMCSdk.identity.edit { [self] model in
  model.clearAttribute(key: "AttributeKey")
  return model
}

// Clear multiple attributes
SFMCSdk.identity.edit { [self] model in
  model.clearAttributes(attributes: ["AttributeKey1", "AttributeKey2"])
  return model
}

// Get all attributes
let attributes = SFMCSdk.identity.get()?.attributes
```

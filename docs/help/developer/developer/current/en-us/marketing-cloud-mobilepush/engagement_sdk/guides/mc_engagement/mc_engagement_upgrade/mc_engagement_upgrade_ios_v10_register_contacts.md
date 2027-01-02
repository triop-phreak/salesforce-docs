---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 74a31988c4a96094e7576823692c5045c82bab34d51e084af0de6709bccf8f51
title: Register Contacts in iOS Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_register_contacts.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_register_contacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5be6eb05f1036435ae32aa5bc5d34b7102bb5784b1ca4043906259c3e74bbdca
products:
  - Marketing Cloud Engagement
---
# Register Contacts in iOS Apps That Use SDK Version 10

The process of registering contacts by setting the value of the Contact Key has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.md). Then, use this code example to update the contact registration code in your app.

```swift
// Set contact key for mobile push module
SFMCSdk.identity.edit { [self] model in
  model.profileId = "user@example.com"
  return model
}
// Retrieve the contact key
SFMCSdk.identity.get()?.profileId
```

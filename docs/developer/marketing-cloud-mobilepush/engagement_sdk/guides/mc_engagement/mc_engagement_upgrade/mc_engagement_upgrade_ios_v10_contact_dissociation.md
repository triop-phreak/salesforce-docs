---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73e0340783d6a6f446d5da8c12d3caee68b1f43ad9bbd319fa4f6c23dbad8c93
title: Contact Dissociation in iOS Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_ios_v10_contact_dissociation.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10_contact_dissociation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08c623a1efcc6a160f1739d4f5eefd2e60f015913fcf9f86f4f68a73b3eccd24
products:
  - Marketing Cloud Engagement
---
# Contact Dissociation in iOS Apps That Use SDK Version 10

The process for dissociating contacts has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_ios_v10.md). Then, use this example to update the contact dissociation code in your app.

```swift
let engagementConfiguration = MarketingCloudSdkConfigBuilder(appId: appId)
  .setAccessToken(accessToken)
  .setMarketingCloudServerUrl(appEndpoint)
  .setDelayRegistrationUntilContactKeyIsSet(true) // default = false
  .build()
```

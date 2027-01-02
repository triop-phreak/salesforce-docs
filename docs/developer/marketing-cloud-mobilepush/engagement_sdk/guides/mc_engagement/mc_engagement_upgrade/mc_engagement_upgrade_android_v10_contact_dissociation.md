---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51181beb80f433921f18a42839b6b4e08b38ed84ad117646383e820ac2c792fa
title: Contact Dissociation in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_contact_dissociation.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_contact_dissociation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 297320149eaa5360df5716fc0bf56e8d22f5ca2bfe896e57358f6a3df7242d7d
products:
  - Marketing Cloud Engagement
---
# Contact Dissociation in Android Apps That Use SDK Version 10

The process for dissociating contacts has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md) -->. Then, use this example to update the contact dissociation code in your app.

```kotlin
SFMCSdk.configure(applicationContext as Application, SFMCSdkModuleConfig.build {
	engagementModuleConfig = MarketingCloudConfig.builder().apply {
		// Other configuration values
		setDelayRegistrationUntilContactKeyIsSet(true) // default = false
	}.build(applicationContext)
}) {
	// TODO handle initialization status
}
```

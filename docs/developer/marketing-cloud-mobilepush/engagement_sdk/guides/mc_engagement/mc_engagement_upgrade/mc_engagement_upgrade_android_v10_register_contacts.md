---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bbf11ac45fe87ce3cfb7f9a55d901537635204404eed41a6caf86f41a7f9c05
title: Register Contacts in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_register_contacts.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_register_contacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c7a404393449aa0937202a92cd7f809cc0353ce0dc0915bdde19c325da18dd3
products:
  - Marketing Cloud Engagement
---
# Register Contacts in Android Apps That Use SDK Version 10

The process of registering contacts by setting the value of the Contact Key has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md) -->. Then, use this code example to update the contact registration code in your app.

```kotlin
SFMCSdk.requestSdk {
	sfmcSdk - >
		// Set contact key/profileId for all modules
		sfmcSdk.identity.edit {
			profileId = "uniquelyIdentifyingKey"
		}
	// Retrieve the contact key
	val profileId = sfmcSdk.identity.profileId
}
```

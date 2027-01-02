---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f32b02506774cc623d90834cd9d07fd0b342c6eb682efd5e7b49fa039729c4d
title: Set Contact Attributes in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_contact_attributes.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_contact_attributes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb6e3569d7c5288c2e036db16491204b81290fd5f99bbf52c2734ed9c4f93222
products:
  - Marketing Cloud Engagement
---
# Set Contact Attributes in Android Apps That Use SDK Version 10

The process for setting contact attributes has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md). Then, use this code example to update the contact attribute setting code in your app.

```kotlin
SFMCSdk.requestSdk {
	sfmcSdk - >

		// GIVEN
		val attributesMap = mutableMapOf < String, String > ()
	attributesMap["firstName"] = "Salesforce"
	attributesMap["lastName"] = "Developer"
	val attributesToClear: List < String > = getAttributesToClear()

	sfmcSdk.identity.edit {
		// Setting Attributes
		attributes.put("key1", "value1")
		attributes.putAll(attributesMap)
		attributes.set(attributesMap)

		// Clearing Attributes
		attributes.clear("key1")
		attributes.clear("key1", "key2")
		attributes.clear(attributesToClear)
		attributes.clearAll()
	}

	// Getting Attributes
	val attributes = sfmcSdk.identity.attributes
}
```

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be2773a7cfff84c9d93d9a1e57c9454e78a92bac045a32c2a1438f83871df00d
title: Set Contact Tags in Android Apps That Use SDK Version 10
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_upgrade/mc_engagement_upgrade_android_v10_contact_tags.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10_contact_tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33be6d21219c4e3b928210bc1e1ed281d4bec4bdd6433ceedd2232630363895b
products:
  - Marketing Cloud Engagement
---
# Set Contact Tags in Android Apps That Use SDK Version 10

The process for setting contact tags has been updated in version 10 of the SDK. To upgrade your app to version 10 of the SDK, first [update the initialization code](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_upgrade_android_v10.md) -->. Then, use this code example to update the contact tag setting code in your app.

```kotlin
MarketingCloudSdk.requestSdk {
	engagementSdk - >
		// GIVEN
		val tagsToAdd: List < String > = getTagsToAdd()
	val tagsToRemove: List < String > = getTagsToRemove()
	engagementSdk.registrationManager.edit().run {
		// Adding Tags
		addTags("tag1")
		addTags("tag2", "tag3")
		addTags(tagsToAdd)

		// Removing Tags
		removeTags("tag1")
		removeTags("tag2", "tag3")
		removeTags(tagsToRemove)
		clearTags()

		// Commit changes
		commit()
	}
	// Getting Tags
	val tags = engagementSdk.registrationManager.tags
}
```

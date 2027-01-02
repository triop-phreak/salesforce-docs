---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 359c31bfe43e17865f20bb055484456e54735cc4d0875f9ba86140f4e743593b
title: Manage Tags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_tags_manage.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_tags_manage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e402dbf8564619dcbdba4c1cb99f6a14861d646d820f0adaa9f5af7556cebbfa
products:
  - Marketing Cloud Engagement
---
# Manage Tags

Use the Salesforce Engagement SDK to add or remove tags. Tags can’t be empty or `null`. The SDK trims whitespace from the beginning and end of the tag.


**Android v10+**

This code example shows how to add or remove tags in the SDK for Android version 10 or later.

```java
MarketingCloudSdk.requestSdk { engagementSdk ->
    // GIVEN
    val tagsToAdd: List<String> = getTagsToAdd()
    val tagsToRemove: List<String> = getTagsToRemove()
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


**iOS v10+**

This code example shows how to add or remove tags in the SDK for iOS version 10 or later.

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


**Android v8**

This code example shows how to add or remove tags in the SDK for Android version 8.

```java
SFMCSdk.requestSdk { sdk ->

  // GIVEN
  val tagsToAdd: List<String> = getTagsToAdd()
  val tagsToRemove: List<String> = getTagsToRemove()

  sdk.mp {
    it.registrationManager.edit().run {

      // Adding Tags
      addTags("tag1", "tag2", "tag3")
      addTags(tagsToAdd)

      // Removing Tags
      removeTags("tag1", "tag2")
      removeTags(tagsToRemove)
      clearTags()

      // Commit changes
      commit()
    }

    // Getting Tags
    val tags = it.registrationManager.tags
  }
}
```


**iOS v8**

This code example shows how to add or remove tags on earlier versions of the SDK for iOS.

```swift
SFMCSdk.requestPushSdk { mp in
    // Add a tag
    mp.addTag("Hiking Supplies")
    // Remove a tag
    mp.removeTag("Boating Gear")
    // Get all tags
    let tags = mp.tags()
}
```



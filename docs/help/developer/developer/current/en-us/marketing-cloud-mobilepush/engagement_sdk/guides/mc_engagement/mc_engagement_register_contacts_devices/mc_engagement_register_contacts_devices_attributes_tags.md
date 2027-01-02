---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac7515d1d84f330e398575c18cca7012c463105d8ce2da4a5a2fc15195a62836
title: Set Contact Attributes and Tags
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_attributes_tags.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_attributes_tags.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef80521feb505aa025b1337b4d947ef0f9a831e1b5f0899ffa93bc41d73a2568
products:
  - Marketing Cloud Engagement
---
# Set Contact Attributes and Tags

Attributes are key-value pairs that you can use to segment your audience and personalize your messages. Examples of attributes include first name, last name, loyalty level, channel preference, signup date, birthday, ZIP code, or a unique identifier.

Tags are categories that let your audience express their interests or preferences and what they want to receive notifications about. For example, a news app can offer article categories, or tags, for users to follow, such as sports, headlines, and entertainment. App users select the tags they’re interested in.

## Decide on Your Segmentation and Personalization Strategy

When you determine your segmentation and personalization strategy, it’s important to understand the roles of tags and attributes in Marketing Cloud Engagement. Attributes are the common standard for segmentation and personalization across all channel types. Attributes are more descriptive than tags and are the primary way to segment demographic data. You can change and update attributes. Before you set attributes, first define them in Contact Builder. The SDK rejects registrations that include attributes that aren’t defined in Contact Builder.

Tags are a complement to attributes. Tags are a device-specific way to collect small amounts of information to use for segmentation. Unlike attributes, it isn’t necessary to define tags in Marketing Cloud before the SDK submits values for them. Tags are registered to the MobilePush Tags table in Contact Builder.

## Create Custom Attributes

If you want your app to use custom attributes, create and define them in Marketing Cloud Engagement. The **MobilePush Demographics** table is tied to your organization’s data model. Before making any changes, consult with your marketing team.

1. In Contact Builder, select the **Data Designer** tab.
2. In Data Designer, select the **MobilePush Data** attribute group.
3. Review the **MobilePush Demographics** table for available attributes.
4. Select an attribute to review its schema or data type.
5. To add an attribute, click **Create Attribute**.

**tip:** As a best practice, create an attribute that represents the ContactKey and have the SDK set a value for it. You can then query, join, or segment against it. See [Set or Clear Attributes](#set-or-clear-attributes).

## Set or Clear Attributes

Only the SDK can set or clear attribute key-value pairs; you can’t set or clear them in Engagement. The attribute key can’t be a [reserved word](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_attributes_manage.md#reserved-words), empty, or null. The attribute value can’t be null. The SDK trims whitespace from the beginning and end of the key and the value.

### Attribute Requirements

Keep these requirements in mind when you set or clear attributes.

- Specify dates in ISO 8601 format, such as `2024-05-07T13:28:31+00:00`.
- If you set an attribute to a datetime stamp after the SDK successfully initializes, the registration record is updated every time the SDK initializes.
- Don't create an attribute with a datetime value that constantly changes. For example, never set an attribute that tracks `LastUserInteraction`. Constantly changing attribute values negatively impacts performance.

### Manage Attributes in the SDK for Android

This code example shows how to set or clear attributes in the SDK for Android.

```
SFMCSdk.requestSdk { sfmcSdk ->
  // GIVEN
  val attributesMap = mutableMapOf<String, String>()
  attributesMap["firstName"] = "Salesforce"
  attributesMap["lastName"] = "Developer"
  val attributesToClear: List<String> = getAttributesToClear()

  sfmcSdk.identity.edit {
    // Set Attributes
    attributes.put("key1", "value1")
    attributes.putAll(attributesMap)
    attributes.set(attributesMap)

    // Clear Attributes
    attributes.clear("key1")
    attributes.clear("key1", "key2")
    attributes.clear(attributesToClear)
    attributes.clearAll()
  }

  // Get Attributes
  val attributes = sfmcSdk.identity.attributes
}
```

This code example shows how to set or clear attributes in the Salesforce Engagement SDK for Android apps that use SDK version 8.

```
SFMCSdk.requestSdk { sdk ->

  // GIVEN
  val attributesMap = mutableMapOf<String, String>()
  attributesMap["firstName"] = "Salesforce"
  attributesMap["lastName"] = "Developer"
  val attributesToClear: List<String> = getAttributesToClear()

  sdk.identity.run {

    // Setting Attributes
    setProfileAttribute("favoriteCRM", "Salesforce") // Set individual attributes
    setProfileAttributes(attributesMap) // Set multiple attributes

    // Clearing Attributes
    clearProfileAttribute("favoriteCRM") // Clear individual attributes
    clearProfileAttributes(attributesToClear) // Clear multiple attributes
  }

  // Getting Attributes
  sdk.mp { push ->
    val attributes = push.registrationManager.attributes
  }

}
```

### Manage Attributes in the SDK for iOS

This code example shows how to set or clear attributes in the Salesforce Engagement SDK for iOS that use SDK version 10 or higher.

```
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

For earlier versions of the SDK, use this code.

```
// Set an attribute for all modules
let success = SFMCSdk.identity.setProfileAttributes(["FavoriteTeamName": "favoriteTeamName"])
// Set attributes for Mobile Push Module only
let success = SFMCSdk.identity.setProfileAttributes([ModuleName.push: ["FavoriteTeamName": "favoriteTeamName"]])
// Set attributes individually for all modules
let success = SFMCSdk.identity.setProfileAttribute("FavoriteTeamName", "favoriteTeamName")
// Set attributes individually for Mobile Push Module only
let success = SFMCSdk.identity.setProfileAttribute("FavoriteTeamName", "favoriteTeamName", [ModuleName.push])

// Clear a single attribute
SFMCSdk.identity.clearProfileAttribute(key: "AttributeKey")

// Clear multiple attributes
SFMCSdk.identity.clearProfileAttributes(keys: ["AttributeKey1", "AttributeKey2"])

// Get all attributes
SFMCSdk.requestPushSdk { mp in
  let attributes = mp.attributes()
}
```

## Manage Tags

If you want your app to use tags, use the SDK to add or remove them. Tags can’t be empty or `null`. The SDK trims whitespace from the beginning and end of the tag.

This code example shows how to add or remove tags in the SDK for Android.

```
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

This code example shows how to add or remove tags in the SDK for Android apps that use SDK version 8.

```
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

This code example shows how to add or remove tags in the SDK for iOS version 10 or higher.

```
MarketingCloudSdk.requestSdk { mc in
    // Add a tag
    mc?.addTag("Hiking Supplies")
    // Remove a tag
    mc?.removeTag("Boating Gear")
    // Get all tags
    let tags = mc?.tags()
}
```

This code example shows how to add or remove tags on earlier versions of the SDK for iOS.

```
SFMCSdk.requestPushSdk { mp in
    // Add a tag
    mp.addTag("Hiking Supplies")
    // Remove a tag
    mp.removeTag("Boating Gear")
    // Get all tags
    let tags = mp.tags()
}
```

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d9a9e7550e8fee824bc6c04215b95710afc0b78a1a609da6b4199c827f638f0
title: Set Individual Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_register_contacts_devices/mc_next_register_contacts_devices_attributes_manage.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_register_contacts_devices_attributes_manage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91f36773b1abfb15f8db099b9410b716456e228f0e4fc75967c920fe2375ee03
products:
  - Marketing Cloud Engagement
---
# Set Individual Attributes

Attributes are key-value pairs that you can use to segment your audience and personalize your messages. Examples of attributes include first name, last name, loyalty level, channel preference, signup date, birthday, ZIP code, or a unique identifier.

## Manage Attributes in the Mobile App Messaging SDK for Android

This code example shows how to set, clear, and retrieve attributes in the Mobile App Messaging SDK for Android.

```javascript
SFMCSdk.requestSdk { sfmcSdk ->
      // Set/Update values in identity
      sfmcSdk.identity.edit {
          // add/update attributes to identity
          attributes.put("key", "value")
          attributes.putAll(mapOf("key1".to("value1"), "key2".to("value2")))

          // set/replace attributes in identity
          attributes.set("key3", "value3")
          attributes.set(mapOf("key1".to("value1"), "key2".to("value2")))

          // clearing attributes in identity
          attributes.clear("key")
          attributes.clear("key", "key1")
          attributes.clearAll()
      }

      // Read values from Identity
      val attributes = sfmcSdk.identity.attributes
  }
```

## Manage Attributes in the Mobile App Messaging SDK for iOS

This code example shows how to set, clear, and retrieve attributes in the Mobile App Messaging SDK for iOS.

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

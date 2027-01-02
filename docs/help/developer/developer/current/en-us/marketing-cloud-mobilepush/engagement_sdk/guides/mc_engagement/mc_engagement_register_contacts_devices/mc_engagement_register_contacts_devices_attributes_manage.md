---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2769eaa8973d5efce344512fa68de4c339b84f7c80032767fd4347d9191049ab
title: Set or Clear Attributes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_attributes_manage.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_attributes_manage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e6be266d507f524c9bcc89507a30d9b66b29dd80603c6b8ffea0ba03aaa34fe3
products:
  - Marketing Cloud Engagement
---
# Set or Clear Attributes

Use the Salesforce Engagement SDK to set or clear attribute key-value pairs.


**Android SDK v10+**

This code example shows how to set or clear attributes in the SDK for Android.

```java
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


**iOS SDK v10+**

This code example shows how to set or clear attributes in the SDK for iOS version 10 and later.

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


**Android SDK v8**

This code example shows how to set or clear attributes in the SDK for Android version 8.

```java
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


**iOS SDK v8**

For earlier versions of the SDK for iOS, use this code.

```swift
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



## Considerations for Managing Attributes

Keep these requirements in mind when you set or clear attributes.

- The attribute key can’t be a [reserved word](#reserved-words), empty, or null.
- The attribute value can’t be null.
- The SDK trims whitespace from the beginning and end of the key and the value.
- Specify dates in ISO 8601 format, such as `2024-05-07T13:28:31+00:00`.
- If you set an attribute to a datetime stamp after the SDK successfully initializes, the registration record is updated every time the SDK initializes.
- Don't create an attribute with a datetime value that changes regularly. For example, don’t set an attribute that tracks `LastUserInteraction`. Frequently changing attribute values has a negative impact on performance.

## Reserved Words

Some words are reserved and can’t be used as attribute names. The SDK ignores attempts to set or clear attributes that contain any of these words.

- `addressId`
- `alias`
- `apId`
- `backgroundRefreshEnabled`
- `badge`
- `channel`
- `contactId`
- `contactKey`
- `createdBy`
- `createdDate`
- `customObjectKey`
- `device`
- `deviceId`
- `deviceType`
- `gcmSenderId`
- `hardwareId`
- `hwid`
- `isHonorDst`
- `lastAppOpen`
- `lastMessageOpen`
- `lastSend`
- `locationEnabled`
- `messageOpenCount`
- `modifiedBy`
- `modifiedDate`
- `optInDate`
- `optInMethodId`
- `optInStatusId`
- `optOutDate`
- `optOutMethodId`
- `optOutStatusId`
- `platform`
- `platformVersion`
- `providerToken`
- `proximityEnabled`
- `pushAddressExtensionId`
- `pushApplicationId`
- `quietPushEnabled`
- `sdkVersion`
- `sendCount`
- `signedString`
- `source`
- `sourceObjectId`
- `status`
- `systemToken`
- `timezone`
- `utcOffset`

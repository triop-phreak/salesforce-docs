---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8887aed2f5b45295c5df52336653b624d42ecb0d3aa366f83cf35c5349de64c
title: Set the Contact Key
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices_set_contact_key.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_set_contact_key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c40fa576261088456c0c06881c350417c5882b9550f90fb7573e2c50202cc12a
products:
  - Marketing Cloud Engagement
---
# Set the Contact Key

To set the contact key, add the appropriate request to your app. In these code examples, replace `user@example.com` with the contact key you want to use.

**note:** To send messages to anonymous users only, skip this step. The contact key for an anonymous user is a random GUID.


**Android SDK v10+**

If you use version 10 or later of the SDK, use this code.

```java
SFMCSdk.requestSdk { sfmcSdk ->
  // Set contact key/profileId for all modules
  sfmcSdk.identity.edit {
      profileId = "uniquelyIdentifyingKey"
  }
  // Retrieve the contact key
  val profileId = sfmcSdk.identity.profileId
}
```


**iOS SDK 10+**


For version 10 or later of the iOS SDK, use this code.

```swift
// Set contact key for mobile push module
SFMCSdk.identity.edit { [self] model in
    model.profileId = "user@example.com"
    return model
}
// Retrieve the contact key
SFMCSdk.identity.get()?.profileId
```


**Earlier Android SDKs**


For earlier versions of the Android SDK, use this code.

```java
SFMCSdk.requestSdk { sfmcSdk ->
  // Set contact key for all modules
  sfmcSdk.identity.setProfileId("uniquelyIdentifyingKey")
  // OR set contact key only for the Mobile Push module
  sfmcSdk.identity.setProfileId("uniquelyIdentifyingKey", ModuleIdentifier.PUSH)
  // Retrieve the contact key
  sfmcSdk.mp {
    val contactKey = it.moduleIdentity.profileId
  }
}
```


**Earlier iOS SDKs**


For earlier versions of the iOS SDK, use this code.

```swift
// Set contact key for all modules
SFMCSdk.identity.setProfileId("user@example.com")
// OR set contact key only for the Mobile Push module
SFMCSdk.identity.setProfileId([ModuleName.push: "user@example.com"])
// Retrieve the contact key
SFMCSdk.requestPushSdk { mp in
    let contactKey = mp.contactKey()
}
```



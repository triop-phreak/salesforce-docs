---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7bfbfef7a21532753862009eb747025997c046232fa1914c647357825afd3454
title: Set the Party Identifier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_next/mc_next_register_contacts_devices/mc_next_register_contacts_devices_party_id.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_next_register_contacts_devices_party_id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0357c24c1030437d7d972d93b78dac44efcbf39ac41e2ff9c5bfd322d721ed20
products:
  - Marketing Cloud Engagement
---
# Set the Party Identifier

The party identifier is a unique identifier that represents an individual in Marketing Cloud. It can be a customer ID, mobile number, email address, loyalty number, or another value.

**note:** Skip this step if you want to send only to anonymous users. For an anonymous user, the party identifier is a random GUID.

To set the party identifier for Android apps, use this code example.

```java
SFMCSdk.requestSdk { sfmcSdk ->
  // Set/Update values in identity
  sfmcSdk.identity.edit {
    partyIdentificationNumber = "uniquelyIdentifyingNumber"
    partyIdentificationName = "uniquelyIdentifyingName"
    partyIdentificationType = "uniquelyIdentifyingType"
  }
  // Read values from Identity
  val partyIdentificationNumber = sfmcSdk.identity.partyIdentificationNumber
  val partyIdentificationName = sfmcSdk.identity.partyIdentificationName
  val partyIdentificationType = sfmcSdk.identity.partyIdentificationType
}
```

To set the party identifier for iOS apps, use this code example.

```swift
// Set party details for all modules
SFMCSdk.identity.edit { [self] model in
  model.partyIdentificationNumber = "uniquelyIdentifyingNumber"
  model.partyIdentificationName = "uniquelyIdentifyingName"
  model.partyIdentificationType = "uniquelyIdentifyingType"
  return model
}
// Retrieve the party details
let partyIdentificationNumber = SFMCSdk.identity.get()?.partyIdentificationNumber
let partyIdentificationName = SFMCSdk.identity.get()?.partyIdentificationName
let partyIdentificationType = SFMCSdk.identity.get()?.partyIdentificationType
```

**tip:** Optimize API calls to Marketing Cloud Next by updating the locally stored Individual record only when your app is in the foreground. If your app is in the background, the SDK initializes to show a notification or to pre-cache messages, resulting in unnecessary communication with Marketing Cloud Next.

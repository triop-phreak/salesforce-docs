---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c953fac0bea2aa86e11bb26e954f1c1fddbee9c944809889fc0df3696a8fd7e9
title: Provision Contact Center Keys Automatically
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/voice-pt-dev-guide/guides/voice-pt/voice-pt-advanced-key-provisioning.md
canonical_url: https://developer.salesforce.com/docs/service/voice-pt-dev-guide/guide/voice-pt-advanced-key-provisioning.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85f89ea20973f250533ae64e253bbda3e04028d0b38e9e6a6412d79779f21733
products:
  - Service Cloud Voice
---

# Provision Contact Center Keys Automatically

When a contact center is created and connected with the partner telephony system, the public key for the contact center can be provisioned automatically with an Apex call to the partner system.

The key can also be renewed by clicking the **Update Key** button in the contact center details page, or by using the **Update Key** dropdown action in the contact center list page.

Update the contact center key during scheduled maintenance or off-peak hours to avoid any disruptions.

![Update key button](https://developer.salesforce.com/media/voice-pt-dev-guide/voice_pt_update_key.png)

For automated key provisioning and renewal, the following requirements must be met:

1.  Partners must set the `CapabilitiesSupportsKeyProvisioning` capability to `true` in their [ConversationVendorInfo](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_conversationvendorinfo.htm) object.
2.  The Apex integration class must implement the `KeyProvider` interface. This interface includes the `getPublicKey` method, which is called when the key is provisioned or renewed and returns the public key and its expiration date.

    When a contact center has an expired public key, the expiration date on the contact center details page and the contact center list page has a red circle with a slash icon next to it. When the public key expires within 5 days, it has a yellow warning icon next to it.



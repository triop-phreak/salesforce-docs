---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad7d44e0e39002966190a4db70bf40e31a32a64da3fa41d2adb6eb27fecb6e5a
title: VoiceUserPreferences
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voiceuserpreferences.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voiceuserpreferences.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2612070e6595bb1ae5700be291875db75a334f16c7821a69bf857569566cadc
products:
  - Salesforce Platform
---
# VoiceUserPreferences

Represents the number the user displays when making outbound calls.

## Version

Introduced in API version 41.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### CallerIdType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The number displayed for outbound calls.
- **Possible values:**
  - **VendorLine**
  - **CompanyNumber**
  - **LocalPresence**
  - **CustomCallerId**

### DeskPhoneNumber

- **Type:** phone
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A separate phone number users can utilize as part of a call bridge.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the phone number owner.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceUserPreferencesOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceUserPreferencesShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)


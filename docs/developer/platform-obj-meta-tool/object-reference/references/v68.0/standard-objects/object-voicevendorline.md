---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2fc7c785f38dc9dfb7ac623d49308f4aed6182b0b1469686c684b127c089062b
title: VoiceVendorLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-voicevendorline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicevendorline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 010aa471d1e2ff11cc3980c480d10b008234c4a882c0978a004540d3a61f452e
products:
  - Salesforce Platform
---
# VoiceVendorLine

Represents a user’s phone number reserved with the vendor.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### CallUsageInSecondsLastMonth

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** An org’s total call usage last month in seconds.

### OwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the user who owns the phone number.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PhoneNumber

- **Type:** phone
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The unique vendor phone number.

### ShouldRecord

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Reserved for future use.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Specifies whether the number is currently active or released.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user using the phone number.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### VoiceVendorInfoId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Dialer vendor.

This is a relationship field.
- **Relationship name:** VoiceVendorInfo
- **Relationship type:** relationship
- **Refers to:** [VoiceVendorInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicevendorinfo.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceVendorLineOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceVendorLineShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)


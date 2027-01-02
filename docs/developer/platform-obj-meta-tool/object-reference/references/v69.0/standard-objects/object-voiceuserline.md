---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f628c773ef13da44421c150dedbe8d8f084f9933d4ff83c3722feb536d38ab54
title: VoiceUserLine
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voiceuserline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voiceuserline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d106e1ac17fd0540344106f8ef4baf2859838494eb4b01ea6153449b7c238135
products:
  - Salesforce Platform
---
# VoiceUserLine

Represents a user’s forwarding phone number.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- As of Spring ’20 and later, only your Salesforce org's internal users can access this object.

## Fields

### IsCustomCallerId

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the number is a custom caller ID (`true`) or not (`false`).

### IsVerified

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Reserved for future use.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** The name of the phone number.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the user who owns the phone number.

### PhoneNumber

- **Type:** phone
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The user’s phone number.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user using the phone number.

### VendorVerifiedCallerIdKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID for a custom phone number provided by the Sales Dialer service provider.

### VoiceVendorInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the related Sales Dialer service provider.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [VoiceUserLineOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [VoiceUserLineShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)


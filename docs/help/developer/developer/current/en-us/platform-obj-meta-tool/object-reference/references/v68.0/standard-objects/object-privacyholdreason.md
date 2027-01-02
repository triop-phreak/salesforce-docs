---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc50ba3f7909644d35ec54307a93e080d56e4f2ab3b4e574484acc88aa6bc833
title: PrivacyHoldReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-privacyholdreason.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyholdreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04e0fb5b59265b3c9dc3ab6f1f5030b7e9f96e5484513ab1862436ee2ccd67c7
products:
  - Salesforce Platform
---
# PrivacyHoldReason

Represents the business or legal purpose for why a record has a Privacy Hold.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available for users with the Privacy Center license and the Manage Privacy Hold user permission.

## Fields

### Detail

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The details of the Privacy Hold Reason, such as the business or legal purpose for the hold.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Privacy Hold Reason.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The ID of the owner of the account associated with this customer.

This field is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)


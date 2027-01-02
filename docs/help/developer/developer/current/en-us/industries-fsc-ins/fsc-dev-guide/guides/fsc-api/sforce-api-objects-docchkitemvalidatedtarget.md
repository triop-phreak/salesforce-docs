---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1864940349de45d47ff07726a0912c205ab621df2ff61d04700b3b20636716a6
title: DocChkItemValidatedTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-docchkitemvalidatedtarget.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-docchkitemvalidatedtarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d033fc231f540fa30f4fa9ce2b8c5e189485e9edc843b4214e30a913291bf0aa
products:
  - Financial Services
---

# DocChkItemValidatedTarget

Represents the details of the document checklist item and the target object against which the document checklist item was validated. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DocumentChecklistItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The document checklist item against which a target reference object is validated.

  This field is a relationship field.

- **Relationship Name**: DocumentChecklistItem
- **Relationship Type**: Lookup
- **Refers To**: DocumentChecklistItem

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the validation of the target reference object is active (true) or not (false).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the Document Checklist Item Validated Target record.

### TargetReferenceObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The object validated against a document checklist item.

  This field is a polymorphic relationship field.

- **Relationship Name**: TargetReferenceObject
- **Relationship Type**: Lookup
- **Refers To**: IdentityDocument, PartyProfile, PartyProfileAddress, PartyProfileRisk, PartyScreeningSummary

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DocChkItemValidatedTargetChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [DocChkItemValidatedTargetFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [DocChkItemValidatedTargetHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [DocChkItemValidatedTargetOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [DocChkItemValidatedTargetShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.

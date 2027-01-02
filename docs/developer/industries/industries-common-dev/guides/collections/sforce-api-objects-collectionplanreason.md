---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61f12c96316664108b92f2b844b4dbe0d720eb7e7a943852a754b2c6dd7d5e7c
title: CollectionPlanReason
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/collections/sforce-api-objects-collectionplanreason.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-collectionplanreason.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f54464677b8c148f8d0bb13053e3e9e3e44664cea45bf345eeae5b28ef2afe3c
products:
  - Industry Solutions
---

# CollectionPlanReason

Represents the reason for initiating the collection process, including non-payment of bills, bankruptcy, outstanding invoices, and deceased account holders. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Code

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: A unique code that represents the collection plan reason.

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A description of the reason for initiating the collection.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if the collection plan reason is active (`true`) or not (`false`).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and \<parmname\>LastReferenceDate\</parmname\> is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The reason for initiating the collection.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The ID of the owner of the collection plan reason record.

  This field is a relationship field.

- **Relationship Name**: Owner
- **Refers To**: User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CollectionPlanReasonChangeEvent](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.


- [CollectionPlanReasonHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [CollectionPlanReasonOwnerSharingRule](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [CollectionPlanReasonShare](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.

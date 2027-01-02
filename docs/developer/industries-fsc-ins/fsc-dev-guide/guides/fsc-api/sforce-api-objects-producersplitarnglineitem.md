---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57d1b2896fc1d6e74214e69421d24014d6df9f7cd8d308125650b47e31231ae5
title: ProducerSplitArngLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-producersplitarnglineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-producersplitarnglineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcbc9464032bfc61a308e0872bbca5c2d45f05f8ede6335e77d2e7f10cda7989
products:
  - Financial Services
---

# ProducerSplitArngLineItem

Represents compensation information for a producer associated with service or an item. This object is available in API version 61 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: If multiple currencies are enabled, this field contains the currency ISO code associated with the record.
- **Default value**: `USD`
- **Possible values**:

  - `EUR`—Euro
  - `GBP`—British Pound
  - `USD`—U.S. Dollar

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the producer split arrangement line item record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProducerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The producer associated with the line item.

  This field is a relationship field.

- **Relationship Name**: Producer
- **Refers To**: Producer

### ProducerRelationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the relationship of producer with the brokerage.
- **Possible values**:

  - `External`
  - `Internal`

### ProducerRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The role of the producer associated with the line item.
- **Possible values**:

  - `Primary Producer`
  - `Secondary Producer`
  - `Tertiary Producer`

### ProducerSplitArrangementId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The parent producer split arrangement associated with the line item.

  This field is a relationship field.

- **Relationship Name**: ProducerSplitArrangement
- **Relationship Type**: Master-detail
- **Refers To**: ProducerSplitArrangement (the master object)

### ShouldReceiveRoundedAmount

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the producer receives a rounded value from the split amount.
- **Default value**: `false`

### SplitAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount that the producer gets paid for the split.

### SplitPercentage

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The commission percentage associated with the split.

### SplitType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of split.
- **Possible values**:

  - `Bonus`
  - `Book of Business`
  - `Commission`
  - `Override`
  - `Revenue Allocation`

### SseqProducerSplitArngId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The subsequent producer split arrangement associated with the line item.

  This field is a relationship field.

- **Relationship Name**: SseqProducerSplitArng
- **Refers To**: ProducerSplitArrangement

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProducerSplitArngLineItemChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [ProducerSplitArngLineItemHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ProducerSplitArngLineItemOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ProducerSplitArngLineItemShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.

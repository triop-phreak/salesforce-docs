---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f04cb450d2089aec95ca0fa8301ac10b89a0f731d08d32101896cf059eda49e2
title: ProducerRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-producerrelationship.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-producerrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d52d166990d49e261400354858fc11f9224aa372847d0a17642f326dccf0b279
products:
  - Financial Services
---

# ProducerRelationship

Represents the relationship between producer team and associated producers. This object is available in API version 62 and later.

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

### EffectiveDate

- **Type**: date
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The date from when the relationship becomes effective.

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date until when the relationship remains effective.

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
- **Description**: The name of the producer relationship record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ProducerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The primary producer of the team.

  This field is a relationship field.

- **Relationship Name**: Producer
- **Relationship Type**: Master-detail
- **Refers To**: Producer (the master object)

### RelatedProducerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The producer that’s associated with the primary producer of the team.

  This field is a relationship field.

- **Relationship Name**: RelatedProducer
- **Refers To**: Producer

### RelatedProducerRole

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the role of the producer that’s associated with the primary producer of the team.

### ShouldReceiveRoundedAmount

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the producer receives a rounded value from the split amount.
- **Default value**: `false`

### SplitAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount that the producer gets paid for the split.

### SplitPercent

- **Type**: percent
- **Properties**: Create, Filter, Sort, Update
- **Description**: The percentage of split to be earned as commission by each producer in the team.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProducerRelationshipChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [ProducerRelationshipHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [ProducerRelationshipOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [ProducerRelationshipShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.

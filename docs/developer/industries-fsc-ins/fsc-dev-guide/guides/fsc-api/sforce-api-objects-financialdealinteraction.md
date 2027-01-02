---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2a728db8fd345bc23f66b07543bad65f9acc515d61ffdc21082864228b5ae0f
title: FinancialDealInteraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-financialdealinteraction.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-financialdealinteraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 590b8331528b077fc90322e74c8824975610db9349c4fdef55bc0ed23f89f272
products:
  - Financial Services
---

# FinancialDealInteraction

Represents a junction between an interaction and a financial deal. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Notes about the financial deal associated with the interaction.

### FinancialDealId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The financial deal associated with the interaction.

  This is a relationship field.

- **Relationship Name**: FinancialDeal
- **Relationship Type**: Lookup
- **Refers To**: FinancialDeal

### InteractionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The interaction associated with the financial deal interaction record.

  This is a relationship field.

- **Relationship Name**: Interaction
- **Relationship Type**: Lookup
- **Refers To**: Interaction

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
- **Description**: The name of the financial deal interaction record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FinancialDealInteractionChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [FinancialDealInteractionFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [FinancialDealInteractionHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

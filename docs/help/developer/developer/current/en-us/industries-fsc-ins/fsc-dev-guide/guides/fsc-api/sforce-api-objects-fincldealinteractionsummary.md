---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15e20e2605ed0dae64f0788042ecbe8286fb4afcd2e2b6b5b8caca0a2201cc4c
title: FinclDealInteractionSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-fincldealinteractionsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-fincldealinteractionsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55b1b4196395195ef48e8f7a864c04a6c445d8445e449bc1ea72b454bfb31a80
products:
  - Financial Services
---

# FinclDealInteractionSummary

Represents a junction between an interaction summary and a financial deal. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Comment

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Notes about the financial deal associated with the interaction summary.

### FinancialDealId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The financial deal associated with the interaction summary.

  This is a relationship field.

- **Relationship Name**: FinancialDeal
- **Relationship Type**: Lookup
- **Refers To**: FinancialDeal

### InteractionSummaryId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The interaction summary associated with the financial deal interaction summary record.

  This is a relationship field.

- **Relationship Name**: InteractionSummary
- **Relationship Type**: Lookup
- **Refers To**: InteractionSummary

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
- **Description**: The name of the financial deal interaction summary record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [FinclDealInteractionSummaryChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [FinclDealInteractionSummaryFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [FinclDealInteractionSummaryHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

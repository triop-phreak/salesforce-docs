---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c768b79a13debf8fd60ffd4758ca201b7dd622fc4df2737a4fe19ab9b07f2df
title: QuoteLineItemGroupClass
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-quotelineitemgroupclass.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-quotelineitemgroupclass.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9d246d8b33d10364eae6534142b066415e5a8a35b54c6aeb6e694a2df6ea6cb
products:
  - Financial Services
---

# QuoteLineItemGroupClass

Represents the association of a Quote Line Item to GroupClass. Use this entity for large group quoting process when multiple group classes are attributed on a single quote line item. Child object of Quote. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### GroupClassId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The group class associated with the quote and quote line item.

  This is a relationship field.

- **Relationship Name**: GroupClass
- **Relationship Type**: Lookup
- **Refers To**: GroupClass

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the quote line item group class.

### QuoteLineItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The quote line item associated with the quote line item group class.

  This is a relationship field.

- **Relationship Name**: QuoteLineItem
- **Relationship Type**: Lookup
- **Refers To**: QuoteLineItem

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [QuoteLineItemGroupClassChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [QuoteLineItemGroupClassFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [QuoteLineItemGroupClassHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

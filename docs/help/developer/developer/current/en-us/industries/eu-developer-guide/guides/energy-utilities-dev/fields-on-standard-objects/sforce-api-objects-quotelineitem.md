---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4ab2683f7ef8f00678ee46c5494d0770f99c5872cdc48463c225e38b8ad4f72
title: QuoteLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-quotelineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-quotelineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3beb87b846d5105305292afbc20d599a198a2861a4ead195392a22a682fa140f
products:
  - Energy and Utilities
---

# QuoteLineItem

Each row represents a quote line item, which is a member of the list of Product2 products associated with a quote, along with other information about those line items on that quote. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BillingAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The billing profile associated with the quote line item.

This field is a relationship field.

- **Relationship Name**: BillingAccount
- **Refers To**: BillingAccount

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[QuoteLineItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html):** Change events are available for the object.

**See Also**

- [QuoteLineItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotelineitem.html)

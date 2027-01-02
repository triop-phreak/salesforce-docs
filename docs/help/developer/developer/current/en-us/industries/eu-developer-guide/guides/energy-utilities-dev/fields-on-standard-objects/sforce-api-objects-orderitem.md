---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe4ea0bbc4207fee4fd14e745bc4014dc238e16c272828ca31e18af1df8c9b8f
title: OrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-orderitem.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-orderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd0fa87eb62be68007391b2145cdf6788551f3879227ebe0c7f0ff561290b804
products:
  - Energy and Utilities
---

# OrderItem

Each row represents an order product that your organization sells. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

### BillingAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The billing profile associated with the order item.

This field is a relationship field.

- **Relationship Name**: BillingAccount
- **Refers To**: BillingAccount

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[OrderItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html):** Change events are available for the object.

**See Also**

- [OrderItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitem.html)

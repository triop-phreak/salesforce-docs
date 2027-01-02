---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c784fc83c7ed3a60fefe68f89bb9d02b138d6a8b84ccaf153566cf131f27382d
title: Transaction Management Fields on Object State Transition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/quote-and-order-capture-fields-on-object-state-transition.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-fields-on-object-state-transition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e957bdffa7ba30c2147bc40f78296c659e8bac371d7d1aa7942995df1f6f8446
products:
  - Revenue Cloud
---

# Transaction Management Fields on Object State Transition

Standard and custom fields extend the standard Object State Transition object for use in Transaction Management to define the valid transition between two statuses. This object is available in API version 60.0 and later.

## CustomPermissionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the associated custom permission.

This field is a relationship field.

**Relationship Name:** CustomPermission

**Relationship Type:** Lookup

**Refers To:** CustomPermission


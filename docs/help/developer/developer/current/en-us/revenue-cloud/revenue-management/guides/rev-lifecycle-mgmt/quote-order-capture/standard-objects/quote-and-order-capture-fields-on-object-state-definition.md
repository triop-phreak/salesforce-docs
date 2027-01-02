---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4163a6bc7e4c42bbe327bea2b75e6259c80893397fd15f0a6042012ab77c921a
title: Transaction Management Fields on Object State Definition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/quote-and-order-capture-fields-on-object-state-definition.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-fields-on-object-state-definition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71fec43f4f78df1977d416b68da8cc75d4e68e4ca630b7b26b439b0228d1e916
products:
  - Revenue Cloud
---

# Transaction Management Fields on Object State Definition

Standard and custom fields extend the standard Object State Definition object for use in Transaction Management to represent the object state model for a particular status field for an entity.  This object is available in API version 60.0 and later.

## AppUsageType

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This field indicates under which AppUsageType the transition applies to. For example, ObjectStateDefinition associated with “Revenue Lifecycle Management” AppUsageType will apply to quotes, assets, or orders associated with “Revenue Lifecycle Management”.


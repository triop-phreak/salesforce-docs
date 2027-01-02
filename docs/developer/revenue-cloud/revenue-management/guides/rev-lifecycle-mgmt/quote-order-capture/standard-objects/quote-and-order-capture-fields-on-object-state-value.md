---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dac234627f8cc264fdd4e89b75410773a14af79dd9f8bf7622a53487af191ff6
title: Transaction Management Fields on Object State Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/quote-and-order-capture-fields-on-object-state-value.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/quote-and-order-capture-fields-on-object-state-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b351bd68f43c00e405021deae9ae21f72c77413760fd500a034e14f380a2ea70
products:
  - Revenue Cloud
---

# Transaction Management Fields on Object State Value

Standard and custom fields extend the standard Object State Transition object for use in Transaction Management This object is available in API version 60.0 and later.

## CustomPermissionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the associated custom permission.

This field is a relationship field.

**Relationship Name:** CustomPermission

**Relationship Type:** Lookup

**Refers To:** CustomPermission


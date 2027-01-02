---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc16a009a6fb6234035d91bc7cd7c81913228b400a0ca0a3e9271be06a7ecc15
title: OrderItemRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-orderitemrecipient.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-orderitemrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e3ddd5a8b09b5119fa8384b0439b94f32d859dc9802a930f250b2b61e3fb21c
products:
  - Energy and Utilities
---

# OrderItemRecipient

Each row represents a site, employee, or other objetcs for which services are being ordered. This includes essential details such as the recipient's name, contact information, and the specific site or location where the services will be provided. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### LocationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the customer's location to install or deliver the product or service.

This field is a relationship field.

- **Relationship Name**: Location
- **Refers To**: Location

**See Also**

- [OrderItemRecipient](https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-orderitemrecipient.html)

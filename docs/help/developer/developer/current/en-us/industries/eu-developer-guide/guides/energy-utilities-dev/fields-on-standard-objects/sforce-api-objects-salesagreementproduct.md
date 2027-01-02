---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6f761c63750b62fc49c1f89122686f4246c892debcfbb14529c8bbba888448a
title: SalesAgreementProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/fields-on-standard-objects/sforce-api-objects-salesagreementproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-salesagreementproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 101e1f2bbabf8edf9080c3c92539875269b0b7a5028bfb1ffe9f01a7dd31c276
products:
  - Energy and Utilities
---

# SalesAgreementProduct

Each row represents the total quantity or amount and the default pricing information of a product or category across the total time period of the sales agreement. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### SalesAgreeProdtRecipientId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The sales agreement product recipient associated with the sales agreement product.

This field is a relationship field.

- **Relationship Name**: SalesAgreeProdtRecipient
- **Refers To**: SalesAgreementProductRecipient

**See Also**

- [SalesAgreementProduct](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-salesagreementproduct.html)

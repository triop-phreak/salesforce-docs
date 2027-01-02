---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d05a0e648c6e4a9023670cdb617e6ebfe7d22503fdee2b8f41b8769a7a4b8b42
title: QuoteLineGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-quotelinegroup.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-quotelinegroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87e8e7d423a51a93c65241e77df4c9ef482191e4806c8ffeebe006864f569fff
products:
  - Life Sciences
---

# QuoteLineGroup

This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExpectedDeliveryDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The estimated date when products are delivered.

### ShippingContactPointAddressId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The delivery address for products.

  This field is a relationship field.

- **Relationship Name**: ShippingContactPointAddress
- **Refers To**: `ContactPointAddress`

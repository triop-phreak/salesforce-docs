---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4b85ab5b0f002aa28f061dae29226e09f13f24994d7d59d2025da2c6139720e
title: ProductItemTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-productitemtransaction.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-productitemtransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 999d1a3d6bac26746b142277004c7a70e7481795c82553c1b61a5f4c2d50e6c8
products:
  - Life Sciences
---

# ProductItemTransaction

Standard and custom fields extend the standard Product Item Transaction object to represent information about an action taken on a product item. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ProductionBatchId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The production batch associated with transacted products.

  This field is a relationship field.

- **Relationship Name**: ProductionBatch
- **Refers To**: ProductionBatch

**See Also**

- [_Object Reference for the Salesforce Platform_: ProductItemTransaction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productitemtransaction.htm)

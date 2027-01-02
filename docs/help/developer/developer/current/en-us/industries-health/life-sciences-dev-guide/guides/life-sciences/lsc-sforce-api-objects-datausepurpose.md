---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8672253efb79b6960aa8254d880f6045109b3afc45da3d62d8b86b2f415c99a
title: DataUsePurpose
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-datausepurpose.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-datausepurpose.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6668a6b6494fce33e2b89788320be6ec58fc4270f446d1b4dd2c4ec9d58999df
products:
  - Life Sciences
---

# DataUsePurpose

Standard and custom fields extend the standard Data Use Purpose object to represent information about the reason for contacting a prospect or customer. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### PurposeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of an object containing data specific to the data use purpose.

  This field is a polymorphic relationship field.

- **Relationship Name**: Purpose
- **Refers To**: Asset, CareProgram, CareRegisteredDevice, LifeSciMarketableProduct, Product2


**See Also**

- [_Object Reference for the Salesforce Platform_: DataUsePurpose](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_datausepurpose.htm)

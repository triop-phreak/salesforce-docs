---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8a9306479161f2068685239fb33dc4d382672a21fc7b988c86c1f72eb23a768
title: ClaimItemAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimitemattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimitemattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 986c2da9b6426ef2a336a54c7ba5bf9df39fbba5401a6bceacff038d623356e5
products:
  - Financial Services
---

# ClaimItemAttribute

Represents attributes for a claim item. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The attribute definition associated with the claim item attribute.

### AttributeName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The name of the attribute.

### AttributePicklistValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The attribute picklist value associated with the claim item attribute.

### AttributeValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the attribute.

### ClaimItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The claim item associated with the claim item attribute.

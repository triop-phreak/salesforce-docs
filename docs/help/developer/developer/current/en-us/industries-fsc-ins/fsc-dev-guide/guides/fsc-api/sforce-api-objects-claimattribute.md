---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 836f4d2d188e09f2182f7905a4787e7274f5d25639032919b0983011fa07f3e2
title: ClaimAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64a333819fd9398e1687017e942df49612fcba7ab7367180c97cb6b7f8dffdfd
products:
  - Financial Services
---

# ClaimAttribute

Represents attributes for a claim. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The attribute definition associated with the claim attribute.

### AttributeName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The name of the attribute.

### AttributePicklistValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The attribute picklist value associated with the claim attribute.

### AttributeValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the attribute.

### ClaimId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The claim associated with the claim attribute.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e9f9341af29db8937d1abb1b1929542077e9d93411b317c6b4c38347561410d
title: InsPolicyCoverageAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicycoverageattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicycoverageattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6583ecd7a8b623e551b42b721675c9f84140f270e2d75afd4781eef802969ab
products:
  - Financial Services
---

# InsPolicyCoverageAttribute

Represents attributes for insurance policy coverage. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The attribute definition associated with the Insurance Policy Coverage Attribute.

  This field is a relationship field.

### AttributeName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The name of the attribute.

### AttributePicklistValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The attribute picklist value associated with the Insurance Policy Coverage Attribute.

  This field is a relationship field.

### AttributeValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the attribute.

### InsurancePolicyCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The insurance policy coverage associated with the Insurance Policy Coverage Attribute.

  This field is a relationship field.

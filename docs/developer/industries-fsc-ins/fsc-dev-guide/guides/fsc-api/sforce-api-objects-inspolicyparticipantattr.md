---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3d536953308931e0dcb517329f864178c6f04e215e6270aa8b85c3d924bb998
title: InsPolicyParticipantAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicyparticipantattr.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicyparticipantattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: deae534e9c6d590bc744b5bb7fd103d715091ad6eed4116d1554c405f793bfe2
products:
  - Financial Services
---

# InsPolicyParticipantAttr

Represents attributes for insurance policy participant. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The attribute definition associated with the Insurance Policy Participant Attribute.

  This field is a relationship field.

### AttributeName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The name of the attribute.

### AttributePicklistValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The attribute picklist value associated with the Insurance Policy Participant Attribute.

  This field is a relationship field.

### AttributeValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the attribute.

### InsurancePolicyParticipantId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The insurance policy participant associated with the Insurance Policy Participant Attribute.

  This field is a relationship field.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aca39fb8e753e3a99ef02d6038bb65c6b5ae7507fbe81443e637a594b255b6da
title: InsurancePolicyAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-insurancepolicyattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-insurancepolicyattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c28371521b54868bdf8fc27eebb75d37f1d289d8bfbcc03ca53df06c9dd6d143
products:
  - Financial Services
---

# InsurancePolicyAttribute

Represents attributes for insurance policy. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The attribute definition associated with the Insurance Policy Attribute.

  This field is a relationship field.

- **Relationship Name**: AttributeDefinition
- **Refers To**: AttributeDefinition

### AttributeName

- **Type**: string
- **Properties**: Filter, Group, idLookup, Nillable, Sort
- **Description**: The name of the attribute.

### AttributePicklistValueId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The attribute picklist value associated with the Insurance Policy Attribute.

  This field is a relationship field.

### AttributeValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the attribute.

### InsurancePolicyId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The insurance policy associated with the Insurance Policy Attribute.

  This field is a relationship field.

**note:** The InsurancePolicyAttribute object is backed by the Attribute Value Store, a virtual entity that isn't supported in Apex test classes. To create these records programmatically, use a flow instead of an Apex test class.

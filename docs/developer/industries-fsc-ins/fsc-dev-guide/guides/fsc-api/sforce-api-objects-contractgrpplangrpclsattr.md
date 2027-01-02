---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28e893f56b6716df14726319d0c33bff2e7dcc2a478a611d53e63cb5a87ad7cc
title: ContractGrpPlanGrpClsAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-contractgrpplangrpclsattr.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-contractgrpplangrpclsattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac30c1885c8aa547b16f1c447e10d3f1c6781e5c6974cfdd0e4dc6e5badf53fd
products:
  - Financial Services
---

# ContractGrpPlanGrpClsAttr

Represents a view of the attributes selected for each contract group plan group class. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The attribute definition associated with the contract group plan group class attribute.

    This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Refers To**: AttributeDefinition

### AttributeName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the attribute in the contract group plan group class.

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An attribute associated with the contract group plan group class when the attribute is of type Picklist.

    This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Refers To**: AttributePicklistValue

### ContractGroupPlanGroupClassId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent contract group plan group class that's associated with the contract group plan group class attribute.

    This field is a relationship field.

-   **Relationship Name**: ContractGroupPlanGroupClass
-   **Relationship Type**: Master-detail
-   **Refers To**: ContractGroupPlanGroupClass (the master object)

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Id of the attribute in a contract group plan group class.

### Value

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The value of an attribute in the contract group plan group class.


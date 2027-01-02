---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8f088ad84d5e39ed4070f8d540d4e929c7805bc66a7f78c729fc93010be2dac
title: ContractGroupPlanAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-contractgroupplanattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-contractgroupplanattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1a89db2714de7f25935f1a7d80309054c958214c274445a77da39e0268084a4
products:
  - Financial Services
---

# ContractGroupPlanAttribute

This object is available in API version XX.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**:

    This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Refers To**: AttributeDefinition

### AttributeName

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:

    This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Refers To**: AttributePicklistValue

### ContractGroupPlanId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**:

    This field is a relationship field.

-   **Relationship Name**: ContractGroupPlan
-   **Relationship Type**: Master-detail
-   **Refers To**: ContractGroupPlan (the master object)

### ExternalId

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update

### Value

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update


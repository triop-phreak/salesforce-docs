---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac787ab531386dc270a800a6dfacfdf1495dbce71b9ed8d31d467e07f928b940
title: InsPolicyCvrBnftAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicycvrbnftattribute.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicycvrbnftattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46e457a8f8650b7c0f5f113fd7a152f0ef67bf29d0ac5fb387c1f5b467c5b962
products:
  - Financial Services
---

# InsPolicyCvrBnftAttribute

Represents a view of the attributes on an insurance policy coverage benefit. This object is available in API version 62 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AttributeDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The attribute definition associated with the insurance policy coverage benefit attribute.

    This field is a relationship field.

-   **Relationship Name**: AttributeDefinition
-   **Refers To**: AttributeDefinition

### AttributePicklistValueId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The attribute picklist value associated with the insurance policy coverge benefit attribute.

    This field is a relationship field.

-   **Relationship Name**: AttributePicklistValue
-   **Refers To**: AttributePicklistValue

### InsPolicyCoverageBenefitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent insurance policy coverage benefit associated with the insurance policy coverage benefit attribute.

    This field is a relationship field.

-   **Relationship Name**: InsPolicyCoverageBenefit
-   **Relationship Type**: Master-detail
-   **Refers To**: InsPolicyCoverageBenefit (the master object)

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the insurance policy coverage benefit attribute.

### Value

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The insurance policy coverage benefit attribute value.


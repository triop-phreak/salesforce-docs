---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 957293f466f54df8070d3c208a452d0867f575186d972cc7cd44a38c43b06a57
title: LifeSciDataChgDefRecType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescidatachgdefrectype.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescidatachgdefrectype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03fac1caaf31f54d68261dab7d41bc382fcf6b5f6e24d14412dc7659de62a8b5
products:
  - Life Sciences
---

# LifeSciDataChgDefRecType

Represents the management of data validation for the object by record type.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ExternalValidationSysName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Defines the system used for external validation, for example, OneKey and LEXI.

### IsNewRecApprovalRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether the object record must be created only after the data change request is approved (`true`) or not (`false`).
-   **Default value**: `false`

### LifeSciDataChgRqstDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The data change definition associated with the object.

    This field is a relationship field.

-   **Relationship Name**: LifeSciDataChgRqstDef
-   **Relationship Type**: Master-detail
-   **Refers To**: LifeSciDataChangeDef (the master object)

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The record type identifier for the validation system for the data change definition.

    This field is a relationship field.

-   **Relationship Name**: RecordType
-   **Refers To**: RecordType

### ValidationType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies whether the validation type is internal or external for the data change request.
-   **Possible values**:

    -   `External`
    -   `Internal`


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66e4bbde4402c83c02f18b25a0ea64cd6902eb2c4409d67e1e6c052a2d3bfaa0
title: InsProductClauseVariableMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/standard-objects/sforce-api-objects-insproductclausevariablemap.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/sforce-api-objects-insproductclausevariablemap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c425333e45b7adf498f6dfcdbf41414c4634ea2f51aac2af9a0ea39f21539850
products:
  - Insurance
---

# InsProductClauseVariableMap

Represents the mapping between a token defined in an insurance clause and the product attributes that populate the token value at runtime. For example, a Free Look clause allows a customer to cancel a policy within a certain number of days. The number of days is a variable (or, token) that's populated using product-specific attributes.  This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Attribute

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the context attribute that's mapped to the variable.

### InsuranceProductClauseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**:

    This field is a relationship field.

-   **Relationship Name**: InsuranceProductClause
-   **Relationship Type**: Master-detail
-   **Refers To**: InsuranceProductClause (the master object)

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`), but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the insurance product clause mapping.

### VariableDataType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of the variable used in the clause template.
-   **Possible values**:

    -   `boolean`
    -   `currency`
    -   `date`
    -   `datetime`
    -   `number`
    -   `percent`
    -   `picklist`
    -   `reference`
    -   `string`

### VariableName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the variable used in the clause template.


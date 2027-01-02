---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f7d399e97a75479f05232ca2863ac35bc7045ee02db0579ec4c62d8b3031d72
title: IntegrationProviderAttr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-integrationproviderattr.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-integrationproviderattr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc44c98a502166ee45d0b9509db07023d5017bd43eb74e7a0ba614c7461b2724
products:
  - Financial Services
---

# IntegrationProviderAttr

Represents information about the attributes that are used in the definition for an integration provider. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DataType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the data type of the attribute.
-   **Possible values**:

    -   `Boolean`
    -   `Date`
    -   `DateTime`—Date Time
    -   `Double`
    -   `Integer`
    -   `Percentage`
    -   `String`

### DateTimeValue

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date time value of the attribute.

### DateValue

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date value of the attribute.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the attribute.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The developer name of the integration provider attribute.

### DoubleValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The double value of the attribute.

### IntegerValue

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The integer value of the attribute.

### IntegrationProviderDefId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The integration provider definition that's associated with the attribute.

    This field is a relationship field.

-   **Relationship Name**: IntegrationProviderDef
-   **Relationship Type**: Lookup
-   **Refers To**: IntegrationProviderDef

### IsRequired

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates if the attribute is required (true) or not (false).
-   **Default value**: `false`

### IsTrueOrFalseValue

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The value in the boolean field of the attribute.
-   **Default value**: `false`

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The master label of the attribute.

### PercentageValue

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage value of the attribute.

### StringValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The string value of the attribute.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 305f949f918862a6e206223bfef3577d806ced03e033be104fbb2bf15da4b9c3
title: AdvAcctForecastPeriodGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-advacctforecastperiodgroup.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-advacctforecastperiodgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3ec3e2c1ed41ae3a641515783de626a0c0d5d39c5f5040b3c50d58b171a5ab2
products:
  - Manufacturing
---

# AdvAcctForecastPeriodGroup

Represents information about advanced account forecast period records. This is the parent object of all the related advanced account forecast period records. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API. The name:


    -   must be 40 characters or fewer
    -   must begin with a letter
    -   can contain only underscores and alphanumeric characters
    -   can’t include spaces
    -   can’t end with an underscore
    -   can’t contain 2 consecutive underscores
    In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.


### ForecastPeriodGroupName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The name of the advanced account forecast period group record.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The combined language and locale ISO code, which controls the language of the advanced account forecast period group record.

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Label for this advanced account forecast period group value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation. The namespace prefix can have one of the following values.


    -   In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
    -   In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.
    Available in API version 58.0 and later.


### StartPeriod

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The start period of the advanced account forecast period group.

### Status

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the advanced account forecast period group.
-   **Default value**: `Active`
-   **Possible values**:

    -   `Active`
    -   `Inactive`


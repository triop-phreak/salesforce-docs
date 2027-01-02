---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8222fcb8a6e8e5981dc7bfa314c2391cbb63c4ed34e22f95904972cc03366008
title: InsPlcyLimitConsumptionRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/tooling-objects/tooling-api-objects-insplcylimitconsumptionrule.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/tooling-api-objects-insplcylimitconsumptionrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b3faa419dbfddbf1d4394d476ed64706979641268fc5f2d0303fe3d5e398058
products:
  - Insurance
---

# InsPlcyLimitConsumptionRule

Represents configuration for how policy limit consumption applies to an insurance policy product, including consumption mode and product binding. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### ConsumptionMode

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies how the nested limits in the insurance policy are consumed when a claim is paid out.
-   **Possible values**:

    -   `Full`

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name for the insurance policy limit consumption rule record.

    This name must begin with a letter and use only alphanumeric characters and underscores. It can't include spaces, end with an underscore, or have two consecutive underscores.


### IsEnabled

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the policy limit consumption configuration is enabled (`true`) or not (`false`).
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language of the insurance policy limit consumption rule.
-   **Possible values**:

    -   `da`—Danish
    -   `de`—German
    -   `en_US`—English
    -   `es`—Spanish
    -   `es_MX`—Spanish (Mexico)
    -   `fi`—Finnish
    -   `fr`—French
    -   `it`—Italian
    -   `ja`—Japanese
    -   `ko`—Korean
    -   `nl_NL`—Dutch
    -   `no`—Norwegian
    -   `pt_BR`—Portuguese (Brazil)
    -   `ru`—Russian
    -   `sv`—Swedish
    -   `th`—Thai
    -   `zh_CN`—Chinese (Simplified)
    -   `zh_TW`—Chinese (Traditional)

### ManageableState

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Indicates the manageable state of the specified component that is contained in a package.
-   **Possible values**:

    -   `beta`—Managed-Beta
    -   `deleted`—Managed-Proposed-Deleted
    -   `deprecated`—Managed-Proposed-Deprecated
    -   `deprecatedEditable`—SecondGen-Installed-Deprecated
    -   `installed`—Managed-Installed
    -   `installedEditable`—SecondGen-Installed-Editable
    -   `released`—Managed-Released
    -   `unmanaged`—Unmanaged

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Label for InsPlcyLimitConsumptionRule.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

    The namespace prefix can have one of the following values.

    -   In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There’s an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
    -   In organizations that are Developer Edition organizations, NamespacePrefix is only set for objects that are part of an installed managed package. There’s no namespace prefix for all other objects.

### PolicyProduct

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the root product for the insurance policy that this configuration applies to.


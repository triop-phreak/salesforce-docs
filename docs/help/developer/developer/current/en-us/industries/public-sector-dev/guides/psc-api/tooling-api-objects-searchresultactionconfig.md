---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 199e37b795d31d68421f6f622244030efda6ded28e139224985fa2e15830371c
title: SearchResultActionConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/tooling-api-objects-searchresultactionconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/tooling-api-objects-searchresultactionconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e35b48669a91ff428f55a964c6eb24f9c7ceca7d97f05daa04e5861b2f17285
products:
  - Public Sector
---

# SearchResultActionConfig

Represents a collection of fields to set up the actions that a user can perform on results returned by criteria-based search. This object is available in API version 59.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To access this object, Criteria-Based Search and Filter must be enabled in your org.

## Fields

### ActionReference

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The action that a user can launch for a search result. Specify the ID of an instance that corresponds to your action type.

### ActionScope

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the scope of the action that the user can launch. For example, select Global to apply the action to all record types in the search result.
-   **Possible values**:

    -   `Global`

### ActionType

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: Specifies the type of action that a user can launch.
-   **Possible values**:

    -   `FlowDefinition`
    -   `LightningWebComponent`

### Description

-   **Type**: textarea
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The description of the search result action configuration.

### DeveloperName

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: The developer name for the search result action configuration.

### FullName

-   **Type**: string
-   **Properties**: Create, Group, Nillable
-   **Description**: The full name of the associated SearchResultActionConfig type in Metadata API.

    Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

-   **Type**: picklist
-   **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: The language of the search result action configuration.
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

### MasterLabel

-   **Type**: string
-   **Properties**: Filter, Group, Sort
-   **Description**: Label for the search result action configuration. In the UI, this field is **Name**.

### Metadata

-   **Type**: [SearchResultActionConfig](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/meta_searchresultactionconfig.htm)
-   **Properties**: Create, Nillable, Update
-   **Description**: The search result action configuration’s metadata.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf7a981cd6270de318cff52e26ed3173c585ec3e2bd641fb26d1858da276a1d0
title: PrstContentDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-prstcontentdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-prstcontentdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8e66cc05939da5a4b793c3f2ef5adce8a793242dba9382189b2d55dc8920279
products:
  - Life Sciences
---

# PrstContentDefinition

Represents the reusable configuration required to generate an end-user content asset, such as an audio summary. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ContentType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Represents the type of content for which the content definition record is created.
-   **Possible values**:

    -   `Podcast`
    -   `Video`
    -   `Text`

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the content definition.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Represents whether the content definition is active or not.
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Language of the presentation content definition.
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
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The label for this Presentation Content Definition value.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The prefix of the namespace.

### RetentionDayCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Represents the number of days for which the content is available


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf28a4b3710e5eed8f08a738835053af27c7bbc1d1d08532f5367238d4c7a7f8
title: LifeSciDataChangeDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescidatachangedef.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescidatachangedef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 736039e9a6b1da9b69a05777e26012c61d6f505d4b0368742e83b3fc27f121c0
products:
  - Life Sciences
---

# LifeSciDataChangeDef

Represents the object for which the data change request is configured. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Determines whether the configuration record for the data change request is active (`true`) or not (`false`).
-   **Default value**: `false`

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**:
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
-   **Description**: The label for the data change definition value. This display value is the internal label that doesn't get translated.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object.

### ObjectName

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The object associated with the data change definition.
-   **Possible values**:

    -   `Account`
    -   `BusinessLicense`—Business License
    -   `ContactPointAddress`—Contact Point Address
    -   `ContactPointEmail`—Contact Point Email
    -   `ContactPointPhone`—Contact Point Phone
    -   `ContactPointSocial`—Contact Point Social
    -   `HealthcareProvider`—Healthcare Provider
    -   `Identifier`
    -   `ProviderAffiliation`—Provider Affiliation


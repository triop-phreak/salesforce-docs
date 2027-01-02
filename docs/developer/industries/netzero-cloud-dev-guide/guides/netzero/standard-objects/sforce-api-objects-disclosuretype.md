---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92c802cd2096290767591cbe98df5c27770c37add6dfa8a27b07e726dbe916ea
title: DisclosureType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-disclosuretype.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-disclosuretype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c98a413adcdce135e1978a2a3c0cf1ac1114c1ce6e5f35a700ac2e85db884a97
products:
  - Net Zero
---

# DisclosureType

Represents the types of disclosures that are done by an individual or an organization and the associated metadata. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description about the disclosure type.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The developer name of the record.

### DisclosureBodyLogoId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The logo of the standard body to which an individual or a company is making a disclosure. This field is a relationship field.
-   **Relationship Name**: DisclosureBodyLogo
-   **Relationship Type**: Lookup
-   **Refers To**: StaticResource

### DisclosureBodyUrl

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The URL of the disclosure standard body.

### DisclosureCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the name of the clause library category that's used for disclosure.
-   **Possible values**:

    -   `0zMRN0000000001`—ESG
    -   `EnvSocGvnc`—Environment, Social, and Governance

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The language associated with this record.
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
-   **Description**: The label assigned to this object.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The namespace prefix that is associated with this object. Limit: 15 characters.


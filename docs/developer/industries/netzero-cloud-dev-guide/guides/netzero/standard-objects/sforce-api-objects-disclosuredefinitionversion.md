---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05ec7fafaf039529c1dc5a090ce1d585bc02a10ce3045732f70606145fdbfbaa
title: DisclosureDefinitionVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-disclosuredefinitionversion.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-disclosuredefinitionversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a21ef1fd7e9cd9da7b2a1aaf7329da6f4803627dadf0ab538917c57d13d0906a
products:
  - Net Zero
---

# DisclosureDefinitionVersion

Represents the version information about the disclosure definition. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AuthoringMode

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the authoring mode used to launch the disclosure authoring experience. Possible values depending on the Use Disclosure and Compliance Hub Plugin setting are:


    -   `Microsoft365Word`—Microsoft 365 Word
    -   `OmniScriptAndMcrsft365Wrd`—OmniScript and Microsoft 365 Word
    -   `GoogleDocs`—Google Docs
    -   `OmniScriptForm`—OmniScript Form
    -   `OmniscriptAndGoogleDocs`—OmniScript and Google Docs
    See [Enable the Disclosure and Compliance Hub](https://help.salesforce.com/s/articleView?id=ind.netzero_setup_enable_disclosure_and_compliance_hub.htm).


### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the disclosure definition version.

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The developer name of the record.

### DisclosureDefinition

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The name of the disclosure definition associated with the version.
-   **Possible values**:

    -   `SFTemplateForCsrd`—Salesforce Template for CSRD

### DocumentTemplateGlobalKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The document template global key associated with the DOCX template for the disclosure definition version.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the disclosure definition version is an active version (`true`) or not (`false`).
-   **Default value**: `false`

### IsCurrentVersion

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this is the current version of the disclosure definition (`true`) or not (`false`).
-   **Default value**: `false`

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

### OmniScriptCnfgApiName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The API name of the OmniScript configuration that's associated with the disclosure definition version.

### OmniScriptConfiguration

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The OmniScript configuration that's associated with the disclosure definition version.

### VersionNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The version of the disclosure definition published by the author.


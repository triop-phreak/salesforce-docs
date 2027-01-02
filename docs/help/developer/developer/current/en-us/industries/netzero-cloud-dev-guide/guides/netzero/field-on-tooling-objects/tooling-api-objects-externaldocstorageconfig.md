---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f277f03a3413d5f5315b57fc1b1a2ce101f91358b1421958099ac088a7467dbb
title: ExternalDocStorageConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/field-on-tooling-objects/tooling-api-objects-externaldocstorageconfig.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/tooling-api-objects-externaldocstorageconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8956b0d78314e1322f5f98f3964518ef75c53bdbd856905abe6b2b8e9f86922c
products:
  - Net Zero
---

# ExternalDocStorageConfig

Represents configuration, which admin makes in setup to specify the drive, path, and named credential to be used for storing documents on external drives.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### TargetObject

-   **Type**: picklist
-   **Properties**: Filter, Group, Restricted picklist, Sort
-   **Description**: The target object associated with the external document storage.
-   **Possible values**:

    -   `All`
    -   `Contract`
    -   `Disclosure`
    -   `DocumentTemplate`—Document Template
    -   `InfoLibraryExternalDocument`—Information Library External Document

For more information, see [ExternalDocStorageConfig in Salesforce Contracts](https://developer.salesforce.com/docs/atlas.en-us.clm_developer_guide.meta/clm_developer_guide/meta_externaldocstorageconfig.htm).


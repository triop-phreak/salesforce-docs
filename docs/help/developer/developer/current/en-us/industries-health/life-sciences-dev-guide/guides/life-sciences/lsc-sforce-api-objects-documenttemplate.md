---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98de8fb0cd97ea212c1b74386e89754f6176a74a396c46389bd442ae6c6fbb94
title: DocumentTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-documenttemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-documenttemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e07873e09cafce8275367e4509e0c4fb1b5f32024b73dda812dc29a28024fc7b
products:
  - Life Sciences
---

# DocumentTemplate

Represents information about dynamic document generation. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the document template is active.
-   **Default value**: `false`

### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of document template.
-   **Possible values**:

    -   `HTMLArchive`
    -   `Web`
    -   `MicrosoftWord`
    -   `MicrosoftPowerpoint`

